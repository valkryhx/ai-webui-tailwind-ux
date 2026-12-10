# AI WebUI UX · Pure Tailwind CSS Replicas & Agent Skills

本项目基于真实网页 Design Tokens 抓取数据，使用 **纯 HTML + Tailwind CSS + 原生 JavaScript**（零外部 UI 组件库、零构建步骤、双击 `index.html` 即可运行）高保真复刻了三大主流 AI WebUI 的前端视觉风格与核心交互，并将完整复刻方法论与踩坑经验沉淀为 3 个标准化 Agent Skills。

## 项目结构

```text
.
├── tailwind_immate_m3/              # Google Gemini · Material Design 3 复刻
│   ├── index.html                   # 主界面 + 内置 M3 组件库图鉴
│   ├── tokens.css                   # --md-sys-color-* & --bard-color-* 浅/深色令牌
│   ├── app.js                       # 侧栏折叠、Gems、流式回复、代码块高亮
│   ├── gemini-google-ux.md          # 原始 M3 UX 抓取数据
│   └── prompt.md
├── claude_webui_immate/             # Anthropic Claude · CDS 暖纸编辑风复刻
│   ├── index.html                   # 居中→底吸输入栏 + 右侧 Artifacts 实时分屏 + CDS 组件库
│   ├── tokens.css                   # --cds-* 暖纸浅色默认 + 暖炭黑深色令牌
│   ├── app.js                       # Extended Thinking、Artifacts 预览/代码切换、Projects
│   └── claude-ux.md                 # 原始 CDS UX 抓取数据
├── chatgpt_immate/                  # OpenAI ChatGPT · 瑞士极简黑白风复刻
│   ├── index.html                   # 实心黑圆三态按钮 + 模式胶囊 + UI 规范库
│   ├── tokens.css                   # #fcfcfc / #0d0d0d 高对比浅/深色令牌
│   ├── app.js                       # 三态主操作按钮、联网搜索蓝胶囊、GPTs 与流式回复
│   └── chatgpt-ux.md                # 原始 ChatGPT UX 抓取数据
└── skills/                          # 可复用的 Agent Skills（供其他 AI Agent 学习调用）
    ├── gemini-m3-tailwind/          # Gemini M3 × Tailwind 复刻技能
    ├── claude-webui-tailwind/       # Claude CDS × Tailwind 复刻技能
    └── chatgpt-webui-tailwind/      # ChatGPT Swiss Monochrome × Tailwind 复刻技能
```

## 三套风格横向对比

| 项目目录 | 设计体系 | 默认浅色基调 | 核心特色 | 对应 Skill |
| --- | --- | --- | --- | --- |
| `tailwind_immate_m3/` | Google Material Design 3 | `#faf9f9` + `#f0f4f9` + `#d3e3fd` | 五阶色调表面、8%/12% 动态态层、大胶囊圆角 | `skills/gemini-m3-tailwind/` |
| `claude_webui_immate/` | Anthropic Claude Design System | `#faf9f5` + `#f5f4ef` + `#ba5b3c` | 人文衬线正文、居中→底吸输入栏、Artifacts 实时分屏 | `skills/claude-webui-tailwind/` |
| `chatgpt_immate/` | OpenAI Swiss Monochrome | `#fcfcfc` + `#f9f9f9` + `#0d0d0d` | 极简高对比黑白、全宽阅读流、三态实心黑圆按钮 | `skills/chatgpt-webui-tailwind/` |

## 快速预览

无需安装依赖，直接用浏览器打开对应目录下的 `index.html`，或运行本地静态服务：

```bash
python -m http.server 8000
```

然后访问：
- Gemini M3：`http://127.0.0.1:8000/tailwind_immate_m3/`
- Claude WebUI：`http://127.0.0.1:8000/claude_webui_immate/`
- ChatGPT WebUI：`http://127.0.0.1:8000/chatgpt_immate/`
