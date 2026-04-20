export default {
    package: {
        devDependencies: {
            "typescript": "^5.0.0",
            "vue-tsc": "^1.8.0"
        },
        scripts: {
            "type-check": "vue-tsc --noEmit"
        }
    },
    files: [
        {
            from: "typescript/tsconfig.json",
            to: "tsconfig.json"
        },
        {
            from: "typescript/tsconfig.node.json",
            to: "tsconfig.node.json"
        }
    ]
}