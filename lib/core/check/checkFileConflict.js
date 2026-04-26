import fs from 'fs-extra'
import path from 'path'

const windowsReservedNames = [
    'CON', 'PRN', 'AUX', 'NUL',
    'COM1', 'COM2', 'COM3', 'COM4', 'COM5', 'COM6', 'COM7', 'COM8', 'COM9',
    'LPT1', 'LPT2', 'LPT3', 'LPT4', 'LPT5', 'LPT6', 'LPT7', 'LPT8', 'LPT9'
]

export async function checkFileConflict(targetDir, files = [], force = false) {
    console.log('检查文件冲突...\n')

    const conflicts = []
    const warnings = []

    for (const { to } of files) {
        const filePath = path.join(targetDir, to)

        if (await fs.pathExists(filePath)) {
            const fileName = path.basename(to)

            if (process.platform === 'win32' && windowsReservedNames.includes(fileName.toUpperCase())) {
                conflicts.push(`${fileName} (文件名在Windows上不安全)`)
                continue
            }

            if (force) {
                warnings.push(`${fileName} 已存在，将被覆盖`)
            } else {
                conflicts.push(`${to} 已存在，请使用 --force 强制覆盖`)
            }
        }
    }
    if (warnings.length > 0) {
        console.log('以下文件将被覆盖：\n')
        warnings.forEach(warning => console.log(`- ${warnings}`))
        console.log()
    }
    if (conflicts.length > 0) {
        console.log('以下文件存在冲突：\n')
        conflicts.forEach(conflict => console.log(`- ${conflict}`))
        console.log()
        throw new Error('文件冲突检测失败，请使用 --force 强制覆盖或手动解决冲突')
    }
    console.log('文件冲突检测通过\n')
    return { conflicts, warnings }
}
