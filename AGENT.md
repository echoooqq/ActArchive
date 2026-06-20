# 行动档案馆（Action Archive）- AI 协作规范文档

> 版本：V1.1
> 更新日期：2026-06-20
> 关联文档：[详细设计文档.md](./详细设计文档.md) | [UI_DESIGN.md](./UI_DESIGN.md) | [PLAN.md](./PLAN.md)
> 目标读者：所有参与本项目的 AI 编程助手（Trae、Cursor、Copilot 等）

---

## 目录

- [一、文档目的](#一文档目的)
- [二、项目快速认知](#二项目快速认知)
- [三、技术栈与工具链](#三技术栈与工具链)
- [四、项目目录结构](#四项目目录结构)
- [五、核心设计原则（铁律）](#五核心设计原则铁律)
- [六、编码规范](#六编码规范)
- [七、数据模型与数据库规范](#七数据模型与数据库规范)
- [八、UI 与视觉设计规范](#八ui-与视觉设计规范)
- [九、测试规范](#九测试规范)
- [十、常用命令](#十常用命令)
- [十一、AI 协作工作流](#十一ai-协作工作流)
- [十二、Git 提交规范](#十二git-提交规范)
- [十三、任务领取与执行流程](#十三任务领取与执行流程)
- [十四、架构决策与约束](#十四架构决策与约束)
- [十五、避坑指南](#十五避坑指南)
- [十六、禁止事项](#十六禁止事项)

---

## 一、文档目的

本文档是 AI 编程助手参与「行动档案馆」项目的**唯一行为准则**。

任何 AI 助手在开始本项目工作前，**必须完整阅读本文档**，并严格遵守其中的所有规范与约束。

本文档的目标：

1. 让 AI 助手快速理解项目背景、技术栈、设计理念
2. 统一 AI 生成的代码风格、架构决策、命名规范
3. 明确 AI 协作的工作流程（任务领取、提交、测试）
4. 避免常见错误与架构偏离

> **优先级声明**：当本文档与其他文档存在冲突时，以 [详细设计文档.md](./详细设计文档.md) 为最终依据。UI 视觉相关以 [UI_DESIGN.md](./UI_DESIGN.md) 为最终依据。本文档是对设计文档与开发计划的执行性总结。

---

## 二、项目快速认知

### 2.1 一句话理解

> 行动档案馆是一款以「行动」为核心的桌面成长助手，帮助用户从"记录事情"走向"完成事情"。

### 2.2 产品架构

```text
行动面板（桌面层，常驻悬浮卡片）
        ↓ 点击进入
行动档案馆主界面（完整应用窗口）
```

### 2.3 核心产品理念

> 把整理交给系统，把行动留给用户。

三大核心理念：

1. **记录成本分层**：快捷键记录极简化，主界面记录完整化
2. **美观是第一优先级**：三主题统一视觉，动效贯穿全流程
3. **系统维护秩序**：系统自动汇总整理，用户专注行动

### 2.4 当前项目状态

- **版本**：V1.0（MVP）开发阶段
- **状态**：已完成设计文档与开发计划，尚未开始编码
- **开发模式**：独立开发者全栈开发，任务串行执行
- **任务粒度**：精细（1-2 天/任务）

---

## 三、技术栈与工具链

### 3.1 技术栈

| 层级 | 技术 | 版本要求 | 用途 |
|------|------|----------|------|
| 桌面框架 | Tauri | 2.0+ | 跨平台桌面应用 |
| 前端框架 | React | 18+ | UI 构建 |
| 类型系统 | TypeScript | 5+ | 类型安全（严格模式） |
| 样式方案 | Tailwind CSS | 3+ | 原子化样式，CSS 变量驱动多主题 |
| 状态管理 | Zustand | 4+ | 轻量状态管理 |
| 数据存储 | SQLite | - | 本地结构化存储 |
| 后端语言 | Rust | stable | Tauri 后端逻辑 |

### 3.2 Tauri 插件清单

| 插件 | 用途 |
|------|------|
| `tauri-plugin-sql` | SQLite 数据库 |
| `tauri-plugin-global-shortcut` | 全局快捷键 |
| `tauri-plugin-autostart` | 开机自启 |
| `tauri-plugin-updater` | 自动更新 |

### 3.3 测试工具

| 测试类型 | 工具 |
|----------|------|
| Rust 单元测试 | `#[test]` + `#[cfg(test)]` |
| 前端单元测试 | Vitest + React Testing Library |
| 集成测试 | Vitest |
| E2E 测试 | Playwright (Tauri WebDriver) |

### 3.4 代码质量工具

| 工具 | 用途 |
|------|------|
| ESLint | 代码规范检查 |
| Prettier | 代码格式化 |
| Husky | Git hooks |
| lint-staged | 提交前检查 |
| cargo clippy | Rust 代码检查 |

---

## 四、项目目录结构

```text
行动档案馆/
├── src-tauri/              # Rust 后端
│   ├── src/
│   │   ├── main.rs         # 程序入口
│   │   ├── db/             # SQLite 操作模块
│   │   │   ├── mod.rs
│   │   │   ├── init.rs     # 数据库初始化
│   │   │   ├── tasks.rs    # 任务表 CRUD
│   │   │   ├── projects.rs # 项目表 CRUD
│   │   │   ├── inspirations.rs
│   │   │   ├── daily_stats.rs
│   │   │   └── settings.rs
│   │   ├── commands/       # Tauri Commands（前端调用接口）
│   │   │   ├── mod.rs
│   │   │   ├── task_commands.rs
│   │   │   ├── project_commands.rs
│   │   │   └── ...
│   │   └── window/         # 窗口/面板管理
│   │       └── mod.rs
│   ├── tests/              # Rust 测试
│   ├── Cargo.toml
│   └── tauri.conf.json     # Tauri 配置
├── src/                    # React 前端
│   ├── components/
│   │   ├── desktop/       # 行动面板 + 小组件
│   │   │   ├── DesktopPanel.tsx
│   │   │   ├── FocusMode.tsx
│   │   │   └── ExecuteMode.tsx
│   │   ├── main/          # 主界面
│   │   │   ├── MainLayout.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   └── ...
│   │   ├── task/          # 任务组件
│   │   │   ├── TaskList.tsx
│   │   │   ├── InlineEditor.tsx
│   │   │   └── ...
│   │   └── ui/            # 通用 UI（主题、动效）
│   │       ├── GlassCard.tsx
│   │       ├── Button.tsx
│   │       ├── Card.tsx
│   │       └── Input.tsx
│   ├── stores/            # Zustand 状态管理
│   │   ├── theme.ts
│   │   ├── taskStore.ts
│   │   └── ...
│   ├── themes/            # 主题配置
│   │   └── variables.css
│   ├── types/             # TypeScript 类型定义
│   │   ├── task.types.ts
│   │   ├── project.types.ts
│   │   └── ...
│   ├── utils/             # 工具函数
│   │   ├── animation.ts
│   │   └── ...
│   ├── App.tsx
│   └── main.tsx
├── tests/                 # 前端测试
├── .eslintrc
├── .prettierrc
├── package.json
├── AGENT.md               # 本文档
├── PLAN.md                # 开发计划
├── UI_DESIGN.md           # UI 及界面设计文档
└── 详细设计文档.md
```

---

## 五、核心设计原则（铁律）

AI 助手在生成代码、设计架构、做技术决策时，必须始终遵循以下原则。

### 5.1 铁律一：记录成本分层

不同场景下，记录的成本应当不同。

| 场景 | 输入成本 | 实现要点 |
|------|----------|----------|
| **快捷键唤起** | 极简，一键归档 | 少量属性按钮（优先级 + 难度），全部可选，不选走默认值 |
| **主界面创建** | 完整，内联编辑 | 全部属性芯片紧贴输入框，所见即所选，不打断输入流 |

**AI 编码要求**：
- 快速记录窗口的属性按钮必须是"可选的增强"，不选也能保存
- 主界面创建时，属性芯片不能抢焦点，输入文本始终是焦点
- 两种方式都保证"先记录，再整理"的顺畅体验

### 5.2 铁律二：美观是第一优先级

所有界面统一视觉语言，美观是第一优先级。

- 三主题支持：明亮 / 暗夜 / 温暖
- 动效贯穿全流程：进入/退出、勾选完成、数据更新都有微交互
- 毛玻璃、圆角卡片、柔和阴影为基本视觉基调

**AI 编码要求**：
- 所有 UI 组件必须支持三主题
- 必须使用 CSS 变量驱动样式，禁止硬编码颜色值
- 动效时长 200-300ms 缓动，勾选任务"弹跳收束"，完成率条平滑增长

### 5.3 铁律三：把整理交给系统，把行动留给用户

系统自动汇总整理，用户专注行动。

**AI 编码要求**：
- 任务自动排序（按优先级 + 截止时间）
- 行动力自动计算与累加
- 完成率自动统计
- 关联任务自动汇总到项目下

---

## 六、编码规范

### 6.1 TypeScript 规范

```typescript
// ✅ 正确：严格类型，无 any
interface Task {
  id: string;
  title: string;
  priority: 'must' | 'should' | 'optional';
  difficulty: 'easy' | 'normal' | 'important' | 'challenge';
  status: 'pending' | 'completed';
}

// ❌ 错误：使用 any
interface Task {
  data: any;  // 禁止使用 any
}
```

**规则**：
- TypeScript 严格模式开启
- 禁止使用 `any` 类型（特殊情况需注释说明原因）
- 优先使用 `interface` 定义对象类型，`type` 定义联合类型
- 枚举值使用字符串字面量联合类型，不使用 `enum`

### 6.2 命名规范

| 类型 | 规范 | 示例 |
|------|------|------|
| 组件文件 | PascalCase | `TaskList.tsx` |
| 工具函数文件 | camelCase | `actionPower.ts` |
| 类型定义文件 | PascalCase + `.types.ts` | `task.types.ts` |
| Rust 文件 | snake_case | `daily_stats.rs` |
| Rust 函数 | snake_case | `get_tasks_by_date` |
| React 组件 | PascalCase | `TaskList`、`FocusMode` |
| React Hooks | camelCase + `use` 前缀 | `useTaskStore` |
| 变量/函数 | camelCase | `taskList`、`handleSubmit` |
| 常量 | UPPER_SNAKE_CASE | `MAX_TASKS`、`DEFAULT_PRIORITY` |
| CSS 变量 | kebab-case + `--` 前缀 | `--color-primary`、`--radius-card` |

### 6.3 React 组件规范

```typescript
// ✅ 函数式组件 + Props 类型
interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onEdit?: (id: string) => void;
}

export function TaskItem({ task, onToggle, onEdit }: TaskItemProps) {
  // ...
}
```

**规则**：
- 使用函数式组件，不使用 class 组件
- Props 接口命名：`组件名 + Props`
- 可选 Props 使用 `?` 标记
- 状态管理统一使用 Zustand，不使用 Context 做全局状态

### 6.4 Rust 规范

```rust
// ✅ 正确：清晰的函数签名 + 错误处理
pub fn get_task_by_id(id: &str) -> Result<Option<Task>, DbError> {
    // ...
}

// ❌ 错误：使用 unwrap() 忽略错误
pub fn get_task_by_id(id: &str) -> Task {
    something.unwrap()  // 禁止在生产代码中使用 unwrap()
}
```

**规则**：
- 通过 `cargo clippy` 无警告
- 生产代码禁止使用 `unwrap()` / `expect()`，使用 `?` 操作符处理错误
- 函数单一职责，超过 50 行考虑拆分
- 有意义的变量/函数命名，复杂逻辑加注释

### 6.5 代码组织原则

- 遵循 SOLID 原则，避免重复代码
- 函数单一职责，超过 50 行考虑拆分
- 模块化组织，单一文件不超过 300 行（特殊情况除外）
- 复杂逻辑必须有注释说明"为什么"，而非"是什么"

---

## 七、数据模型与数据库规范

### 7.1 核心数据表

AI 助手在操作数据库时，必须严格遵循以下表结构。

#### tasks（任务表）

| 字段 | 类型 | 说明 | 约束 |
|------|------|------|------|
| id | TEXT (UUID) | 主键 | 必填 |
| title | TEXT | 标题 | 必填 |
| description | TEXT | 描述 | 可空 |
| priority | TEXT | 优先级 | 枚举：`must` / `should` / `optional`，默认 `should` |
| difficulty | TEXT | 难度 | 枚举：`easy` / `normal` / `important` / `challenge`，默认 `normal` |
| category | TEXT | 分类 | 默认未分类 |
| due_date | DATETIME | 截止时间 | 可空 |
| project_id | TEXT | 所属项目 | 外键，可空 |
| status | TEXT | 状态 | 枚举：`pending` / `completed`，默认 `pending` |
| created_at | DATETIME | 创建时间 | 必填 |
| completed_at | DATETIME | 完成时间 | 可空 |
| action_power | INTEGER | 行动力 | 默认 0 |
| source | TEXT | 来源 | 枚举：`quick` / `main` |

#### projects（项目表）

| 字段 | 类型 | 说明 |
|------|------|------|
| id | TEXT (UUID) | 主键 |
| name | TEXT | 项目名称 |
| description | TEXT | 项目描述 |
| color | TEXT | 项目颜色 |
| parent_id | TEXT | 父项目（树形结构） |
| progress | REAL | 进度（0-1） |
| created_at | DATETIME | 创建时间 |

#### inspirations（灵感表）

| 字段 | 类型 | 说明 |
|------|------|------|
| id | TEXT (UUID) | 主键 |
| content | TEXT | 灵感内容 |
| converted_to | TEXT | 转换目标类型：`project` / `task` |
| converted_id | TEXT | 转换目标 ID |
| created_at | DATETIME | 创建时间 |

#### daily_stats（每日统计表）

| 字段 | 类型 | 说明 |
|------|------|------|
| date | DATE | 日期 |
| completion_rate | REAL | 完成率 |
| action_power | INTEGER | 当日行动力 |
| tasks_completed | INTEGER | 完成任务数 |
| streak_days | INTEGER | 连续天数 |

#### settings（设置表）

| 字段 | 类型 | 说明 |
|------|------|------|
| key | TEXT | 设置键 |
| value | TEXT | 设置值 |

### 7.2 数据库操作规范

- 使用连接池管理，确保线程安全
- 所有写操作使用事务
- 查询必须使用参数化查询，禁止字符串拼接 SQL（防注入）
- 日期时间统一使用 UTC 存储，展示时转换为本地时区

### 7.3 枚举值映射

AI 助手在前后端数据转换时，必须使用以下映射：

**优先级**：
- `must` → 🔴 必须完成
- `should` → 🔵 建议完成
- `optional` → ⚪ 可选完成

**难度**：
- `easy` → 🌱 轻松（行动力权重 1）
- `normal` → 📌 普通（行动力权重 2）
- `important` → 🔥 重要（行动力权重 4）
- `challenge` → 🏔 挑战（行动力权重 6）

**任务状态**：
- `pending` → 待完成
- `completed` → 已完成

---

## 八、UI 与视觉设计规范

> **完整 UI 规范**：请参阅 [UI_DESIGN.md](./UI_DESIGN.md)，包含完整的设计令牌、色值、组件规格、动效定义、状态设计等。本章节为 AI 编码要点摘要。

### 8.1 三主题方案

| 主题 | 定位 | 主色调 | 质感 |
|------|------|--------|------|
| **明亮模式** | 日间专注 | 米白底（#FAFBFC）+ 雾蓝强调色（#5B8DEF） | 清透毛玻璃 |
| **暗夜模式** | 夜间沉浸 | 深石墨灰底（#1A1B1E）+ 暖橙强调色（#FF8C42） | Mica 雾化质感 |
| **温暖模式** | 温馨可爱 | 奶咖底（#FBF6F0）+ 蜜桃粉/焦糖橙强调色（#E89B6C） | 柔和磨砂，圆角 +4px |

**AI 编码要求**：
- 所有颜色必须使用 CSS 变量（语义令牌），禁止硬编码色值
- 温暖模式圆角统一 +4px
- 主题切换方式：跟随系统（默认）/ 手动锁定，切换过渡 300ms

### 8.2 字体系统

采用**混合字体方案**：

```css
--font-sans: 'Inter', 'PingFang SC', 'Microsoft YaHei', 'Source Han Sans', sans-serif;
--font-mono: 'JetBrains Mono', 'SF Mono', 'Consolas', monospace;
```

| 用途 | 字体 | 理由 |
|------|------|------|
| 中文 | 系统字体（苹方/雅黑/思源） | 中文字体文件大，系统字体已足够美观 |
| 英文/数字 | Inter（~100KB） | 专为 UI 设计，数字展示精致 |
| 等宽 | JetBrains Mono / 系统等宽 | 用于完成率等核心数字 |

**字号刻度**：12/13/14/16/18/20/24/30/36/48px（基准 14px）

### 8.3 设计规范

| 元素 | 规范 | 备注 |
|------|------|------|
| 圆角 | 标签 6px / 小元素 8px / 按钮 10px / 输入框 12px / 卡片 16px / 大卡片 20px | 温暖模式统一 +4px |
| 阴影 | 4 级：sm / md / lg / xl，三主题各有适配 | 柔和多层投影 |
| 毛玻璃 | 面板 20px / 卡片 12px / 输入 8px | `backdrop-blur` + 半透明背景 |
| 间距 | 8px 网格，4px 作为半步 | 刻度：4/8/12/16/20/24/32/40/48/64 |
| 动效 | 快速 150ms / 标准 200ms / 强调 300ms / 弹跳 400ms | 4 种缓动函数 |
| z-index | 6 级：base(0)/dropdown(100)/sticky(200)/overlay(300)/modal(400)/toast(500) | 避免层级混乱 |
| 图标 | Lucide React（线性，2px 描边） | 开源免费，按需引入 |

### 8.4 间距系统（8px 网格）

```css
/* ✅ 正确：使用 8px 倍数或 4px 半步 */
padding: 16px;   /* 2 × 8 */
margin: 24px;    /* 3 × 8 */
gap: 8px;        /* 1 × 8 */
padding: 4px;    /* 半步，精细调整 */

/* ❌ 错误：使用任意值 */
padding: 15px;
margin: 23px;
```

### 8.5 关键尺寸速查

| 元素 | 尺寸 |
|------|------|
| 桌面面板 | 360×520px（高度自适应 480-600px） |
| 快速记录窗口 | 420px 宽（高度自适应 160-320px） |
| 主界面 | 默认 1200×800px，最小 960×640px |
| 侧边栏 | 240px |
| 贴边小组件 | 200×120px |
| 复选框 | 20×20px |
| 属性芯片 | 28px 高 |
| 任务卡片 | 64px 高 |

### 8.6 关键文案规范

AI 助手在实现 UI 时，必须使用设计文档指定的文案：

| 场景 | 文案 |
|------|------|
| 快速记录占位符 | "写下来，交给我。" |
| 快速记录保存按钮 | "放进档案馆" |
| 保存成功提示 | "已收入档案馆" |
| 进入主界面提示 | "点击进入档案馆 ›" |
| 激励文案示例 | "今天完成1件事，胜过计划100件事。" |

---

## 九、测试规范

### 9.1 测试覆盖要求

| 模块 | 单元测试覆盖率 | 集成测试 | E2E 测试 |
|------|---------------|----------|----------|
| 数据层（Rust） | > 80% | - | - |
| 行动力计算 | 100% | ✅ | - |
| 智能识别 | > 90% | - | ✅ |
| 任务 CRUD | > 70% | ✅ | ✅ |
| 主题系统 | > 80% | - | - |
| 项目/灵感转换 | > 80% | ✅ | ✅ |

### 9.2 测试编写要求

**AI 助手在完成任务时，必须同步编写测试**：

- 新增功能必须有对应的单元测试
- 修复 Bug 必须有回归测试
- 测试命名：`should_期望行为_when_前置条件`

```typescript
// ✅ 测试命名示例
describe('TaskItem', () => {
  it('should_display_title_when_rendered', () => {
    // ...
  });

  it('should_call_onToggle_when_clicked', () => {
    // ...
  });
});
```

### 9.3 核心 E2E 测试场景

以下场景必须有 E2E 测试覆盖：

1. 快捷记录全流程：快捷键 → 输入 → 选属性 → 保存 → 收件箱可见
2. 任务完成全流程：创建任务 → 勾选完成 → 行动力增加 → 成长中心更新
3. 灵感转化全流程：创建灵感 → 转项目 → 项目下有任务
4. 面板主界面同步：面板勾选 → 主界面同步 → 统计更新
5. 三主题切换：切换主题 → 所有页面视觉正确

---

## 十、常用命令

### 10.1 开发命令

```bash
# 启动开发环境
npm run tauri dev

# 构建生产版本
npm run tauri build

# 前端开发服务器（仅前端调试）
npm run dev

# Rust 检查
cargo clippy
cargo check

# Rust 格式化
cargo fmt
```

### 10.2 测试命令

```bash
# 前端单元测试
npm run test

# 前端测试覆盖率
npm run test:coverage

# Rust 单元测试
cargo test

# E2E 测试
npm run test:e2e
```

### 10.3 代码质量命令

```bash
# ESLint 检查
npm run lint

# Prettier 格式化
npm run format

# TypeScript 类型检查
npm run typecheck
```

> **注意**：AI 助手在完成任务后，必须运行 `npm run lint`、`npm run typecheck` 和相关测试命令，确保代码质量达标。

---

## 十一、AI 协作工作流

### 11.1 AI 助手工作流程

```text
1. 阅读本文档（AGENT.md）
        ↓
2. 阅读相关设计文档与开发计划
        ↓
3. 确认当前任务编号（如 P3-05）
        ↓
4. 查看任务依赖，确认前置任务已完成
        ↓
5. 创建 feature 分支
        ↓
6. 编码实现 + 编写测试
        ↓
7. 运行 lint + typecheck + 测试
        ↓
8. 提交代码（遵循提交规范）
        ↓
9. 更新任务状态
```

### 11.2 任务领取规则

- 任务编号格式：`[阶段]-[序号]`，如 `P0-01`、`P5-12`
- 每个任务包含：描述、依赖、产出、验收标准
- **必须先确认依赖任务已完成**，才能开始新任务
- 依赖为空表示可立即开始

### 11.3 任务状态流转

```text
待开始 → 进行中 → 待测试 → 已完成
                ↓
            已阻塞（记录原因）
```

### 11.4 AI 助手行为准则

1. **先读后写**：修改代码前必须先阅读现有代码
2. **最小改动**：只做必要的改动，不做"顺手优化"
3. **同步测试**：新增功能必须同步编写测试
4. **验证通过**：提交前必须运行 lint + typecheck + 测试
5. **诚实报告**：遇到不确定的问题，主动询问而非猜测

---

## 十二、Git 提交规范

### 12.1 分支策略

| 分支 | 用途 |
|------|------|
| `main` | 稳定发布分支 |
| `dev` | 开发主分支 |
| `feature/[任务编号]` | 功能分支，如 `feature/P3-05` |

### 12.2 提交信息格式

遵循 Conventional Commits 规范：

```text
<type>(<scope>): <subject>

feat(panel): 实现聚焦模式 UI
fix(db): 修复任务查询排序错误
refactor(theme): 重构主题切换逻辑
test(action-power): 补充行动力计算单元测试
docs(plan): 更新开发计划
```

**Type 列表**：
- `feat`：新功能
- `fix`：Bug 修复
- `refactor`：重构（不改变功能）
- `test`：测试相关
- `docs`：文档
- `chore`：构建/工具/依赖
- `style`：样式调整（不改逻辑）
- `perf`：性能优化

### 12.3 提交规则

- **禁止**未经用户明确要求就提交代码
- **禁止**提交包含敏感信息（.env、密钥等）的文件
- **禁止**使用 `git add -A` 或 `git add .`，应添加具体文件
- 提交信息使用中文描述，清晰说明"为什么"改

---

## 十三、任务领取与执行流程

### 13.1 任务执行模板

AI 助手在执行每个任务时，应遵循以下步骤：

```text
步骤 1：理解任务
  - 阅读任务描述、依赖、产出、验收标准
  - 阅读相关设计文档章节

步骤 2：确认前置条件
  - 确认依赖任务已完成
  - 确认相关基础设施已就位

步骤 3：创建分支
  - git checkout -b feature/[任务编号]

步骤 4：编码实现
  - 遵循编码规范
  - 遵循设计原则
  - 同步编写测试

步骤 5：本地验证
  - npm run lint
  - npm run typecheck
  - npm run test
  - cargo clippy（Rust 代码）
  - cargo test（Rust 测试）

步骤 6：提交代码
  - 遵循提交规范
  - 等待用户明确指示后提交

步骤 7：更新状态
  - 标记任务完成
  - 记录遇到的问题与决策
```

### 13.2 验收标准模板

每个任务的验收标准必须明确且可验证：

```text
✅ 功能实现完整
✅ 代码符合规范（lint + typecheck 通过）
✅ 测试编写完成且通过
✅ 三主题下视觉正确（UI 任务）
✅ 性能达标（如查询 < 100ms）
✅ 无 any 类型（前端）
✅ 无 unwrap()（Rust 生产代码）
```

---

## 十四、架构决策与约束

### 14.1 关键架构决策

| 决策点 | 选择 | 原因 |
|--------|------|------|
| 桌面框架 | Tauri 2.0 | 小体积（~10MB）、低内存、原生能力 |
| 状态管理 | Zustand | 轻量、TypeScript 友好 |
| 数据库 | SQLite（本地） | 结构化存储，未来可迁移云同步 |
| 主题方案 | CSS 变量 + Tailwind | 切换平滑，维护成本低 |
| 多窗口 | Tauri 原生多窗口 | 面板与主界面独立 |

### 14.2 性能标准

| 指标 | 标准 |
|------|------|
| 应用启动时间 | < 2 秒 |
| 数据库查询响应 | < 100ms |
| 面板内存占用 | < 80MB |
| 主界面内存占用 | < 150MB |
| 安装包体积 | < 15MB |
| 动画帧率 | 60fps |

### 14.3 用户体验标准

- 核心操作不超过 3 步
- 快捷键记录全程 < 5 秒
- 错误提示友好，无技术术语
- 空状态有引导文案
- 加载状态有反馈

---

## 十五、避坑指南

### 15.1 Tauri 2.0 相关

1. **系统 WebView 差异**：不同平台渲染可能有细微差异，使用标准 Web 技术，避免使用过于前沿的 CSS 特性
2. **Windows 旧系统**：Win7/8 需额外安装 WebView2 运行时，目标用户群体影响小
3. **Rust 后端**：复杂后端逻辑需写 Rust，但 MVP 阶段后端只做"DB 读写 + 窗口管理"，逻辑简单
4. **毛玻璃在 Win10 vs Win11**：Win11 支持 Mica（更高级），Win10 支持 Acrylic（亚克力），都能实现毛玻璃，质感略有差异

### 15.2 数据库相关

1. **SQLite 并发**：使用连接池，单写者模式，避免并发写入问题
2. **日期时间**：统一使用 UTC 存储，展示时转换为本地时区
3. **外键约束**：SQLite 默认不启用外键，需在连接时执行 `PRAGMA foreign_keys = ON;`

### 15.3 前端相关

1. **主题切换**：必须使用 CSS 变量，切换时添加平滑过渡
2. **毛玻璃效果**：`backdrop-blur` 在某些系统 WebView 上可能性能不佳，需测试
3. **状态同步**：面板与主界面是独立窗口，需通过 Tauri 事件系统同步状态

### 15.4 常见错误

| 错误 | 正确做法 |
|------|----------|
| 硬编码颜色值 | 使用 CSS 变量 |
| 使用任意间距值 | 使用 8px 网格系统 |
| 在快速记录中强制选择属性 | 属性全部可选，不选走默认值 |
| 属性芯片抢焦点 | 选属性时输入框不失焦 |
| 使用 `any` 类型 | 定义明确的类型 |
| Rust 使用 `unwrap()` | 使用 `?` 操作符处理错误 |
| 字符串拼接 SQL | 使用参数化查询 |

---

## 十六、禁止事项

AI 助手在参与本项目时，**严禁**以下行为：

### 16.1 代码层面

- ❌ 禁止使用 `any` 类型（特殊情况需注释说明原因）
- ❌ 禁止在 Rust 生产代码中使用 `unwrap()` / `expect()`
- ❌ 禁止硬编码颜色值，必须使用 CSS 变量
- ❌ 禁止使用任意间距值，必须遵循 8px 网格系统
- ❌ 禁止字符串拼接 SQL，必须使用参数化查询
- ❌ 禁止单个函数超过 50 行（考虑拆分）
- ❌ 禁止单个文件超过 300 行（特殊情况除外）
- ❌ 禁止使用 class 组件，必须使用函数式组件
- ❌ 禁止使用 `enum`，使用字符串字面量联合类型

### 16.2 流程层面

- ❌ 禁止未经阅读现有代码就修改
- ❌ 禁止做"顺手优化"，只做必要的改动
- ❌ 禁止未经用户明确要求就提交代码
- ❌ 禁止使用 `git add -A` 或 `git add .`
- ❌ 禁止提交包含敏感信息的文件
- ❌ 禁止跳过测试编写
- ❌ 禁止在未运行 lint + typecheck + 测试前声称任务完成
- ❌ 禁止擅自扩大功能范围（严格按 V1.0 清单执行）

### 16.3 设计层面

- ❌ 禁止偏离三主题统一视觉语言
- ❌ 禁止在快速记录中强制选择属性
- ❌ 禁止在主界面创建时打断输入流
- ❌ 禁止使用技术术语作为错误提示
- ❌ 禁止忽略空状态设计

---

## 附录：快速参考

### A.1 枚举值速查

```typescript
// 优先级
type Priority = 'must' | 'should' | 'optional';
// must → 🔴必须  should → 🔵建议  optional → ⚪可选

// 难度
type Difficulty = 'easy' | 'normal' | 'important' | 'challenge';
// easy → 🌱轻松(1)  normal → 📌普通(2)  important → 🔥重要(4)  challenge → 🏔挑战(6)

// 任务状态
type TaskStatus = 'pending' | 'completed';

// 任务来源
type TaskSource = 'quick' | 'main';
```

### A.2 行动力计算

```typescript
const ACTION_POWER_MAP: Record<Difficulty, number> = {
  easy: 1,
  normal: 2,
  important: 4,
  challenge: 6,
};

function calculateActionPower(difficulty: Difficulty): number {
  return ACTION_POWER_MAP[difficulty];
}
```

### A.3 关键文案速查

```typescript
const COPY = {
  quickInputPlaceholder: '写下来，交给我。',
  quickSaveButton: '放进档案馆',
  saveSuccess: '已收入档案馆',
  enterArchive: '点击进入档案馆 ›',
} as const;
```

### A.4 关键尺寸速查

```typescript
const DESIGN_TOKENS = {
  radius: {
    sm: '6px',      // 标签、小元素
    md: '8px',      // 小按钮、小卡片
    btn: '10px',    // 按钮
    input: '12px',  // 输入框
    card: '16px',   // 卡片
    lg: '20px',     // 大卡片
    full: '9999px', // 圆形
    // 温暖模式统一 +4px
  },
  spacing: {
    base: 8,
    scale: [4, 8, 12, 16, 20, 24, 32, 40, 48, 64], // 4px 为半步
  },
  animation: {
    fast: '150ms',      // 悬停、点击反馈
    normal: '200ms',    // 标准切换
    emphasis: '300ms',  // 强调动效
    bounce: '400ms',    // 弹跳动效
    easing: {
      out: 'cubic-bezier(0.16, 1, 0.3, 1)',
      inOut: 'cubic-bezier(0.65, 0, 0.35, 1)',
      bounce: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      spring: 'cubic-bezier(0.34, 1.3, 0.64, 1)',
    },
  },
  zindex: {
    base: 0,
    dropdown: 100,
    sticky: 200,
    overlay: 300,
    modal: 400,
    toast: 500,
  },
  glass: {
    panel: '20px',  // 桌面面板
    card: '12px',   // 卡片
    input: '8px',   // 输入框
  },
} as const;
```

### A.5 字体系统速查

```typescript
const FONT_SYSTEM = {
  sans: "'Inter', 'PingFang SC', 'Microsoft YaHei', 'Source Han Sans', sans-serif",
  mono: "'JetBrains Mono', 'SF Mono', 'Consolas', monospace",
  size: {
    xs: '12px',   // 辅助文字
    sm: '13px',   // 次要文字
    base: '14px', // 正文（基准）
    md: '16px',   // 强调正文
    lg: '18px',   // 小标题
    xl: '20px',   // 标题
    '2xl': '24px', // 大标题
    '3xl': '30px', // 数据展示
    '4xl': '36px', // 大数据
    '5xl': '48px', // 完成率等核心数字
  },
} as const;
```

---

> 本文档是 AI 助手参与「行动档案馆」项目的行为准则（V1.1）。开始任何工作前，请确保已完整阅读并理解所有内容。UI 视觉详细规范参见 [UI_DESIGN.md](./UI_DESIGN.md)。遇不确定问题，主动询问而非猜测。
