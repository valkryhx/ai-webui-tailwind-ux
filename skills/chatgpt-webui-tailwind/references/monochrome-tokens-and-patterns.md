# ChatGPT 黑白灰阶令牌、三态按钮与三大 AI UI 横向对比

## 1. 核心令牌对照表（提取自 `chatgpt-ux.md`）

| 语义角色 | CSS 变量 | 浅色默认 | 深色模式 (`.dark`) | 用途 |
| --- | --- | --- | --- | --- |
| 主画布 | `--gpt-bg-main` | `#fcfcfc` (`252 252 252`) | `#212121` (`33 33 33`) | 主对话区背景 |
| 侧边栏 | `--gpt-bg-sidebar` | `#f9f9f9` (`249 249 249`) | `#171717` (`23 23 23`) | 左侧 `260px` 导航栏 |
| 浮层表面 | `--gpt-bg-elevated` | `#ffffff` (`255 255 255`) | `#2f2f2f` (`47 47 47`) | 输入框、弹出菜单 |
| 次级底色 | `--gpt-bg-secondary` | `#f3f3f3` (`243 243 243`) | `#303030` (`48 48 48`) | 用户气泡、选中项 |
| 主墨黑 | `--gpt-ink-primary` | `#0d0d0d` (`13 13 13`) | `#ececec` (`236 236 236`) | 主文字、实心主操作按钮 |
| 信息蓝 | `--gpt-blue-accent` | `#0169cc`（底 `#e5f3ff`） | `#66b2ff` | 联网搜索 / 深度推理激活胶囊 |
| 发现紫 | `--gpt-purple` | `#924ff7` | `#be95fa` | Discovery / 头像点缀 |

## 2. 实心黑圆三态主操作按钮状态机

```js
function updatePrimaryButton({ isStreaming, hasContent }, iconEl, btnEl) {
  if (isStreaming) {
    iconEl.textContent = 'stop';
    btnEl.title = '停止生成';
  } else if (hasContent) {
    iconEl.textContent = 'arrow_upward';
    btnEl.title = '发送消息 (Enter)';
  } else {
    iconEl.textContent = 'graphic_eq';
    btnEl.title = '启动语音模式';
  }
}
```

## 3. 三大顶级 AI WebUI 设计体系速查对比

| 维度 | Google Gemini (M3) | Anthropic Claude (CDS) | OpenAI ChatGPT |
| --- | --- | --- | --- |
| **色温与画布** | 冷调微灰 `#faf9f9` / 蓝灰侧栏 `#f0f4f9` | 暖纸米白 `#faf9f5` / 暖沙侧栏 `#f5f4ef` | 纯净近白 `#fcfcfc` / 浅灰侧栏 `#f9f9f9` |
| **品牌主色** | Google 蓝 `#0b57d0` + 蓝胶囊 `#d3e3fd` | 陶土橙 `#ba5b3c` | 实心墨黑 `#0d0d0d` |
| **字体策略** | 统一 Google Sans 几何无衬线 | AI 正文人文衬线 + UI 无衬线 | 统一 OpenAI Sans 瑞士无衬线 |
| **模型切换位置** | 左上角顶栏 | 输入框内部右下角 | 左上角顶栏 |
| **标志性交互** | 8%/12% M3 态层 + 大胶囊 | 居中→底吸输入栏 + 右侧 Artifacts 分屏 | 三态实心黑圆按钮 + 信息蓝搜索胶囊 |
