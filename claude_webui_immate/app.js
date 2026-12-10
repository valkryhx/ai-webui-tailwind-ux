/* ==========================================================================
   Anthropic Claude WebUI · Vanilla JS Interactive Controller
   Features: Centered-to-Bottom Composer, Artifacts Split View, Extended Thinking
   ========================================================================== */

(() => {
  'use strict';

  // --------------------------------------------------------------------------
  // 1. Models, Projects, Quick Prompts & Seed Conversations with Artifacts
  // --------------------------------------------------------------------------
  const MODELS = [
    {
      id: 'claude-sonnet-4',
      name: 'Claude Sonnet 4',
      desc: '日常编程、长文写作与推理的黄金平衡',
      badge: '推荐',
    },
    {
      id: 'claude-opus-4',
      name: 'Claude Opus 4',
      desc: '最深度的系统架构分析与复杂创作能力',
      badge: 'Pro',
    },
    {
      id: 'claude-haiku-3.5',
      name: 'Claude Haiku 3.5',
      desc: '轻快敏捷，适合快速问答与代码片段生成',
      badge: '极速',
    },
  ];

  const PROJECTS = [
    { id: 'proj-cds', name: 'Claude Design System', icon: 'palette', count: 4 },
    { id: 'proj-arch', name: '前端架构笔记', icon: 'architecture', count: 7 },
  ];

  const ZERO_CHIPS = [
    { icon: 'code', label: '编写代码', prompt: '用 Tailwind CSS 生成一个带实时预览的 Claude 暖纸风格数据卡片 Artifact' },
    { icon: 'edit_note', label: '深度写作', prompt: '对比 Google Material Design 3 与 Claude Design System 的美学哲学差异' },
    { icon: 'school', label: '学习概念', prompt: '用通俗的比喻解释为什么暖纸底色搭配衬线体能降低长文阅读疲劳' },
    { icon: 'deployed_code', label: '创建 Artifact', prompt: '帮我创建一个交互式 CDS 配色与排版规范速查卡片 Artifact' },
  ];

  const SAMPLE_ARTIFACT_CDS = {
    id: 'art-cds-card',
    title: 'Claude 暖纸风组件预览卡',
    meta: 'HTML + Tailwind · Interactive',
    lang: 'html',
    html: `<div class="mx-auto max-w-md rounded-2xl border border-ink/[0.12] bg-surface p-6 cds-sheet space-y-4">
  <div class="flex items-center justify-between">
    <span class="rounded-md px-2 py-0.5 text-[11px] font-medium text-brand" style="background: rgba(186,91,60,0.12);">Editorial Card</span>
    <span class="font-mono text-[11px] text-ink-muted">--cds-fill-brand: #ba5b3c</span>
  </div>
  <h3 class="font-editorial text-2xl font-normal text-ink">以书卷气替代冰冷工具感</h3>
  <p class="font-editorial text-[15px] leading-relaxed text-ink-secondary">
    温暖米白画布（#faf9f5）与陶土橙点缀（#ba5b3c）让思考过程更沉静、克制且富有呼吸感。
  </p>
  <div class="flex items-center gap-2 pt-2">
    <button onclick="this.textContent='已应用暖纸主题 ✓'" class="rounded-lg bg-brand px-4 py-2 text-xs font-medium text-white hover:opacity-90 transition">体验按钮交互</button>
    <button onclick="this.closest('.rounded-2xl').classList.toggle('ring-2');this.closest('.rounded-2xl').classList.toggle('ring-brand/40')" class="rounded-lg border border-ink/[0.14] px-4 py-2 text-xs font-medium text-ink hover:bg-ink/[0.05] transition">切换高亮边框</button>
  </div>
</div>`,
  };

  const SEED_CONVERSATIONS = [
    {
      id: 'c-claude-ux',
      title: '复刻 Claude 暖纸编辑风与 Artifact',
      starred: true,
      projectId: 'proj-cds',
      updatedAt: Date.now() - 1000 * 60 * 15,
      messages: [
        {
          id: 'cm1',
          role: 'user',
          text: '请总结 Claude WebUI 与其他 AI 对话界面的核心视觉差异，并生成一个可实时预览的暖纸风组件 Artifact。',
          attachments: [{ name: 'claude-ux.md', size: '12.3 KB' }],
        },
        {
          id: 'cm2',
          role: 'assistant',
          model: 'Claude Sonnet 4',
          thinkingSeconds: 4,
          thinking:
            '1. 对比 claude-ux.md 中的 --cds-fill-brand (#ba5b3c)、--static-sidebar-width (288px) 与 --radius-composer。\n2. 提炼 Claude 独有的三大标志：暖纸画布 + 衬线正文 + 居中零状态输入框 + 右侧 Artifacts 分屏。\n3. 构建一个可直接交互的 HTML Artifact 卡片挂载到本条回复。',
          text: `相比偏重几何科技感与大胶囊按钮的 Material Design 3，**Claude WebUI（Claude Design System）** 呈现的是一种克制、温润的 **出版物编辑美学**：

### 1. 色彩与材质
- **暖纸画布**（\`#faf9f5\`）搭配 **低饱和侧栏**（\`#f5f4ef\`），而非冷灰或纯白。
- **陶土橙品牌色**（\`--cds-fill-brand: #ba5b3c\`）仅用于「新对话」、发送按钮与关键聚焦点，绝不喧宾夺主。

### 2. 排版与容器比例
- **AI 回复与问候语使用人文衬线体**（Serif），UI 按钮与侧边栏使用无衬线体（Sans），天然区分「内容」与「工具」。
- **输入框内置模型选择与深度思考开关**，零状态时与问候语一同居中呈现，进入对话后回落至底部。

我已为你生成一份可交互的 **暖纸风组件 Artifact**，点击下方卡片即可在右侧分屏实时预览与查看源码：`,
          artifact: SAMPLE_ARTIFACT_CDS,
        },
      ],
    },
    {
      id: 'c-cds-tokens',
      title: 'CDS 语义色彩与多层柔和阴影',
      starred: false,
      projectId: 'proj-arch',
      updatedAt: Date.now() - 1000 * 60 * 140,
      messages: [
        {
          id: 'cm3',
          role: 'user',
          text: 'claude-ux.md 里的 color-mix() 语义色在 Tailwind CSS 里怎么优雅落地？',
          attachments: [],
        },
        {
          id: 'cm4',
          role: 'assistant',
          model: 'Claude Sonnet 4',
          thinkingSeconds: 3,
          thinking: '检查 --cds-bg-pro 与 --cds-bg-accent 的 color-mix 写法，给出兼顾 RGB 通道与原生 CSS 变量的落地方式。',
          text: `在 \`claude-ux.md\` 中，Anthropic 大量使用 \`color-mix(in srgb, ...)\` 生成低饱和语义底色。在纯 Tailwind CSS 复刻中，最稳妥的做法是将主色同时注册为 RGB 通道变量：

\`\`\`css
:root {
  --cds-fill-pro: #785ee8;
  --cds-fill-pro-rgb: 120 94 232;
  --cds-bg-pro: color-mix(in srgb, #785ee8 12%, transparent);
}
\`\`\`

这样在 HTML 中既可以直接写 \`bg-pro/[0.12]\`，也能在需要精确还原原厂过渡层时直接引用 \`var(--cds-bg-pro)\`。`,
          artifact: null,
        },
      ],
    },
  ];

  // --------------------------------------------------------------------------
  // 2. State
  // --------------------------------------------------------------------------
  const STORAGE_KEY = 'claude-cds-tailwind-state-v1';

  const state = {
    conversations: [],
    activeConvId: null,
    activeProjectId: null,
    activeModelId: 'claude-sonnet-4',
    extendedThinking: true,
    attachments: [],
    sidebarCollapsed: false,
    activeView: 'chat', // 'chat' | 'kit'
    searchQuery: '',
    activeArtifact: null,
    artifactTab: 'preview', // 'preview' | 'code'
    isStreaming: false,
    abortController: null,
  };

  // --------------------------------------------------------------------------
  // 3. DOM References
  // --------------------------------------------------------------------------
  const dom = {
    sidebar: document.getElementById('sidebar'),
    mobileBackdrop: document.getElementById('mobileBackdrop'),
    brandHomeBtn: document.getElementById('brandHomeBtn'),
    sidebarToggleBtn: document.getElementById('sidebarToggleBtn'),
    mobileMenuBtn: document.getElementById('mobileMenuBtn'),
    newChatBtn: document.getElementById('newChatBtn'),
    sidebarSearchToggleBtn: document.getElementById('sidebarSearchToggleBtn'),
    sidebarKitBtn: document.getElementById('sidebarKitBtn'),
    sidebarSearchWrap: document.getElementById('sidebarSearchWrap'),
    sidebarSearchInput: document.getElementById('sidebarSearchInput'),
    sidebarSearchClear: document.getElementById('sidebarSearchClear'),
    projectsList: document.getElementById('projectsList'),
    recentsList: document.getElementById('recentsList'),
    recentCount: document.getElementById('recentCount'),
    sidebarThemeBtn: document.getElementById('sidebarThemeBtn'),
    sidebarThemeIcon: document.getElementById('sidebarThemeIcon'),

    headerConvTitleWrap: document.getElementById('headerConvTitleWrap'),
    headerConvTitle: document.getElementById('headerConvTitle'),
    headerProjectPill: document.getElementById('headerProjectPill'),
    headerProjectName: document.getElementById('headerProjectName'),
    tabChatBtn: document.getElementById('tabChatBtn'),
    tabKitBtn: document.getElementById('tabKitBtn'),
    backToChatBtn: document.getElementById('backToChatBtn'),
    headerArtifactToggle: document.getElementById('headerArtifactToggle'),
    headerThemeBtn: document.getElementById('headerThemeBtn'),
    headerThemeIcon: document.getElementById('headerThemeIcon'),

    chatView: document.getElementById('chatView'),
    kitView: document.getElementById('kitView'),
    chatScrollArea: document.getElementById('chatScrollArea'),
    zeroStateHero: document.getElementById('zeroStateHero'),
    greetingHeadline: document.getElementById('greetingHeadline'),
    messagesThread: document.getElementById('messagesThread'),
    composerDock: document.getElementById('composerDock'),
    zeroStateChips: document.getElementById('zeroStateChips'),
    chatDisclaimer: document.getElementById('chatDisclaimer'),

    attachmentStrip: document.getElementById('attachmentStrip'),
    composerInput: document.getElementById('composerInput'),
    fileInput: document.getElementById('fileInput'),
    attachMenuBtn: document.getElementById('attachMenuBtn'),
    attachMenu: document.getElementById('attachMenu'),
    btnUploadFile: document.getElementById('btnUploadFile'),
    btnAttachSpec: document.getElementById('btnAttachSpec'),
    thinkingToggleBtn: document.getElementById('thinkingToggleBtn'),
    modelPickerBtn: document.getElementById('modelPickerBtn'),
    modelPickerMenu: document.getElementById('modelPickerMenu'),
    modelPickerOptions: document.getElementById('modelPickerOptions'),
    activeModelLabel: document.getElementById('activeModelLabel'),
    sendStopBtn: document.getElementById('sendStopBtn'),
    sendStopIcon: document.getElementById('sendStopIcon'),

    artifactPanel: document.getElementById('artifactPanel'),
    artifactTitle: document.getElementById('artifactTitle'),
    artifactMeta: document.getElementById('artifactMeta'),
    artPreviewTab: document.getElementById('artPreviewTab'),
    artCodeTab: document.getElementById('artCodeTab'),
    artCopyBtn: document.getElementById('artCopyBtn'),
    artCloseBtn: document.getElementById('artCloseBtn'),
    artifactPreviewPane: document.getElementById('artifactPreviewPane'),
    artifactCodePane: document.getElementById('artifactCodePane'),
    artifactCodeContent: document.getElementById('artifactCodeContent'),

    toast: document.getElementById('toast'),
    toastIcon: document.getElementById('toastIcon'),
    toastText: document.getElementById('toastText'),
  };

  // --------------------------------------------------------------------------
  // 4. Utilities (Escape, Safe Placeholder Syntax Highlighter, Markdown, Toast)
  // --------------------------------------------------------------------------
  let toastTimer = null;
  function showToast(msg, icon = 'check') {
    dom.toastText.textContent = msg;
    dom.toastIcon.textContent = icon;
    dom.toast.classList.remove('opacity-0', 'translate-y-3');
    dom.toast.classList.add('opacity-100', 'translate-y-0');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      dom.toast.classList.add('opacity-0', 'translate-y-3');
      dom.toast.classList.remove('opacity-100', 'translate-y-0');
    }, 2200);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // Safe single-pass placeholder syntax highlighter (never corrupts inserted <span> tags)
  function highlightCode(rawCode, lang) {
    const escaped = escapeHtml(rawCode);
    const l = (lang || '').toLowerCase();
    const tokens = [];
    const ph = (html) => `@@TOK_${tokens.push(html) - 1}@@`;

    if (l === 'html' || l === 'xml') {
      const out = escaped
        .replace(/(&lt;!--[\s\S]*?--&gt;)/g, (m) => ph(`<span class="tok-cm">${m}</span>`))
        .replace(/(&quot;[^&]*?&quot;|&#39;[^&#]*?&#39;)/g, (m) => ph(`<span class="tok-str">${m}</span>`))
        .replace(/(&lt;\/?[a-zA-Z0-9-]+)/g, (m) => ph(`<span class="tok-kw">${m}</span>`))
        .replace(/(\s[a-zA-Z0-9:-]+)(=)/g, (_, attr, eq) => `${ph(`<span class="tok-var">${attr}</span>`)}${eq}`)
        .replace(/(&gt;)/g, (m) => ph(`<span class="tok-kw">${m}</span>`));
      return out.replace(/@@TOK_(\d+)@@/g, (_, i) => tokens[Number(i)]);
    }

    const out = escaped
      .replace(/(\/\/[^\n]*|\/\*[\s\S]*?\*\/)/g, (m) => ph(`<span class="tok-cm">${m}</span>`))
      .replace(/(&quot;[^&]*?&quot;|&#39;[^&#]*?&#39;|`[^`]*?`)/g, (m) => ph(`<span class="tok-str">${m}</span>`))
      .replace(
        /\b(const|let|var|function|return|if|else|for|while|async|await|class|import|export|from|root)\b/g,
        '<span class="tok-kw">$1</span>'
      )
      .replace(/(--[a-zA-Z0-9-]+)/g, '<span class="tok-var">$1</span>')
      .replace(/\b(\d+(?:\.\d+)?(?:px|rem|em|%|ms|s)?)\b/g, '<span class="tok-num">$1</span>')
      .replace(/\b([a-zA-Z_$][\w$]*)(?=\s*\()/g, '<span class="tok-fn">$1</span>');
    return out.replace(/@@TOK_(\d+)@@/g, (_, i) => tokens[Number(i)]);
  }

  function renderMarkdown(md) {
    const blocks = [];
    const stripped = md.replace(/```([\w-]*)\n([\s\S]*?)```/g, (_, lang, code) => {
      const idx = blocks.length;
      blocks.push({ lang: lang || 'text', code: code.replace(/\n$/, '') });
      return `\n@@CODE_${idx}@@\n`;
    });

    const formatInline = (line) =>
      escapeHtml(line)
        .replace(/\*\*([^*]+)\*\*/g, '<strong class="font-semibold text-ink">$1</strong>')
        .replace(
          /`([^`]+)`/g,
          '<code class="rounded bg-subtle px-1.5 py-0.5 font-mono text-[13px] text-ink">$1</code>'
        );

    const parts = [];
    let inList = false;

    for (const raw of stripped.split('\n')) {
      const line = raw.trim();
      if (!line) {
        if (inList) {
          parts.push('</ul>');
          inList = false;
        }
        continue;
      }

      const cb = line.match(/^@@CODE_(\d+)@@$/);
      if (cb) {
        if (inList) {
          parts.push('</ul>');
          inList = false;
        }
        const b = blocks[Number(cb[1])];
        parts.push(`
          <div class="my-4 overflow-hidden rounded-xl border border-ink/[0.10]" style="background: var(--cds-code-bg);">
            <div class="flex items-center justify-between px-3.5 py-2 text-[11px] text-ink-secondary" style="background: var(--cds-code-header);">
              <span class="font-mono font-medium">${escapeHtml(b.lang)}</span>
              <button
                type="button"
                data-copy-encoded="${encodeURIComponent(b.code)}"
                class="copy-btn cds-interactive inline-flex items-center gap-1 rounded-md px-2 py-0.5 hover:bg-ink/[0.08] hover:text-ink"
              >
                <span class="material-symbols-outlined text-[14px]">content_copy</span>
                <span>复制</span>
              </button>
            </div>
            <pre class="overflow-x-auto p-3.5 font-mono text-[12.5px] leading-6 text-ink"><code>${highlightCode(b.code, b.lang)}</code></pre>
          </div>
        `);
        continue;
      }

      if (line.startsWith('### ')) {
        if (inList) {
          parts.push('</ul>');
          inList = false;
        }
        parts.push(`<h3 class="mt-5 mb-1.5 font-sans text-[15px] font-semibold text-ink">${formatInline(line.slice(4))}</h3>`);
        continue;
      }

      if (line.startsWith('- ') || line.startsWith('* ')) {
        if (!inList) {
          parts.push('<ul class="my-2 list-disc space-y-1.5 pl-5 font-editorial text-[16px] leading-7 text-ink/95">');
          inList = true;
        }
        parts.push(`<li>${formatInline(line.slice(2))}</li>`);
        continue;
      }

      if (inList) {
        parts.push('</ul>');
        inList = false;
      }
      parts.push(`<p class="my-2.5 font-editorial text-[16px] leading-[1.72] text-ink/95">${formatInline(line)}</p>`);
    }

    if (inList) parts.push('</ul>');
    return parts.join('');
  }

  // --------------------------------------------------------------------------
  // 5. Persistence & Theme
  // --------------------------------------------------------------------------
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        state.conversations =
          Array.isArray(parsed.conversations) && parsed.conversations.length
            ? parsed.conversations
            : structuredClone(SEED_CONVERSATIONS);
        if (parsed.activeModelId) state.activeModelId = parsed.activeModelId;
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
        })
      );
    } catch {}
  }

  function syncThemeUI() {
    const isDark = document.documentElement.classList.contains('dark');
    const icon = isDark ? 'light_mode' : 'dark_mode';
    dom.headerThemeIcon.textContent = icon;
    dom.sidebarThemeIcon.textContent = icon;
  }

  function toggleTheme() {
    const isDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem('claude-cds-theme', isDark ? 'dark' : 'light');
    syncThemeUI();
    showToast(isDark ? '已切换至暖炭黑深色主题' : '已切换至暖纸浅色主题', isDark ? 'dark_mode' : 'light_mode');
  }

  function updateTimeGreeting() {
    const h = new Date().getHours();
    const prefix = h < 12 ? '早上好' : h < 18 ? '下午好' : '晚上好';
    dom.greetingHeadline.textContent = `${prefix}，Explorer`;
  }

  // --------------------------------------------------------------------------
  // 6. Layout & View Switching
  // --------------------------------------------------------------------------
  function setSidebarCollapsed(collapsed) {
    state.sidebarCollapsed = collapsed;
    dom.sidebar.dataset.collapsed = String(collapsed);
    dom.sidebarToggleBtn.setAttribute('aria-expanded', String(!collapsed));
    if (collapsed) {
      dom.sidebar.classList.remove('w-[288px]');
      dom.sidebar.classList.add('w-[52px]');
    } else {
      dom.sidebar.classList.remove('w-[52px]');
      dom.sidebar.classList.add('w-[288px]');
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
    if (!isChat) closeArtifactPanel();

    dom.tabChatBtn.classList.toggle('bg-surface', isChat);
    dom.tabChatBtn.classList.toggle('text-ink', isChat);
    dom.tabChatBtn.classList.toggle('shadow-[0_1px_2px_rgba(0,0,0,0.05)]', isChat);
    dom.tabChatBtn.classList.toggle('text-ink-secondary', !isChat);

    dom.tabKitBtn.classList.toggle('bg-surface', !isChat);
    dom.tabKitBtn.classList.toggle('text-ink', !isChat);
    dom.tabKitBtn.classList.toggle('shadow-[0_1px_2px_rgba(0,0,0,0.05)]', !isChat);
    dom.tabKitBtn.classList.toggle('text-ink-secondary', isChat);

    closeMobileSidebar();
  }

  function closeAllMenus() {
    dom.attachMenu.classList.add('hidden');
    dom.attachMenuBtn.setAttribute('aria-expanded', 'false');
    dom.modelPickerMenu.classList.add('hidden');
    dom.modelPickerBtn.setAttribute('aria-expanded', 'false');
  }

  // --------------------------------------------------------------------------
  // 7. Artifacts Split Panel Controller
  // --------------------------------------------------------------------------
  function openArtifact(artifact) {
    if (!artifact) return;
    state.activeArtifact = artifact;
    dom.artifactTitle.textContent = artifact.title;
    dom.artifactMeta.textContent = artifact.meta || 'Interactive Artifact';
    dom.artifactPreviewPane.innerHTML = artifact.html;
    dom.artifactCodeContent.innerHTML = highlightCode(artifact.html, artifact.lang || 'html');

    dom.artifactPanel.classList.remove('hidden');
    dom.artifactPanel.classList.add('flex');
    dom.headerArtifactToggle.classList.remove('hidden');
    dom.headerArtifactToggle.classList.add('inline-flex');
    setArtifactTab(state.artifactTab);
  }

  function closeArtifactPanel() {
    dom.artifactPanel.classList.add('hidden');
    dom.artifactPanel.classList.remove('flex');
  }

  function setArtifactTab(tab) {
    state.artifactTab = tab;
    const isPreview = tab === 'preview';
    dom.artifactPreviewPane.classList.toggle('hidden', !isPreview);
    dom.artifactCodePane.classList.toggle('hidden', isPreview);

    dom.artPreviewTab.classList.toggle('bg-surface', isPreview);
    dom.artPreviewTab.classList.toggle('text-ink', isPreview);
    dom.artPreviewTab.classList.toggle('text-ink-secondary', !isPreview);

    dom.artCodeTab.classList.toggle('bg-surface', !isPreview);
    dom.artCodeTab.classList.toggle('text-ink', !isPreview);
    dom.artCodeTab.classList.toggle('text-ink-secondary', isPreview);
  }

  // --------------------------------------------------------------------------
  // 8. Render Functions
  // --------------------------------------------------------------------------
  function renderModels() {
    const active = MODELS.find((m) => m.id === state.activeModelId) || MODELS[0];
    dom.activeModelLabel.textContent = active.name;

    dom.modelPickerOptions.innerHTML = MODELS.map((m) => {
      const selected = m.id === state.activeModelId;
      return `
        <button
          type="button"
          role="menuitemradio"
          aria-checked="${selected}"
          data-model-id="${m.id}"
          class="model-opt cds-interactive flex w-full items-start justify-between gap-2 rounded-lg px-2.5 py-2 text-left ${
            selected ? 'bg-subtle text-ink' : 'text-ink hover:bg-ink/[0.05]'
          }"
        >
          <div class="min-w-0">
            <div class="flex items-center gap-1.5">
              <span class="text-xs font-medium">${m.name}</span>
              <span class="rounded px-1.5 py-0.5 text-[10px] font-medium ${
                m.badge === 'Pro' ? 'text-pro' : 'bg-ink/[0.06] text-ink-secondary'
              }" ${m.badge === 'Pro' ? 'style="background:var(--cds-bg-pro);"' : ''}>${m.badge}</span>
            </div>
            <p class="mt-0.5 text-[11px] text-ink-muted">${m.desc}</p>
          </div>
          ${selected ? '<span class="material-symbols-outlined mt-0.5 text-[16px] text-accent">check</span>' : ''}
        </button>
      `;
    }).join('');
  }

  function renderProjects() {
    dom.projectsList.innerHTML = PROJECTS.map((p) => {
      const active = state.activeProjectId === p.id;
      return `
        <button
          type="button"
          data-project-id="${p.id}"
          class="project-btn cds-interactive flex h-8 w-full items-center justify-between rounded-lg px-2.5 text-[13px] ${
            active ? 'bg-subtle font-medium text-ink' : 'text-ink-secondary hover:bg-ink/[0.06] hover:text-ink'
          }"
        >
          <span class="flex min-w-0 items-center gap-2">
            <span class="material-symbols-outlined text-[16px] text-ink-muted">${p.icon}</span>
            <span class="truncate">${p.name}</span>
          </span>
          <span class="text-[11px] text-ink-muted">${p.count}</span>
        </button>
      `;
    }).join('');
  }

  function renderRecents() {
    const q = state.searchQuery.trim().toLowerCase();
    const list = [...state.conversations]
      .filter((c) => (!state.activeProjectId || c.projectId === state.activeProjectId))
      .filter((c) => !q || c.title.toLowerCase().includes(q))
      .sort((a, b) => Number(b.starred) - Number(a.starred) || b.updatedAt - a.updatedAt);

    dom.recentCount.textContent = list.length ? String(list.length) : '';

    if (!list.length) {
      dom.recentsList.innerHTML = `<div class="px-2.5 py-3 text-xs text-ink-muted">暂无匹配对话</div>`;
      return;
    }

    dom.recentsList.innerHTML = list
      .map((conv) => {
        const active = conv.id === state.activeConvId;
        return `
          <div class="group relative flex h-8 items-center rounded-lg pr-1 ${
            active ? 'bg-subtle font-medium text-ink' : 'text-ink-secondary hover:bg-ink/[0.06] hover:text-ink'
          }">
            <button
              type="button"
              data-conv-id="${conv.id}"
              class="conv-btn flex min-w-0 flex-1 items-center gap-2 py-1.5 pl-2.5 pr-1 text-left text-[13px]"
            >
              ${conv.starred ? '<span class="material-symbols-outlined text-[14px] text-brand ms-filled">star</span>' : ''}
              <span class="truncate">${escapeHtml(conv.title)}</span>
            </button>
            <div class="flex shrink-0 items-center opacity-0 transition-opacity group-hover:opacity-100">
              <button type="button" data-star-id="${conv.id}" title="${conv.starred ? '取消星标' : '星标置顶'}" class="star-btn flex h-6 w-6 items-center justify-center rounded hover:bg-ink/[0.08]">
                <span class="material-symbols-outlined text-[15px]">${conv.starred ? 'star' : 'star_outline'}</span>
              </button>
              <button type="button" data-del-id="${conv.id}" title="删除对话" class="del-btn flex h-6 w-6 items-center justify-center rounded hover:bg-ink/[0.08] hover:text-[#c83839]">
                <span class="material-symbols-outlined text-[15px]">delete</span>
              </button>
            </div>
          </div>
        `;
      })
      .join('');
  }

  function renderZeroChips() {
    dom.zeroStateChips.innerHTML = ZERO_CHIPS.map(
      (c, i) => `
        <button
          type="button"
          data-chip-idx="${i}"
          class="zero-chip cds-interactive inline-flex items-center gap-1.5 rounded-lg border border-ink/[0.10] bg-surface px-3 py-1.5 text-xs font-medium text-ink-secondary hover:border-ink/[0.20] hover:bg-ink/[0.03] hover:text-ink"
        >
          <span class="material-symbols-outlined text-[15px] text-ink-muted">${c.icon}</span>
          <span>${c.label}</span>
        </button>
      `
    ).join('');
  }

  function renderAttachments() {
    if (!state.attachments.length) {
      dom.attachmentStrip.classList.add('hidden');
      dom.attachmentStrip.classList.remove('flex');
      dom.attachmentStrip.innerHTML = '';
      return;
    }
    dom.attachmentStrip.classList.remove('hidden');
    dom.attachmentStrip.classList.add('flex');
    dom.attachmentStrip.innerHTML = state.attachments
      .map(
        (a, idx) => `
        <span class="inline-flex items-center gap-1.5 rounded-lg border border-ink/[0.10] bg-sidebar px-2.5 py-1 text-xs text-ink">
          <span class="material-symbols-outlined text-[15px] text-brand">description</span>
          <span class="max-w-[150px] truncate">${escapeHtml(a.name)}</span>
          <span class="text-[11px] text-ink-muted">${escapeHtml(a.size)}</span>
          <button type="button" data-rm-att="${idx}" class="rm-att-btn text-ink-muted hover:text-ink">
            <span class="material-symbols-outlined text-[14px]">close</span>
          </button>
        </span>
      `
      )
      .join('');
  }

  function renderConversation() {
    const conv = state.conversations.find((c) => c.id === state.activeConvId);
    const hasMessages = Boolean(conv && conv.messages.length > 0);

    // Toggle Zero-State Centered Layout vs Active Bottom-Docked Composer Layout
    dom.zeroStateHero.classList.toggle('hidden', hasMessages);
    dom.zeroStateChips.classList.toggle('hidden', hasMessages);
    dom.messagesThread.classList.toggle('hidden', !hasMessages);
    dom.chatDisclaimer.classList.toggle('hidden', !hasMessages);

    if (hasMessages) {
      dom.composerDock.classList.remove('mb-auto');
      dom.composerDock.classList.add('sticky', 'bottom-0', 'bg-gradient-to-t', 'from-canvas', 'via-canvas', 'to-transparent', 'pt-3');
      dom.headerConvTitleWrap.classList.remove('hidden');
      dom.headerConvTitleWrap.classList.add('flex');
      dom.headerConvTitle.textContent = conv.title;

      const proj = PROJECTS.find((p) => p.id === conv.projectId);
      if (proj) {
        dom.headerProjectPill.classList.remove('hidden');
        dom.headerProjectPill.classList.add('inline-flex');
        dom.headerProjectName.textContent = proj.name;
      } else {
        dom.headerProjectPill.classList.add('hidden');
      }
    } else {
      dom.composerDock.classList.add('mb-auto');
      dom.composerDock.classList.remove('sticky', 'bottom-0', 'bg-gradient-to-t', 'from-canvas', 'via-canvas', 'to-transparent', 'pt-3');
      dom.headerConvTitleWrap.classList.add('hidden');
      dom.headerConvTitleWrap.classList.remove('flex');
      dom.headerArtifactToggle.classList.add('hidden');
      dom.headerArtifactToggle.classList.remove('inline-flex');
      closeArtifactPanel();
      dom.messagesThread.innerHTML = '';
      return;
    }

    dom.messagesThread.innerHTML = conv.messages
      .map((msg) => {
        if (msg.role === 'user') {
          const attHtml =
            msg.attachments && msg.attachments.length
              ? `<div class="mb-2 flex flex-wrap gap-1.5">${msg.attachments
                  .map(
                    (a) =>
                      `<span class="inline-flex items-center gap-1 rounded-md border border-ink/[0.10] bg-surface px-2 py-0.5 text-[11px] text-ink-secondary"><span class="material-symbols-outlined text-[14px] text-brand">description</span>${escapeHtml(a.name)}</span>`
                  )
                  .join('')}</div>`
              : '';

          return `
            <article class="flex justify-end" data-msg-id="${msg.id}">
              <div class="max-w-[85%] rounded-2xl bg-user-bubble px-4 py-3 text-[14.5px] leading-relaxed text-ink sm:max-w-[78%]">
                ${attHtml}
                <div>${escapeHtml(msg.text).replace(/\n/g, '<br />')}</div>
              </div>
            </article>
          `;
        }

        const streaming = Boolean(msg.streaming);
        const thinkingHtml = msg.thinking
          ? `
            <details class="mb-3 rounded-xl border border-ink/[0.09] bg-sidebar/70">
              <summary class="cds-interactive flex cursor-pointer list-none items-center justify-between rounded-xl px-3.5 py-2 text-xs font-medium text-ink-secondary hover:bg-ink/[0.04]">
                <span class="flex items-center gap-2">
                  <span class="material-symbols-outlined text-[15px] text-ink-muted">psychology</span>
                  <span>${streaming ? '正在深度思考...' : `已思考 ${msg.thinkingSeconds || 3} 秒`}</span>
                </span>
                <span class="material-symbols-outlined text-[16px]">expand_more</span>
              </summary>
              <div class="border-t border-ink/[0.07] px-3.5 py-2.5 text-xs leading-relaxed text-ink-secondary whitespace-pre-line">
                ${escapeHtml(msg.thinking)}
              </div>
            </details>
          `
          : '';

        const artifactCardHtml = msg.artifact
          ? `
            <button
              type="button"
              data-open-art-msg="${msg.id}"
              class="open-artifact-btn cds-interactive mt-3 flex w-full max-w-md items-center justify-between gap-3 rounded-xl border border-ink/[0.12] bg-surface px-4 py-3 text-left cds-sheet hover:border-brand/50"
            >
              <div class="flex min-w-0 items-center gap-3">
                <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand">
                  <span class="material-symbols-outlined text-[20px]">deployed_code</span>
                </span>
                <div class="min-w-0">
                  <div class="truncate text-xs font-semibold text-ink">${escapeHtml(msg.artifact.title)}</div>
                  <div class="truncate text-[11px] text-ink-muted">点击打开右侧实时 Artifact 预览 · ${escapeHtml(msg.artifact.meta || 'HTML')}</div>
                </div>
              </div>
              <span class="material-symbols-outlined text-[18px] text-ink-muted">open_in_new</span>
            </button>
          `
          : '';

        const actionsHtml = streaming
          ? ''
          : `
            <div class="mt-3 flex items-center gap-1 text-ink-muted">
              <button type="button" data-copy-encoded="${encodeURIComponent(msg.text)}" title="复制回复"
                class="copy-btn cds-interactive flex h-7 w-7 items-center justify-center rounded-md hover:bg-ink/[0.06] hover:text-ink">
                <span class="material-symbols-outlined text-[16px]">content_copy</span>
              </button>
              <button type="button" data-react="up" data-msg-id="${msg.id}" title="赞"
                class="react-btn cds-interactive flex h-7 w-7 items-center justify-center rounded-md hover:bg-ink/[0.06] ${msg.reaction === 'up' ? 'text-brand' : 'hover:text-ink'}">
                <span class="material-symbols-outlined text-[16px] ${msg.reaction === 'up' ? 'ms-filled' : ''}">thumb_up</span>
              </button>
              <button type="button" data-react="down" data-msg-id="${msg.id}" title="踩"
                class="react-btn cds-interactive flex h-7 w-7 items-center justify-center rounded-md hover:bg-ink/[0.06] ${msg.reaction === 'down' ? 'text-[#c83839]' : 'hover:text-ink'}">
                <span class="material-symbols-outlined text-[16px] ${msg.reaction === 'down' ? 'ms-filled' : ''}">thumb_down</span>
              </button>
              <button type="button" data-regen-id="${msg.id}" title="重试"
                class="regen-btn cds-interactive flex h-7 w-7 items-center justify-center rounded-md hover:bg-ink/[0.06] hover:text-ink">
                <span class="material-symbols-outlined text-[16px]">refresh</span>
              </button>
              <span class="ml-2 text-[11px] text-ink-muted/80">${escapeHtml(msg.model || 'Claude Sonnet 4')}</span>
            </div>
          `;

        return `
          <article class="flex items-start gap-3" data-msg-id="${msg.id}">
            <div class="mt-1.5 flex h-7 w-7 shrink-0 items-center justify-center text-brand">
              <svg class="h-5 w-5 ${streaming ? 'claude-thinking-anim' : ''}" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <path
                  d="M16 2.5L17.9 11.4L25.2 6.2L20.1 13.7L29.5 15.8L20.4 17.7L25.5 25.1L17.9 20.1L16 29.5L14.1 20.1L6.5 25.1L11.6 17.7L2.5 15.8L11.9 13.7L6.8 6.2L14.1 11.4L16 2.5Z"
                  fill="currentColor"
                />
              </svg>
            </div>
            <div class="min-w-0 flex-1">
              ${thinkingHtml}
              <div>${renderMarkdown(msg.text)}${
          streaming ? '<span class="ml-1 inline-block h-4 w-1 animate-pulse rounded-full bg-brand align-middle"></span>' : ''
        }</div>
              ${artifactCardHtml}
              ${actionsHtml}
            </div>
          </article>
        `;
      })
      .join('');
  }

  function updateComposerButton() {
    const hasContent = dom.composerInput.value.trim().length > 0 || state.attachments.length > 0;
    if (state.isStreaming) {
      dom.sendStopBtn.disabled = false;
      dom.sendStopIcon.textContent = 'stop';
      dom.sendStopBtn.className =
        'cds-interactive flex h-8 w-8 items-center justify-center rounded-lg bg-ink text-canvas hover:opacity-85';
      return;
    }
    dom.sendStopBtn.disabled = !hasContent;
    dom.sendStopIcon.textContent = 'arrow_upward';
    dom.sendStopBtn.className = hasContent
      ? 'cds-interactive flex h-8 w-8 items-center justify-center rounded-lg bg-brand text-white hover:opacity-90'
      : 'cds-interactive flex h-8 w-8 items-center justify-center rounded-lg bg-brand/35 text-white disabled:cursor-not-allowed';
  }

  function autoResize() {
    dom.composerInput.style.height = 'auto';
    const next = Math.min(dom.composerInput.scrollHeight, 220);
    dom.composerInput.style.height = `${Math.max(next, 44)}px`;
  }

  // --------------------------------------------------------------------------
  // 9. Streaming Reply Engine
  // --------------------------------------------------------------------------
  function craftReply(prompt) {
    const lower = prompt.toLowerCase();
    const wantsArtifact = lower.includes('artifact') || lower.includes('卡片') || lower.includes('组件');

    if (wantsArtifact) {
      return {
        thinking: state.extendedThinking
          ? '1. 分析请求需要生成交互式 Artifact。\n2. 使用 Claude 暖纸色系 (#faf9f5 / #ffffff) 与陶土橙 (#ba5b3c) 编写可点击预览 HTML。\n3. 挂载到右侧 Artifacts 分屏视图。'
          : null,
        thinkingSeconds: 4,
        text: `我已为你构建了一个遵循 **Claude Design System (\`--cds-*\`)** 的交互式暖纸风组件 Artifact。

你可以直接点击下方卡片在右侧实时预览并体验按钮交互，也可以切换到「代码」标签一键复制源码：`,
        artifact: SAMPLE_ARTIFACT_CDS,
      };
    }

    if (lower.includes('m3') || lower.includes('差异') || lower.includes('衬线')) {
      return {
        thinking: state.extendedThinking
          ? '对比 Material Design 3（几何胶囊 + 冷色调表面层级）与 Claude Design System（暖纸 + 人文衬线 + 陶土橙 + Artifacts）。'
          : null,
        thinkingSeconds: 3,
        text: `**Google Gemini (Material Design 3)** 与 **Anthropic Claude (CDS)** 代表了两种截然不同但同样顶级的当代 AI 界面哲学：

### 1. 情绪与色温
- **Gemini M3**：冷调蓝灰表面（\`#f0f4f9\`）、高饱和主色胶囊（\`#d3e3fd\` / \`#0b57d0\`），传达高效、现代的操作系统级秩序感。
- **Claude CDS**：暖纸米白画布（\`#faf9f5\`）、克制的陶土橙（\`#ba5b3c\`），传达温暖、沉静的书房与出版物阅读体验。

### 2. 字体与容器
- **Claude** 用衬线体渲染 AI 正文与问候语，用无衬线体渲染控件，形成清晰的「思想 vs 工具」视觉分层。
- 零状态时，Claude 将问候语与圆角矩形输入栏居中组合；需要输出可视化内容时，则通过右侧 **Artifacts 分屏** 把创作物独立出来。`,
        artifact: null,
      };
    }

    return {
      thinking: state.extendedThinking ? `梳理问题核心「${prompt.slice(0, 36)}」，组织清晰、克制的编辑体回复。` : null,
      thinkingSeconds: 2,
      text: `关于 **「${prompt}」**，我们可以从下面两个层面切入：

### 核心视角
- 保持信息架构的克制：只把当前一步最关键的决策放到用户视野中心。
- 通过排版节奏（标题、短段、要点列表与代码示例）降低认知负担。

如果你希望我把上述思路进一步转化为可交互的 **HTML Artifact**，随时告诉我即可。`,
      artifact: null,
    };
  }

  async function streamReply(conv, userText) {
    const model = MODELS.find((m) => m.id === state.activeModelId) || MODELS[0];
    const spec = craftReply(userText);

    const msg = {
      id: 'm-' + Date.now() + '-ai',
      role: 'assistant',
      model: model.name,
      thinking: spec.thinking,
      thinkingSeconds: spec.thinkingSeconds,
      text: '',
      artifact: null,
      streaming: true,
      reaction: null,
    };

    conv.messages.push(msg);
    state.isStreaming = true;
    const ctrl = new AbortController();
    state.abortController = ctrl;

    updateComposerButton();
    renderConversation();
    dom.chatScrollArea.scrollTop = dom.chatScrollArea.scrollHeight;

    await new Promise((r) => setTimeout(r, 340));

    let cursor = 0;
    const full = spec.text;
    while (cursor < full.length && !ctrl.signal.aborted) {
      cursor = Math.min(cursor + Math.floor(Math.random() * 6) + 3, full.length);
      msg.text = full.slice(0, cursor);
      renderConversation();
      dom.chatScrollArea.scrollTop = dom.chatScrollArea.scrollHeight;
      await new Promise((r) => setTimeout(r, 18));
    }

    if (ctrl.signal.aborted && !msg.text) msg.text = '（已停止生成）';
    msg.streaming = false;
    if (!ctrl.signal.aborted && spec.artifact) {
      msg.artifact = spec.artifact;
      openArtifact(spec.artifact);
    }

    state.isStreaming = false;
    state.abortController = null;
    conv.updatedAt = Date.now();
    saveState();
    renderRecents();
    renderConversation();
    updateComposerButton();
  }

  function sendPrompt(raw) {
    const text = (raw ?? dom.composerInput.value).trim();
    if ((!text && !state.attachments.length) || state.isStreaming) return;
    if (state.activeView !== 'chat') switchView('chat');

    let conv = state.conversations.find((c) => c.id === state.activeConvId);
    if (!conv) {
      conv = {
        id: 'c-' + Date.now(),
        title: (text || state.attachments[0]?.name || '新对话').slice(0, 22),
        starred: false,
        projectId: state.activeProjectId,
        updatedAt: Date.now(),
        messages: [],
      };
      state.conversations.unshift(conv);
      state.activeConvId = conv.id;
    }

    conv.messages.push({
      id: 'm-' + Date.now() + '-u',
      role: 'user',
      text: text || '请分析我附加的文档。',
      attachments: [...state.attachments],
    });

    dom.composerInput.value = '';
    state.attachments = [];
    autoResize();
    renderAttachments();
    saveState();
    renderRecents();
    renderConversation();
    streamReply(conv, text || '请分析我附加的文档');
  }

  function startNewChat() {
    if (state.isStreaming && state.abortController) state.abortController.abort();
    state.activeConvId = null;
    if (state.activeView !== 'chat') switchView('chat');
    renderRecents();
    renderConversation();
    dom.composerInput.focus();
    closeMobileSidebar();
  }

  // --------------------------------------------------------------------------
  // 10. Event Bindings
  // --------------------------------------------------------------------------
  function bindEvents() {
    dom.brandHomeBtn.addEventListener('click', startNewChat);
    dom.newChatBtn.addEventListener('click', startNewChat);

    dom.sidebarToggleBtn.addEventListener('click', () => {
      if (window.innerWidth < 768) closeMobileSidebar();
      else setSidebarCollapsed(!state.sidebarCollapsed);
    });
    dom.mobileMenuBtn.addEventListener('click', openMobileSidebar);
    dom.mobileBackdrop.addEventListener('click', closeMobileSidebar);

    dom.sidebarSearchToggleBtn.addEventListener('click', () => {
      if (state.sidebarCollapsed) setSidebarCollapsed(false);
      dom.sidebarSearchWrap.classList.toggle('hidden');
      if (!dom.sidebarSearchWrap.classList.contains('hidden')) dom.sidebarSearchInput.focus();
    });

    dom.sidebarSearchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      dom.sidebarSearchClear.classList.toggle('hidden', !state.searchQuery);
      renderRecents();
    });

    dom.sidebarSearchClear.addEventListener('click', () => {
      state.searchQuery = '';
      dom.sidebarSearchInput.value = '';
      dom.sidebarSearchClear.classList.add('hidden');
      renderRecents();
    });

    dom.tabChatBtn.addEventListener('click', () => switchView('chat'));
    dom.tabKitBtn.addEventListener('click', () => switchView('kit'));
    dom.sidebarKitBtn.addEventListener('click', () => switchView('kit'));
    dom.backToChatBtn.addEventListener('click', () => switchView('chat'));

    dom.headerThemeBtn.addEventListener('click', toggleTheme);
    dom.sidebarThemeBtn.addEventListener('click', toggleTheme);

    dom.projectsList.addEventListener('click', (e) => {
      const btn = e.target.closest('.project-btn');
      if (!btn) return;
      const pid = btn.dataset.projectId;
      state.activeProjectId = state.activeProjectId === pid ? null : pid;
      renderProjects();
      renderRecents();
    });

    dom.recentsList.addEventListener('click', (e) => {
      const starBtn = e.target.closest('.star-btn');
      if (starBtn) {
        const c = state.conversations.find((x) => x.id === starBtn.dataset.starId);
        if (c) {
          c.starred = !c.starred;
          saveState();
          renderRecents();
          showToast(c.starred ? '已星标置顶' : '已取消星标', 'star');
        }
        return;
      }

      const delBtn = e.target.closest('.del-btn');
      if (delBtn) {
        const id = delBtn.dataset.delId;
        state.conversations = state.conversations.filter((x) => x.id !== id);
        if (state.activeConvId === id) state.activeConvId = null;
        saveState();
        renderRecents();
        renderConversation();
        showToast('对话已删除', 'delete');
        return;
      }

      const convBtn = e.target.closest('.conv-btn');
      if (convBtn) {
        state.activeConvId = convBtn.dataset.convId;
        if (state.activeView !== 'chat') switchView('chat');
        renderRecents();
        renderConversation();
        closeMobileSidebar();
      }
    });

    dom.zeroStateChips.addEventListener('click', (e) => {
      const chip = e.target.closest('.zero-chip');
      if (!chip) return;
      const item = ZERO_CHIPS[Number(chip.dataset.chipIdx)];
      if (item) sendPrompt(item.prompt);
    });

    dom.composerInput.addEventListener('input', () => {
      autoResize();
      updateComposerButton();
    });

    dom.composerInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
        e.preventDefault();
        if (!state.isStreaming) sendPrompt();
      }
    });

    dom.sendStopBtn.addEventListener('click', () => {
      if (state.isStreaming && state.abortController) {
        state.abortController.abort();
        showToast('已停止生成', 'stop_circle');
      } else {
        sendPrompt();
      }
    });

    dom.attachMenuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = dom.attachMenu.classList.contains('hidden');
      closeAllMenus();
      if (willOpen) {
        dom.attachMenu.classList.remove('hidden');
        dom.attachMenuBtn.setAttribute('aria-expanded', 'true');
      }
    });

    dom.btnUploadFile.addEventListener('click', () => {
      closeAllMenus();
      dom.fileInput.click();
    });

    dom.fileInput.addEventListener('change', (e) => {
      for (const f of Array.from(e.target.files || [])) {
        state.attachments.push({ name: f.name, size: `${Math.max(1, Math.round(f.size / 1024))} KB` });
      }
      e.target.value = '';
      renderAttachments();
      updateComposerButton();
    });

    dom.btnAttachSpec.addEventListener('click', () => {
      closeAllMenus();
      state.attachments.push({ name: 'claude-ux.md', size: '12.3 KB' });
      renderAttachments();
      updateComposerButton();
      showToast('已附加 claude-ux.md', 'description');
    });

    dom.attachmentStrip.addEventListener('click', (e) => {
      const rm = e.target.closest('.rm-att-btn');
      if (!rm) return;
      state.attachments.splice(Number(rm.dataset.rmAtt), 1);
      renderAttachments();
      updateComposerButton();
    });

    dom.thinkingToggleBtn.addEventListener('click', () => {
      state.extendedThinking = !state.extendedThinking;
      dom.thinkingToggleBtn.setAttribute('aria-pressed', String(state.extendedThinking));
      if (state.extendedThinking) {
        dom.thinkingToggleBtn.className =
          'cds-interactive inline-flex h-8 items-center gap-1.5 rounded-lg border border-accent/30 bg-accent/[0.10] px-2.5 text-xs font-medium text-accent hover:bg-accent/[0.15]';
      } else {
        dom.thinkingToggleBtn.className =
          'cds-interactive inline-flex h-8 items-center gap-1.5 rounded-lg border border-ink/[0.10] px-2.5 text-xs font-medium text-ink-secondary hover:bg-ink/[0.06] hover:text-ink';
      }
      showToast(state.extendedThinking ? '已开启深度思考 (Extended Thinking)' : '已关闭深度思考', 'psychology');
    });

    dom.modelPickerBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = dom.modelPickerMenu.classList.contains('hidden');
      closeAllMenus();
      if (willOpen) {
        dom.modelPickerMenu.classList.remove('hidden');
        dom.modelPickerBtn.setAttribute('aria-expanded', 'true');
      }
    });

    dom.modelPickerOptions.addEventListener('click', (e) => {
      const opt = e.target.closest('.model-opt');
      if (!opt) return;
      state.activeModelId = opt.dataset.modelId;
      saveState();
      renderModels();
      closeAllMenus();
      const m = MODELS.find((x) => x.id === state.activeModelId);
      showToast(`已切换模型：${m.name}`, 'auto_awesome');
    });

    // Artifact panel controls
    dom.headerArtifactToggle.addEventListener('click', () => {
      if (dom.artifactPanel.classList.contains('hidden') && state.activeArtifact) {
        openArtifact(state.activeArtifact);
      } else {
        closeArtifactPanel();
      }
    });
    dom.artPreviewTab.addEventListener('click', () => setArtifactTab('preview'));
    dom.artCodeTab.addEventListener('click', () => setArtifactTab('code'));
    dom.artCloseBtn.addEventListener('click', closeArtifactPanel);
    dom.artCopyBtn.addEventListener('click', async () => {
      if (!state.activeArtifact) return;
      try {
        await navigator.clipboard.writeText(state.activeArtifact.html);
      } catch {}
      showToast('已复制 Artifact 源码', 'content_copy');
    });

    // Global delegated clicks
    document.addEventListener('click', async (e) => {
      const openArt = e.target.closest('.open-artifact-btn');
      if (openArt) {
        const conv = state.conversations.find((c) => c.id === state.activeConvId);
        const msg = conv?.messages.find((m) => m.id === openArt.dataset.openArtMsg);
        if (msg?.artifact) openArtifact(msg.artifact);
        return;
      }

      const copyBtn = e.target.closest('.copy-btn');
      if (copyBtn) {
        const txt = decodeURIComponent(copyBtn.dataset.copyEncoded || '');
        try {
          await navigator.clipboard.writeText(txt);
        } catch {}
        showToast('已复制到剪贴板', 'content_copy');
        return;
      }

      const reactBtn = e.target.closest('.react-btn');
      if (reactBtn) {
        const conv = state.conversations.find((c) => c.id === state.activeConvId);
        const msg = conv?.messages.find((m) => m.id === reactBtn.dataset.msgId);
        if (msg) {
          msg.reaction = msg.reaction === reactBtn.dataset.react ? null : reactBtn.dataset.react;
          saveState();
          renderConversation();
        }
        return;
      }

      const regenBtn = e.target.closest('.regen-btn');
      if (regenBtn && !state.isStreaming) {
        const conv = state.conversations.find((c) => c.id === state.activeConvId);
        const idx = conv?.messages.findIndex((m) => m.id === regenBtn.dataset.regenId);
        if (conv && idx > 0) {
          const prevUser = conv.messages[idx - 1];
          conv.messages.splice(idx, 1);
          renderConversation();
          streamReply(conv, prevUser.text);
        }
        return;
      }

      const toastBtn = e.target.closest('[data-toast]');
      if (toastBtn) {
        showToast(toastBtn.dataset.toast, 'touch_app');
        return;
      }

      if (
        !e.target.closest('#attachMenu') &&
        !e.target.closest('#attachMenuBtn') &&
        !e.target.closest('#modelPickerMenu') &&
        !e.target.closest('#modelPickerBtn')
      ) {
        closeAllMenus();
      }
    });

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
  // 11. Bootstrap
  // --------------------------------------------------------------------------
  function init() {
    loadState();
    updateTimeGreeting();
    syncThemeUI();
    renderModels();
    renderProjects();
    renderRecents();
    renderZeroChips();
    renderConversation();
    updateComposerButton();
    bindEvents();
  }

  init();
})();
