import { buildConfigte } from './core.js'
import { copyGenerateFiles } from '../../action/copyGenerateFiles.js'
import { createPackageJson } from '../../action/createPkg.js'
import { fileURLToPath } from 'url'
import path from 'path'

export async function generate({ targetDir, features }) {
   
    const config = buildConfigte(features)
    const fileRoot = fileURLToPath(new URL('../../template', import.meta.url))
   

    await copyGenerateFiles(config.files, fileRoot, targetDir)

    await createPackageJson(targetDir, config)
}