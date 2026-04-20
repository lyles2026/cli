import { featureMap } from "./featureMap.js"

function merge(target, source) {
    for (const key in source) target[key] = source[key]
}

export function buildConfigte(features) {
    const result = {
        dependencies: {},
        devDependencies: {},
        scripts: {},
        files: []
    }

    for (const key of features) {
        const mod = featureMap[key]
        if (!mod) continue
        
        merge(result.dependencies, mod.package?.dependencies || {})
        merge(result.devDependencies, mod.package?.devDependencies || {})
        merge(result.scripts, mod.package?.scripts || {})

        if (mod.files) {
            result.files.push(...mod.files)
        }
    }
    return result
}