import path from "path";
import fsp from "fs/promises";
import { exists } from "./exists.js";
import {helpers} from "../utils/helpers.js"

function analyseFile(content) {
    const markers = [
        `import express from "express"`,
        "const app = express()"
    ];

    for(const marker of markers) {
        let res = content.includes(marker);

        if(!res) return false;
    }

    return true;
}


function findAnchorIndex(lines, anchor) {
    return lines.findIndex(line => line.trim() === anchor);
}


function findLastImportIndex(lines) {
    return lines.findLastIndex((str) => str.includes("import "));
}
  

export async function registerRoute(feature) {
    const folderPath = process.cwd();
    const appFilePath = path.join(folderPath, "src/app.js");
    const anchor = "// ROUTES";

    if(!await exists(appFilePath)) {
        throw new Error(`src/app.js does not exist. Did you run caramex init?`);
    }

    const importStatement = `import ${helpers.lowercase(feature)}Routes from "./routes/${helpers.lowercase(feature)}.routes.js"`;
    const registerStatement = `app.use("/${helpers.lowercase(feature)}", ${helpers.lowercase(feature)}Routes)`;

    let data;
    try {
        data = await fsp.readFile(appFilePath, { encoding: 'utf8' });
    } catch (error) {
        throw new Error("src/app.js is unreadable or malformed", error.message);
    }

    if(!analyseFile(data)) {
        throw new Error("src/app.js does not match expected express structure");
    }

    if(!data.includes("// ROUTES")) {
        throw new Error(`Anchor ${anchor} is missing from src/app.js`);
    }

    if(data.includes(importStatement) && data.includes(registerStatement)) {
        console.log(`${feature} is already registered in src/app.js`);
        return;
    } else if (data.includes(importStatement) || data.includes(registerStatement)){
        console.log(`Malformed ${feature} registration in src/app.js`);
        return;
    }

    const lines = data.split("\n");

    const importIdx = findLastImportIndex(lines);
    const anchorIdx = findAnchorIndex(lines, anchor);
    
    if (importIdx > anchorIdx) {
        throw new Error(
          "Invalid structure: imports found after // ROUTES. Fix src/app.js first."
        );
    }
    
    lines.splice(anchorIdx + 1, 0, registerStatement);
    lines.splice(importIdx + 1, 0, importStatement);

    const content = lines.join("\n");
    
    try {
        await fsp.writeFile(appFilePath, content, {encoding: "utf-8"});
        console.log(`✔ Registered and connected ${helpers.lowercase(feature)}Routes in src/app.js`);
    } catch (error) {
        throw new Error(`Error while writing to src/app.js`, error.message);
    }
}