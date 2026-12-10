# M3 Design Tokens 与 Tailwind CSS 语义映射参考

本文档沉淀了从 Google Gemini (`https://gemini.google.com`) 提取的 Material Design 3 色彩系统与 Tailwind CSS 映射方案。

## 1. 五阶色调表面层级（Tonal Surface Hierarchy）

用表面色阶替代传统阴影，是 Gemini M3 视觉干净通透的核心：

| 语义角色 | CSS 变量 | 浅色模式 (Default) | 深色模式 (`.dark`) | 典型使用场景 |
| --- | --- | --- | --- | --- |
| 画布底色 | `--md-sys-color-surface` | `#faf9f9` (`250 249 249`) | `#131314` (`19 19 20`) | `body`、主对话区背景 |
| 最亮容器 | `--md-sys-color-surface-container-lowest` | `#ffffff` (`255 255 255`) | `#0e0e0f` (`14 14 15`) | 聚焦时的输入栏 |
| 低阶容器 | `--md-sys-color-surface-container-low` | `#f8fafd` (`248 250 253`) | `#1b1c1d` (`27 28 29`) | 输入栏默认底、推荐卡片、弹出菜单、思路折叠块 |
| 标准容器 | `--md-sys-color-surface-container` | `#f0f4f9` (`240 244 249`) | `#1e1f20` (`30 31 32`) | 左侧导航栏（Sidebar）、分段控件槽 |
| 高阶容器 | `--md-sys-color-surface-container-high` | `#e9eef6` (`233 238 246`) | `#282a2c` (`40 42 44`) | 用户消息气泡、附件芯片、搜索框 |
| 最高阶容器 | `--md-sys-color-surface-container-highest` | `#dde3ea` (`221 227 234`) | `#333537` (`51 53 55`) | 「发起新对话」胶囊底、禁用态发送按钮 |
| 主色容器 | `--md-sys-color-primary-container` | `#d3e3fd` (`211 227 253`) | `#004a77` (`0 74 119`) | 选中对话胶囊、激活 Tool Chip、Gem 徽章 |
| 主色 | `--md-sys-color-primary` | `#0b57d0` (`11 87 208`) | `#a8c7fa` (`168 199 250`) | 主按钮、发送按钮、聚焦环 |

## 2. Gemini / Bard 专属代码与核查令牌

来自 `gemini-google-ux.md` 的原厂语法高亮与事实核查配色：

```css
/* Light Mode */
--bard-color-code-bg: #f0f4f9;
--bard-color-code-header-bg: #e9eef6;
--bard-color-code-comment: #5f6368;
--bard-color-code-variables: #d93025;
--bard-color-code-literal: #b55908;
--bard-color-code-class: #996900;
--bard-color-code-string: #188038;
--bard-color-code-quotes-and-meta: #1967d2;
--bard-color-code-keyword: #8430ce;
--bard-color-code-chip-foreground: #8430ce;
--bard-color-code-chip-background: #f7e3ff;

--bard-color-fact-check-tooltip-entailed-highlight: #ddf8d8;
--bard-color-fact-title: #006c35;
--bard-color-fact-check-tooltip-contradictory-highlight: #ffede1;
--bard-color-fact-title-invalid: #9a4600;
```

## 3. Tailwind Config 语义色映射模板（关键）

为了在 Tailwind CSS v3 中让 `hover:bg-on-surface/[0.08]` 和 `active:bg-on-surface/[0.12]` 真正输出带 Alpha 通道的 `rgb(31 31 31 / 0.08)`，必须在 `tailwind.config` 中使用 `<alpha-value>` 占位符：

```js
tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        surface: 'rgb(var(--md-sys-color-surface-rgb) / <alpha-value>)',
        'surface-bright': 'rgb(var(--md-sys-color-surface-bright-rgb) / <alpha-value>)',
        'surface-container-lowest': 'rgb(var(--md-sys-color-surface-container-lowest-rgb) / <alpha-value>)',
        'surface-container-low': 'rgb(var(--md-sys-color-surface-container-low-rgb) / <alpha-value>)',
        'surface-container': 'rgb(var(--md-sys-color-surface-container-rgb) / <alpha-value>)',
        'surface-container-high': 'rgb(var(--md-sys-color-surface-container-high-rgb) / <alpha-value>)',
        'surface-container-highest': 'rgb(var(--md-sys-color-surface-container-highest-rgb) / <alpha-value>)',
        'on-surface': 'rgb(var(--md-sys-color-on-surface-rgb) / <alpha-value>)',
        'on-surface-variant': 'rgb(var(--md-sys-color-on-surface-variant-rgb) / <alpha-value>)',
        outline: 'rgb(var(--md-sys-color-outline-rgb) / <alpha-value>)',
        'outline-variant': 'rgb(var(--md-sys-color-outline-variant-rgb) / <alpha-value>)',
        primary: 'rgb(var(--md-sys-color-primary-rgb) / <alpha-value>)',
        'on-primary': 'rgb(var(--md-sys-color-on-primary-rgb) / <alpha-value>)',
        'primary-container': 'rgb(var(--md-sys-color-primary-container-rgb) / <alpha-value>)',
        'on-primary-container': 'rgb(var(--md-sys-color-on-primary-container-rgb) / <alpha-value>)',
        tertiary: 'rgb(var(--md-sys-color-tertiary-rgb) / <alpha-value>)',
        error: 'rgb(var(--md-sys-color-error-rgb) / <alpha-value>)',
      },
      transitionTimingFunction: {
        m3: 'cubic-bezier(0.2, 0, 0, 1)',
      },
    },
  },
};
```
