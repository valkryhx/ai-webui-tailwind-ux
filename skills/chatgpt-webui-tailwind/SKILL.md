---
name: chatgpt-webui-tailwind
description: >
  将 OpenAI ChatGPT WebUI 的瑞士极简黑白高对比美学（Swiss Minimalist Monochrome）
  与标志性交互（左上模型切换、全宽无头像阅读流、居中→底吸大圆角胶囊输入栏、
  联网搜索信息蓝激活胶囊、实心墨黑圆形动态语音/发送/停止按钮），
  使用纯 HTML + Tailwind CSS + 原生 JS 高保真复刻的实战技能。
  当用户要求复刻 ChatGPT 界面、基于 chatgpt-ux.md 令牌构建纯 Tailwind UI、
  或实现极简黑白高对比 AI 对话工作台与 UI 规范库时使用本技能。
---

# OpenAI ChatGPT WebUI · Swiss Monochrome (Tailwind CSS) 复刻技能

本技能沉淀了一套从 `chatgpt-ux.md`（`https://chatgpt.com` 抓取令牌）出发，用 **纯 HTML + Tailwind CSS + 原生 JS** 高保真复刻 OpenAI ChatGPT WebUI 的方法论。

## 核心设计铁律（必须遵守）

1. **极致克制的纯白/墨黑高对比色阶（默认浅色）**
   - 主画布：`#fcfcfc`，侧边栏：`#f9f9f9`（`260px ↔ 54px`），用户气泡与选中态：`#f3f3f3`，主文字与主操作按钮：`#0d0d0d`。
   - 仅当开启「联网搜索 / 深度推理 / 图像」模式胶囊时，才以低饱和信息蓝（`#e5f3ff` + `#0169cc`）点亮激活态，绝不滥用大面积彩色渐变。
2. **全宽无头像 AI 回复 + 行内极简思考条**
   - ChatGPT 的 AI 回复不设左侧大头像框，采用干净的全宽阅读列；推理思考过程以极简灰色行内 `<details>`（「已思考 X 秒 >」）加左细竖线呈现。
3. **动态三态实心黑圆主操作按钮**
   - 输入框右下角的实心黑圆按钮（`rounded-full bg-action text-main`）遵循严格三态状态机：
     - **无输入**：显示语音波形图标（`graphic_eq`）
     - **有输入 / 附件**：自动切换为向上发送箭头（`arrow_upward`）
     - **流式生成中**：切换为停止方块（`stop`）
4. **零状态居中、对话态底吸的 `rounded-[26px]` 悬浮输入胶囊**
   - 零状态以极简黑字标题 + 悬浮药丸输入框 + 快捷建议胶囊垂直居中；进入对话后平滑切换为 `sticky bottom-0`。
5. **默认严格浅色模式 + 顶栏防换行 + 安全占位符代码高亮**
   - 仅当 `localStorage` 显式存储 `'dark'` 时启用暗黑模式；顶栏胶囊按钮一律加 `whitespace-nowrap shrink-0`；HTML 语法高亮使用 `@@TOK_n@@` 占位符单遍保护；IME 输入法监听 `!e.isComposing`。

---

## 标准复刻工作流

1. **定义黑白灰阶与语义令牌（`tokens.css`）**：双写 Hex 与 RGB 通道变量（浅色 `#fcfcfc` 默认，深色 `#212121` / `#171717`），保留 `--shadow-card` 与 `--modal-backdrop-fade-shadow`。
2. **搭建两栏极简骨架（`index.html`）**：左侧可折叠侧栏（GPTs + 聊天记录 + 搜索）+ 右侧主工作区（顶栏模型切换 & 分享按钮 + 零状态/对话流 + 悬浮输入栏 + 可切换的 UI 规范库视图）。
3. **编写原生 JS 状态机（`app.js`）**：驱动三态黑圆按钮、模式胶囊蓝底切换、临时聊天、流式输出与中断、安全代码高亮。
4. **实机浏览器验收**：确认默认浅色 `#fcfcfc`、三态黑圆按钮切换、模式胶囊高亮、代码高亮无破损、深浅切换与零控制台报错。

## 深入参考资料

- **完整黑白灰阶令牌表、三态按钮状态机与三大 AI UI 横向对比**：阅读 [references/monochrome-tokens-and-patterns.md](references/monochrome-tokens-and-patterns.md)
