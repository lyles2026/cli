#!/usr/bin/env node
import { createCommand } from 'commander'
import path from 'path'
import fs from 'fs-extra'
import { input, checkbox } from '@inquirer/prompts'

const cmd = createCommand()



cmd
    .name('my-cli')
    .version('1.0.0')
    .description('工程化脚手架')

const createCmd = createCommand()
createCmd
    .name('create')
    .description('创建项目')
    .action(async () => {
       
        const projectName  = await input(
            {
                message: '项目名称',
                default: 'my-project'
            }
    )

        const targetDir = path.resolve(projectName)
        const exists = await fs.exists(targetDir)
        if (exists) {
            console.log('目录已存在')
            return
        }
        await fs.mkdir(targetDir, { recursive: true })
         const features = await checkbox(
        {
            message: '请选择功能',
            choices: [
                { name: 'Typescript', value: 'typescript'},
                { name: 'ESLint', value: 'eslint'},
                { name: 'Prettier', value: 'prettier'},
                { name: 'Vue router', value: 'vue-router'},
                { name: 'Pinia', value: 'pinia'},
            ]
        }
    )
     console.log(`创建成功:'${projectName}`)
     console.log(`已选功能：${features.join(',') || '无'}`)
    })

cmd.addCommand(createCmd)
cmd.parse()