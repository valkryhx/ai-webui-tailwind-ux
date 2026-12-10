---
name: claude-webui-tailwind
description: >
  将 Anthropic Claude WebUI 的 Claude Design System (--cds-*) 暖纸编辑美学与标志性交互
  （居中→底吸输入框、人文衬线正文、Extended Thinking 思考块、右侧 Artifacts 实时分屏预览），
  使用纯 HTML + Tailwind CSS + 原生 JavaScript 高保真复刻的实战技能。
  当用户要求复刻 Claude 界面、基于 claude-ux.md 抓取令牌构建纯 Tailwind UI、
  或打造具有出版物阅读质感的 AI 对话工作台与 Artifacts 预览体验时使用本技能。
---

# Anthropic Claude WebUI · Claude Design System (Tailwind CSS) 复刻技能

本技能沉淀了一套从 `claude-ux.md`（`https://claude.ai` 抓取令牌）出发，仅用 **纯 HTML + Tailwind CSS + 原生 JS** 高保真复刻 Claude WebUI 的完整方法论。

与 Google Gemini (Material Design 3) 的「冷调蓝灰 + 超级胶囊 + 零阴影」不同，Claude 的灵魂在于 **Warm Paper 暖纸材质 + Editorial Serif 衬线正文 + 陶土橙品牌克制点缀 + Artifacts 分屏创作区**。

## 核心设计铁律（必须遵守）

1. **暖纸中性色 + 克制的陶土橙品牌色**
   - 浅色主画布必须是暖纸米白 `#faf9f5`（而非纯白或冷灰），侧边栏为 `#f5f4ef`，输入栏与卡片为纯白 `#ffffff` 搭配极细透明边框 `border-ink/[0.12]` 与超柔和漫反射阴影 `--cds-sheet-shadow`。
   - 品牌陶土橙 `--cds-fill-brand: #ba5b3c` 仅用于「新对话」徽标、发送按钮、星标与放射太阳花，大面积交互保持低饱和中性灰悬停（`hover:bg-ink/[0.06]`）。
2. **内容用衬线（Serif），工具用无衬线（Sans）**
   - 问候大标题与 AI 回复正文使用人文衬线体（`Newsreader` / `Noto Serif SC` / `Georgia`），行高 `1.72`；侧边栏、按钮、模型菜单、元数据全部使用无衬线体（`Inter` / `Noto Sans SC`）。这是 Claude 区别于其他聊天界面的第一视觉锚点。
3. **零状态居中、对话态底吸的动态 Composer 布局**
   - 零状态时，太阳花图标 + 衬线问候语 + 圆角矩形输入栏（`rounded-2xl`）+ 4 个场景胶囊芯片**整体垂直居中**。
   - 一旦发送首条消息进入对话态，隐藏零状态英雄区，Composer 通过 `sticky bottom-0` 平滑回落到底部固定区。
4. **输入框内置模型选择器与深度思考开关**
   - 严禁把模型选择器放到左上角顶栏（那是 Gemini/ChatGPT 习惯）。Claude 的标志性交互是：**左下角**放 `+` 附件与「深度思考（Extended Thinking）」开关，**右下角**放模型切换下拉菜单与陶土橙圆角方形发送按钮（`rounded-lg`）。
5. **右侧可展开 Artifacts 实时分屏面板**
   - 当 AI 回复包含可运行 HTML/组件时，在消息下方渲染 Artifact 卡片，点击后右侧平滑展开分屏面板（桌面端 `w-[46%]`），支持「预览 / 代码」双标签切换与一键复制源码。
6. **默认严格浅色暖纸模式，深色仅手动开启**
   - 初始化脚本只检查 `localStorage.getItem('claude-cds-theme') === 'dark'`，绝不盲从操作系统 `prefers-color-scheme: dark` 覆盖默认暖纸浅色首屏。

---

## 标准 5 步复刻工作流

### 第 1 步：沉淀 CDS 令牌表（`tokens.css`）
- 在 `:root`（暖纸浅色默认）和 `.dark`（暖炭黑深色 `#262624` / `#1f1e1d`）中双写 Hex 与 RGB 通道变量，并完整保留 `claude-ux.md` 抓取的 `--cds-fill-brand: #ba5b3c`、`--cds-fill-accent: #257de0`、`--cds-fill-pro: #785ee8`、`--static-sidebar-width: 288px` 与 `--df-ease-out-cubic`。
- 完整令牌对照与 Tailwind 映射配置见 [references/cds-tokens-and-tailwind.md](references/cds-tokens-and-tailwind.md)。

### 第 2 步：构建三栏弹性骨架（`index.html`）
- **左栏（`<aside id="sidebar">`）**：`w-[288px]` ↔ `w-[52px]` 平滑折叠；包含 Claude 衬线字标、陶土橙「新对话」按钮、搜索、项目空间（Projects）、最近对话（支持星标与删除）、底部 Pro 账号与主题开关。
- **中栏（`<main id="chatView">` + `<section id="kitView">`）**：支持在「对话」与「CDS 组件库」间切换；对话区实现零状态居中与对话态底吸两套 Composer 锚点。
- **右栏（`<aside id="artifactPanel">`）**：默认隐藏，点击消息内的 Artifact 卡片或顶栏 Artifact 按钮时展开，内置「预览 / 代码」分段切换。

### 第 3 步：实现原生 JS 状态机与安全高亮（`app.js`）
- **安全占位符语法高亮器**：HTML / CSS / JS 分词必须先用 `@@TOK_n@@` 占位保护注释与字符串，严禁链式正则破坏已插入的 `<span>` 属性。
- **内联 SVG 渐变安全**：太阳花图标直接使用 `fill="currentColor"` + `text-brand`，避免任何 `url(#gradient)` 因容器隐藏而失效。
- **IME 防误发送**：监听 `keydown` 时必须判断 `e.key === 'Enter' && !e.shiftKey && !e.isComposing`。

### 第 4 步：视觉与交互回归检查
- [ ] 默认浅色首屏：`body` 背景为 `#faf9f5`，侧边栏为 `#f5f4ef`，即使系统为深色模式也不被劫持。
- [ ] 零状态居中 → 发送消息后 Composer 平滑切换到底部吸附。
- [ ] 点击 Artifact 卡片右侧分屏正常展开，可交互点击内部按钮，切到「代码」标签高亮无破损。
- [ ] 侧边栏折叠到 `52px`、深度思考开关与模型下拉菜单均工作正常、零控制台报错。

---

## 深入参考资料

- **CDS 色彩令牌表、阴影与 Tailwind 映射**：[references/cds-tokens-and-tailwind.md](references/cds-tokens-and-tailwind.md)
- **居中→底吸 Composer、Artifacts 分屏与避坑清单**：[references/editorial-layout-and-artifacts.md](references/editorial-layout-and-artifacts.md)
