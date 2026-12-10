---
name: gemini-m3-tailwind
description: >
  将 Google Gemini 的 Material Design 3 (M3) 前端视觉风格与核心交互组件，
  使用纯 HTML + Tailwind CSS + 原生 JavaScript 像素级复刻的实战指南。
  当用户要求复刻 Gemini 界面、将 M3 Design Tokens（--md-sys-color-* / --bard-color-*）
  落地为纯 Tailwind 原子类、或构建支持浅色默认与深色切换的 M3 AI 对话工作台与组件库时使用本技能。
---

# Google Gemini · Material Design 3 (Tailwind CSS) 复刻技能

本技能沉淀了一套经过实机浏览器视觉验证的完整方法论：如何在**不引入 Angular Material / `@material/web` 等任何重型组件库**的前提下，仅用 **纯 HTML + Tailwind CSS + 原生 JS** 高保真还原 Google Gemini 的 Material Design 3 (M3) 风格、色调层级、动态态层与全套对话交互。

## 核心设计铁律（必须遵守）

1. **色调表面层级（Tonal Surface）替代重阴影**
   - 严禁滥用 `shadow-md` / `shadow-lg`。页面深度通过五阶表面色表达：`surface` → `surface-container-low` → `surface-container` → `surface-container-high` → `surface-container-highest`。
   - 仅在浮动菜单（Popover Menu）使用极克制的 `ring-1 ring-outline-variant/50` 与微弱 Level 2 投影。
2. **RGB 通道双写，确保 M3 动态态层透明度生效**
   - M3 交互态层规定 Hover 为 `on-surface 8%`、Active/Pressed 为 `on-surface 12%`。
   - **关键陷阱**：Tailwind v3 直接写 `bg-[var(--hex-color)]/[0.08]` 会导致透明度失效。必须在 `:root` / `.dark` 中双写 Hex 变量与 RGB 通道变量（如 `--md-sys-color-on-surface-rgb: 31 31 31;`），并在 `tailwind.config` 中映射为 `rgb(var(--...)/ <alpha-value>)`，再使用 `hover:bg-on-surface/[0.08] active:bg-on-surface/[0.12]`。
3. **默认主题必须对齐抓取基准（默认浅色，手动切深色）**
   - 当复刻浅色版 Gemini（画布 `#faf9f9`、侧栏 `#f0f4f9`）时，**严禁**在初始化脚本里用 `window.matchMedia('(prefers-color-scheme: dark)').matches` 自动切暗色——否则在开启系统深色模式的设备上首屏会直接变暗。
   - 正确策略：默认浅色，仅当 `localStorage` 中显式保存了 `'dark'` 时才给 `<html>` 添加 `.dark`。
4. **严格保留 M3 几何形状与缓动曲线**
   - 按钮、导航项、模型芯片、附件标签统一 `rounded-full`（胶囊圆角）。
   - 底部悬浮输入栏（Composer）使用 `rounded-[28px]`，卡片与弹出菜单使用 `rounded-3xl` / `rounded-2xl`。
   - 全局动效优先采用 M3 Emphasized 曲线：`cubic-bezier(0.2, 0, 0, 1)`。
5. **图标统一使用 Google Material Symbols Outlined**
   - 通过 Google Fonts CDN 引入 `Material Symbols Outlined`，用 `font-variation-settings: "FILL" 1` 切换激活/选中填充态（如点赞后的 `thumb_up`）。
6. **全局 SVG `<defs>` 独立置顶，避免隐藏容器破坏渐变**
   - Gemini 四角星渐变 `<linearGradient id="geminiSparkGrad">` 必须放在 `<body>` 顶层永不 `display: none` 的 `<svg width="0" height="0" class="pointer-events-none absolute">` 中；切勿放在会被隐藏的零状态欢迎面板内，否则切到对话流后星标头像会全部透明消失。

---

## 标准 5 步复刻工作流

### 第 1 步：沉淀 Design Tokens（`tokens.css`）
- 在 `:root`（浅色）与 `.dark`（深色）中定义完整的 `--md-sys-color-*`、`--md-sys-color-*-rgb`、`--bard-color-*`、`--bard-color-code-*` 与 `--bard-color-fact-check-*` 变量。
- 定义极细滚动条、`.material-symbols-outlined` 变体样式、`.gemini-greeting-gradient` 渐变文字、`.tok-*` 语法高亮类与侧边栏折叠规则。
- 详细色值表与 Tailwind 配置模板见 [tokens-and-tailwind.md](references/tokens-and-tailwind.md)。

