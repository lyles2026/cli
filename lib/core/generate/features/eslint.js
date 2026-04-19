export default {
    package: {
        devDependencies: {
            "eslint": "^10.1.0",
            "eslint-plugin-vue": "~10.8.0"
        },
         script: {
        "link:eslint": "eslint . --fix --cache" 
        }
    },
    files: [
        {
            from: "eslint/eslint.config.js",
            to: "eslint.config.js"
        }
    ]
   
}
