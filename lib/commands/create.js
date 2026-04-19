import { createCommand } from 'commander'
import ora from 'ora'
import chalk from 'chalk'



import { checkNodeVersion, checkProjectName, 
         checkDirectorySafe, } from '../core/check/index.js'


import { featurePrompts } from '../core/prompts/index.js'
import { createDir } from '../action/createDir.js'

import { scaffold } from '../action/scaffold.js'

import { generate } from '../core/generate/index.js'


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
             // 先执行Node版本校验
             checkNodeVersion()
             // 目录安全校验
             checkDirectorySafe()
             
             // 目录存在性 / 权限校验

             // 项目名校验
             checkProjectName()


             spinner.text = chalk.blue('1/5校验环境与参数...')

             
             
             spinner.text = chalk.blue('2/5生成基础项目结构...')

             
             spinner.text = chalk.blue('3/5动态配置...')

             spinner.text = chalk.blue('4/5安装项目依赖...')

             
             spinner.succeed(chalk.green('项目创建完成'))

            
             
             const { targetDir, projectName } = await createDir()
            

             await scaffold(targetDir)
             const { features } = await featurePrompts()
             
             await generate({ targetDir, features })


             

     console.log(`创建成功:'${projectName}`)
     console.log(`已选功能：${features.join(',') || '无'}`)
        }
        catch(error) {
            spinner.fail(chalk.red('项目创建失败'))
            console.log(chalk.red(`错误信息：${error.message}`))
            
            process.exit(1)
        }       
       
    })

export default createCmd