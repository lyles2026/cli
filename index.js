#!/usr/bin/env node
import { createCommand } from 'commander'

const cmd = createCommand()

cmd
   .name('my-cli')
   .version('1.0.0')
   .description('工程化脚手架')
   .action(() => {
    console.log('启动脚手架')
   })
   cmd.parse()