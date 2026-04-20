export default {
    package: {
        dependencies: {
            "pinia": "^3.0.4"
        }
    },
    files: [
        {
            from: "piniaStore/counter.js",
            to: "src/stores/counter.js"
        }
    ]
}