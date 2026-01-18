export function createConfig(answers) {
    return {
        language: answers.language,
        projectName: answers.project_name,
        structure: answers.structure,
        features: {
            tsconfig: answers.language === "ts" ? answers.tsconfig : false
        }
    };
}