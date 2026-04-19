import { createCommand } from 'commander'
import ora from 'ora'
import chalk from 'chalk'



import { checkNodeVersion, checkProjectName, 
         checkDirectorySafe, } from '../core/check/index.js'


import { featurePrompts } from '../core/prompts/index.js'
import { createDir } from '../action/createDir.js'

import { scaffold } from '../action/scaffold.js'

import { generate } from '../core/generate/index.js'

import { installDeps } from '../action/installDeps.js'

const createCmd = createCommand()

createCmd
    .name('create')
    .description('创建项目')

    .option('-f, --force', '强制覆盖已存在的目录')
    .action(async () => {
       
       
        // 先用动画
        const spinner = ora({
            text: chalk.blue('开始创建项目...'),
            color: 'blue'
        }).start()

        try{
            spinner.text = chalk.blue('1/5校验环境与参数...')
            console.log('[stage] 1/5 校验环境与参数')
            
            // 先执行Node版本校验
            
            // 目录安全校验
            await checkDirectorySafe()
            
             
            // 目录存在性 / 权限校验

            // 项目名校验
            await checkProjectName()
            



            spinner.text = chalk.blue('2/5生成基础项目结构...')
            console.log('[stage] 2/5 生成基础项目结构')
            
            spinner.stop()

            const { targetDir, projectName } = await createDir()
            
            spinner.start()
            spinner.text = chalk.blue('2/5生成基础项目结构...')
            

            await scaffold(targetDir)
             
            

            spinner.text = chalk.blue('3/5动态配置...')
            console.log('[stage] 3/5 动态配置')
            
            spinner.stop()

            const { features } = await featurePrompts()
            spinner.start()
            spinner.text = chalk.blue('3/5动态配置...')
           
             
            await generate({ targetDir, features })

            

            spinner.text = chalk.blue('4/5安装项目依赖...')
            console.log('[stage] 4/5 安装项目依赖')
            
            
            
            await installDeps(targetDir)
            


            spinner.succeed(chalk.green('项目创建完成'))


     
        }
        catch(error) {
            spinner.fail(chalk.red('项目创建失败'))
            console.log(chalk.red(`错误信息：${error.message}`))
            
            process.exit(1)
        }       
       
    })

export default createCmd