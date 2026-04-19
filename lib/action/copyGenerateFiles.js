import fs from 'fs-extra'
import path from  'path'

export async function copyGenerateFiles(files, fileRoot, targetDir) {
    
    for (const { from, to } of files) {
        const src = path.join(fileRoot, from)
        const dest = path.join(targetDir, to)
        const srcExists = await fs.pathExists(src)
        
        await fs.copy(src, dest)
    }
}