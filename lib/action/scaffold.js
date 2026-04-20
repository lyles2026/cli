import fs from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'

const templateDir = new URL('../template', import.meta.url).pathname

// 获取目录下所有文件（不递归）
async function getFiles(dir) {
    const entries = await fs.readdir(dir, { withFileTypes: true })
    return entries
        .filter(entry => entry.isFile())
        .map(entry => entry.name)
}

// 查找配对文件 (如 main.js 配对 main.ts)
function findPair(filename, files) {
    const ext = path.extname(filename)
    const base = path.basename(filename, ext)
    const otherExt = ext === '.js' ? '.ts' : '.js'
    const pairFile = base + otherExt
    return files.includes(pairFile) ? pairFile : null
}

async function copyDir(src, dest, useTs) {
    await fs.mkdir(dest, { recursive: true })
    const files = await getFiles(src)
    const copied = new Set()

    for (const file of files) {
        // 跳过已处理的配对文件
        if (copied.has(file)) continue

        const pairFile = findPair(file, files)

        if (pairFile) {
            // 存在配对文件，根据 useTs 选择
            const selectedFile = useTs ? pairFile : file
            const srcPath = path.join(src, selectedFile)
            const destPath = path.join(dest, selectedFile)
            await fs.copyFile(srcPath, destPath)
            copied.add(file)
            copied.add(pairFile)
        } else {
            // 无配对文件，直接复制
            const srcPath = path.join(src, file)
            const destPath = path.join(dest, file)
            await fs.copyFile(srcPath, destPath)
        }
    }

    // 复制子目录
    const entries = await fs.readdir(src, { withFileTypes: true })
    for (const entry of entries) {
        if (entry.isDirectory()) {
            const srcPath = path.join(src, entry.name)
            const destPath = path.join(dest, entry.name)
            await copyDir(srcPath, destPath, useTs)
        }
    }
}

export async function scaffold(targetDir, features = []) {
    const useTs = features.includes('typescript')
    await copyDir(templateDir, targetDir, useTs)
}