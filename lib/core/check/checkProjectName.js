import chalk from "chalk"

const validators = [
    {
        naem: '长度检查',
        test: (name) => name.length > 0 && name.length <= 12,
        message: '项目名称长度必须在1到12字符之间'
    },
    {
        naem: '以字母开头',
        test: (name) => /^[a-z]/.test(name),
        message: '项目名称必须以小写字母开头'
    },
    {
        naem: '字符合法性检查',
        test: (name) => /^[a-z0-9-_]+$/.test(name),
        message: '项目名称只能包含小写字母、数字、连字符和下划线'
    },
    {
        naem: '不以特殊字符开头',
        test: (name) => !/^[\._]/.test(name),
        message: '项目名称不能以连字符或下划线开头'
    },
    {
        naem: '不以连字符结尾',
        test: (name) => !name.endsWith('-'),
        message: '项目名称不能以连字符结尾'
    }
]

const nodeBuiltins = ['http', 'https', 'fs', 'path', 'os', 'utils', 'events', 'stream']

const jsKeyWords = ['abstract', 'arguments', 'await', 'boolean', 'break', 'class', 'const', 'continue', 'default', 'delete', 'exprort', 'extends', 'false', 'for', 'function', 'if', 'import', 'in', 'instanceof', 'let', 'new', 'null', 'return', 'static', 'super', 'switch', 'this', 'throw', 'true', 'try', 'typeof', 'var', 'void', 'while', 'with']

export function checkProjectName(name) {
    for (const validate of validators) {
        if (!validators.test(name)) {
            return chalk.red(validators.message)
        }
    }

        if (nodeBuiltins.includes(name)) {
        return chalk.red(`项目名称不能包含Node.js内置模块名: ${name}`)
    }

    if (jsKeyWords.includes(name)) {
         return chalk.red(`项目名称不能包含JavaScript关键字: ${name}`)
    }

    return true
}

