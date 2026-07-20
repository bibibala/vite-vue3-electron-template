# electron-vue-vite

Electron + Vue 3 + Vite 桌面应用模板。

## 特性

- 基于 Electron + Vue 3 + Vite
- IPC 通信示例：应用信息、系统信息、对话框、文件操作、窗口控制

## 快速开始

```sh
# 安装依赖
pnpm install

# 开发
pnpm dev

# 构建
pnpm build
```

## 构建命令

| 平台 | 命令 |
|---|---|
| Windows x64 | `pnpm build:win:x64` |
| Windows arm64 | `pnpm build:win:arm64` |
| Windows ia32 | `pnpm build:win:ia32` |
| macOS arm64 | `pnpm build:mac:arm64` |
| macOS x64 | `pnpm build:mac:x64` |
| Linux x64 | `pnpm build:linux:x64` |
| Linux arm64 | `pnpm build:linux:arm64` |
| Linux armv7l | `pnpm build:linux:armv7l` |

## 目录结构

```
├── electron
│   ├── main/          主进程
│   │   ├── index.ts
│   │   └── ipc.ts
│   └── preload/       预加载脚本
│       ├── index.ts
│       ├── ipc-renderer.ts
│       ├── electron-api.ts
│       ├── loading.ts
│       └── types.ts
├── shared/            共享类型
│   └── electron-types.ts
├── src/               渲染进程（Vue）
│   ├── demos/ipc.ts
│   ├── App.vue
│   └── main.ts
├── electron-builder.json
├── vite.config.ts
├── tsconfig.json
└── package.json
```
