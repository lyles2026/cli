import fs from 'fs-extra'
import path from 'path'

export async function copyGenerateFiles(files, fileRoot, targetDir, useTs = false) {
    for (const { from, to } of files) {
        const src = path.join(fileRoot, from)
        let dest = path.join(targetDir, to)

        // 如果使用 TypeScript，将 .js 配置文件改为 .ts
        if (useTs && dest.endsWith('.js')) {
            dest = dest.replace(/\.js$/, '.ts')
        }

        // 确保目标目录存在（如果是文件直接放在根目录，dirname 会是 '.' 或 targetDir）
        const destDir = path.dirname(dest)
        if (destDir !== targetDir && destDir !== '.') {
            await fs.ensureDir(destDir)
        }

        await fs.copy(src, dest)
    }
}