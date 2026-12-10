# Gemini M3 核心组件配方与实测踩坑清单

## 一、核心组件 Tailwind 原子类配方

### 1. M3 胶囊图标按钮 / 导航项（8% Hover / 12% Active 态层）
```html
<button
  type="button"
  class="m3-state-layer flex h-10 w-10 items-center justify-center rounded-full
         text-on-surface-variant hover:bg-on-surface/[0.08] active:bg-on-surface/[0.12]"
>
  <span class="material-symbols-outlined">menu</span>
</button>
```

### 2. 底部悬浮大圆角输入栏（Composer）
要点：`rounded-[28px]`、无重阴影、通过边框和 `focus-within` 色调变化表达焦点：
```html
<div class="rounded-[28px] bg-surface-container-low border border-outline-variant/60
            transition-colors duration-200
            focus-within:border-primary/70 focus-within:bg-surface-container-lowest
            dark:focus-within:bg-surface-container">
  <div class="px-5 pt-3.5 pb-1.5">
    <textarea rows="1" placeholder="问问 Gemini"
      class="max-h-[200px] min-h-[28px] w-full resize-none bg-transparent
             text-[15px] leading-relaxed text-on-surface focus:outline-none"></textarea>
  </div>
</div>
```

### 3. 用户消息气泡 vs Gemini 回复布局
- **用户气泡**：右对齐、`rounded-[24px] rounded-tr-[6px]`、`bg-surface-container-high`、`max-w-[85%] sm:max-w-[75%]`。
- **Gemini 回复**：左对齐、左侧 `h-8 w-8` 圆形容器承载四角星 SVG，右侧为可折叠 `<details>` Thinking Process + Markdown 正文 + 底部图标操作栏。

---

## 二、5 大实战踩坑与避坑方案

### 坑 1：系统深色偏好劫持浅色复刻首屏
- **现象**：在开启了 Windows/macOS 深色模式的机器上首次打开页面，页面自动进入暗黑模式，违背了“浅色为主、支持切换深色”的设计意图。
- **根因**：初始化脚本写了 `if (saved === 'dark' || (!saved && prefersDark))`。
- **修复**：默认严格浅色，仅当用户手动切换并持久化 `'dark'` 时才添加 `.dark`：
  ```js
  const saved = localStorage.getItem('gemini-m3-theme');
  if (saved === 'dark') document.documentElement.classList.add('dark');
  else document.documentElement.classList.remove('dark');
  ```

### 坑 2：`display: none` 导致 SVG `url(#geminiSparkGrad)` 透明消失
- **现象**：零状态欢迎页星标正常，但进入多轮对话流后，所有 AI 回复左侧的 Gemini 星标变成空白圆圈。
- **根因**：`<defs><linearGradient id="geminiSparkGrad">...</defs>` 写在了 `#zeroState` 内部的 SVG 里，进入对话后 `#zeroState` 被加上 `hidden`（`display: none`），Chromium 会让隐藏子树内的 SVG 渐变引用失效。
- **修复**：将 `<svg width="0" height="0" class="pointer-events-none absolute"><defs>...</defs></svg>` 直接放在 `<body>` 顶层，永远不设置 `display: none`。

### 坑 3：HTML 代码块链式正则高亮破坏已生成的 `<span>` 标签
- **现象**：代码块里直接渲染出 `class="tok-cm"><!-- ...` 这样的破损 HTML 文本。
- **根因**：先用 `.replace(...)` 插入了 `<span class="tok-cm">`，后续正则 `(\s[a-zA-Z0-9:-]+)(=)` 误匹配到了 `<span>` 自身的 ` class=` 属性。
- **修复**：使用占位符保护机制：
  ```js
  const tokens = [];
  const ph = (html) => `@@TOK_${tokens.push(html) - 1}@@`;
  let out = escaped
    .replace(/(&lt;!--[\s\S]*?--&gt;)/g, (m) => ph(`<span class="tok-cm">${m}</span>`))
    .replace(/(&quot;[^&]*?&quot;|&#39;[^&#]*?&#39;)/g, (m) => ph(`<span class="tok-str">${m}</span>`))
    .replace(/(&lt;\/?[a-zA-Z0-9-]+)/g, (m) => ph(`<span class="tok-kw">${m}</span>`))
    .replace(/(\s[a-zA-Z0-9:-]+)(=)/g, (_, a, eq) => `${ph(`<span class="tok-var">${a}</span>`)}${eq}`)
    .replace(/(&gt;)/g, (m) => ph(`<span class="tok-kw">${m}</span>`));
  return out.replace(/@@TOK_(\d+)@@/g, (_, i) => tokens[Number(i)]);
  ```

### 坑 4：Tailwind v3 中 Hex CSS 变量无法叠加透明度修饰符
- **现象**：`hover:bg-[var(--md-sys-color-on-surface)]/[0.08]` 在悬停时整块变成实心深灰/黑色，遮挡文字。
- **修复**：使用空格分隔的 RGB 通道变量（`31 31 31`）+ `tailwind.config` 里的 `rgb(var(--...) / <alpha-value>)`。

### 坑 5：中文输入法（IME）选词回车误触发发送
- **现象**：使用拼音输入法按 Enter 确认英文或选词时，消息直接被发出去。
- **修复**：在 `keydown` 事件中始终检查 `!e.isComposing`：
  ```js
  if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
    e.preventDefault();
    sendPrompt();
  }
  ```
