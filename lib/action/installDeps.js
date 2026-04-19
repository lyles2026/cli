import { spawn } from 'child_process'


export async function installDeps(targetDir) {
    return new Promise((resolve, reject) => {
        const child = spawn('pnpm', ['install'], {
            cwd: targetDir,
            stdio: 'inherit',
            shell: false
        })
        child.on('close', (code) => {
            if (code === 0) resolve()
            else reject(new Error('依赖安装失败'))
        })
        child.on('error', reject)
    })
}