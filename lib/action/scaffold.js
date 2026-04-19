import fs from 'fs/promises'
import path from 'path'

const templateDir = new URL('../template', import.meta.url).pathname

async function copyDir(src, dest) {
    await fs.mkdir(dest, { recursive: true })
    const entries = await fs.readdir(src, { withFileTypes: true })

    for( const entry of entries ) {
        const srcPath = path.join(src, entry.name)
        const destPath = path.join(dest, entry.name)
        if (entry.isDirectory()) {
            await copyDir(srcPath, destPath) 
        } else {
            await fs.copyFile(srcPath, destPath)
        }
    }
}

export async function scaffold(targetDir) {
    await copyDir(templateDir, targetDir)
}