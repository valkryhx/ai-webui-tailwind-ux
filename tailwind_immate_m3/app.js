/* ==========================================================================
   Google Gemini · Material Design 3 (Pure Tailwind + Vanilla JS)
   Complete Interactive Application Controller
   ========================================================================== */

(() => {
  'use strict';

  // --------------------------------------------------------------------------
  // 1. Static Catalog Data (Models, Gems, Prompt Suggestions, Seed Chats)
  // --------------------------------------------------------------------------
  const MODELS = [
    {
      id: 'gemini-2.5-flash',
      name: '2.5 Flash',
      title: 'Gemini 2.5 Flash',
      desc: '日常任务极速响应，兼顾流畅推理与低延迟',
      badge: '默认',
      icon: 'bolt',
    },
    {
      id: 'gemini-2.5-pro',
      name: '2.5 Pro',
      title: 'Gemini 2.5 Pro',
      desc: '深度推理、复杂代码架构与长上下文分析',
      badge: 'Pro',
      icon: 'auto_awesome',
    },
    {
      id: 'gemini-deep-research',
      name: 'Deep Research',
      title: '2.5 Pro + Deep Research',
      desc: '多步骤自主检索并生成带引用的深度研究报告',
      badge: '研究',
      icon: 'travel_explore',
    },
  ];

  const GEMS = [
    {
      id: 'architect',
      name: '代码架构师',
      icon: 'terminal',
      tint: 'text-primary bg-primary-container/70',
      subtitle: '专注于前端工程、Tailwind CSS 与可维护架构审查',
    },
    {
      id: 'writer',
      name: '写作润色师',
      icon: 'ink_pen',
      tint: 'text-tertiary bg-tertiary/15',
      subtitle: '帮你打磨清晰、有说服力的产品文档与技术文章',
    },
    {
      id: 'brainstorm',
      name: '头脑风暴伙伴',
      icon: 'lightbulb',
      tint: 'text-[#b55908] dark:text-[#fdd663] bg-[#ffede1] dark:bg-[#fdd663]/15',
      subtitle: '发散创意、拆解复杂问题并快速形成可执行方案',
    },
  ];

  const SUGGESTIONS = [
    {
      icon: 'palette',
      label: '设计系统',
      text: '用 Tailwind CSS 写一个符合 Material Design 3 态层规范的胶囊按钮组件',
    },
    {
      icon: 'code',
      label: '前端架构',
      text: '解释 M3 的 Tonal Surface 色调层级为什么比传统阴影更适合深色模式',
    },
    {
      icon: 'travel_explore',
      label: '行程规划',
      text: '帮我规划一份 3 天京都建筑与咖啡馆深度漫游路线',
    },
    {
      icon: 'bug_report',
      label: '代码审查',
      text: '写一个支持中断和流式渲染的原生 JavaScript 异步打字机控制器',
    },
  ];

  const SEED_CONVERSATIONS = [
    {
      id: 'conv-m3-tailwind',
      title: 'Tailwind 复刻 Gemini M3 风格',
      pinned: true,
      gemId: null,
      modelId: 'gemini-2.5-pro',
      updatedAt: Date.now() - 1000 * 60 * 12,
      messages: [
        {
          id: 'm1',
          role: 'user',
          text: '如何用纯 Tailwind CSS 还原 Google Gemini 的 Material Design 3 色调层级和动态态层？',
          attachments: [{ name: 'gemini-google-ux.md', type: 'code', size: '14.4 KB' }],
        },
        {
          id: 'm2',
          role: 'model',
          modelName: 'Gemini 2.5 Pro',
          thinking:
            '1. 解析 gemini-google-ux.md 中的 --bard-color-* 与 M3 surface-container 色阶。\n2. 用 CSS 变量 + RGB 通道映射 Tailwind 语义色，确保 /[0.08] 与 /[0.12] 态层透明度精准生效。\n3. 给出可直接复用的胶囊按钮与输入框容器示例。',
          factChecked: true,
          text: `要像素级还原 **Google Gemini (Material Design 3)** 的现代极简质感，核心在于放弃厚重的 \`shadow-md\` / \`shadow-lg\`，改用 **Tonal Surface 色调层级** 与 **8% / 12% 动态态层（State Layers）**：

### 1. 五阶色调表面层级
- **画布背景**：\`--md-sys-color-surface\`（浅色 \`#faf9f9\` / 深色 \`#131314\`）
- **侧边栏容器**：\`--md-sys-color-surface-container\`（浅色 \`#f0f4f9\` / 深色 \`#1e1f20\`）
- **高亮卡片 / 气泡**：\`--md-sys-color-surface-container-high\`（浅色 \`#e9eef6\` / 深色 \`#282a2c\`）
- **选中胶囊**：\`--md-sys-color-primary-container\`（浅色 \`#d3e3fd\` / 深色 \`#004a77\`）

### 2. M3 动态态层代码片段
\`\`\`html
<!-- M3 胶囊按钮：使用 8% Hover / 12% Active 态层 -->
<button
  class="inline-flex h-10 items-center gap-2 rounded-full bg-surface-container-high
         px-4 text-sm font-medium text-on-surface transition duration-200
         hover:bg-on-surface/[0.08] active:bg-on-surface/[0.12]"
>
  <span class="material-symbols-outlined text-[20px]">edit_square</span>
  <span>发起新对话</span>
</button>
\`\`\`

你可以点击右上角的 **「M3 组件库」** 标签，直接交互检视当前页面中提取的完整设计令牌与组件规范。`,
        },
      ],
    },
    {
      id: 'conv-code-highlight',
      title: 'Bard 代码块高亮与复制组件',
      pinned: false,
      gemId: 'architect',
      modelId: 'gemini-2.5-flash',
      updatedAt: Date.now() - 1000 * 60 * 95,
      messages: [
        {
          id: 'm3',
          role: 'user',
          text: '给我一个原生 JS 自适应高度 textarea 的最佳实践实现。',
          attachments: [],
        },
        {
          id: 'm4',
          role: 'model',
          modelName: 'Gemini 2.5 Flash',
          thinking: '检查 scrollHeight 重置策略与最大高度阈值，避免输入换行时出现布局抖动。',
          factChecked: false,
          text: `在 Gemini 的底部悬浮大圆角输入栏中，\`textarea\` 会随内容平滑增高，超过 \`200px\` 后切换为内部滚动：

\`\`\`javascript
// M3 Composer 自适应高度控制
function autoResizeComposer(textarea, maxHeight = 200) {
  textarea.style.height = 'auto';
  const nextHeight = Math.min(textarea.scrollHeight, maxHeight);
  textarea.style.height = nextHeight + 'px';
  textarea.style.overflowY = textarea.scrollHeight > maxHeight ? 'auto' : 'hidden';
}
\`\`\`

结合 \`Enter\` 发送、\`Shift + Enter\` 换行，即可获得与原生 Gemini Web 端一致的输入手感。`,
        },
      ],
    },
  ];

  // --------------------------------------------------------------------------
  // 2. Application State
  // --------------------------------------------------------------------------
  const STORAGE_KEY = 'gemini-m3-tailwind-state-v1';

  const state = {
    conversations: [],
    activeConvId: null, // null => Zero-state welcome
    activeModelId: 'gemini-2.5-flash',
    activeGemId: null,
    activeTools: new Set(),
    attachments: [],
    tempChat: false,
    sidebarCollapsed: false,
    wideView: false,
    activeView: 'chat', // 'chat' | 'kit'
    searchQuery: '',
    isStreaming: false,
    streamAbortController: null,
    isRecording: false,
    recordingTimer: null,
  };

  // --------------------------------------------------------------------------
  // 3. DOM References
  // --------------------------------------------------------------------------
  const dom = {
    sidebar: document.getElementById('sidebar'),
    mobileBackdrop: document.getElementById('mobileBackdrop'),
    sidebarToggleBtn: document.getElementById('sidebarToggleBtn'),
    mobileMenuBtn: document.getElementById('mobileMenuBtn'),
    sidebarSearchToggleBtn: document.getElementById('sidebarSearchToggleBtn'),
    sidebarSearchWrap: document.getElementById('sidebarSearchWrap'),
    sidebarSearchInput: document.getElementById('sidebarSearchInput'),
    sidebarSearchClear: document.getElementById('sidebarSearchClear'),
    newChatBtn: document.getElementById('newChatBtn'),
    gemsList: document.getElementById('gemsList'),
    recentChatsList: document.getElementById('recentChatsList'),
    recentCount: document.getElementById('recentCount'),
    openShowcaseSidebarBtn: document.getElementById('openShowcaseSidebarBtn'),
    settingsMenuBtn: document.getElementById('settingsMenuBtn'),
    settingsMenu: document.getElementById('settingsMenu'),
    menuThemeToggle: document.getElementById('menuThemeToggle'),
    menuThemeIcon: document.getElementById('menuThemeIcon'),
    menuThemeSwitch: document.getElementById('menuThemeSwitch'),
    menuThemeKnob: document.getElementById('menuThemeKnob'),
    menuCompactWidthToggle: document.getElementById('menuCompactWidthToggle'),
    wideViewCheck: document.getElementById('wideViewCheck'),
    menuExportChat: document.getElementById('menuExportChat'),
    menuClearHistory: document.getElementById('menuClearHistory'),

    modelSwitcherBtn: document.getElementById('modelSwitcherBtn'),
    modelMenu: document.getElementById('modelMenu'),
    modelOptions: document.getElementById('modelOptions'),
    activeModelSubtitle: document.getElementById('activeModelSubtitle'),
    activeGemBadge: document.getElementById('activeGemBadge'),
    activeGemIcon: document.getElementById('activeGemIcon'),
    activeGemName: document.getElementById('activeGemName'),
    clearGemBtn: document.getElementById('clearGemBtn'),

    viewChatTab: document.getElementById('viewChatTab'),
    viewKitTab: document.getElementById('viewKitTab'),
    backToChatBtn: document.getElementById('backToChatBtn'),
    tempChatBtn: document.getElementById('tempChatBtn'),
    tempChatBanner: document.getElementById('tempChatBanner'),
    headerThemeBtn: document.getElementById('headerThemeBtn'),
    headerThemeIcon: document.getElementById('headerThemeIcon'),
    accountBtn: document.getElementById('accountBtn'),
    accountMenu: document.getElementById('accountMenu'),

    chatView: document.getElementById('chatView'),
    kitView: document.getElementById('kitView'),
    chatScrollContainer: document.getElementById('chatScrollContainer'),
    chatContentColumn: document.getElementById('chatContentColumn'),
    composerColumn: document.getElementById('composerColumn'),
    zeroState: document.getElementById('zeroState'),
    zeroStateSubtitle: document.getElementById('zeroStateSubtitle'),
    suggestionChips: document.getElementById('suggestionChips'),
    messagesList: document.getElementById('messagesList'),

    attachmentStrip: document.getElementById('attachmentStrip'),
    composerInput: document.getElementById('composerInput'),
    fileUploadInput: document.getElementById('fileUploadInput'),
    plusMenuBtn: document.getElementById('plusMenuBtn'),
    plusMenu: document.getElementById('plusMenu'),
    actionUploadLocal: document.getElementById('actionUploadLocal'),
    actionAttachSampleImage: document.getElementById('actionAttachSampleImage'),
    actionAttachSampleCode: document.getElementById('actionAttachSampleCode'),
    voiceBtn: document.getElementById('voiceBtn'),
    voiceIcon: document.getElementById('voiceIcon'),
    sendOrStopBtn: document.getElementById('sendOrStopBtn'),
    sendOrStopIcon: document.getElementById('sendOrStopIcon'),

    snackbar: document.getElementById('snackbar'),
    snackbarIcon: document.getElementById('snackbarIcon'),
    snackbarText: document.getElementById('snackbarText'),
  };

  // --------------------------------------------------------------------------
  // 4. Utilities (Escape, Toast, Markdown + Bard Syntax Highlighter)
  // --------------------------------------------------------------------------
  let snackbarTimer = null;
  function showToast(message, icon = 'check_circle') {
    dom.snackbarText.textContent = message;
    dom.snackbarIcon.textContent = icon;
    dom.snackbar.classList.remove('opacity-0', 'translate-y-4');
    dom.snackbar.classList.add('opacity-100', 'translate-y-0');
    clearTimeout(snackbarTimer);
    snackbarTimer = setTimeout(() => {
      dom.snackbar.classList.add('opacity-0', 'translate-y-4');
      dom.snackbar.classList.remove('opacity-100', 'translate-y-0');
    }, 2400);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function highlightCode(rawCode, lang) {
    const escaped = escapeHtml(rawCode);
    const l = (lang || '').toLowerCase();
    const tokens = [];
    const placeholder = (html) => {
      const idx = tokens.push(html) - 1;
      return `@@TOK_${idx}@@`;
    };

    if (l === 'html' || l === 'xml') {
      let html = escaped
        .replace(/(&lt;!--[\s\S]*?--&gt;)/g, (m) => placeholder(`<span class="tok-cm">${m}</span>`))
        .replace(/(&quot;[^&]*?&quot;|&#39;[^&#]*?&#39;)/g, (m) => placeholder(`<span class="tok-str">${m}</span>`))
        .replace(/(&lt;\/?[a-zA-Z0-9-]+)/g, (m) => placeholder(`<span class="tok-kw">${m}</span>`))
        .replace(/(\s[a-zA-Z0-9:-]+)(=)/g, (_, attr, eq) => `${placeholder(`<span class="tok-var">${attr}</span>`)}${eq}`)
        .replace(/(&gt;)/g, (m) => placeholder(`<span class="tok-kw">${m}</span>`));
      return html.replace(/@@TOK_(\d+)@@/g, (_, idx) => tokens[Number(idx)]);
    }

    // JS / TS / CSS / Python lightweight tokenizer
    let code = escaped
      .replace(/(\/\/[^\n]*|#[^\n]*|\/\*[\s\S]*?\*\/)/g, (m) => placeholder(`<span class="tok-cm">${m}</span>`))
      .replace(/(&#39;[^&#]*?&#39;|&quot;[^&]*?&quot;|`[^`]*?`)/g, (m) => placeholder(`<span class="tok-str">${m}</span>`))
      .replace(
        /\b(const|let|var|function|return|if|else|for|while|async|await|class|import|export|from|default|new|try|catch|def|True|False|None)\b/g,
        '<span class="tok-kw">$1</span>'
      )
      .replace(/\b(\d+(?:\.\d+)?(?:px|rem|em|%|ms|s)?)\b/g, '<span class="tok-num">$1</span>')
      .replace(/\b([a-zA-Z_$][\w$]*)(?=\s*\()/g, '<span class="tok-fn">$1</span>');

    code = code.replace(/@@TOK_(\d+)@@/g, (_, idx) => tokens[Number(idx)]);
    return code;
  }

  function renderMarkdown(md) {
    const codeBlocks = [];
    let text = md.replace(/```([\w-]*)\n([\s\S]*?)```/g, (_, lang, code) => {
      const idx = codeBlocks.length;
      codeBlocks.push({ lang: lang || 'text', code: code.replace(/\n$/, '') });
      return `\n@@CODEBLOCK_${idx}@@\n`;
    });

    const lines = text.split('\n');
    const htmlParts = [];
    let inList = false;

    const formatInline = (line) =>
      escapeHtml(line)
        .replace(/\*\*([^*]+)\*\*/g, '<strong class="font-medium text-on-surface">$1</strong>')
        .replace(
          /`([^`]+)`/g,
          '<code class="rounded-md px-1.5 py-0.5 font-mono text-[13px]" style="background-color:var(--bard-color-code-chip-background);color:var(--bard-color-code-chip-foreground);">$1</code>'
        );

    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line) {
        if (inList) {
          htmlParts.push('</ul>');
          inList = false;
        }
        continue;
      }

      const cbMatch = line.match(/^@@CODEBLOCK_(\d+)@@$/);
      if (cbMatch) {
        if (inList) {
          htmlParts.push('</ul>');
          inList = false;
        }
        const block = codeBlocks[Number(cbMatch[1])];
        const encodedCopy = encodeURIComponent(block.code);
        htmlParts.push(`
          <div class="my-4 overflow-hidden rounded-2xl border border-outline-variant/40" style="background-color: var(--bard-color-code-bg);">
            <div class="flex items-center justify-between px-4 py-2 text-xs text-on-surface-variant" style="background-color: var(--bard-color-code-header-bg);">
              <span class="font-mono font-medium">${escapeHtml(block.lang)}</span>
              <button
                type="button"
                data-copy-encoded="${encodedCopy}"
                class="copy-code-btn m3-state-layer inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs hover:bg-on-surface/[0.08] active:bg-on-surface/[0.12]"
              >
                <span class="material-symbols-outlined text-[15px]">content_copy</span>
                <span>复制代码</span>
              </button>
            </div>
            <pre class="overflow-x-auto p-4 font-mono text-[13px] leading-6 text-on-surface"><code>${highlightCode(block.code, block.lang)}</code></pre>
          </div>
        `);
        continue;
      }

      if (line.startsWith('### ')) {
        if (inList) {
          htmlParts.push('</ul>');
          inList = false;
        }
        htmlParts.push(`<h3 class="mt-4 mb-1.5 text-[16px] font-medium text-on-surface">${formatInline(line.slice(4))}</h3>`);
        continue;
      }

      if (line.startsWith('- ') || line.startsWith('* ')) {
        if (!inList) {
          htmlParts.push('<ul class="my-2 list-disc space-y-1.5 pl-5 text-[15px] leading-7 text-on-surface/95">');
          inList = true;
        }
        htmlParts.push(`<li>${formatInline(line.slice(2))}</li>`);
        continue;
      }

      if (inList) {
        htmlParts.push('</ul>');
        inList = false;
      }
      htmlParts.push(`<p class="my-2 text-[15px] leading-7 text-on-surface/95">${formatInline(line)}</p>`);
    }

    if (inList) htmlParts.push('</ul>');
    return htmlParts.join('');
  }

  // --------------------------------------------------------------------------
  // 5. Persistence
  // --------------------------------------------------------------------------
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.conversations) && parsed.conversations.length > 0) {
          state.conversations = parsed.conversations;
        } else {
          state.conversations = structuredClone(SEED_CONVERSATIONS);
        }
        if (parsed.activeModelId) state.activeModelId = parsed.activeModelId;
        if (typeof parsed.wideView === 'boolean') state.wideView = parsed.wideView;
      } else {
        state.conversations = structuredClone(SEED_CONVERSATIONS);
      }
    } catch {
      state.conversations = structuredClone(SEED_CONVERSATIONS);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          conversations: state.conversations,
          activeModelId: state.activeModelId,
          wideView: state.wideView,
        })
      );
    } catch {
      // Ignore storage quota errors
    }
  }

  // --------------------------------------------------------------------------
  // 6. Theme & Layout Helpers
  // --------------------------------------------------------------------------
  function syncThemeUI() {
    const isDark = document.documentElement.classList.contains('dark');
    dom.headerThemeIcon.textContent = isDark ? 'light_mode' : 'dark_mode';
    dom.menuThemeIcon.textContent = isDark ? 'light_mode' : 'dark_mode';
    if (isDark) {
      dom.menuThemeSwitch.classList.remove('bg-surface-container-highest');
      dom.menuThemeSwitch.classList.add('bg-primary');
      dom.menuThemeKnob.classList.remove('translate-x-1', 'bg-outline');
      dom.menuThemeKnob.classList.add('translate-x-5', 'bg-on-primary');
    } else {
      dom.menuThemeSwitch.classList.add('bg-surface-container-highest');
      dom.menuThemeSwitch.classList.remove('bg-primary');
      dom.menuThemeKnob.classList.add('translate-x-1', 'bg-outline');
      dom.menuThemeKnob.classList.remove('translate-x-5', 'bg-on-primary');
    }
  }

  function toggleTheme() {
    const isDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem('gemini-m3-theme', isDark ? 'dark' : 'light');
    syncThemeUI();
    showToast(isDark ? '已切换至深色主题 (M3 Dark)' : '已切换至浅色主题 (M3 Light)', isDark ? 'dark_mode' : 'light_mode');
  }

  function syncWideViewUI() {
    const maxW = state.wideView ? 'max-w-[1040px]' : 'max-w-[820px]';
    const prevW = state.wideView ? 'max-w-[820px]' : 'max-w-[1040px]';
    dom.chatContentColumn.classList.remove(prevW);
    dom.chatContentColumn.classList.add(maxW);
    dom.composerColumn.classList.remove(prevW);
    dom.composerColumn.classList.add(maxW);
    dom.wideViewCheck.classList.toggle('hidden', !state.wideView);
  }

  function setSidebarCollapsed(collapsed) {
    state.sidebarCollapsed = collapsed;
    dom.sidebar.dataset.collapsed = String(collapsed);
    dom.sidebarToggleBtn.setAttribute('aria-expanded', String(!collapsed));
    if (collapsed) {
      dom.sidebar.classList.remove('w-[280px]');
      dom.sidebar.classList.add('w-[72px]');
    } else {
      dom.sidebar.classList.remove('w-[72px]');
      dom.sidebar.classList.add('w-[280px]');
    }
  }

  function openMobileSidebar() {
    dom.sidebar.classList.remove('-translate-x-full');
    dom.mobileBackdrop.classList.remove('hidden');
  }

  function closeMobileSidebar() {
    dom.sidebar.classList.add('-translate-x-full');
    dom.mobileBackdrop.classList.add('hidden');
  }

  function switchView(view) {
    state.activeView = view;
    const isChat = view === 'chat';
    dom.chatView.classList.toggle('hidden', !isChat);
    dom.kitView.classList.toggle('hidden', isChat);

    // Update top segmented pill
    dom.viewChatTab.classList.toggle('bg-surface-bright', isChat);
    dom.viewChatTab.classList.toggle('text-on-surface', isChat);
    dom.viewChatTab.classList.toggle('text-on-surface-variant', !isChat);

    dom.viewKitTab.classList.toggle('bg-surface-bright', !isChat);
    dom.viewKitTab.classList.toggle('text-on-surface', !isChat);
    dom.viewKitTab.classList.toggle('text-on-surface-variant', isChat);

    closeMobileSidebar();
  }

  function closeAllMenus() {
    dom.modelMenu.classList.add('hidden');
    dom.modelSwitcherBtn.setAttribute('aria-expanded', 'false');
    dom.settingsMenu.classList.add('hidden');
    dom.settingsMenuBtn.setAttribute('aria-expanded', 'false');
    dom.plusMenu.classList.add('hidden');
    dom.plusMenuBtn.setAttribute('aria-expanded', 'false');
    dom.accountMenu.classList.add('hidden');
  }

  // --------------------------------------------------------------------------
  // 7. Render Functions
  // --------------------------------------------------------------------------
  function renderModelsMenu() {
    const active = MODELS.find((m) => m.id === state.activeModelId) || MODELS[0];
    dom.activeModelSubtitle.textContent = active.name;

    dom.modelOptions.innerHTML = MODELS.map((m) => {
      const selected = m.id === state.activeModelId;
      return `
        <button
          type="button"
          role="menuitemradio"
          aria-checked="${selected}"
          data-model-id="${m.id}"
          class="model-option m3-state-layer flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left ${
            selected ? 'bg-primary-container/60 text-on-primary-container' : 'text-on-surface hover:bg-on-surface/[0.08] active:bg-on-surface/[0.12]'
          }"
        >
          <span class="material-symbols-outlined mt-0.5 text-[20px] ${selected ? 'text-primary' : 'text-on-surface-variant'}">${m.icon}</span>
          <div class="min-w-0 flex-1">
            <div class="flex items-center gap-2">
              <span class="text-sm font-medium">${m.title}</span>
              <span class="rounded-full bg-surface-container-highest px-2 py-0.5 text-[10px] font-medium text-on-surface-variant">${m.badge}</span>
            </div>
            <p class="mt-0.5 text-xs text-on-surface-variant">${m.desc}</p>
          </div>
          ${selected ? '<span class="material-symbols-outlined mt-0.5 text-[18px] text-primary">check_circle</span>' : ''}
        </button>
      `;
    }).join('');
  }

  function renderGems() {
    dom.gemsList.innerHTML = GEMS.map((gem) => {
      const isSelected = state.activeGemId === gem.id;
      return `
        <button
          type="button"
          data-gem-id="${gem.id}"
          class="gem-item m3-state-layer flex h-10 w-full items-center gap-3 rounded-full px-3 text-left text-sm ${
            isSelected
              ? 'bg-primary-container text-on-primary-container font-medium'
              : 'text-on-surface-variant hover:bg-on-surface/[0.08] hover:text-on-surface active:bg-on-surface/[0.12]'
          }"
        >
          <span class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${gem.tint}">
            <span class="material-symbols-outlined text-[15px]">${gem.icon}</span>
          </span>
          <span class="truncate">${gem.name}</span>
        </button>
      `;
    }).join('');

    const activeGem = GEMS.find((g) => g.id === state.activeGemId);
    if (activeGem) {
      dom.activeGemBadge.classList.remove('hidden');
      dom.activeGemBadge.classList.add('inline-flex');
      dom.activeGemIcon.textContent = activeGem.icon;
      dom.activeGemName.textContent = activeGem.name;
      dom.zeroStateSubtitle.textContent = activeGem.subtitle;
    } else {
      dom.activeGemBadge.classList.add('hidden');
      dom.activeGemBadge.classList.remove('inline-flex');
      dom.zeroStateSubtitle.textContent = '今天想一起探索什么？';
    }
  }

  function renderRecentChats() {
    const q = state.searchQuery.trim().toLowerCase();
    const list = [...state.conversations]
      .filter((c) => !q || c.title.toLowerCase().includes(q))
      .sort((a, b) => Number(b.pinned) - Number(a.pinned) || b.updatedAt - a.updatedAt);

    dom.recentCount.textContent = list.length ? `${list.length}` : '';

    if (list.length === 0) {
      dom.recentChatsList.innerHTML = `
        <div class="px-3 py-4 text-center text-xs text-on-surface-variant/75">
          ${q ? '未找到匹配的对话' : '暂无历史对话'}
        </div>
      `;
      return;
    }

    dom.recentChatsList.innerHTML = list
      .map((conv) => {
        const active = conv.id === state.activeConvId && !state.tempChat;
        return `
          <div
            class="group relative flex h-10 items-center rounded-full pr-1 transition-colors ${
              active
                ? 'bg-primary-container text-on-primary-container font-medium'
                : 'text-on-surface-variant hover:bg-on-surface/[0.08] hover:text-on-surface'
            }"
          >
            <button
              type="button"
              data-conv-id="${conv.id}"
              class="conv-select-btn flex min-w-0 flex-1 items-center gap-3 rounded-full py-2 pl-3 pr-1 text-left text-sm"
            >
              <span class="material-symbols-outlined shrink-0 text-[18px]">${conv.pinned ? 'push_pin' : 'chat_bubble_outline'}</span>
              <span class="truncate">${escapeHtml(conv.title)}</span>
            </button>
            <div class="flex shrink-0 items-center opacity-0 transition-opacity group-hover:opacity-100 focus-within:opacity-100">
              <button
                type="button"
                data-pin-id="${conv.id}"
                title="${conv.pinned ? '取消置顶' : '置顶对话'}"
                class="conv-pin-btn flex h-7 w-7 items-center justify-center rounded-full hover:bg-on-surface/[0.12]"
              >
                <span class="material-symbols-outlined text-[16px]">${conv.pinned ? 'keep_off' : 'push_pin'}</span>
              </button>
              <button
                type="button"
                data-delete-id="${conv.id}"
                title="删除对话"
                class="conv-delete-btn flex h-7 w-7 items-center justify-center rounded-full hover:bg-on-surface/[0.12] hover:text-error"
              >
                <span class="material-symbols-outlined text-[16px]">delete</span>
              </button>
            </div>
          </div>
        `;
      })
      .join('');
  }

  function renderSuggestions() {
    dom.suggestionChips.innerHTML = SUGGESTIONS.map(
      (item, idx) => `
        <button
          type="button"
          data-suggestion-idx="${idx}"
          class="suggestion-card m3-state-layer group flex flex-col justify-between gap-3 rounded-3xl bg-surface-container-low p-4 text-left border border-outline-variant/40 hover:bg-on-surface/[0.08] active:bg-on-surface/[0.12]"
        >
          <p class="text-sm leading-relaxed text-on-surface">${escapeHtml(item.text)}</p>
          <div class="flex items-center justify-between">
            <span class="rounded-full bg-surface-container-high px-2.5 py-0.5 text-[11px] font-medium text-on-surface-variant">${item.label}</span>
            <span class="flex h-8 w-8 items-center justify-center rounded-full bg-surface-container text-primary transition-transform group-hover:scale-105">
              <span class="material-symbols-outlined text-[18px]">${item.icon}</span>
            </span>
          </div>
        </button>
      `
    ).join('');
  }

  function renderAttachments() {
    if (state.attachments.length === 0) {
      dom.attachmentStrip.classList.add('hidden');
      dom.attachmentStrip.classList.remove('flex');
      dom.attachmentStrip.innerHTML = '';
      return;
    }

    dom.attachmentStrip.classList.remove('hidden');
    dom.attachmentStrip.classList.add('flex');
    dom.attachmentStrip.innerHTML = state.attachments
      .map(
        (file, idx) => `
        <div class="inline-flex items-center gap-2 rounded-2xl bg-surface-container-high px-3 py-1.5 text-xs text-on-surface">
          <span class="material-symbols-outlined text-[16px] text-primary">${
            file.type === 'image' ? 'image' : file.type === 'code' ? 'code' : 'description'
          }</span>
          <span class="max-w-[160px] truncate font-medium">${escapeHtml(file.name)}</span>
          <span class="text-on-surface-variant">${escapeHtml(file.size)}</span>
          <button
            type="button"
            data-remove-att="${idx}"
            aria-label="移除附件"
            class="remove-att-btn flex h-5 w-5 items-center justify-center rounded-full text-on-surface-variant hover:bg-on-surface/[0.12]"
          >
            <span class="material-symbols-outlined text-[14px]">close</span>
          </button>
        </div>
      `
      )
      .join('');
  }

  function renderActiveConversation() {
    const conv = state.conversations.find((c) => c.id === state.activeConvId);
    if (!conv || conv.messages.length === 0) {
      dom.zeroState.classList.remove('hidden');
      dom.messagesList.classList.add('hidden');
      dom.messagesList.innerHTML = '';
      return;
    }

    dom.zeroState.classList.add('hidden');
    dom.messagesList.classList.remove('hidden');

    dom.messagesList.innerHTML = conv.messages
      .map((msg) => {
        if (msg.role === 'user') {
          const attHtml =
            msg.attachments && msg.attachments.length
              ? `<div class="mb-2 flex flex-wrap justify-end gap-1.5">${msg.attachments
                  .map(
                    (a) => `
                  <span class="inline-flex items-center gap-1.5 rounded-full bg-surface-container-highest px-3 py-1 text-xs text-on-surface">
                    <span class="material-symbols-outlined text-[15px] text-primary">${a.type === 'image' ? 'image' : a.type === 'code' ? 'code' : 'description'}</span>
                    <span>${escapeHtml(a.name)}</span>
                  </span>`
                  )
                  .join('')}</div>`
              : '';

          return `
            <article class="group flex flex-col items-end" data-msg-id="${msg.id}">
              ${attHtml}
              <div class="max-w-[85%] rounded-[24px] rounded-tr-[6px] bg-surface-container-high px-5 py-3 text-[15px] leading-relaxed text-on-surface sm:max-w-[75%]">
                ${escapeHtml(msg.text).replace(/\n/g, '<br />')}
              </div>
              <div class="mt-1 flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                <button
                  type="button"
                  data-copy-encoded="${encodeURIComponent(msg.text)}"
                  title="复制提问"
                  class="copy-text-btn m3-state-layer flex h-8 w-8 items-center justify-center rounded-full text-on-surface-variant hover:bg-on-surface/[0.08]"
                >
                  <span class="material-symbols-outlined text-[16px]">content_copy</span>
                </button>
              </div>
            </article>
          `;
        }

        // Model Message
        const isStreamingMsg = Boolean(msg.streaming);
        const thinkingHtml = msg.thinking
          ? `
            <details class="mb-3 rounded-2xl bg-surface-container-low border border-outline-variant/40">
              <summary class="m3-state-layer flex cursor-pointer list-none items-center justify-between rounded-2xl px-3.5 py-2 text-xs font-medium text-on-surface-variant hover:bg-on-surface/[0.06]">
                <span class="flex items-center gap-2">
                  <span class="material-symbols-outlined text-[16px] text-primary">psychology</span>
                  <span>${isStreamingMsg ? '正在思考推理...' : '显示思路 · Thinking Process'}</span>
                </span>
                <span class="material-symbols-outlined text-[18px]">expand_more</span>
              </summary>
              <div class="border-t border-outline-variant/30 px-4 py-3 text-xs leading-relaxed text-on-surface-variant whitespace-pre-line">
                ${escapeHtml(msg.thinking)}
              </div>
            </details>
          `
          : '';

        const factBadgeHtml = msg.factChecked
          ? `
            <div class="mt-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium"
                 style="background-color: var(--bard-color-fact-check-tooltip-entailed-highlight); color: var(--bard-color-fact-title);">
              <span class="material-symbols-outlined text-[15px]">verified</span>
              <span>已通过 M3 规范核查</span>
            </div>
          `
          : '';

        const actionsHtml = isStreamingMsg
          ? ''
          : `
            <div class="mt-3 flex flex-wrap items-center gap-0.5 text-on-surface-variant">
              <button type="button" data-react="up" data-msg-id="${msg.id}" title="有帮助"
                class="msg-react-btn m3-state-layer flex h-8 w-8 items-center justify-center rounded-full hover:bg-on-surface/[0.08] active:bg-on-surface/[0.12] ${
                  msg.reaction === 'up' ? 'text-primary bg-primary-container/50' : ''
                }">
                <span class="material-symbols-outlined text-[18px] ${msg.reaction === 'up' ? 'ms-filled' : ''}">thumb_up</span>
              </button>
              <button type="button" data-react="down" data-msg-id="${msg.id}" title="无帮助"
                class="msg-react-btn m3-state-layer flex h-8 w-8 items-center justify-center rounded-full hover:bg-on-surface/[0.08] active:bg-on-surface/[0.12] ${
                  msg.reaction === 'down' ? 'text-error bg-error/10' : ''
                }">
                <span class="material-symbols-outlined text-[18px] ${msg.reaction === 'down' ? 'ms-filled' : ''}">thumb_down</span>
              </button>
              <button type="button" data-regen-id="${msg.id}" title="重新生成"
                class="msg-regen-btn m3-state-layer flex h-8 w-8 items-center justify-center rounded-full hover:bg-on-surface/[0.08] active:bg-on-surface/[0.12]">
                <span class="material-symbols-outlined text-[18px]">refresh</span>
              </button>
              <button type="button" data-copy-encoded="${encodeURIComponent(msg.text)}" title="复制回复"
                class="copy-text-btn m3-state-layer flex h-8 w-8 items-center justify-center rounded-full hover:bg-on-surface/[0.08] active:bg-on-surface/[0.12]">
                <span class="material-symbols-outlined text-[18px]">content_copy</span>
              </button>
              <button type="button" data-share-id="${msg.id}" title="分享回复"
                class="msg-share-btn m3-state-layer flex h-8 w-8 items-center justify-center rounded-full hover:bg-on-surface/[0.08] active:bg-on-surface/[0.12]">
                <span class="material-symbols-outlined text-[18px]">share</span>
              </button>
              <span class="ml-2 text-[11px] text-on-surface-variant/70">${escapeHtml(msg.modelName || 'Gemini 2.5 Flash')}</span>
            </div>
          `;

        return `
          <article class="flex items-start gap-3.5 sm:gap-4" data-msg-id="${msg.id}">
            <div class="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface-container-low border border-outline-variant/40">
              <svg class="h-5 w-5 ${isStreamingMsg ? 'gemini-spark-thinking' : ''}" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                <path
                  d="M14 0C14.7 7.6 20.4 13.3 28 14C20.4 14.7 14.7 20.4 14 28C13.3 20.4 7.6 14.7 0 14C7.6 13.3 13.3 7.6 14 0Z"
                  fill="url(#geminiSparkGrad)"
                />
              </svg>
            </div>
            <div class="min-w-0 flex-1">
              ${thinkingHtml}
              <div class="prose-gemini">${renderMarkdown(msg.text)}${
          isStreamingMsg
            ? '<span class="ml-1 inline-block h-4 w-1.5 animate-pulse rounded-full bg-primary align-middle"></span>'
            : ''
        }</div>
              ${factBadgeHtml}
              ${actionsHtml}
            </div>
          </article>
        `;
      })
      .join('');
  }

  function updateComposerButtonState() {
    const hasContent = dom.composerInput.value.trim().length > 0 || state.attachments.length > 0;
    if (state.isStreaming) {
      dom.sendOrStopBtn.disabled = false;
      dom.sendOrStopBtn.title = '停止生成';
      dom.sendOrStopBtn.setAttribute('aria-label', '停止生成');
      dom.sendOrStopIcon.textContent = 'stop';
      dom.sendOrStopBtn.className =
        'm3-state-layer flex h-10 w-10 items-center justify-center rounded-full bg-primary-container text-on-primary-container hover:brightness-95 active:brightness-90';
      return;
    }

    dom.sendOrStopBtn.disabled = !hasContent;
    dom.sendOrStopBtn.title = '发送消息 (Enter)';
    dom.sendOrStopBtn.setAttribute('aria-label', '发送消息');
    dom.sendOrStopIcon.textContent = 'arrow_upward';

    if (hasContent) {
      dom.sendOrStopBtn.className =
        'm3-state-layer flex h-10 w-10 items-center justify-center rounded-full bg-primary text-on-primary hover:opacity-90 active:opacity-80';
    } else {
      dom.sendOrStopBtn.className =
        'm3-state-layer flex h-10 w-10 items-center justify-center rounded-full bg-surface-container-highest text-on-surface-variant/50 disabled:cursor-not-allowed';
    }
  }

  function autoResizeTextarea() {
    dom.composerInput.style.height = 'auto';
    const next = Math.min(dom.composerInput.scrollHeight, 200);
    dom.composerInput.style.height = `${Math.max(next, 28)}px`;
    dom.composerInput.style.overflowY = dom.composerInput.scrollHeight > 200 ? 'auto' : 'hidden';
  }

  function scrollToBottom() {
    dom.chatScrollContainer.scrollTo({
      top: dom.chatScrollContainer.scrollHeight,
      behavior: 'smooth',
    });
  }

  // --------------------------------------------------------------------------
  // 8. Simulated Intelligent Streaming Engine
  // --------------------------------------------------------------------------
  function buildSimulatedReply(userText) {
    const lower = userText.toLowerCase();
    const activeToolsArr = [...state.activeTools];
    const toolPrefix = activeToolsArr.length
      ? `> 已启用工具模式：**${activeToolsArr.map((t) => t.toUpperCase()).join(' + ')}**\n\n`
      : '';

    const activeGem = GEMS.find((g) => g.id === state.activeGemId);
    const gemNote = activeGem ? `（当前由 **${activeGem.name}** Gem 提供专家视角）\n\n` : '';

    if (lower.includes('tailwind') || lower.includes('m3') || lower.includes('按钮') || lower.includes('胶囊')) {
      return {
        thinking:
          '1. 确认 M3 按钮圆角规范（rounded-full）与最小触控高度（40px / h-10）。\n2. 匹配 hover 8% 与 active 12% 态层混合色。\n3. 输出零阴影、纯色调层级 Tailwind 模板。',
        factChecked: true,
        text: `${toolPrefix}${gemNote}下面是一个严格遵循 **Material Design 3** 规范的纯 Tailwind CSS 胶囊按钮与卡片组合，完全使用色调层级而非重阴影：

\`\`\`html
<div class="rounded-[28px] bg-surface-container-low p-6 border border-outline-variant/50">
  <h3 class="text-lg font-medium text-on-surface">M3 Tonal Card</h3>
  <p class="mt-1 text-sm text-on-surface-variant">使用表面色阶区分层次，深浅主题自动适配。</p>

  <div class="mt-4 flex items-center gap-2">
    <button class="h-10 rounded-full bg-primary px-5 text-sm font-medium text-on-primary transition hover:opacity-90">
      主要操作
    </button>
    <button class="h-10 rounded-full bg-surface-container-high px-5 text-sm font-medium text-on-surface transition hover:bg-on-surface/[0.08] active:bg-on-surface/[0.12]">
      次要态层按钮
    </button>
  </div>
</div>
\`\`\`

你可以直接切换右上角深色模式，观察表面色阶在 \`#faf9f9\` 与 \`#131314\` 之间的平滑对比度过渡。`,
      };
    }

    if (lower.includes('京都') || lower.includes('路线') || lower.includes('旅行')) {
      return {
        thinking: '按地理动线拆分京都东山、岚山与鸭川片区，平衡建筑美学与独立咖啡馆动线。',
        factChecked: false,
        text: `${toolPrefix}${gemNote}为你定制了一份 **京都 3 日建筑与咖啡慢游路线**：

### Day 1 · 东山古建与现代美术
- **上午**：南禅寺水路阁（红砖拱桥光影）→ 哲学之道漫步
- **午后**：京都市京瓷美术馆（青木淳改造玻璃立面）
- **咖啡停靠**：\`Blue Bottle Kyoto\`（百年町屋改造空间）

### Day 2 · 鸭川晨光与町屋设计
- **上午**：鸭川跳乌龟石 → 下鸭神社糺之森
- **午后**：新风馆（隈研吾设计中庭）与诚品/独立买手店
- **咖啡停靠**：\`Weekenders Coffee Tominokoji\`（藏在停车场深处的极简立饮吧）

### Day 3 · 岚山竹林与枯山水
- **上午**：天龙寺曹源池庭园 → 避开人流走大河内山庄
- **午后**：福田美术馆临水回廊看渡月桥全景

需要我把这份行程转成带时间表和预算的 Markdown 清单吗？`,
      };
    }

    if (lower.includes('打字机') || lower.includes('异步') || lower.includes('代码') || lower.includes('js')) {
      return {
        thinking: '设计基于 AbortController 的原生异步流式控制器，支持中途中断与按块刷新 DOM。',
        factChecked: true,
        text: `${toolPrefix}${gemNote}这是一个零依赖、支持 \`AbortController\` 中断的原生 JavaScript 流式打字机控制器：

\`\`\`javascript
async function streamText(fullText, onChunk, signal, intervalMs = 18) {
  let cursor = 0;
  while (cursor < fullText.length) {
    if (signal?.aborted) break;
    const step = Math.floor(Math.random() * 4) + 2;
    cursor = Math.min(cursor + step, fullText.length);
    onChunk(fullText.slice(0, cursor));
    await new Promise((resolve) => setTimeout(resolve, intervalMs));
  }
}
\`\`\`

### 关键设计要点
- **可中断性**：通过 \`signal.aborted\` 响应“停止生成”按钮，立刻释放定时器。
- **批量步进**：每次推进 2~5 个字符，避免超长回复逐字重绘造成的掉帧。`,
      };
    }

    return {
      thinking: `分析用户输入：“${userText.slice(0, 48)}”，组织结构化回复并保持 Gemini 简洁清晰的信息层级。`,
      factChecked: activeToolsArr.includes('research'),
      text: `${toolPrefix}${gemNote}收到你的问题：**「${userText}」**

下面从三个维度为你拆解思路：

### 1. 核心结论
- 优先围绕当前目标建立清晰的最小闭环，再逐步扩展边界能力。
- 在界面交互层面，保持 **低视觉噪音 + 明确的状态反馈** 是提升体验的关键。

### 2. 推荐实践步骤
- 梳理输入输出数据结构，将状态与视图渲染彻底解耦。
- 使用 \`CSS Custom Properties\` 统一管理色彩、圆角与动效曲线（如 \`cubic-bezier(0.2, 0, 0, 1)\`）。
- 针对边界情况（空状态、加载态、中断态）补充即时反馈。

如果你想继续深入某个方向，可以直接在下方补充上下文或附加示例文件。`,
    };
  }

  async function streamAssistantMessage(conv, userText) {
    const model = MODELS.find((m) => m.id === state.activeModelId) || MODELS[0];
    const replySpec = buildSimulatedReply(userText);

    const modelMsg = {
      id: 'msg-' + Date.now() + '-ai',
      role: 'model',
      modelName: model.title,
      thinking: replySpec.thinking,
      factChecked: replySpec.factChecked,
      text: '',
      streaming: true,
      reaction: null,
    };

    conv.messages.push(modelMsg);
    state.isStreaming = true;
    const controller = new AbortController();
    state.streamAbortController = controller;

    updateComposerButtonState();
    renderActiveConversation();
    scrollToBottom();

    // Brief thinking pause
    await new Promise((r) => setTimeout(r, 380));

    let cursor = 0;
    const full = replySpec.text;
    while (cursor < full.length && !controller.signal.aborted) {
      const step = Math.floor(Math.random() * 6) + 3;
      cursor = Math.min(cursor + step, full.length);
      modelMsg.text = full.slice(0, cursor);
      renderActiveConversation();
      dom.chatScrollContainer.scrollTop = dom.chatScrollContainer.scrollHeight;
      await new Promise((r) => setTimeout(r, 18));
    }

    if (controller.signal.aborted && !modelMsg.text) {
      modelMsg.text = '（已停止生成）';
    }

    modelMsg.streaming = false;
    state.isStreaming = false;
    state.streamAbortController = null;

    if (!state.tempChat) {
      conv.updatedAt = Date.now();
      saveState();
      renderRecentChats();
    }
    updateComposerButtonState();
    renderActiveConversation();
  }

  function sendPrompt(rawText) {
    const text = (rawText ?? dom.composerInput.value).trim();
    if (!text && state.attachments.length === 0) return;
    if (state.isStreaming) return;

    if (state.activeView !== 'chat') switchView('chat');

    let conv = state.conversations.find((c) => c.id === state.activeConvId);
    if (!conv) {
      const title = (text || state.attachments[0]?.name || '新对话').slice(0, 24);
      conv = {
        id: 'conv-' + Date.now(),
        title,
        pinned: false,
        gemId: state.activeGemId,
        modelId: state.activeModelId,
        updatedAt: Date.now(),
        messages: [],
      };
      if (!state.tempChat) {
        state.conversations.unshift(conv);
      } else {
        // Keep temporary conversation in memory only
        state.conversations = state.conversations.filter((c) => !c.temporary);
        conv.temporary = true;
        state.conversations.unshift(conv);
      }
      state.activeConvId = conv.id;
    }

    conv.messages.push({
      id: 'msg-' + Date.now() + '-u',
      role: 'user',
      text: text || '请分析我附加的文件内容。',
      attachments: [...state.attachments],
    });

    // Clear composer
    dom.composerInput.value = '';
    state.attachments = [];
    autoResizeTextarea();
    renderAttachments();
    if (!state.tempChat) {
      saveState();
      renderRecentChats();
    }
    renderActiveConversation();
    scrollToBottom();

    streamAssistantMessage(conv, text || '请分析我附加的文件内容');
  }

  function startNewChat() {
    if (state.isStreaming && state.streamAbortController) {
      state.streamAbortController.abort();
    }
    state.activeConvId = null;
    if (state.activeView !== 'chat') switchView('chat');
    renderRecentChats();
    renderActiveConversation();
    dom.composerInput.focus();
    closeMobileSidebar();
  }

  // --------------------------------------------------------------------------
  // 9. Event Listeners
  // --------------------------------------------------------------------------
  function bindEvents() {
    // Sidebar desktop collapse & mobile drawer
    dom.sidebarToggleBtn.addEventListener('click', () => {
      if (window.innerWidth < 768) {
        closeMobileSidebar();
      } else {
        setSidebarCollapsed(!state.sidebarCollapsed);
      }
    });

    dom.mobileMenuBtn.addEventListener('click', openMobileSidebar);
    dom.mobileBackdrop.addEventListener('click', closeMobileSidebar);

    // Search in sidebar
    dom.sidebarSearchToggleBtn.addEventListener('click', () => {
      if (state.sidebarCollapsed) setSidebarCollapsed(false);
      dom.sidebarSearchWrap.classList.toggle('hidden');
      if (!dom.sidebarSearchWrap.classList.contains('hidden')) {
        dom.sidebarSearchInput.focus();
      }
    });

    dom.sidebarSearchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      dom.sidebarSearchClear.classList.toggle('hidden', !state.searchQuery);
      dom.sidebarSearchClear.classList.toggle('flex', Boolean(state.searchQuery));
      renderRecentChats();
    });

    dom.sidebarSearchClear.addEventListener('click', () => {
      state.searchQuery = '';
      dom.sidebarSearchInput.value = '';
      dom.sidebarSearchClear.classList.add('hidden');
      dom.sidebarSearchClear.classList.remove('flex');
      renderRecentChats();
    });

    // New chat
    dom.newChatBtn.addEventListener('click', startNewChat);

    // Gems delegation
    dom.gemsList.addEventListener('click', (e) => {
      const btn = e.target.closest('.gem-item');
      if (!btn) return;
      const gemId = btn.dataset.gemId;
      state.activeGemId = state.activeGemId === gemId ? null : gemId;
      renderGems();
      if (state.activeView !== 'chat') switchView('chat');
      const gem = GEMS.find((g) => g.id === state.activeGemId);
      showToast(gem ? `已切换至「${gem.name}」Gem 模式` : '已退出 Gem 专家模式', 'diamond');
      closeMobileSidebar();
    });

    dom.clearGemBtn.addEventListener('click', () => {
      state.activeGemId = null;
      renderGems();
      showToast('已恢复通用 Gemini 模式', 'auto_awesome');
    });

    // Recent conversations delegation (select / pin / delete)
    dom.recentChatsList.addEventListener('click', (e) => {
      const pinBtn = e.target.closest('.conv-pin-btn');
      if (pinBtn) {
        const conv = state.conversations.find((c) => c.id === pinBtn.dataset.pinId);
        if (conv) {
          conv.pinned = !conv.pinned;
          saveState();
          renderRecentChats();
          showToast(conv.pinned ? '已置顶对话' : '已取消置顶', 'push_pin');
        }
        return;
      }

      const delBtn = e.target.closest('.conv-delete-btn');
      if (delBtn) {
        const id = delBtn.dataset.deleteId;
        state.conversations = state.conversations.filter((c) => c.id !== id);
        if (state.activeConvId === id) state.activeConvId = null;
        saveState();
        renderRecentChats();
        renderActiveConversation();
        showToast('对话已删除', 'delete');
        return;
      }

      const selectBtn = e.target.closest('.conv-select-btn');
      if (selectBtn) {
        state.tempChat = false;
        dom.tempChatBanner.classList.add('hidden');
        dom.tempChatBtn.setAttribute('aria-pressed', 'false');
        dom.tempChatBtn.classList.remove('bg-primary-container', 'text-on-primary-container');
        state.activeConvId = selectBtn.dataset.convId;
        if (state.activeView !== 'chat') switchView('chat');
        renderRecentChats();
        renderActiveConversation();
        closeMobileSidebar();
      }
    });

    // View switchers (Chat <-> M3 UI Kit)
    dom.viewChatTab.addEventListener('click', () => switchView('chat'));
    dom.viewKitTab.addEventListener('click', () => switchView('kit'));
    dom.openShowcaseSidebarBtn.addEventListener('click', () => switchView('kit'));
    dom.backToChatBtn.addEventListener('click', () => switchView('chat'));

    // Model dropdown
    dom.modelSwitcherBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = dom.modelMenu.classList.contains('hidden');
      closeAllMenus();
      if (willOpen) {
        dom.modelMenu.classList.remove('hidden');
        dom.modelSwitcherBtn.setAttribute('aria-expanded', 'true');
      }
    });

    dom.modelOptions.addEventListener('click', (e) => {
      const btn = e.target.closest('.model-option');
      if (!btn) return;
      state.activeModelId = btn.dataset.modelId;
      saveState();
      renderModelsMenu();
      closeAllMenus();
      const m = MODELS.find((x) => x.id === state.activeModelId);
      showToast(`已切换模型：${m.title}`, m.icon);
    });

    // Settings menu
    dom.settingsMenuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = dom.settingsMenu.classList.contains('hidden');
      closeAllMenus();
      if (willOpen) {
        dom.settingsMenu.classList.remove('hidden');
        dom.settingsMenuBtn.setAttribute('aria-expanded', 'true');
      }
    });

    dom.menuThemeToggle.addEventListener('click', () => {
      toggleTheme();
    });

    dom.headerThemeBtn.addEventListener('click', toggleTheme);

    dom.menuCompactWidthToggle.addEventListener('click', () => {
      state.wideView = !state.wideView;
      saveState();
      syncWideViewUI();
      showToast(state.wideView ? '已开启宽屏对话视图' : '已恢复标准阅读宽度', 'width_wide');
    });

    dom.menuExportChat.addEventListener('click', () => {
      closeAllMenus();
      const conv = state.conversations.find((c) => c.id === state.activeConvId);
      if (!conv || !conv.messages.length) {
        showToast('当前没有可导出的对话内容', 'info');
        return;
      }
      const md = conv.messages
        .map((m) => `## ${m.role === 'user' ? 'User' : m.modelName || 'Gemini'}\n\n${m.text}\n`)
        .join('\n---\n\n');
      const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${conv.title.replace(/[\\/:*?"<>|]/g, '_')}.md`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('已导出 Markdown 对话记录', 'download');
    });

    dom.menuClearHistory.addEventListener('click', () => {
      closeAllMenus();
      state.conversations = structuredClone(SEED_CONVERSATIONS);
      state.activeConvId = null;
      saveState();
      renderRecentChats();
      renderActiveConversation();
      showToast('已重置为初始演示数据', 'restart_alt');
    });

    // Temp chat toggle
    dom.tempChatBtn.addEventListener('click', () => {
      state.tempChat = !state.tempChat;
      dom.tempChatBtn.setAttribute('aria-pressed', String(state.tempChat));
      dom.tempChatBtn.classList.toggle('bg-primary-container', state.tempChat);
      dom.tempChatBtn.classList.toggle('text-on-primary-container', state.tempChat);
      dom.tempChatBanner.classList.toggle('hidden', !state.tempChat);
      if (state.tempChat) {
        state.activeConvId = null;
        renderActiveConversation();
      }
      showToast(state.tempChat ? '已开启临时对话模式' : '已关闭临时对话模式', 'visibility_off');
    });

    // Account popover
    dom.accountBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = dom.accountMenu.classList.contains('hidden');
      closeAllMenus();
      if (willOpen) dom.accountMenu.classList.remove('hidden');
    });

    // Zero-state suggestion cards
    dom.suggestionChips.addEventListener('click', (e) => {
      const card = e.target.closest('.suggestion-card');
      if (!card) return;
      const item = SUGGESTIONS[Number(card.dataset.suggestionIdx)];
      if (item) sendPrompt(item.text);
    });

    // Composer textarea auto-resize & Enter to send
    dom.composerInput.addEventListener('input', () => {
      autoResizeTextarea();
      updateComposerButtonState();
    });

    dom.composerInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
        e.preventDefault();
        if (!state.isStreaming) sendPrompt();
      }
    });

    // Send or Stop button
    dom.sendOrStopBtn.addEventListener('click', () => {
      if (state.isStreaming && state.streamAbortController) {
        state.streamAbortController.abort();
        showToast('已停止生成', 'stop_circle');
      } else {
        sendPrompt();
      }
    });

    // Plus attachments menu
    dom.plusMenuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = dom.plusMenu.classList.contains('hidden');
      closeAllMenus();
      if (willOpen) {
        dom.plusMenu.classList.remove('hidden');
        dom.plusMenuBtn.setAttribute('aria-expanded', 'true');
      }
    });

    dom.actionUploadLocal.addEventListener('click', () => {
      closeAllMenus();
      dom.fileUploadInput.click();
    });

    dom.fileUploadInput.addEventListener('change', (e) => {
      const files = Array.from(e.target.files || []);
      for (const f of files) {
        const kb = Math.max(1, Math.round(f.size / 1024));
        const type = f.type.startsWith('image/') ? 'image' : /\.(js|ts|html|css|py|json|md)$/i.test(f.name) ? 'code' : 'doc';
        state.attachments.push({ name: f.name, type, size: `${kb} KB` });
      }
      e.target.value = '';
      renderAttachments();
      updateComposerButtonState();
    });

    dom.actionAttachSampleImage.addEventListener('click', () => {
      closeAllMenus();
      state.attachments.push({ name: 'm3-dashboard-mockup.png', type: 'image', size: '420 KB' });
      renderAttachments();
      updateComposerButtonState();
      showToast('已附加示例设计稿', 'image');
    });

    dom.actionAttachSampleCode.addEventListener('click', () => {
      closeAllMenus();
      state.attachments.push({ name: 'gemini-tokens.css', type: 'code', size: '14 KB' });
      renderAttachments();
      updateComposerButtonState();
      showToast('已附加示例源码文件', 'code');
    });

    dom.attachmentStrip.addEventListener('click', (e) => {
      const btn = e.target.closest('.remove-att-btn');
      if (!btn) return;
      state.attachments.splice(Number(btn.dataset.removeAtt), 1);
      renderAttachments();
      updateComposerButtonState();
    });

    // Tool filter chips (Deep Research / Canvas / Imagen)
    document.querySelectorAll('.tool-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        const tool = chip.dataset.tool;
        if (state.activeTools.has(tool)) {
          state.activeTools.delete(tool);
          chip.setAttribute('aria-pressed', 'false');
          chip.classList.remove('bg-primary-container', 'text-on-primary-container');
          chip.classList.add('text-on-surface-variant');
        } else {
          state.activeTools.add(tool);
          chip.setAttribute('aria-pressed', 'true');
          chip.classList.add('bg-primary-container', 'text-on-primary-container');
          chip.classList.remove('text-on-surface-variant');
        }
      });
    });

    // Voice input simulation
    dom.voiceBtn.addEventListener('click', () => {
      state.isRecording = !state.isRecording;
      dom.voiceBtn.setAttribute('aria-pressed', String(state.isRecording));
      if (state.isRecording) {
        dom.voiceBtn.classList.add('bg-primary-container', 'text-primary', 'm3-recording-pulse');
        dom.voiceIcon.textContent = 'graphic_eq';
        showToast('正在聆听语音输入...', 'mic');
        state.recordingTimer = setTimeout(() => {
          state.isRecording = false;
          dom.voiceBtn.classList.remove('bg-primary-container', 'text-primary', 'm3-recording-pulse');
          dom.voiceBtn.setAttribute('aria-pressed', 'false');
          dom.voiceIcon.textContent = 'mic';
          const sample = '用 Tailwind CSS 帮我设计一个符合 M3 规范的胶囊按钮组件';
          dom.composerInput.value = dom.composerInput.value ? `${dom.composerInput.value} ${sample}` : sample;
          autoResizeTextarea();
          updateComposerButtonState();
          dom.composerInput.focus();
          showToast('语音已转写到输入框', 'check_circle');
        }, 1600);
      } else {
        clearTimeout(state.recordingTimer);
        dom.voiceBtn.classList.remove('bg-primary-container', 'text-primary', 'm3-recording-pulse');
        dom.voiceIcon.textContent = 'mic';
      }
    });

    // Message list & UI kit delegated clicks (copy code, react, regenerate, share, toast demos)
    document.addEventListener('click', async (e) => {
      const copyCodeBtn = e.target.closest('.copy-code-btn');
      if (copyCodeBtn) {
        const text = copyCodeBtn.dataset.copyEncoded
          ? decodeURIComponent(copyCodeBtn.dataset.copyEncoded)
          : copyCodeBtn.dataset.copyText || '';
        try {
          await navigator.clipboard.writeText(text);
        } catch {
          // Clipboard fallback ignored in restricted iframe
        }
        const label = copyCodeBtn.querySelector('span:last-child');
        const icon = copyCodeBtn.querySelector('.material-symbols-outlined');
        if (label && icon) {
          const oldLabel = label.textContent;
          icon.textContent = 'check';
          label.textContent = '已复制';
          setTimeout(() => {
            icon.textContent = 'content_copy';
            label.textContent = oldLabel;
          }, 1500);
        }
        showToast('代码已复制到剪贴板', 'content_copy');
        return;
      }

      const copyTextBtn = e.target.closest('.copy-text-btn');
      if (copyTextBtn) {
        const text = decodeURIComponent(copyTextBtn.dataset.copyEncoded || '');
        try {
          await navigator.clipboard.writeText(text);
        } catch {}
        showToast('内容已复制到剪贴板', 'content_copy');
        return;
      }

      const reactBtn = e.target.closest('.msg-react-btn');
      if (reactBtn) {
        const conv = state.conversations.find((c) => c.id === state.activeConvId);
        const msg = conv?.messages.find((m) => m.id === reactBtn.dataset.msgId);
        if (msg) {
          const next = reactBtn.dataset.react;
          msg.reaction = msg.reaction === next ? null : next;
          saveState();
          renderActiveConversation();
          showToast(msg.reaction === 'up' ? '感谢你的正向反馈' : msg.reaction === 'down' ? '已记录反馈，将持续改进' : '已取消评价', 'thumb_up');
        }
        return;
      }

      const regenBtn = e.target.closest('.msg-regen-btn');
      if (regenBtn && !state.isStreaming) {
        const conv = state.conversations.find((c) => c.id === state.activeConvId);
        if (!conv) return;
        const idx = conv.messages.findIndex((m) => m.id === regenBtn.dataset.regenId);
        if (idx > 0) {
          const prevUser = conv.messages[idx - 1];
          conv.messages.splice(idx, 1);
          renderActiveConversation();
          streamAssistantMessage(conv, prevUser.text);
        }
        return;
      }

      const shareBtn = e.target.closest('.msg-share-btn');
      if (shareBtn) {
        showToast('已生成公开分享链接（演示）', 'link');
        return;
      }

      const toastDemo = e.target.closest('[data-toast]');
      if (toastDemo) {
        showToast(toastDemo.dataset.toast, 'touch_app');
        return;
      }

      // Close popovers when clicking outside
      if (
        !e.target.closest('#modelMenu') &&
        !e.target.closest('#modelSwitcherBtn') &&
        !e.target.closest('#settingsMenu') &&
        !e.target.closest('#settingsMenuBtn') &&
        !e.target.closest('#plusMenu') &&
        !e.target.closest('#plusMenuBtn') &&
        !e.target.closest('#accountMenu') &&
        !e.target.closest('#accountBtn')
      ) {
        closeAllMenus();
      }
    });

    // Global keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeAllMenus();
        closeMobileSidebar();
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (state.sidebarCollapsed) setSidebarCollapsed(false);
        dom.sidebarSearchWrap.classList.remove('hidden');
        dom.sidebarSearchInput.focus();
      }
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'o') {
        e.preventDefault();
        startNewChat();
      }
    });
  }

  // --------------------------------------------------------------------------
  // 10. Bootstrap
  // --------------------------------------------------------------------------
  function init() {
    loadState();
    syncThemeUI();
    syncWideViewUI();
    renderModelsMenu();
    renderGems();
    renderRecentChats();
    renderSuggestions();
    renderActiveConversation();
    updateComposerButtonState();
    bindEvents();
  }

  init();
})();
