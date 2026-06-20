# 行动档案馆（Action Archive）

> 桌面成长助手 — 把整理交给系统，把行动留给用户。

## 环境要求

| 工具 | 版本 | 用途 |
|------|------|------|
| Node.js | 18+ (LTS 推荐) | 前端构建 |
| Rust | stable | Tauri 后端 |
| MSVC Build Tools | - | Windows 编译（随 Visual Studio 安装） |

## 快速开始

```bash
# 安装前端依赖
npm install

# 启动开发环境（同时启动前端 + Tauri 窗口）
npm run tauri dev

# 仅启动前端（调试 UI 用）
npm run dev
```

## 常用命令

```bash
# 开发
npm run tauri dev      # 启动完整开发环境
npm run dev            # 仅启动前端

# 构建
npm run tauri build    # 构建生产版本
npm run build          # 仅构建前端

# 代码质量
npm run lint           # ESLint 检查
npm run lint:fix       # ESLint 自动修复
npm run format         # Prettier 格式化
npm run typecheck      # TypeScript 类型检查

# Rust
cargo clippy           # Rust 代码检查
cargo test             # Rust 单元测试
cargo fmt              # Rust 格式化
```

## 技术栈

- **桌面框架**: Tauri 2.0
- **前端框架**: React 19 + TypeScript
- **样式方案**: Tailwind CSS 3（CSS 变量驱动多主题）
- **状态管理**: Zustand
- **数据存储**: SQLite（tauri-plugin-sql）
- **后端语言**: Rust

## Tauri 插件

| 插件 | 用途 |
|------|------|
| tauri-plugin-sql | SQLite 数据库 |
| tauri-plugin-global-shortcut | 全局快捷键 |
| tauri-plugin-autostart | 开机自启 |
| tauri-plugin-updater | 自动更新 |

## 项目结构

```
行动档案馆/
├── src-tauri/          # Rust 后端
│   ├── src/
│   │   ├── main.rs     # 程序入口
│   │   ├── lib.rs      # 库入口（插件注册）
│   │   ├── db/         # SQLite 操作模块
│   │   ├── commands/   # Tauri Commands
│   │   └── window/     # 窗口管理
│   ├── capabilities/   # 权限配置
│   ├── Cargo.toml
│   └── tauri.conf.json
├── src/                # React 前端
│   ├── components/     # UI 组件
│   │   ├── desktop/    # 桌面行动面板
│   │   ├── main/       # 主界面
│   │   ├── task/       # 任务组件
│   │   └── ui/         # 通用 UI
│   ├── stores/         # Zustand 状态管理
│   ├── themes/         # 主题配置
│   ├── types/          # TypeScript 类型
│   ├── utils/          # 工具函数
│   ├── App.tsx
│   └── main.tsx
├── tests/              # 前端测试
├── AGENT.md            # AI 协作规范
├── PLAN.md             # 开发计划
├── UI_DESIGN.md        # UI 设计规范
└── 详细设计文档.md
```

## 相关文档

- [详细设计文档](./详细设计文档.md)
- [UI 设计规范](./UI_DESIGN.md)
- [开发计划](./PLAN.md)
- [AI 协作规范](./AGENT.md)