### 第 2 步：构建语义 Tailwind 骨架与双视图（`index.html`）
按 Google Gemini 宏观布局拆分 4 大区域，外加 1 个可切换的组件规范视图：
1. **左侧可折叠导航栏（`<aside id="sidebar">`）**：桌面端 `w-[280px]` ↔ `w-[72px]` 平滑切换，移动端侧滑抽屉 + 半透明遮罩；内置搜索框、「发起新对话」Tonal 胶囊按钮、Gems 专家模式列表、最近对话（支持置顶与删除）、底部「M3 组件库」与「设置与帮助」弹出菜单。
2. **顶部应用栏（`<header>`）**：模型下拉切换器（如 `2.5 Flash` / `2.5 Pro` / `Deep Research`）、当前激活 Gem 徽章、右侧「对话 / M3 组件库」分段胶囊、临时对话按钮、浅色/深色快捷切换按钮、Gemini 渐变环账号头像。
3. **主对话区（`<main id="chatView">`）**：
   - **零状态欢迎页**：四角星图标 + 渐变问候语 + 2×2 M3 快捷提示词卡片。
   - **多轮对话流**：右对齐 `rounded-[24px] rounded-tr-[6px]` 用户气泡 + 左对齐 Gemini 回复（含可折叠 Thinking Process 思路块、Markdown 排版、行内代码芯片、带语言顶栏与一键复制的高亮代码块、事实核查徽章、底部操作栏）。
4. **底部悬浮大圆角输入栏（Composer）**：`rounded-[28px]` 容器、附件预览条、自适应高度 `textarea`（最大 `200px`）、`+` 附件菜单、工具 Filter Chips（Deep Research / Canvas / Imagen）、语音输入按钮、动态发送/停止按钮。
5. **M3 组件库图鉴视图（`<section id="kitView">`）**：集中展示五阶表面色阶、M3 按钮家族、Chips、事实核查高亮与代码块组件，便于验收与二次复用。

### 第 3 步：编写原生 JS 交互与流式引擎（`app.js`）
- **状态持久化**：使用 `localStorage` 保存对话列表、模型选择与宽屏偏好，内置 2~3 条含代码块与思维链的种子对话，确保开箱即可见完整效果。
- **输入框体验**：监听 `input` 自动重算 `scrollHeight`；监听 `keydown` 时务必判断 `e.key === 'Enter' && !e.shiftKey && !e.isComposing`，避免中文输入法选词误发送。
- **安全的代码块语法高亮**：HTML / JS / Python 分词器**必须使用占位符（`@@TOK_n@@`）机制**先保护注释、字符串和标签，再统一回填，严禁对已生成的 `<span class="tok-*">` 执行二次正则替换。
- **可中断流式输出**：使用 `AbortController` 控制异步打字机步进，点击停止按钮立即中断并恢复输入栏状态。

### 第 4 步：实机视觉与交互自检（强推荐）
使用 Playwright 或浏览器打开页面，必须逐项核验：
- [ ] **系统深色偏好下仍默认浅色**：模拟 `colorScheme: 'dark'` 打开无缓存页面，确认 `html.dark === false` 且 `body` 背景为 `rgb(250, 249, 249)`。
- [ ] **SVG 星标在对话流中可见**：点击种子对话隐藏 `#zeroState` 后，确认消息左侧 Gemini 星标正常渲染彩色渐变。
- [ ] **代码块无 HTML 标签泄露**：检查 HTML 代码块渲染结果，确认不出现裸露的 `class="tok-*"`。
- [ ] **核心交互闭环**：侧边栏折叠至 `72px`、多行输入自动增高、发送与流式生成、深浅主题无缝切换、零 Console/Page Error。

---

## 深入参考资料

- **完整 M3 令牌表与 Tailwind 映射配置**：阅读 [references/tokens-and-tailwind.md](references/tokens-and-tailwind.md)
- **核心组件原子类配方与 5 大实测踩坑清单**：阅读 [references/components-and-pitfalls.md](references/components-and-pitfalls.md)
