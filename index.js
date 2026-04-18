#!/usr/bin/env node
import { createCommand } from 'commander'
import path from 'path'
import fs from 'fs-extra'
import { log } from 'console'
const cmd = createCommand()

cmd
    .name('my-cli')
    .version('1.0.0')
    .description('工程化脚手架')
const createCmd = createCommand()
createCmd
    .name('create')
    .description('创建项目')
    .argument('<projectName>')
    .action(async (projectName) => {
        const targetDir = path.resolve(projectName)
        const exists = await fs.exists(targetDir)
        if (exists) {
            console.log('目录已存在');
        }
        await fs.mkdir(targetDir)
        console.log(`创建成功:'${projectName}`)
        
    })
    cmd.addCommand(createCmd)
    cmd.parse()