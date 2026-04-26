import { createCommand } from 'commander'
import ora from 'ora'
import chalk from 'chalk'


import { checkNodeVersion,checkDirectorySafe } from '../core/check/index.js'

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

        const options = createCmd.opts()

        // 先用动画
        const spinner = ora({
            text: chalk.blue('开始创建项目...'),
            color: 'blue'
        }).start()

        try{
            spinner.text = chalk.blue('1/5校验环境...')
            console.log('[stage] 1/5 校验环境')

            // Node版本校验
            checkNodeVersion()


            spinner.text = chalk.blue('2/5获取项目信息...')
            console.log('[stage] 2/5 获取项目信息')

            spinner.stop()

            const { targetDir, projectName } = await createDir()

            await checkDirectorySafe(targetDir)

            spinner.start()
            spinner.text = chalk.blue('3/5选择功能...')
            console.log('[stage] 3/5 选择功能')

            spinner.stop()

            const { features } = await featurePrompts()

            spinner.start()


            spinner.text = chalk.blue('4/5生成基础项目结构...')
            console.log('[stage] 4/5 生成基础项目结构')

            await scaffold(targetDir, features)



            spinner.text = chalk.blue('5/5动态配置...')
            console.log('[stage] 5/5 动态配置')

            await generate({ targetDir, features, force: options.force })


            spinner.text = chalk.blue('6/6安装项目依赖...')
            console.log('[stage] 6/6 安装项目依赖')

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