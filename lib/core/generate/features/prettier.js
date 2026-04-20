export default {
    package: {
        devDependencies: {
            "prettier": "3.8.1",
            "eslint-config-prettier": "^10.1.8"
        },
        scripts: {
            "format": "prettier --write --experimental-cli src/"
        }
    },
    files: [
        {
            from: "prettier/prettierrc.json",
            to: ".prettierrc.json"
        }
    ]
}