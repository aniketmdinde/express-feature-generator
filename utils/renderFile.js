import path from "path";
import fsp from "fs/promises";
import { render } from "./render.js";
import { helpers } from "./helpers.js";

export async function renderFile(templatePath, data = {}, customHelpers = helpers) {
    const absoluteTemplatePath = path.resolve(templatePath);
    try {
        const content = await fsp.readFile(absoluteTemplatePath, {encoding: "utf-8"});
        return render(content, data, customHelpers);
    } catch (error) {
        if(error.code === "ENOENT") {
            throw new Error(`Template not found: ${absoluteTemplatePath}`);
        }

        throw error;   
    }
}