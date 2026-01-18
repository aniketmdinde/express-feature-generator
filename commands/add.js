import path from "path";
import { exists } from "../utils/exists.js";
import {renderFile} from "../utils/renderFile.js";
import {writeFile} from "../utils/writeFile.js"
import { fileURLToPath } from "url";
import { helpers } from "../utils/helpers.js";
import { registerRoute } from "../utils/registerRoute.js";

function getFeaturePaths(routesFolderPath, controllersFolderPath, feature) {
    const name = helpers.lowercase(feature);
    return {
        routesFilePath: path.join(routesFolderPath, `${name}.routes.js`),
        controllersFilePath: path.join(controllersFolderPath, `${name}.controller.js`)
    };
}

export async function add(feature, {overwrite, preview, crud, service, middleware = false} = {}) {
    
    // checking if feature is in Camel case or Pascal case
    if (!/^[a-zA-Z][a-zA-Z0-9]*$/.test(feature)) {
        throw new Error("Feature name must be camelCase or PascalCase (no spaces)");
    }
    

    // getting the directory name where the command is being run
    const folderName = process.cwd();

    const routesFolderPath = path.join(folderName, "src/routes");
    const controllersFolderPath = path.join(folderName, "src/controllers");


    // check and create routes and controllers file
    if(!await exists(routesFolderPath) || !await exists(controllersFolderPath)) {
        throw new Error(`src/routes or src/controllers folder does not exist`);
    }

    if(!crud && service) {
        throw new Error(`--service requires --crud`);
    }

    if (middleware) {
        console.warn("⚠ --middleware is not implemented yet and will be ignored");
    }


    // getting templates from this package
    const __dirname = path.dirname(fileURLToPath(import.meta.url));

    const routesTemplatePath = crud ? 
        path.join(__dirname, "../templates/routes.crud.tpl") : path.join(__dirname, "../templates/routes.basic.tpl");

    const controllersTemplatePath = crud ? 
        path.join(__dirname, "../templates/controllers.crud.tpl") : path.join(__dirname, "../templates/controllers.basic.tpl");

    const routesContent = await renderFile(routesTemplatePath, {feature});
    const controllersContent = await renderFile(controllersTemplatePath, {feature});

    const {routesFilePath, controllersFilePath } = getFeaturePaths(routesFolderPath, controllersFolderPath, feature);

    const routeExists = await exists(routesFilePath);
    const controllerExists = await exists(controllersFilePath);

    if (preview) {
        console.log(
            `🔍 DRY RUN — no files will be created\n` +
            `✔ src/routes/${helpers.lowercase(feature)}.routes.js\n` +
            `✔ src/controllers/${helpers.lowercase(feature)}.controller.js\n` +
            `✔ Registered and connected authRoutes in src/app.js`
        );
        return;
    }

    if ((routeExists || controllerExists) && !overwrite) {
        throw new Error(
            `Feature "${helpers.lowercase(feature)}" already exists.\n` +
            `Use --force to overwrite or --dry-run to preview changes.`
        );
    }

    console.log("Created:");

    await writeFile(routesFilePath, routesContent, { overwrite });
    console.log(`✔ src/routes/${helpers.lowercase(feature)}.routes.js`);

    await writeFile(controllersFilePath, controllersContent, { overwrite });
    console.log(`✔ src/controllers/${helpers.lowercase(feature)}.controller.js`);

    await registerRoute(feature);
}