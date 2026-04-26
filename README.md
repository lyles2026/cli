# CLI-2 Vue 脚手架工具

一个简单易用的 Vue 3 项目脚手架，支持 TypeScript、Vue Router、Pinia、ESLint、Prettier 等功能。

## 特性

- 🚀 快速创建 Vue 3 项目
- 🎯 支持功能选择（TypeScript、Router、Pinia、ESLint、Prettier）
- ✅ 完善的项目校验（名称、环境、路径安全、文件冲突）
- 🎨 友好的交互界面和进度提示
- 📦 自动安装项目依赖

## 安装

```bash
# 全局安装
npm install -g ./cli-2

# 或使用 pnpm
pnpm install -g ./cli-2
```

## 使用

```bash
# 创建新项目
cli2 create

# 强制覆盖已存在的目录
cli2 create --force
```

## 功能选项

创建项目时可以选择以下功能：

- **TypeScript** - 添加 TypeScript 支持
- **Vue Router** - 添加路由管理
- **Pinia** - 添加状态管理
- **ESLint** - 添加代码规范检查
- **Prettier** - 添加代码格式化

## 校验规则

脚手架会自动进行以下校验：

1. **Node.js 版本** - 确保版本 >= 18.0.0
2. **项目名称** - 符合 npm 包名规范
3. **目录安全** - 检查路径合法性和写权限
4. **文件冲突** - 防止覆盖已有文件

## 项目结构

```
lib/
├── action/           # 操作层（创建、安装、复制）
├── commands/         # 命令定义
├── core/             # 核心逻辑
│   ├── check/       # 校验模块
│   ├── generate/    # 配置生成
│   └── prompts/     # 交互提示
├── template/         # 基础模板
└── featureTemplate/  # 功能模板
```

## 开发

```bash
# 安装依赖
pnpm install

# 运行脚手架
node ./bin/index.js create
```

## License

ISC