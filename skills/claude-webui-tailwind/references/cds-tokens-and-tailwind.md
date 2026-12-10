# Claude Design System (`--cds-*`) 令牌与 Tailwind 映射参考

本参考表提炼自 `claude-ux.md` 的真实抓取变量，并补充了暖纸浅色（默认）与暖炭黑深色的完整映射。

## 1. 暖纸表面与语义色彩对照表

| 语义角色 | CSS 变量 | 浅色默认 (Warm Paper) | 深色模式 (Warm Charcoal) | 用途 |
| --- | --- | --- | --- | --- |
| 主画布 | `--cds-bg-canvas` | `#faf9f5` (`250 249 245`) | `#262624` (`38 38 36`) | 主对话区背景 |
| 侧边栏 | `--cds-bg-sidebar` | `#f5f4ef` (`245 244 239`) | `#1f1e1d` (`31 30 29`) | 左侧 `288px` 导航栏 |
| 浮层表面 | `--cds-bg-surface` | `#ffffff` (`255 255 255`) | `#30302e` (`48 48 46`) | 输入栏、弹出菜单、Artifact 卡片 |
| 轻度强调底 | `--cds-bg-subtle` | `#f0eee6` (`240 238 230`) | `#383734` (`56 55 52`) | 侧栏选中项、行内代码底色 |
| 用户气泡 | `--cds-bg-user-bubble` | `#f0eee6` (`240 238 230`) | `#1b1b19` (`27 27 25`) | 用户消息气泡 |
| 主文字 | `--cds-text-primary` | `#1c1c1c` (`28 28 28`) | `#eceae4` (`236 234 228`) | 正文、标题 |
| 次文字 | `--cds-text-secondary` | `#5e5e5e` (`94 94 94`) | `#b2afa6` (`178 175 166`) | 副标题、导航项 |
| 品牌陶土橙 | `--cds-fill-brand` | `#ba5b3c` (`186 91 60`) | `#d97757` (`217 119 87`) | 太阳花、新对话、发送按钮 |
| 强调蓝 | `--cds-fill-accent` | `#257de0` (`37 125 224`) | `#257de0` (`37 125 224`) | 深度思考激活态、选中对勾 |
| Pro 紫 | `--cds-fill-pro` | `#785ee8` (`120 94 232`) | `#785ee8` (`120 94 232`) | Pro 徽章与方案指示 |

## 2. 字体与缓动曲线（Editorial Pairing）

```css
--font-claude-serif: "Newsreader", "Source Serif 4", "Noto Serif SC", Georgia, serif;
--font-claude-sans: "Inter", "Plus Jakarta Sans", "Noto Sans SC", -apple-system, sans-serif;
--font-claude-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace;

/* 来自 claude-ux.md 的原厂缓动与侧栏宽度 */
--static-sidebar-width: 288px;
--df-ease-out-cubic: cubic-bezier(0.215, 0.61, 0.355, 1);
--cds-sheet-shadow: 0 1px 2px rgba(28, 28, 28, 0.04), 0 4px 16px rgba(28, 28, 28, 0.05);
```

## 3. Tailwind Config 语义色注册模板

通过 RGB 通道变量 + `<alpha-value>`，可在 Tailwind 中自由使用 `border-ink/[0.12]`、`hover:bg-ink/[0.06]`、`bg-brand/[0.08]`、`bg-accent/[0.10]`：

```js
tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        canvas: 'rgb(var(--cds-bg-canvas-rgb) / <alpha-value>)',
        sidebar: 'rgb(var(--cds-bg-sidebar-rgb) / <alpha-value>)',
        surface: 'rgb(var(--cds-bg-surface-rgb) / <alpha-value>)',
        subtle: 'rgb(var(--cds-bg-subtle-rgb) / <alpha-value>)',
        'user-bubble': 'rgb(var(--cds-bg-user-bubble-rgb) / <alpha-value>)',
        ink: 'rgb(var(--cds-text-primary-rgb) / <alpha-value>)',
        'ink-secondary': 'rgb(var(--cds-text-secondary-rgb) / <alpha-value>)',
        'ink-muted': 'rgb(var(--cds-text-muted-rgb) / <alpha-value>)',
        brand: 'rgb(var(--cds-fill-brand-rgb) / <alpha-value>)',
        accent: 'rgb(var(--cds-fill-accent-rgb) / <alpha-value>)',
        pro: 'rgb(var(--cds-fill-pro-rgb) / <alpha-value>)',
      },
      fontFamily: {
        sans: ['var(--font-claude-sans)'],
        serif: ['var(--font-claude-serif)'],
        mono: ['var(--font-claude-mono)'],
      },
      transitionTimingFunction: {
        cds: 'cubic-bezier(0.215, 0.61, 0.355, 1)',
      },
    },
  },
};
```
