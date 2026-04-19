import fs from 'fs-extra'
import path from 'path'

export async function createPackageJson(targetDir, pkgConfig) {
    const pkgPath = path.join(targetDir, 'package.json')
    const pkg = await fs.readJson(pkgPath)

    Object.assign(pkg.dependencies, pkgConfig.dependencies)
    Object.assign(pkg.devDependencies, pkgConfig.devDependencies)
    Object.assign(pkg.scripts, pkgConfig.scripts)

    await fs.writeJson(pkgPath, pkg, { spaces: 2 })
}


