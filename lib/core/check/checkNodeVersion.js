import chalk from "chalk"
import { satisfies } from "semver"

export function checkNodeVersion() {
    const required = '>=18.0.0'
    const current = process.version

    if (!satisfies(current, required)) {
        console.log(chalk.red(`需要Node${required},当前版本${current}`))
        process.exit(1)
    }
}
