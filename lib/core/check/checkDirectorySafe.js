import fs from 'fs-extra'
import path from 'path'



function checkPathValid(targetPath) {
    const normalized = path.normalize(targetPath)

    if (normalized.includes('..')) {
        throw new Error(`无效的路径: ${targetPath}`)
    }

    const basename = path.basename(targetPath)
    if (basename.startsWith('.') || basename.startsWith('_')) {
        throw new Error(`无效的文件名: ${basename}`)
    }

    return true
}

async function checkWritePermission(targetPath) {
    try {
        const parentDir = path.dirname(targetPath)

        await fs.access(parentDir, fs.constants.W_OK)

        return true
    } catch(err) {
        throw new Error(`没有权限写入: ${targetPath}`)
    }
}

export async function checkDirectorySafe(targetDir) {
    console.log('检查目录安全性')

    checkPathValid(targetDir)
    console.log('路径有效')
    
    await checkWritePermission(targetDir)
    console.log('有写入权限')

    console.log('目录安全检查通过')
}