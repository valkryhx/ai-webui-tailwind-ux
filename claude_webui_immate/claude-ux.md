
# 网页前端设计规范与宏观布局提取

- **来源**: 问候语 - Claude (https://claude.ai)

## 一、全局 CSS 变量

```css
--cds-orange-750: #4f1c06;
--cds-role-accent-850: #021833;
--cds-role-pro-400: #8873e9;
--cds-field-focus-danger-light: 0 0 0 1px #c83839, 0 0 0 7px #dc3c3d01, 0 0 0 5.6px #dc3c3d01, 0 0 0 4.5px #dc3c3d02, 0 0 0 3.6px #dc3c3d02, 0 0 0 2.9px #dc3c3d02, 0 0 0 2.3px #dc3c3d02, 0 0 0 1.7px #dc3c3d02;
--hub-chin-placeholder-reveal-delay: 5s;
--cds-mineral: #629987;
--cds-bg-tint-yellow: #fbb3151f;
--cds-violet-750: #2e1d6b;
--divider-grab-after: 7px;
--cds-neutral-60: #ececec;
--cds-text-tint-yellow: #895902;
--cds-orange-0: #fff;
--cds-editor-toolbar-fill: #fff;
--cds-scroll-fade-bottom-d: 0px;
--cds-banner-button-warning-layer: color-mix(in srgb, #fbb315 8%, transparent);
--cds-font-weight-body: 400;
--cds-gap-lg: calc(1.75rem * 1);
--tw-mask-conic: linear-gradient(#fff, #fff);
--ease-in: cubic-bezier(.4, 0, 1, 1);
--text-base--line-height: calc(1.5 / 1);
--cds-bg-tint-violet: #785ee81f;
--cds-scroll-fade-bottom: 0px;
--cds-neutral-550: #5e5e5e;
--cds-banner-tint-danger--mix: #dc3c3d 8%;
--cds-violet-500: #6a4ce2;
--df-deco-clear-px: 20px;
--cds-aqua-200: #77ddc7;
--cds-red-50: #fceaea;
--cds-magenta-100: #fbd6e5;
--cds-message-actions-reveal-in-duration: .12s;
--cds-blue-550: #1b64be;
--cds-aqua-890: #0b0e0e;
--cds-gray-80: #e6e6e6;
--tw-mask-top-to-position: 100%;
--cds-magenta-600: #902552;
--cds-bg-pro: color-mix(in srgb, #785ee8 12%, transparent);
--cds-violet-60: #eeecff;
--cds-font-axis-wght-header: "wght" 520,;
--cds-role-warning-600: #794c02;
--cds-role-danger-250: #f49090;
--font-dyslexia: "OpenDyslexic", "Comic Sans MS", ui-serif, serif, "Comic Sans MS", ui-serif, Georgia, serif;
--cds-blue-350: #519ced;
--cds-leading-footnote: calc(1.0625rem * 1);
--cds-clay-emphasized: #ba5b3c;
--cds-gray-50: #efefef;
--df-ease-out-cubic: cubic-bezier(.215, .61, .355, 1);
--cds-sticky-edge-start: 0;
--cds-aqua-870: #081413;
--cds-picture-tile-lit: 0;
--tw-gradient-to-position: 100%;
--cds-fill-success: #10a122;
--cds-font-weight-bold: 600;
--cds-green-200: #90da8e;
--cds-chart-diverging-1: #2370cd;
--cds-violet-90: #e6e2ff;
--radius-md: .375rem;
--cds-on-danger: #fff;
--static-sidebar-width: 288px;
--cds-neutral-820: #1c1c1c;
--cds-fill-brand: #ba5b3c;
--cds-blue-700: #0e3d7e;
--cds-scroll-fade-bottom-ratio: 0;
--cds-red-200: #f7a7a7;
--cds-gray-810: #1e1e1e;
--cds-magenta-10: #fefbfc;
--cds-violet-250: #b8abf7;
--cds-green-70: #dbf1d9;
--cds-fill-field-hover-ring: hsl(from #0b0b0b h s l / 0%);
--cds-dialog-footer-gap: calc(1.5rem * 1);
--placeholder-reveal-delay: .5s;
--cds-gray-40: #f3f3f3;
--cds-fill-card--mix: #000 3%;
--cds-chart-sequential-7: #0e3d7e;
--cds-bg-accent: color-mix(in srgb, #257de0 12%, transparent);
--cds-bg-accent-layer: color-mix(in srgb, #257de0 6%, transparent);
--cds-blue-880: #09111b;
--cds-violet-830: #1b1142;
--frame-row-line: 1px;
--cds-text-git-draft: #737373;
--cds-aqua-20: #f3fcfa;
--tw-mask-radial: linear-gradient(#fff, #fff);
--cds-role-success-800: #142a13;
--cds-switch-h: calc(1.25rem * 1);
--df-nav-extent-derived: 0px;
--cds-magenta-850: #290815;
--cds-blue-30: #f0f7fe;
--cds-blue-90: #d1e6fb;
--cds-chart-reference-tint: hsl(from #878787 h s l / 15%);
--cds-chart-status-critical: #dc3c3d;
--cds-chart-sequential-2: #9dc8f7;
--cds-fill-pro-hover: #6a4ce2;
--cds-scroll-fade-y-active: 0;
--cds-chart-axis: #c2c2c2;
--cds-slider-handle-shadow-depth: hsl(from #0b0b0b h s l / 6%);
--cds-bg-neutral-hover: #00000013;
--color-blue-350: #519ced;
--cds-red-30: #fef2f2;
--cds-green-840: #121e12;
--cds-red-810: #420e0f;
--cds-checkbox-glyph: calc(1rem * 1);
--cds-font-wght-bold: normal;
--cds-yellow-750: #442800;
--cds-font-size-caption: calc(.75rem * 1);
--cds-toolbar-strip: 1px;
--cds-editor-collaborator-5: #9b6503;
--cds-border-pro: color-mix(in srgb, #785ee8 22.2%, transparent);
--cds-text-disabled: hsl(from #0b0b0b h s l / 35%);
--cds-aqua-450: #019c7f;
--cds-editor-selection-pro: #785ee8;
--cds-bg-accent-halo: color-mix(in srgb, #257de0 12%, transparent);
--cds-blue-60: #e2effb;
--fwm: 435;
--cds-neutral-200: #c2c2c2;
--cds-red-650: #8d1e21;
--cds-fill-accent: #257de0;
--cds-blue-650: #0f4a96;
--cds-green-0: #fff;
--cds-fill-pro: #785ee8;
--cds-bg-success: color-mix(in srgb, #10a122 14%, transparent);
--cds-role-success-700: #0a4d10;
--tw-space-y-reverse: 0;
--cds-role-accent-fill-hover: #2370cd;
--cds-text-git-added: #1e9e3c;
--cds-aqua-820: #022321;
--cds-role-pro-on: #fff;
--cds-violet-30: #f7f5ff;
--cds-chart-categorical-6: #008a17;
--cds-role-pro-600: #5437b8;
--cds-bg-warning--mix: #fbb315 12%;
--cds-neutral-800: #202020;
--cds-border-git-removed: color-mix(in srgb, #cd2054 40%, transparent);
--cds-aqua-700: #01453f;
--cds-bg-git-draft: color-mix(in srgb, #737373 20%, transparent);
--color-yellow-350: #d28e05;
--cds-message-actions-opacity: 1;
--cds-chart-grid: hsl(from #0b0b0b h s l / 10%);
--cds-red-880: #1a0d0b;
--cds-switch-knob: #fff;
--tw-drop-shadow-alpha: 100%;
--cds-sheet-shadow: 0 8px 0 22.1px #00000002, 0 8px 0 15.5px #00000002, 0 8px 0 11.8px #00000002, 0 8px 0 8.9px #00000002, 0 8px 0 6.5px #00000002, 0 8px 0 4.3px #00000002, 0 8px 0 2.3px #00000002, 0 8px 0 .3px #00000002, 0 8px 0 -1.7px #00000002, 0 8px 0 -3.7px #00000002, 0 8px 0 -5.8px #00000002, 0 2px 0 5px #00000002, 0 2px 0 3.1px #00000002, 0 2px 0 2.1px #00000002, 0 2px 0 1.2px #00000002, 0 2px 0 .4px #00000002, 0 2px 0 -.3px #00000002, 0 2px 0 -1.1px #00000002;
--cds-border-success: color-mix(in srgb, #10a122 25.6%, transparent);
--radius-composer: calc(.875rem * 1);
--cds-avatar-sm: calc(1.5rem * 1);
--gap-sm: calc(.75rem * 1);
--cds-leading-body: calc(1.25rem * 1);
--cds-gray-450: #797979;
--font-anthropic-sans-display: "anthropic-sans-display", "anthropic-sans", "anthropic-sans-roman-fallback", system-ui, "Segoe UI", Roboto, Helvetica, Arial, "PingFang SC", "PingFang TC", "Hiragino Sans", "Anthropic Ratio Fallback", "Apple SD Gothic Neo", sans-serif, "Kohinoor Devanagari", "Kohinoor Bangla", "Kohinoor Telugu", "Tamil Sangam MN", "Kohinoor Gujarati", "Malayalam Sangam MN", "Nirmala UI", "Noto Sans Devanagari UI", "Noto Sans Devanagari", "Noto Sans Bengali UI", "Noto Sans Bengali", "Noto Sans Telugu UI", "Noto Sans Telugu", "Noto Sans Tamil UI", "Noto Sans Tamil", "Noto Sans Gujarati UI", "Noto Sans Gujarati", "Noto Sans Kannada UI", "Noto Sans Kannada", "Noto Sans Malayalam UI", "Noto Sans Malayalam", Thonburi, "Leelawadee UI", "Noto Sans Thai UI", "Noto Sans Thai", Kefa, Ebrima, "Noto Sans Ethiopic", "Abyssinica SIL", sans-serif;
--cds-h-control--xs: calc(1.5rem * 1);
--cds-button-on-content: #fff9;
--cds-violet-10: #fdfbff;
```

## 二、顶层宏观骨架

```html
<body style="display: block; flex-direction: row; justify-content: normal; align-items: normal; width: 1528px; height: 828px; background-color: rgb(255, 255, 255); overflow: hidden">
  <div style="display: flex; flex-direction: column; justify-content: normal; align-items: normal; width: 1528px; height: 828px; overflow: clip">
    <div style="display: contents; flex-direction: row; justify-content: normal; align-items: normal">
      <div style="display: contents; flex-direction: row; justify-content: normal; align-items: normal">
        <!-- ... -->
      </div>
      <div style="display: contents; flex-direction: row; justify-content: normal; align-items: normal">
        <!-- ... -->
      </div>
    </div>
    <div style="display: flow-root; position: relative; flex-direction: row; justify-content: normal; align-items: normal; width: 1528px; height: 828px">
      <aside style="display: block; position: relative; flex-direction: row; justify-content: normal; align-items: normal; width: 0px; height: 828px">
        <!-- ... -->
      </aside>
      <div style="display: flex; position: relative; flex-direction: row; justify-content: normal; align-items: normal; width: 1528px; height: 828px">
        <!-- ... -->
      </div>
    </div>
    <span style="display: contents; flex-direction: row; justify-content: normal; align-items: normal">
      <span style="display: contents; flex-direction: row; justify-content: normal; align-items: normal">
        <!-- ... -->
      </span>
    </span>
    <span style="display: contents; flex-direction: row; justify-content: normal; align-items: normal">
    </span>
    <span style="display: contents; flex-direction: row; justify-content: normal; align-items: normal">
    </span>
    <span style="display: contents; flex-direction: row; justify-content: normal; align-items: normal">
    </span>
    <span style="display: contents; flex-direction: row; justify-content: normal; align-items: normal">
    </span>
    <span style="display: contents; flex-direction: row; justify-content: normal; align-items: normal">
    </span>
    <span style="display: contents; flex-direction: row; justify-content: normal; align-items: normal">
    </span>
    <span style="display: contents; flex-direction: row; justify-content: normal; align-items: normal">
    </span>
    <span style="display: contents; flex-direction: row; justify-content: normal; align-items: normal">
    </span>
    <span style="display: contents; flex-direction: row; justify-content: normal; align-items: normal">
    </span>
    <div style="display: block; position: absolute; flex-direction: row; justify-content: normal; align-items: normal; width: 1px; height: 1px; overflow: hidden">
    </div>
    <span style="display: contents; flex-direction: row; justify-content: normal; align-items: normal">
      <div style="display: block; flex-direction: row; justify-content: normal; align-items: normal; width: 1528px; height: 0px">
        <!-- ... -->
      </div>
    </span>
    <span style="display: contents; flex-direction: row; justify-content: normal; align-items: normal">
    </span>
    <span style="display: contents; flex-direction: row; justify-content: normal; align-items: normal">
    </span>
    <span style="display: contents; flex-direction: row; justify-content: normal; align-items: normal">
    </span>
  </div>
  <div style="display: block; flex-direction: row; justify-content: normal; align-items: normal; width: 1528px; height: 0px">
  </div>
  <span style="display: block; position: absolute; flex-direction: row; justify-content: normal; align-items: normal; width: 1px; height: 1px; overflow: hidden">
    <span style="display: block; flex-direction: row; justify-content: normal; align-items: normal; width: 1px; height: 0px">
    </span>
  </span>
  <span style="display: block; flex-direction: row; justify-content: normal; align-items: normal; width: 1528px; height: 0px">
  </span>
  <span style="display: block; position: absolute; flex-direction: row; justify-content: normal; align-items: normal; width: 1px; height: 1px; overflow: hidden">
    <span style="display: block; flex-direction: row; justify-content: normal; align-items: normal; width: 1px; height: 0px">
    </span>
  </span>
  <span style="display: block; flex-direction: row; justify-content: normal; align-items: normal; width: 1528px; height: 0px">
  </span>
  <div style="display: block; flex-direction: row; justify-content: normal; align-items: normal; width: 1528px; height: 0px">
    <div style="display: block; flex-direction: row; justify-content: normal; align-items: normal; width: 1528px; height: 0px">
      <div style="display: block; flex-direction: row; justify-content: normal; align-items: normal; width: 1528px; height: 0px">
        <!-- ... -->
      </div>
    </div>
  </div>
  <div style="display: block; flex-direction: row; justify-content: normal; align-items: normal; width: 1528px; height: 0px">
  </div>
  <div style="display: block; flex-direction: row; justify-content: normal; align-items: normal; width: 1528px; height: 0px">
    <div style="display: block; flex-direction: row; justify-content: normal; align-items: normal; width: 1528px; height: 0px">
    </div>
  </div>
</body>

```

请用 Tailwind CSS 重写响应式页面基础框架。
