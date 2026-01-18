import { select, input, confirm } from "@inquirer/prompts";
import path from "path";
import { createConfig } from "../utils/createConfig.js"

function isKebabCase(name) {
    const kebabCaseRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
    return kebabCaseRegex.test(name);
}

function toKebabCase(name) {
    if(!isKebabCase(name)) {
        name = name.replace(/([a-z0-9])([A-Z])/g, '$1-$2')
            .replace(/[._\s]+/g, '-')
            .toLowerCase()
    }

    return name 
}

export async function init() {
    const answers = {
        language: null,
        project_name: null,
        structure: null,
        tsconfig: null
    }
    try {
        answers.language = await select({
            message: "? Which language do you want? (Use arrow keys):",
            choices: [
                {
                    name: "JavaScript",
                    value: "js"
                },
                {
                    name: "TypeScript",
                    value: "ts"
                }
            ],
            default: "js"
        });



        let folderName = path.basename(process.cwd());

        answers.project_name = await input({
            message: "? Project name (Use Kebab Case e.g. my-project):",
            default: toKebabCase(folderName),
            validate: (value) => isKebabCase(value) || "Project name must be kebab-case (e.g. my-project)"
        });


        answers.structure = await select({
            message: "? Preferred structure? (Use arrow keys):",
            choices: [
                {
                    name: "MVC",
                    value: "mvc"
                },
                {
                    name: "Minimal",
                    value: "minimal"
                }
            ],
            default: "mvc"
        });

        if(answers.language === "ts") {
            answers.tsconfig = await select({
                message: "? Generate tsconfig.json? (Use arrow keys):",
                choices: [
                    {
                        name: "Yes",
                        value: true
                    },
                    {
                        name: "No",
                        value: false
                    }
                ],
                default: true
            });
        }

        const config = createConfig(answers);

        console.log(
            `Configuration summary: \n- Language: ${config.language} \n- Name: ${config.projectName} \n- Structure: ${config.structure} \n${ config.language === "ts" ? "- tsconfig: " + config.features.tsconfig + "\n" : "" }`
        );
            
        const confirmation = await confirm({
          message: "Proceed with this configuration?",
        });

        if(!confirmation) {
            console.warn("Initialization cancelled.");
            process.exit(1);
        }

        return config;

    } catch (error) {
        if(error instanceof Error && error.name === 'ExitPromptError') {
            console.warn("Prompt cancelled by user");
            process.exit(1);
        }
        
        throw error;
    }
}
