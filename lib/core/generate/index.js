import { buildConfigte } from './core.js'
import { copyGenerateFiles } from '../../action/copyGenerateFiles.js'
import { createPackageJson } from '../../action/createPkg.js'
import { checkFileConflict } from '../check/checkFileConflict.js'
import { fileURLToPath } from 'url'
import path from 'path'

export async function generate({ targetDir, features, force = false }) {
    const config = buildConfigte(features)
    const fileRoot = fileURLToPath(new URL('../../featureTemplate', import.meta.url))
    const useTs = features.includes('typescript')

    // 检查文件冲突
    await checkFileConflict(targetDir, config.files, force)

    await copyGenerateFiles(config.files, fileRoot, targetDir, useTs)

    await createPackageJson(targetDir, config)

    return config
}