import chalk from "chalk"
import { satisfies } from "semver"

export function checkNodeVersion() {
    const required = '>=18.0.0'
    const current = process.version

    if (!satisfies(current, required)) {
        throw new Error(chalk.red(`当前Node版本为${current}，需要升级到${required}` ))
    }
    console.log(`[check] Node版本校验通过,当前Node版本为${current}`)
}
