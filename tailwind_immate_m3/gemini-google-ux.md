
# 网页前端设计规范与宏观布局提取

- **来源**: Material Design 3 - Google Gemini (https://gemini.google.com)

## 一、全局 CSS 变量

```css
--mat-focus-indicator-fallback-border-style: none;
--lm-glow-body-base: rgba(0, 0, 0, 0);
--mat-focus-indicator-display: block;
--mat-focus-indicator-border-width: 1px;
--mat-focus-indicator-border-color: black;
--lm-glow-body-mid: rgba(0, 0, 0, 0);
--mat-sys-on-surface: initial;
--gds-type-scale-default-wdth: "wdth" 100;
--gds-type-scale-default-slnt: "slnt" 0;
--gds-type-scale-default-rond: "ROND" 0;
--gds-type-scale-default-wght: "wght" 400;
--gds-type-scale-default-rond: var(--gem-sys-typography-type-scale--body-l-font-rond);
--gds-type-scale-default-wdth: var(--gem-sys-typography-type-scale--body-l-font-width);
--gds-type-scale-default-wght: var(--gem-sys-typography-type-scale--body-l-font-wght);
--gds-type-scale-bold-wght: var(
    --gem-sys-typography-type-scale-emphasized--emphasized-body-l-font-wght,"wght" 540
  );
--gds-type-scale-default-rond: var(--gem-sys-typography-type-scale--body-m-font-rond);
--gds-type-scale-default-wdth: var(--gem-sys-typography-type-scale--body-m-font-width);
--gds-type-scale-default-wght: var(--gem-sys-typography-type-scale--body-m-font-wght);
--gds-type-scale-bold-wght: var(
    --gem-sys-typography-type-scale-emphasized--emphasized-body-m-font-wght,"wght" 540
  );
--gds-type-scale-default-rond: var(--gem-sys-typography-type-scale--body-m-alt-font-rond);
--gds-type-scale-default-wdth: var(--gem-sys-typography-type-scale--body-m-alt-font-width);
--gds-type-scale-default-wght: var(--gem-sys-typography-type-scale--body-m-alt-font-wght);
--gds-type-scale-bold-wght: var(
    --gem-sys-typography-type-scale-emphasized--emphasized-body-m-alt-font-wght,"wght" 540
  );
--gds-type-scale-default-rond: var(--gem-sys-typography-type-scale--body-s-font-rond);
--gds-type-scale-default-wdth: var(--gem-sys-typography-type-scale--body-s-font-width);
--gds-type-scale-default-wght: var(--gem-sys-typography-type-scale--body-s-font-wght);
--gds-type-scale-bold-wght: var(
    --gem-sys-typography-type-scale-emphasized--emphasized-body-s-font-wght,"wght" 540
  );
--gds-type-scale-default-rond: var(--gem-sys-typography-type-scale-emphasized--emphasized-body-xl-font-rond);
--gds-type-scale-default-wdth: var(--gem-sys-typography-type-scale-emphasized--emphasized-body-xl-font-width);
--gds-type-scale-default-wght: var(--gem-sys-typography-type-scale-emphasized--emphasized-body-xl-font-wght);
--gds-type-scale-default-rond: var(--gem-sys-typography-type-scale-emphasized--emphasized-body-l-font-rond);
--gds-type-scale-default-wdth: var(--gem-sys-typography-type-scale-emphasized--emphasized-body-l-font-width);
--gds-type-scale-default-wght: var(--gem-sys-typography-type-scale-emphasized--emphasized-body-l-font-wght);
--gds-type-scale-default-rond: var(--gem-sys-typography-type-scale-emphasized--emphasized-body-m-font-rond);
--gds-type-scale-default-wdth: var(--gem-sys-typography-type-scale-emphasized--emphasized-body-m-font-width);
--gds-type-scale-default-wght: var(--gem-sys-typography-type-scale-emphasized--emphasized-body-m-font-wght);
--gds-type-scale-default-rond: var(--gem-sys-typography-type-scale-emphasized--emphasized-body-s-font-rond);
--gds-type-scale-default-wdth: var(--gem-sys-typography-type-scale-emphasized--emphasized-body-s-font-width);
--gds-type-scale-default-wght: var(--gem-sys-typography-type-scale-emphasized--emphasized-body-s-font-wght);
--mat-focus-indicator-border-color: var(--mat-sys-secondary,black);
--bard-color-neutral-90: #e3e3e3;
--bard-color-neutral-95: #f2f2f2;
--bard-color-neutral-96: #f4f3f2;
--bard-color-enterprise-greeting: #c7c7c7;
--bard-color-custom-primary-container: #d3e3fd;
--bard-color-surface-tint: #6991d6;
--bard-color-tertiary-60: #1ea446;
--bard-color-surface-3-opacity-11: rgba(105,145,214,0.1098039216);
--bard-color-surface-5-opacity-14: rgba(105,145,214,0.1411764706);
--bard-color-footer-background: #f8f9fa;
--bard-color-draft-chip-background: #e8eaed;
--bard-color-sidenav-background-desktop: #e9eef6;
--bard-color-sidenav-background-mobile: var(--gem-sys-color--surface-container);
--bard-color-mode-switcher-container: var(--gem-sys-color--surface-container);
--bard-color-mode-switcher-slider: var(--gem-sys-color--surface-bright);
--bard-color-inverse-primary-background: #000;
--bard-color-on-tonal-container: #041e49;
--bard-color-response-container-flipped-background: #f3f6fc;
--bard-color-sos-footer: #757575;
--bard-color-code-comment: #5f6368;
--bard-color-code-variables: #d93025;
--bard-color-code-literal: #b55908;
--bard-color-code-class: #996900;
--bard-color-code-string: #188038;
--bard-color-code-quotes-and-meta: #1967d2;
--bard-color-code-keyword: #8430ce;
--bard-color-code-chip-foreground: #8430ce;
--bard-color-code-chip-background: #f7e3ff;
--bard-color-code-chip-background-selected: #f0c6ff;
--bard-color-continue-chat-discovery-tooltip-button-text: #0b57d0;
--bard-color-fact-check-tooltip-entailed-highlight: #ddf8d8;
--bard-color-fact-check-tooltip-entailed-selected: rgba(128,218,128,0.75);
--bard-color-fact-check-tooltip-contradictory-highlight: #ffede1;
--bard-color-fact-check-tooltip-contradictory-selected: rgba(255,182,131,0.75);
--bard-color-fact-check-button-complete: #d3e3fd;
--bard-color-fact-title: #006c35;
--bard-color-fact-title-invalid: #9a4600;
--bard-color-recitation-background: #e7f2ff;
--bard-color-tooltip-box-shadow: rgba(60,64,67,0.16);
--bard-color-sentence-prefix-color: #000;
--bard-color-sentence-words-color: #80868b;
--bard-color-image-overlay-background: rgba(255,255,255,0.75);
--bard-color-pup-banner: #fbbc04;
--bard-color-share-link: #0842a0;
--bard-color-strong-focus-indicator: #000;
--bard-color-inverse-strong-focus-indicator: #fff;
--bard-color-tool-fuse-background-left: #dddeff;
--bard-color-tool-fuse-background-middle: #e7e9fe;
--bard-color-tool-fuse-background-right: #f3f6fc;
--bard-color-tool-fuse-foreground-left: #cbddff;
--bard-color-tool-fuse-foreground-middle: #d8e2ff;
--bard-color-tool-fuse-foreground-right: #ccceff;
--bard-color-bard-avatar-v2-basic-circle-stop-1: #9168c0;
--bard-color-bard-avatar-v2-basic-circle-stop-2: #5684d1;
--bard-color-bard-avatar-v2-basic-circle-stop-3: #1ba1e3;
--bard-color-bard-avatar-v2-advanced-circle-stop-1: #9e72ba;
--bard-color-bard-avatar-v2-advanced-circle-stop-2: #d65c67;
--bard-color-bard-avatar-v2-advanced-circle-stop-3: #d6635c;
--bard-color-avatar-ring-gradient-end: #a9a8ff;
--bard-color-icon-separator: #d9d9d9;
--bard-color-chrome-experiment-badge: #1b6ef3;
--bard-color-onegooglebar-product-controls: #5f6368;
--bard-color-share-title-card-border: #c4c7c5;
--bard-color-share-selected-title-card-border: #0b57d0;
--bard-color-share-social-media-icon-focus: #e9eef6;
--bard-color-share-social-media-icon-background: #f8fafd;
--bard-color-form-field-outline: #80868b;
--bard-color-form-field-outline-active: #1a73e8;
--bard-color-form-field-outline-hover: #202124;
--bard-color-form-field-placeholder: #5f6368;
--bard-color-zero-state-card-selected: #d3e3fd;
--bard-color-zero-state-prompt-chip-background: #d3e3fd;
--bard-color-zero-state-prompt-chip-text: #0b57d0;
--bard-color-processing-animation-color-1: #e3e3e3;
--bard-color-processing-animation-color-2: #f0f4f9;
--bard-color-onhover-conversation-metadata-button-v2: #dde3ea;
--bard-color-new-conversation-button: #dde3ea;
--bard-color-on-new-conversation-button: #444746;
--bard-color-icon-container-background: #fff;
--bard-color-bot-power-up-button-background: #e8eaed;
--bard-color-bot-onboarding-banner-bg-step-1: #efdbff;
--bard-color-bot-onboarding-banner-bg-step-2: #c2e7ff;
--bard-color-bot-onboarding-banner-bg-step-3: #c2e7ff;
--bard-color-bot-onboarding-banner-bg-step-4: #efdbff;
--bard-color-bot-logo-bg-default: #e1e3e1;
--bard-color-bot-logo-text-default: #5c5f5e;
--bard-color-bot-logo-border-default: #a9acaa;
--bard-color-lightbox-background: #fff;
--bard-color-lightbox-editing-text: #e0e0e0;
--bard-color-lightbox-input-background: rgba(28,28,30,0.82);
--bard-color-lightbox-input-placeholder-text: #808080;
--bard-color-lightbox-input-scrollbar: #3a3a3a;
--bard-color-lightbox-input-button: #282a2c;
--bard-color-lightbox-input-hover-background: rgba(255,255,255,0.08);
--bard-color-lightbox-top-action-menu-active-background: rgba(17,19,21,0.14);
--bard-color-lightbox-top-action-menu-background: rgba(244,237,223,0.61);
--bard-color-lightbox-top-action-menu-border: rgba(17,19,21,0.14);
--bard-color-lightbox-top-action-menu-box-shadow: rgba(0,0,0,0.16);
--bard-color-lightbox-top-action-menu-hover-background: rgba(17,19,21,0.08);
--bard-color-lightbox-top-action-menu-item: #1d1b16;
--bard-color-lightbox-send-button-active: #1f3b9b;
--bard-color-lightbox-editing-tool-text: #fdfcfc;
--bard-color-lightbox-editing-tool-text-shadow: rgba(0,0,0,0.7);
--bard-color-lightbox-editing-tool-selected-text: #e0e0e0;
--bard-color-lightbox-editing-tool-inactive-text: rgba(255,255,255,0.65);
--bard-color-lightbox-editing-tool-button: rgba(255,255,255,0.55);
--bard-color-lightbox-editing-tool-button-active-background: rgba(255,255,255,0.18);
--bard-color-lightbox-editing-tool-button-background: rgba(255,255,255,0.1);
--bard-color-lightbox-editing-tool-button-border: rgba(255,255,255,0.12);
--bard-color-lightbox-editing-tool-button-shadow: rgba(0,0,0,0.25);
```

## 二、顶层宏观骨架

```html
<body style="display: flex; flex-direction: column; justify-content: normal; align-items: normal; width: 1528px; height: 828px; background-color: rgb(250, 249, 249)">
  <div style="display: flex; position: fixed; flex-direction: row; justify-content: flow-end; align-items: normal; width: 0px; height: 48px">
    <div style="display: block; position: relative; flex-direction: row; justify-content: normal; align-items: normal; width: 12px; height: 48px">
      <div style="display: flex; flex-direction: row; justify-content: flow-end; align-items: center; width: 12px; height: 48px">
        <!-- ... -->
      </div>
    </div>
  </div>
  <chat-app-orchestrator style="display: flex; flex-direction: column; justify-content: normal; align-items: normal; width: 1528px; height: 828px">
    <chat-app style="display: flex; flex-direction: column; justify-content: normal; align-items: normal; width: 1528px; height: 828px; overflow: auto hidden">
      <main style="display: flex; position: relative; flex-direction: column; justify-content: normal; align-items: normal; width: 1528px; height: 828px">
        <!-- ... -->
      </main>
    </chat-app>
  </chat-app-orchestrator>
  <div style="display: block; position: absolute; flex-direction: row; justify-content: normal; align-items: normal; width: 1px; height: 1px; overflow: hidden">
  </div>
  <div style="display: block; flex-direction: row; justify-content: normal; align-items: normal; width: 1528px; height: 0px">
  </div>
  <div style="display: block; position: absolute; flex-direction: row; justify-content: normal; align-items: normal; width: 1px; height: 1px; overflow: hidden">
    <div style="display: block; flex-direction: row; justify-content: normal; align-items: normal; width: 1px; height: 23.2px">
    </div>
    <div style="display: block; flex-direction: row; justify-content: normal; align-items: normal; width: 1px; height: 23.2px">
    </div>
    <div style="display: block; flex-direction: row; justify-content: normal; align-items: normal; width: 1px; height: 23.2px">
    </div>
    <div style="display: block; flex-direction: row; justify-content: normal; align-items: normal; width: 1px; height: 23.2px">
    </div>
    <div style="display: block; flex-direction: row; justify-content: normal; align-items: normal; width: 1px; height: 23.2px">
    </div>
    <div style="display: block; flex-direction: row; justify-content: normal; align-items: normal; width: 1px; height: 23.2px">
    </div>
    <div style="display: block; flex-direction: row; justify-content: normal; align-items: normal; width: 1px; height: 23.2px">
    </div>
    <div style="display: block; flex-direction: row; justify-content: normal; align-items: normal; width: 1px; height: 23.2px">
    </div>
    <div style="display: block; flex-direction: row; justify-content: normal; align-items: normal; width: 1px; height: 23.2px">
    </div>
    <div style="display: block; flex-direction: row; justify-content: normal; align-items: normal; width: 1px; height: 23.2px">
    </div>
    <div style="display: block; flex-direction: row; justify-content: normal; align-items: normal; width: 1px; height: 23.2px">
    </div>
    <div style="display: block; flex-direction: row; justify-content: normal; align-items: normal; width: 1px; height: 23.2px">
    </div>
    <div style="display: block; flex-direction: row; justify-content: normal; align-items: normal; width: 1px; height: 23.2px">
    </div>
    <div style="display: block; flex-direction: row; justify-content: normal; align-items: normal; width: 1px; height: 23.2px">
    </div>
    <div style="display: block; flex-direction: row; justify-content: normal; align-items: normal; width: 1px; height: 23.2px">
    </div>
    <div style="display: block; flex-direction: row; justify-content: normal; align-items: normal; width: 1px; height: 23.2px">
    </div>
    <div style="display: block; flex-direction: row; justify-content: normal; align-items: normal; width: 1px; height: 23.2px">
    </div>
    <div style="display: block; flex-direction: row; justify-content: normal; align-items: normal; width: 1px; height: 23.2px">
    </div>
    <div style="display: block; flex-direction: row; justify-content: normal; align-items: normal; width: 1px; height: 23.2px">
    </div>
    <div style="display: block; flex-direction: row; justify-content: normal; align-items: normal; width: 1px; height: 23.2px">
    </div>
    <div style="display: block; flex-direction: row; justify-content: normal; align-items: normal; width: 1px; height: 23.2px">
    </div>
    <div style="display: block; flex-direction: row; justify-content: normal; align-items: normal; width: 1px; height: 23.2px">
    </div>
  </div>
</body>

```

请用 Tailwind CSS 重写响应式页面基础框架。
