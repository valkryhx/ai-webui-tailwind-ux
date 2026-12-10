
# 网页前端设计规范与宏观布局提取

- **来源**: 解释身份原因 (https://chatgpt.com)

## 一、全局 CSS 变量

```css
--brand-slate-400: #7c9cc3;
--color-device-stage: #303030;
--pink-600: #ba437a;
--purple-200: #be95fa;
--toast-close-button-start: 0;
--color-token-interactive-bg-secondary-selected: #f3f3f3;
--app-color-background-button-tertiary-active: #0000001a;
--color-background-primary-surface: color-mix(in oklab, #0d0d0d 5%, transparent);
--font-text-xs-size: .75rem;
--app-color-text-secondary: #5d5d5d;
--diffs-header-font-family: -apple-system-body, ui-sans-serif, -apple-system, system-ui, "Segoe UI", "Helvetica", "Apple Color Emoji", "Arial", sans-serif, "Segoe UI Emoji", "Segoe UI Symbol";
--color-background-segmented-form-selected: #fcfcfc;
--gray-150: #dfdfdf;
--color-background-success-soft-active: #b8ebcc;
--modal-backdrop-fade-shadow: 0 8px 16px 0 #00000012, 0 2px 6px 0 #0000000d, 0 0 0 1px #0000001a;
--color-ring-danger-outline: #ff8583;
--padding-composer-single-line-footer-block: .25rem;
--blue-a50: color-mix(in srgb, #0285ff 13%, transparent);
--color-avatar-purple: #ae7bf9;
--app-shell-main-surface-clip-start-radius: none;
--font-openai-sans: "OpenAI Sans", -apple-system-body, ui-sans-serif, -apple-system, system-ui, "Segoe UI", "Helvetica", "Apple Color Emoji", "Arial", sans-serif, "Segoe UI Emoji", "Segoe UI Symbol";
--modal-container-inner-padding: calc(.25rem * 5);
--radius-button-action: 9999px;
--color-text-danger-surface: #ba2623;
--avatar-size: 28px;
--dil-radius-lg: 12px;
--thread-composer-bottom-inset: calc(.25rem * 6);
--gray-fixed-975: #101010;
--badge-radius-lg: .25rem;
--tw-mask-conic: linear-gradient(#fff, #fff);
--dil-radius-4xl: 24px;
--color-border-success-outline: #00a240;
--menu-separator-gutter: calc(.25rem * 2) calc(.25rem * 2);
--app-color-background-elevated-secondary: #f3f3f3;
--app-color-ads-text-primary: #0d0d0d;
--color-background-composer-action-bar: #f3f3f3;
--font-sans-default: -apple-system-body, ui-sans-serif, -apple-system, system-ui, "Segoe UI", "Helvetica", "Apple Color Emoji", "Arial", sans-serif, "Segoe UI Emoji", "Segoe UI Symbol";
--text-base--line-height: calc(1.5 / 1);
--shadow-hairline-width: 1px;
--color-codex-radio-inactive: #00000026;
--color-background-primary-outline-hover: color-mix(in oklab, #0d0d0d 2%, transparent);
--menu-leading-size: calc(.25rem * 5);
--color-background-caution-ghost-active: color-mix(in srgb, #ffc300 15%, transparent);
--ease-in: cubic-bezier(.4, 0, 1, 1);
--radius-3xl-base: 1.5rem;
--color-text-tertiary: #8f8f8f;
--color-avatar-gray: #212121;
--color-gray-300: #afafaf;
--yellow-950: #261d00;
--codex-window-zoom: 1;
--color-ring-caution-outline: #0169cc;
--blue-600: #004f99;
--viewer-header-row-height: calc(calc(.25rem * 5) + .25rem * 8);
--color-background-info-soft-hover: #cce6ff;
--green-a25: color-mix(in srgb, #04b84c 8%, transparent);
--alert-gap: calc(.25rem * 3);
--orange-200: #ff9e6c;
--radius-token-row: 9999px;
--gray-600: #414141;
--color-token-text-tertiary: #8f8f8f;
--avatar-overflow-font-size-scaling-two: .37;
--tw-mask-top-to-position: 100%;
--color-green-500: #00a240;
--color-border-accent-outline: #00000026;
--color-text-primary-ghost-hover: #0d0d0d;
--shadow-card: 0px 4px 16px 0px #0000000d;
--color-token-diff-surface: color-mix(in srgb, #fcfcfc 94%, #0d0d0d);
--shadow-lg-strong: 0px 4px 8px -2px #00000021;
--color-background-caution-soft-alpha: color-mix(in srgb, #ffc300 15%, transparent);
--ease-enter: cubic-bezier(.19, 1, .22, 1);
--app-color-text-success: #00a240;
--purple-400: #924ff7;
--color-text-secondary-solid: #5d5d5d;
--yellow-700: #916f00;
--gray-fixed-850: #1c1c1c;
--color-codex-terminal-background: #fcfcfc;
--orange-75: #ffcfb4;
--checkbox-checked-background-color: #181818;
--color-background-success-outline-active: color-mix(in srgb, #04b84c 8%, transparent);
--app-color-icon-accent: #2c67c5;
--orange-500: #e25507;
--color-text-accent: #0169cc;
--font-text-3xs-size: .5rem;
--color-token-bg-primary: #fcfcfc;
--color-text-on-chat-accent: #fff;
--height-toolbar-pane: 40px;
--color-background-secondary-soft-alpha-active: color-mix(in oklab, #0d0d0d 16%, transparent);
--color-background-test-file: color-mix(in srgb, #0285ff 3.5%, #fcfcfc);
--color-gray-100: #ededed;
--color-background-primary-soft-hover: #0000000d;
--menu-choice-item-gap-end: calc(.25rem * 3);
--menu-corner-shape: round;
--blue-50: #e5f3ff;
--tooltip-text-info-color: color-mix(in srgb, #ffffff  70%, #0169cc );
--app-color-decoration-deleted: #ba2623;
--color-text-on-chat-accent-lime: #0d0d0d;
--color-codex-terminal-foreground: #0d0d0d;
--app-color-text-foreground-secondary: #5d5d5d;
--brand-magenta-400: #dd6adc;
--font-text-lg-weight: 400;
--height-token-row: calc(16px * 1.5 + calc(.25rem * 1) * 2);
--color-surface-tertiary: #f9f9f9;
--color-text-caution-outline: #916f00;
--font-text-lg-size: 1.125rem;
--color-token-scrollbar-slider-active-background: #00000026;
--color-text-info-solid: #fff;
--color-ring-info-outline: #0169cc;
--tw-gradient-to-position: 100%;
--color-chat-accent-pink: #fa70ab;
--color-border-discovery-surface: color-mix(in srgb, #924ff7 6%, transparent);
--shadow-alpha-300: .1;
--color-background-danger-outline-active: color-mix(in srgb, #fa423e 8%, transparent);
--color-token-input-border: #00000026;
--color-purple: #924ff7;
--app-color-background-editor-opaque: #f9f9f9;
--spacing-token-sidebar: clamp(240px, 275px, min(520px, calc(100vw - 320px)));
--viewer-header-height-compact: calc(.25rem * 12);
--mobile-accent-action-hover: color-mix(in srgb, #0285ff 90%, #fff);
--color-green-900: #003716;
--color-chart-green: #04b84c;
--menu-row-height: calc(.25rem * 9);
--radius-md: .375rem;
--color-text-accent-outline: #0d0d0d;
--color-content-magenta: oklab(from #cf42c5  clamp(0, l + clamp(-0.015, 0.00251018 + clamp(0, (l - 0.97015077) / -0.81108437, 1) * -0.00251018, 0.015), 1) calc(a * 1.00209181) calc(b * 1.00209181));
--alpha-01: color-mix(in oklab, #0d0d0d 1%, transparent);
--blue-a75: color-mix(in srgb, #0285ff 25%, transparent);
--text-2xs--line-height: .875rem;
--icon-secondary-size: calc(.25rem * 4);
--color-background-secondary-soft-hover: #0000000d;
--badge-icon-font-size-lg: 1rem;
--badge-radius-sm: .125rem;
--segmented-control-font-weight: 600;
--codex-data-color-red: #fa423e;
--dil-radius-sm: 6px;
--color-border-danger-outline-hover: #e02e2a;
--color-background-primary-solid-active: #414141;
--color-token-main-surface-primary: #fcfcfc;
--alpha-08: color-mix(in oklab, #0d0d0d 8%, transparent);
--control-gutter-md: .75rem;
--color-border-primary-outline: #00000026;
--app-color-accent-purple: #924ff7;
--color-token-bg-fog: color-mix(in oklab, #0d0d0d 2.5%, transparent);
--control-size-2xs: 1.5rem;
--text-conversation-title: 15px;
--red-a75: color-mix(in srgb, #fa423e 30%, transparent);
--control-size-xs: 1.625rem;
--tooltip-text-warning-color: color-mix(in srgb, #ffffff  70%, #923b0f );
--color-background-discovery-soft-active: #e0cefd;
--diffs-line-height: calc(12px * 1.8);
--spacing-token-button-composer-sm: calc(.25rem * 5);
```

## 二、顶层宏观骨架

```html
<body style="display: block; flex-direction: row; justify-content: normal; align-items: normal; width: 1528px; height: 828px; background-color: rgb(252, 252, 252)">
  <span style="display: contents; flex-direction: row; justify-content: normal; align-items: normal">
  </span>
  <div style="display: block; flex-direction: row; justify-content: normal; align-items: normal; width: 1528px; height: 828px">
    <div style="display: flex; position: relative; flex-direction: column; justify-content: normal; align-items: normal; width: 1528px; height: 828px">
      <div style="display: block; flex-direction: row; justify-content: normal; align-items: normal; width: 1528px; height: 0px">
        <!-- ... -->
      </div>
      <div style="display: block; flex-direction: row; justify-content: normal; align-items: normal; width: 1528px; height: 0px">
      </div>
      <div style="display: flex; position: relative; flex-direction: row; justify-content: normal; align-items: normal; width: 1528px; height: 828px">
        <!-- ... -->
      </div>
    </div>
    <div style="display: block; position: fixed; flex-direction: row; justify-content: normal; align-items: normal; width: 1528px; height: 828px">
    </div>
  </div>
  <div style="display: block; position: fixed; flex-direction: row; justify-content: normal; align-items: normal; width: 1528px; height: 828px">
    <div style="display: block; position: relative; flex-direction: row; justify-content: normal; align-items: normal; width: 1512px; height: 0px">
      <section style="display: block; flex-direction: row; justify-content: normal; align-items: normal; width: 1512px; height: 0px">
      </section>
    </div>
  </div>
  <div style="display: contents; flex-direction: row; justify-content: normal; align-items: normal">
  </div>
  <div style="display: contents; flex-direction: row; justify-content: normal; align-items: normal">
    <div style="display: contents; flex-direction: row; justify-content: normal; align-items: normal">
      <div style="display: block; position: fixed; flex-direction: row; justify-content: normal; align-items: normal; width: 0px; height: 0px">
        <!-- ... -->
      </div>
    </div>
  </div>
  <div style="display: block; position: fixed; flex-direction: row; justify-content: normal; align-items: normal; width: 1px; height: 1px; overflow: hidden">
  </div>
  <div style="display: block; position: fixed; flex-direction: row; justify-content: normal; align-items: normal; width: 1528px; height: 828px">
    <div style="display: block; flex-direction: row; justify-content: normal; align-items: normal; width: 1528px; height: 150px">
      <svg style="display: block; flex-direction: row; justify-content: normal; align-items: normal; width: 1528px; height: 150px; overflow: hidden">
        <!-- ... -->
      </svg>
    </div>
  </div>
  <span style="display: block; position: absolute; flex-direction: row; justify-content: normal; align-items: normal; width: 28.875px; height: 21px">
  </span>
  <span style="display: block; position: absolute; flex-direction: row; justify-content: normal; align-items: normal; width: 1px; height: 1px; overflow: hidden">
  </span>
  <span style="display: block; position: absolute; flex-direction: row; justify-content: normal; align-items: normal; width: 1px; height: 1px; overflow: hidden">
  </span>
</body>

```

请用 Tailwind CSS 重写响应式页面基础框架。
