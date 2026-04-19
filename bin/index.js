#!/usr/bin/env node
import { createCommand } from 'commander'
import createCmd from '../lib/commands/create.js'

const cmd = createCommand()


cmd
    .name('my-cli')
    .version('1.0.0')
    .description('工程化脚手架')


    cmd.addCommand(createCmd)
    cmd.parse()