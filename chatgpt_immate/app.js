/* ==========================================================================
   OpenAI ChatGPT WebUI · Vanilla JS Controller
   Features: Swiss Monochrome UI, Mode Pills, Dynamic Voice/Send/Stop Circle
   ========================================================================== */

(() => {
  'use strict';

  const MODELS = [
    { id: 'gpt-5', name: 'ChatGPT 5', desc: '旗舰全能模型，默认智能路由推理与高速响应', badge: '旗舰' },
    { id: 'o3', name: 'o3 深度推理', desc: '多步链式思考，擅长数学、代码与系统设计', badge: '推理' },
    { id: 'gpt-4o', name: 'GPT-4o', desc: '极速轻量多模态对话，适合日常高频交互', badge: '快速' },
  ];

  const GPTS = [
    { id: 'gpt-coder', name: 'Code Copilot', icon: 'terminal' },
    { id: 'gpt-analyst', name: 'Data Analyst', icon: 'bar_chart' },
  ];

  const ZERO_SUGGESTIONS = [
    { icon: 'code', label: '代码审查', prompt: '用纯 Tailwind CSS 实现一个 ChatGPT 风格的黑圆发送按钮与联网搜索激活胶囊' },
    { icon: 'language', label: '对比三大 UI', prompt: '对比 Gemini M3、Claude CDS 与 ChatGPT 瑞士极简风的设计系统差异' },
    { icon: 'lightbulb', label: '深度推理', prompt: '分析前端设计系统中 CSS Custom Properties + RGB 通道变量的最佳工程实践' },
    { icon: 'article', label: '起草文档', prompt: '帮我起草一份开源项目 README 结构，介绍三套 AI WebUI 纯 Tailwind 复刻样本' },
  ];

  const SEED_CHATS = [
    {
      id: 'gpt-seed-1',
      title: '解释 ChatGPT 瑞士极简风格',
      gptId: null,
      updatedAt: Date.now() - 1000 * 60 * 10,
      messages: [
        {
          id: 'gm1',
          role: 'user',
          text: 'ChatGPT 的 WebUI 设计风格核心特征是什么？如何用纯 Tailwind CSS 复刻？',
          attachments: [{ name: 'chatgpt-ux.md', size: '10.8 KB' }],
        },
        {
          id: 'gm2',
          role: 'assistant',
          model: 'ChatGPT 5',
          thinkingSeconds: 3,
          thinking: '提取 chatgpt-ux.md 中的 #fcfcfc 画布、#f9f9f9 侧栏、#0d0d0d 墨黑主操作与 #e5f3ff/#0169cc 联网搜索激活胶囊，总结核心配方。',
          text: `**OpenAI ChatGPT WebUI** 的核心美学是 **瑞士极简黑白高对比（Swiss Minimalist Monochrome）**：

### 1. 极致克制的黑白灰阶
- **主画布**使用近纯白 \`#fcfcfc\`，**侧边栏**仅退半阶到 \`#f9f9f9\`，**用户气泡与选中态**用 \`#f3f3f3\`。
- **主操作按钮**采用高对比实心墨黑圆形（\`#0d0d0d\` + 纯白图标），在无输入时显示语音波形，输入后切换为向上发送箭头。

### 2. 全宽无头像阅读流 + 语义蓝激活胶囊
- AI 回复取消左侧大头像框，采用干净的全宽阅读列；仅在开启 **联网搜索 / 深度推理** 时用低饱和信息蓝（\`#e5f3ff\` + \`#0169cc\`）点亮胶囊。

\`\`\`html
<!-- ChatGPT 实心黑发送圆按钮 + 联网搜索激活胶囊 -->
<button class="inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-xs font-medium"
        style="background: #e5f3ff; color: #0169cc;">
  联网搜索
</button>
<button class="flex h-9 w-9 items-center justify-center rounded-full bg-action text-main">
  ↑
</button>
\`\`\``,
        },
      ],
    },
    {
      id: 'gpt-seed-2',
      title: '三大 AI 前端设计体系横向对比',
      gptId: 'gpt-coder',
      updatedAt: Date.now() - 1000 * 60 * 90,
      messages: [
        {
          id: 'gm3',
          role: 'user',
          text: '一句话区分 Gemini、Claude 和 ChatGPT 的前端视觉气质。',
          attachments: [],
        },
        {
          id: 'gm4',
          role: 'assistant',
          model: 'o3 深度推理',
          thinkingSeconds: 2,
          thinking: '分别提炼三者的色温、字体与标志性容器语言。',
          text: `- **Google Gemini (M3)**：冷调蓝灰表面层级（\`#f0f4f9\` / \`#d3e3fd\`）+ 8%/12% 态层 + 大胶囊几何感。
- **Anthropic Claude (CDS)**：暖纸米白画布（\`#faf9f5\`）+ 人文衬线正文 + 陶土橙（\`#ba5b3c\`）+ Artifacts 分屏。
- **OpenAI ChatGPT**：极简纯白高对比（\`#fcfcfc\` / \`#0d0d0d\`）+ 无衬线全宽阅读流 + 实心黑圆主操作。`,
        },
      ],
    },
  ];

  const STORAGE_KEY = 'chatgpt-tailwind-state-v1';

  const state = {
    chats: [],
    activeChatId: null,
    activeModelId: 'gpt-5',
    activeGptId: null,
    activeModes: new Set(),
    attachments: [],
    tempChat: false,
    sidebarCollapsed: false,
    activeView: 'chat',
    searchQuery: '',
    isStreaming: false,
    abortController: null,
  };

  const dom = {
    sidebar: document.getElementById('sidebar'),
    mobileBackdrop: document.getElementById('mobileBackdrop'),
    brandLogoBtn: document.getElementById('brandLogoBtn'),
    sidebarToggleBtn: document.getElementById('sidebarToggleBtn'),
    sidebarExpandBtn: document.getElementById('sidebarExpandBtn'),
    mobileMenuBtn: document.getElementById('mobileMenuBtn'),
    newChatBtn: document.getElementById('newChatBtn'),
    searchToggleBtn: document.getElementById('searchToggleBtn'),
    sidebarKitBtn: document.getElementById('sidebarKitBtn'),
    searchWrap: document.getElementById('searchWrap'),
    searchInput: document.getElementById('searchInput'),
    searchClearBtn: document.getElementById('searchClearBtn'),
    gptsList: document.getElementById('gptsList'),
    historyList: document.getElementById('historyList'),
    chatCount: document.getElementById('chatCount'),

    modelBtn: document.getElementById('modelBtn'),
    modelMenu: document.getElementById('modelMenu'),
    modelOptions: document.getElementById('modelOptions'),
    activeModelTitle: document.getElementById('activeModelTitle'),
    activeGptBadge: document.getElementById('activeGptBadge'),
    activeGptName: document.getElementById('activeGptName'),
    clearGptBtn: document.getElementById('clearGptBtn'),

    tabChatBtn: document.getElementById('tabChatBtn'),
    tabKitBtn: document.getElementById('tabKitBtn'),
    backToChatBtn: document.getElementById('backToChatBtn'),
    shareBtn: document.getElementById('shareBtn'),
    tempChatBtn: document.getElementById('tempChatBtn'),
    tempBanner: document.getElementById('tempBanner'),
    themeBtn: document.getElementById('themeBtn'),
    themeIcon: document.getElementById('themeIcon'),

    chatView: document.getElementById('chatView'),
    kitView: document.getElementById('kitView'),
    scrollArea: document.getElementById('scrollArea'),
    zeroHero: document.getElementById('zeroHero'),
    messagesList: document.getElementById('messagesList'),
    composerDock: document.getElementById('composerDock'),
    zeroSuggestions: document.getElementById('zeroSuggestions'),
    chatFooterNote: document.getElementById('chatFooterNote'),

    attachmentStrip: document.getElementById('attachmentStrip'),
    composerInput: document.getElementById('composerInput'),
    fileInput: document.getElementById('fileInput'),
    plusBtn: document.getElementById('plusBtn'),
    plusMenu: document.getElementById('plusMenu'),
    btnUploadLocal: document.getElementById('btnUploadLocal'),
    btnAttachDump: document.getElementById('btnAttachDump'),
    dictateBtn: document.getElementById('dictateBtn'),
    primaryActionBtn: document.getElementById('primaryActionBtn'),
    primaryActionIcon: document.getElementById('primaryActionIcon'),

    toast: document.getElementById('toast'),
    toastIcon: document.getElementById('toastIcon'),
    toastText: document.getElementById('toastText'),
  };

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
      .replace(/\b(const|let|var|function|return|if|else|for|while|async|await|class|import|export|from)\b/g, '<span class="tok-kw">$1</span>')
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

    const fmt = (line) =>
      escapeHtml(line)
        .replace(/\*\*([^*]+)\*\*/g, '<strong class="font-semibold text-ink">$1</strong>')
        .replace(/`([^`]+)`/g, '<code class="rounded bg-secondary px-1.5 py-0.5 font-mono text-[13px] text-ink">$1</code>');

    const out = [];
    let inList = false;

    for (const raw of stripped.split('\n')) {
      const line = raw.trim();
      if (!line) {
        if (inList) {
          out.push('</ul>');
          inList = false;
        }
        continue;
      }

      const cb = line.match(/^@@CODE_(\d+)@@$/);
      if (cb) {
        if (inList) {
          out.push('</ul>');
          inList = false;
        }
        const b = blocks[Number(cb[1])];
        out.push(`
          <div class="my-4 overflow-hidden rounded-xl border border-ink/[0.08]" style="background: var(--gpt-code-bg);">
            <div class="flex items-center justify-between px-3.5 py-2 text-[11px] text-ink-secondary" style="background: var(--gpt-code-header);">
              <span class="font-mono font-medium">${escapeHtml(b.lang)}</span>
              <button type="button" data-copy-encoded="${encodeURIComponent(b.code)}" class="copy-btn gpt-transition inline-flex items-center gap-1 rounded px-2 py-0.5 hover:bg-ink/[0.08] hover:text-ink">
                <span class="material-symbols-outlined text-[14px]">content_copy</span>
                <span>复制代码</span>
              </button>
            </div>
            <pre class="overflow-x-auto p-3.5 font-mono text-[12.5px] leading-6 text-ink"><code>${highlightCode(b.code, b.lang)}</code></pre>
          </div>
        `);
        continue;
      }

      if (line.startsWith('### ')) {
        if (inList) {
          out.push('</ul>');
          inList = false;
        }
        out.push(`<h3 class="mt-5 mb-1.5 text-[15.5px] font-semibold text-ink">${fmt(line.slice(4))}</h3>`);
        continue;
      }

      if (line.startsWith('- ') || line.startsWith('* ')) {
        if (!inList) {
          out.push('<ul class="my-2 list-disc space-y-1.5 pl-5 text-[15px] leading-7 text-ink">');
          inList = true;
        }
        out.push(`<li>${fmt(line.slice(2))}</li>`);
        continue;
      }

      if (inList) {
        out.push('</ul>');
        inList = false;
      }
      out.push(`<p class="my-2.5 text-[15px] leading-7 text-ink">${fmt(line)}</p>`);
    }

    if (inList) out.push('</ul>');
    return out.join('');
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        state.chats = Array.isArray(parsed.chats) && parsed.chats.length ? parsed.chats : structuredClone(SEED_CHATS);
        if (parsed.activeModelId) state.activeModelId = parsed.activeModelId;
      } else {
        state.chats = structuredClone(SEED_CHATS);
      }
    } catch {
      state.chats = structuredClone(SEED_CHATS);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ chats: state.chats, activeModelId: state.activeModelId }));
    } catch {}
  }

  function syncThemeUI() {
    const isDark = document.documentElement.classList.contains('dark');
    dom.themeIcon.textContent = isDark ? 'light_mode' : 'dark_mode';
  }

  function toggleTheme() {
    const isDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem('chatgpt-ui-theme', isDark ? 'dark' : 'light');
    syncThemeUI();
    showToast(isDark ? '已切换至深色主题' : '已切换至浅色主题', isDark ? 'dark_mode' : 'light_mode');
  }

  function setSidebarCollapsed(collapsed) {
    state.sidebarCollapsed = collapsed;
    dom.sidebar.dataset.collapsed = String(collapsed);
    dom.sidebarToggleBtn.setAttribute('aria-expanded', String(!collapsed));
    dom.sidebarExpandBtn.classList.toggle('hidden', !collapsed);
    dom.sidebarExpandBtn.classList.toggle('flex', collapsed);
    if (collapsed) {
      dom.sidebar.classList.remove('w-[260px]');
      dom.sidebar.classList.add('w-[54px]');
    } else {
      dom.sidebar.classList.remove('w-[54px]');
      dom.sidebar.classList.add('w-[260px]');
    }
  }

  function closeAllMenus() {
    dom.modelMenu.classList.add('hidden');
    dom.modelBtn.setAttribute('aria-expanded', 'false');
    dom.plusMenu.classList.add('hidden');
    dom.plusBtn.setAttribute('aria-expanded', 'false');
  }

  function switchView(view) {
    state.activeView = view;
    const isChat = view === 'chat';
    dom.chatView.classList.toggle('hidden', !isChat);
    dom.kitView.classList.toggle('hidden', isChat);

    dom.tabChatBtn.classList.toggle('bg-elevated', isChat);
    dom.tabChatBtn.classList.toggle('text-ink', isChat);
    dom.tabChatBtn.classList.toggle('shadow-[0_1px_2px_rgba(0,0,0,0.06)]', isChat);
    dom.tabChatBtn.classList.toggle('text-ink-secondary', !isChat);

    dom.tabKitBtn.classList.toggle('bg-elevated', !isChat);
    dom.tabKitBtn.classList.toggle('text-ink', !isChat);
    dom.tabKitBtn.classList.toggle('shadow-[0_1px_2px_rgba(0,0,0,0.06)]', !isChat);
    dom.tabKitBtn.classList.toggle('text-ink-secondary', isChat);
  }

  function renderModels() {
    const m = MODELS.find((x) => x.id === state.activeModelId) || MODELS[0];
    dom.activeModelTitle.textContent = m.name;

    dom.modelOptions.innerHTML = MODELS.map((item) => {
      const sel = item.id === state.activeModelId;
      return `
        <button type="button" role="menuitemradio" aria-checked="${sel}" data-model-id="${item.id}"
          class="model-opt gpt-transition flex w-full items-start justify-between gap-2 rounded-xl px-3 py-2 text-left ${sel ? 'bg-secondary' : 'hover:bg-ink/[0.05]'}">
          <div class="min-w-0">
            <div class="flex items-center gap-1.5">
              <span class="text-xs font-semibold text-ink">${item.name}</span>
              <span class="rounded-full bg-ink/[0.06] px-1.5 py-0.5 text-[10px] text-ink-secondary">${item.badge}</span>
            </div>
            <p class="mt-0.5 text-[11px] text-ink-tertiary">${item.desc}</p>
          </div>
          ${sel ? '<span class="material-symbols-outlined mt-0.5 text-[17px] text-ink">check_circle</span>' : ''}
        </button>
      `;
    }).join('');
  }

  function renderGpts() {
    dom.gptsList.innerHTML = GPTS.map((g) => {
      const sel = state.activeGptId === g.id;
      return `
        <button type="button" data-gpt-id="${g.id}"
          class="gpt-item gpt-transition flex h-8 w-full items-center gap-2.5 rounded-lg px-2.5 text-[13px] ${sel ? 'bg-secondary font-medium text-ink' : 'text-ink-secondary hover:bg-ink/[0.06] hover:text-ink'}">
          <span class="material-symbols-outlined text-[16px]">${g.icon}</span>
          <span class="truncate">${g.name}</span>
        </button>
      `;
    }).join('');

    const active = GPTS.find((g) => g.id === state.activeGptId);
    dom.activeGptBadge.classList.toggle('hidden', !active);
    dom.activeGptBadge.classList.toggle('inline-flex', Boolean(active));
    if (active) dom.activeGptName.textContent = active.name;
  }

  function renderHistory() {
    const q = state.searchQuery.trim().toLowerCase();
    const list = [...state.chats]
      .filter((c) => !q || c.title.toLowerCase().includes(q))
      .sort((a, b) => b.updatedAt - a.updatedAt);

    dom.chatCount.textContent = list.length ? String(list.length) : '';
    if (!list.length) {
      dom.historyList.innerHTML = `<div class="px-2.5 py-3 text-xs text-ink-tertiary">未找到聊天记录</div>`;
      return;
    }

    dom.historyList.innerHTML = list
      .map((c) => {
        const active = c.id === state.activeChatId && !state.tempChat;
        return `
          <div class="group flex h-8 items-center rounded-lg pr-1 ${active ? 'bg-secondary font-medium text-ink' : 'text-ink hover:bg-ink/[0.06]'}">
            <button type="button" data-chat-id="${c.id}" class="chat-select-btn flex min-w-0 flex-1 items-center py-1.5 pl-2.5 pr-1 text-left text-[13px]">
              <span class="truncate">${escapeHtml(c.title)}</span>
            </button>
            <button type="button" data-del-id="${c.id}" title="删除" class="chat-del-btn opacity-0 group-hover:opacity-100 flex h-6 w-6 items-center justify-center rounded text-ink-tertiary hover:text-ink">
              <span class="material-symbols-outlined text-[15px]">delete</span>
            </button>
          </div>
        `;
      })
      .join('');
  }

  function renderZeroSuggestions() {
    dom.zeroSuggestions.innerHTML = ZERO_SUGGESTIONS.map(
      (s, i) => `
        <button type="button" data-sug-idx="${i}"
          class="sug-pill gpt-transition inline-flex items-center gap-1.5 rounded-full border border-ink/[0.10] bg-elevated px-3.5 py-1.5 text-xs font-medium text-ink-secondary hover:bg-secondary hover:text-ink">
          <span class="material-symbols-outlined text-[16px]">${s.icon}</span>
          <span>${s.label}</span>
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
        (a, i) => `
        <span class="inline-flex items-center gap-1.5 rounded-xl bg-secondary px-2.5 py-1 text-xs text-ink">
          <span class="material-symbols-outlined text-[15px] text-ink-secondary">description</span>
          <span class="max-w-[150px] truncate">${escapeHtml(a.name)}</span>
          <button type="button" data-rm-att="${i}" class="rm-att text-ink-tertiary hover:text-ink">
            <span class="material-symbols-outlined text-[14px]">close</span>
          </button>
        </span>
      `
      )
      .join('');
  }

  function renderConversation() {
    const chat = state.chats.find((c) => c.id === state.activeChatId);
    const hasMessages = Boolean(chat && chat.messages.length);

    dom.zeroHero.classList.toggle('hidden', hasMessages);
    dom.zeroSuggestions.classList.toggle('hidden', hasMessages);
    dom.messagesList.classList.toggle('hidden', !hasMessages);
    dom.chatFooterNote.classList.toggle('hidden', !hasMessages);

    if (hasMessages) {
      dom.composerDock.classList.remove('mb-auto');
      dom.composerDock.classList.add('sticky', 'bottom-0', 'bg-gradient-to-t', 'from-main', 'via-main', 'to-transparent', 'pt-3');
    } else {
      dom.composerDock.classList.add('mb-auto');
      dom.composerDock.classList.remove('sticky', 'bottom-0', 'bg-gradient-to-t', 'from-main', 'via-main', 'to-transparent', 'pt-3');
      dom.messagesList.innerHTML = '';
      return;
    }

    dom.messagesList.innerHTML = chat.messages
      .map((msg) => {
        if (msg.role === 'user') {
          const attHtml =
            msg.attachments && msg.attachments.length
              ? `<div class="mb-1.5 flex flex-wrap justify-end gap-1.5">${msg.attachments
                  .map((a) => `<span class="rounded-full bg-secondary px-2.5 py-0.5 text-[11px] text-ink-secondary">${escapeHtml(a.name)}</span>`)
                  .join('')}</div>`
              : '';
          return `
            <article class="flex flex-col items-end">
              ${attHtml}
              <div class="max-w-[82%] rounded-3xl bg-secondary px-5 py-2.5 text-[15px] leading-relaxed text-ink sm:max-w-[72%]">
                ${escapeHtml(msg.text).replace(/\n/g, '<br />')}
              </div>
            </article>
          `;
        }

        const streaming = Boolean(msg.streaming);
        const thinkingHtml = msg.thinking
          ? `
            <details class="mb-2.5">
              <summary class="inline-flex cursor-pointer list-none items-center gap-1 text-xs font-medium text-ink-tertiary hover:text-ink">
                <span>${streaming ? '正在思考...' : `已思考 ${msg.thinkingSeconds || 2} 秒`}</span>
                <span class="material-symbols-outlined text-[15px]">chevron_right</span>
              </summary>
              <div class="mt-1.5 border-l-2 border-ink/[0.12] pl-3 text-xs leading-relaxed text-ink-secondary">
                ${escapeHtml(msg.thinking)}
              </div>
            </details>
          `
          : '';

        const actionsHtml = streaming
          ? ''
          : `
            <div class="mt-2 flex items-center gap-0.5 text-ink-tertiary">
              <button type="button" data-copy-encoded="${encodeURIComponent(msg.text)}" title="复制" class="copy-btn gpt-transition flex h-7 w-7 items-center justify-center rounded-md hover:bg-ink/[0.06] hover:text-ink">
                <span class="material-symbols-outlined text-[16px]">content_copy</span>
              </button>
              <button type="button" data-react="up" data-msg-id="${msg.id}" title="好评" class="react-btn gpt-transition flex h-7 w-7 items-center justify-center rounded-md hover:bg-ink/[0.06] ${msg.reaction === 'up' ? 'text-ink' : 'hover:text-ink'}">
                <span class="material-symbols-outlined text-[16px] ${msg.reaction === 'up' ? 'ms-filled' : ''}">thumb_up</span>
              </button>
              <button type="button" data-react="down" data-msg-id="${msg.id}" title="差评" class="react-btn gpt-transition flex h-7 w-7 items-center justify-center rounded-md hover:bg-ink/[0.06] ${msg.reaction === 'down' ? 'text-ink' : 'hover:text-ink'}">
                <span class="material-symbols-outlined text-[16px] ${msg.reaction === 'down' ? 'ms-filled' : ''}">thumb_down</span>
              </button>
              <button type="button" data-regen-id="${msg.id}" title="重新生成" class="regen-btn gpt-transition flex h-7 w-7 items-center justify-center rounded-md hover:bg-ink/[0.06] hover:text-ink">
                <span class="material-symbols-outlined text-[16px]">refresh</span>
              </button>
              <span class="ml-2 text-[11px] text-ink-tertiary">${escapeHtml(msg.model || 'ChatGPT 5')}</span>
            </div>
          `;

        return `
          <article class="w-full" data-msg-id="${msg.id}">
            ${thinkingHtml}
            <div>${renderMarkdown(msg.text)}${
          streaming ? '<span class="ml-1 inline-block h-3.5 w-3.5 animate-pulse rounded-full bg-ink align-middle"></span>' : ''
        }</div>
            ${actionsHtml}
          </article>
        `;
      })
      .join('');
  }

  function updatePrimaryButton() {
    const hasContent = dom.composerInput.value.trim().length > 0 || state.attachments.length > 0;
    if (state.isStreaming) {
      dom.primaryActionIcon.textContent = 'stop';
      dom.primaryActionBtn.title = '停止生成';
      return;
    }
    if (hasContent) {
      dom.primaryActionIcon.textContent = 'arrow_upward';
      dom.primaryActionBtn.title = '发送消息 (Enter)';
    } else {
      dom.primaryActionIcon.textContent = 'graphic_eq';
      dom.primaryActionBtn.title = '启动语音模式';
    }
  }

  function autoResize() {
    dom.composerInput.style.height = 'auto';
    dom.composerInput.style.height = `${Math.min(Math.max(dom.composerInput.scrollHeight, 30), 200)}px`;
  }

  async function streamReply(chat, prompt) {
    const model = MODELS.find((m) => m.id === state.activeModelId) || MODELS[0];
    const modes = [...state.activeModes];
    const modeNote = modes.length ? `已启用模式：**${modes.join(' + ')}**\n\n` : '';

    const fullText = `${modeNote}收到你的问题：**「${prompt}」**

### 核心回答
- **极简信息层级**：以纯白 \`#fcfcfc\` 与墨黑 \`#0d0d0d\` 建立清晰主次，让注意力聚焦在文字本身。
- **即插即用**：通过 RGB 通道变量搭配 Tailwind 透明度修饰符，所有悬停态与暗黑模式均可无缝切换。

\`\`\`javascript
// ChatGPT 风格动态主操作按钮状态机
function resolveActionIcon({ isStreaming, hasContent }) {
  if (isStreaming) return 'stop';
  return hasContent ? 'arrow_upward' : 'graphic_eq';
}
\`\`\``;

    const msg = {
      id: 'gm-' + Date.now() + '-ai',
      role: 'assistant',
      model: model.name,
      thinkingSeconds: 2,
      thinking: `结合 ${model.name} 推理路径分析「${prompt.slice(0, 32)}」，生成简洁高对比结构化回答。`,
      text: '',
      streaming: true,
      reaction: null,
    };

    chat.messages.push(msg);
    state.isStreaming = true;
    const ctrl = new AbortController();
    state.abortController = ctrl;
    updatePrimaryButton();
    renderConversation();
    dom.scrollArea.scrollTop = dom.scrollArea.scrollHeight;

    await new Promise((r) => setTimeout(r, 300));
    let cursor = 0;
    while (cursor < fullText.length && !ctrl.signal.aborted) {
      cursor = Math.min(cursor + Math.floor(Math.random() * 6) + 3, fullText.length);
      msg.text = fullText.slice(0, cursor);
      renderConversation();
      dom.scrollArea.scrollTop = dom.scrollArea.scrollHeight;
      await new Promise((r) => setTimeout(r, 18));
    }

    if (ctrl.signal.aborted && !msg.text) msg.text = '（已停止生成）';
    msg.streaming = false;
    state.isStreaming = false;
    state.abortController = null;
    if (!state.tempChat) {
      chat.updatedAt = Date.now();
      saveState();
      renderHistory();
    }
    renderConversation();
    updatePrimaryButton();
  }

  function sendPrompt(raw) {
    const text = (raw ?? dom.composerInput.value).trim();
    if ((!text && !state.attachments.length) || state.isStreaming) return;
    if (state.activeView !== 'chat') switchView('chat');

    let chat = state.chats.find((c) => c.id === state.activeChatId);
    if (!chat) {
      chat = {
        id: 'gpt-' + Date.now(),
        title: (text || state.attachments[0]?.name || '新聊天').slice(0, 22),
        gptId: state.activeGptId,
        updatedAt: Date.now(),
        messages: [],
      };
      state.chats.unshift(chat);
      state.activeChatId = chat.id;
    }

    chat.messages.push({
      id: 'gm-' + Date.now() + '-u',
      role: 'user',
      text: text || '请分析我附加的文件。',
      attachments: [...state.attachments],
    });

    dom.composerInput.value = '';
    state.attachments = [];
    autoResize();
    renderAttachments();
    if (!state.tempChat) {
      saveState();
      renderHistory();
    }
    renderConversation();
    streamReply(chat, text || '请分析我附加的文件');
  }

  function startNewChat() {
    if (state.isStreaming && state.abortController) state.abortController.abort();
    state.activeChatId = null;
    if (state.activeView !== 'chat') switchView('chat');
    renderHistory();
    renderConversation();
    dom.composerInput.focus();
  }

  function bindEvents() {
    dom.brandLogoBtn.addEventListener('click', () => {
      if (state.sidebarCollapsed) setSidebarCollapsed(false);
      else startNewChat();
    });
    dom.newChatBtn.addEventListener('click', startNewChat);
    dom.sidebarToggleBtn.addEventListener('click', () => setSidebarCollapsed(true));
    dom.sidebarExpandBtn.addEventListener('click', () => setSidebarCollapsed(false));

    dom.mobileMenuBtn.addEventListener('click', () => {
      dom.sidebar.classList.remove('-translate-x-full');
      dom.mobileBackdrop.classList.remove('hidden');
    });
    dom.mobileBackdrop.addEventListener('click', () => {
      dom.sidebar.classList.add('-translate-x-full');
      dom.mobileBackdrop.classList.add('hidden');
    });

    dom.searchToggleBtn.addEventListener('click', () => {
      if (state.sidebarCollapsed) setSidebarCollapsed(false);
      dom.searchWrap.classList.toggle('hidden');
      if (!dom.searchWrap.classList.contains('hidden')) dom.searchInput.focus();
    });

    dom.searchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      dom.searchClearBtn.classList.toggle('hidden', !state.searchQuery);
      renderHistory();
    });
    dom.searchClearBtn.addEventListener('click', () => {
      state.searchQuery = '';
      dom.searchInput.value = '';
      dom.searchClearBtn.classList.add('hidden');
      renderHistory();
    });

    dom.tabChatBtn.addEventListener('click', () => switchView('chat'));
    dom.tabKitBtn.addEventListener('click', () => switchView('kit'));
    dom.sidebarKitBtn.addEventListener('click', () => switchView('kit'));
    dom.backToChatBtn.addEventListener('click', () => switchView('chat'));
    dom.themeBtn.addEventListener('click', toggleTheme);
    dom.shareBtn.addEventListener('click', () => showToast('已复制对话分享链接（演示）', 'link'));

    dom.tempChatBtn.addEventListener('click', () => {
      state.tempChat = !state.tempChat;
      dom.tempChatBtn.setAttribute('aria-pressed', String(state.tempChat));
      dom.tempChatBtn.classList.toggle('bg-secondary', state.tempChat);
      dom.tempBanner.classList.toggle('hidden', !state.tempChat);
      if (state.tempChat) {
        state.activeChatId = null;
        renderConversation();
      }
      showToast(state.tempChat ? '已开启临时聊天' : '已关闭临时聊天', 'visibility_off');
    });

    dom.modelBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = dom.modelMenu.classList.contains('hidden');
      closeAllMenus();
      if (open) {
        dom.modelMenu.classList.remove('hidden');
        dom.modelBtn.setAttribute('aria-expanded', 'true');
      }
    });

    dom.modelOptions.addEventListener('click', (e) => {
      const opt = e.target.closest('.model-opt');
      if (!opt) return;
      state.activeModelId = opt.dataset.modelId;
      saveState();
      renderModels();
      closeAllMenus();
      const m = MODELS.find((x) => x.id === state.activeModelId);
      showToast(`已切换至 ${m.name}`, 'check');
    });

    dom.gptsList.addEventListener('click', (e) => {
      const item = e.target.closest('.gpt-item');
      if (!item) return;
      state.activeGptId = state.activeGptId === item.dataset.gptId ? null : item.dataset.gptId;
      renderGpts();
    });

    dom.clearGptBtn.addEventListener('click', () => {
      state.activeGptId = null;
      renderGpts();
    });

    dom.historyList.addEventListener('click', (e) => {
      const del = e.target.closest('.chat-del-btn');
      if (del) {
        state.chats = state.chats.filter((c) => c.id !== del.dataset.delId);
        if (state.activeChatId === del.dataset.delId) state.activeChatId = null;
        saveState();
        renderHistory();
        renderConversation();
        showToast('对话已删除', 'delete');
        return;
      }
      const sel = e.target.closest('.chat-select-btn');
      if (sel) {
        state.tempChat = false;
        dom.tempBanner.classList.add('hidden');
        state.activeChatId = sel.dataset.chatId;
        if (state.activeView !== 'chat') switchView('chat');
        renderHistory();
        renderConversation();
      }
    });

    dom.zeroSuggestions.addEventListener('click', (e) => {
      const pill = e.target.closest('.sug-pill');
      if (!pill) return;
      const item = ZERO_SUGGESTIONS[Number(pill.dataset.sugIdx)];
      if (item) sendPrompt(item.prompt);
    });

    dom.composerInput.addEventListener('input', () => {
      autoResize();
      updatePrimaryButton();
    });

    dom.composerInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
        e.preventDefault();
        if (!state.isStreaming) sendPrompt();
      }
    });

    dom.primaryActionBtn.addEventListener('click', () => {
      if (state.isStreaming && state.abortController) {
        state.abortController.abort();
        showToast('已停止生成', 'stop_circle');
        return;
      }
      const hasContent = dom.composerInput.value.trim().length > 0 || state.attachments.length > 0;
      if (hasContent) sendPrompt();
      else showToast('高级语音模式已就绪（演示）', 'graphic_eq');
    });

    dom.dictateBtn.addEventListener('click', () => {
      dom.composerInput.value = '对比 Gemini M3、Claude CDS 与 ChatGPT 瑞士极简风的设计系统差异';
      autoResize();
      updatePrimaryButton();
      dom.composerInput.focus();
      showToast('已模拟听写转入输入框', 'mic');
    });

    dom.plusBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = dom.plusMenu.classList.contains('hidden');
      closeAllMenus();
      if (open) {
        dom.plusMenu.classList.remove('hidden');
        dom.plusBtn.setAttribute('aria-expanded', 'true');
      }
    });

    dom.btnUploadLocal.addEventListener('click', () => {
      closeAllMenus();
      dom.fileInput.click();
    });

    dom.fileInput.addEventListener('change', (e) => {
      for (const f of Array.from(e.target.files || [])) {
        state.attachments.push({ name: f.name, size: `${Math.max(1, Math.round(f.size / 1024))} KB` });
      }
      e.target.value = '';
      renderAttachments();
      updatePrimaryButton();
    });

    dom.btnAttachDump.addEventListener('click', () => {
      closeAllMenus();
      state.attachments.push({ name: 'chatgpt-ux.md', size: '10.8 KB' });
      renderAttachments();
      updatePrimaryButton();
      showToast('已附加 chatgpt-ux.md', 'code');
    });

    dom.attachmentStrip.addEventListener('click', (e) => {
      const rm = e.target.closest('.rm-att');
      if (!rm) return;
      state.attachments.splice(Number(rm.dataset.rmAtt), 1);
      renderAttachments();
      updatePrimaryButton();
    });

    document.querySelectorAll('.mode-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        const mode = pill.dataset.mode;
        if (state.activeModes.has(mode)) {
          state.activeModes.delete(mode);
          pill.setAttribute('aria-pressed', 'false');
          pill.style.background = '';
          pill.style.color = '';
          pill.style.borderColor = '';
        } else {
          state.activeModes.add(mode);
          pill.setAttribute('aria-pressed', 'true');
          pill.style.background = 'var(--gpt-blue-soft)';
          pill.style.color = 'var(--gpt-blue-accent)';
          pill.style.borderColor = 'transparent';
        }
      });
    });

    document.addEventListener('click', async (e) => {
      const copyBtn = e.target.closest('.copy-btn');
      if (copyBtn) {
        try {
          await navigator.clipboard.writeText(decodeURIComponent(copyBtn.dataset.copyEncoded || ''));
        } catch {}
        showToast('已复制到剪贴板', 'content_copy');
        return;
      }

      const reactBtn = e.target.closest('.react-btn');
      if (reactBtn) {
        const chat = state.chats.find((c) => c.id === state.activeChatId);
        const msg = chat?.messages.find((m) => m.id === reactBtn.dataset.msgId);
        if (msg) {
          msg.reaction = msg.reaction === reactBtn.dataset.react ? null : reactBtn.dataset.react;
          saveState();
          renderConversation();
        }
        return;
      }

      const regenBtn = e.target.closest('.regen-btn');
      if (regenBtn && !state.isStreaming) {
        const chat = state.chats.find((c) => c.id === state.activeChatId);
        const idx = chat?.messages.findIndex((m) => m.id === regenBtn.dataset.regenId);
        if (chat && idx > 0) {
          const prev = chat.messages[idx - 1];
          chat.messages.splice(idx, 1);
          renderConversation();
          streamReply(chat, prev.text);
        }
        return;
      }

      const toastBtn = e.target.closest('[data-toast]');
      if (toastBtn) {
        showToast(toastBtn.dataset.toast, 'touch_app');
        return;
      }

      if (!e.target.closest('#modelMenu') && !e.target.closest('#modelBtn') && !e.target.closest('#plusMenu') && !e.target.closest('#plusBtn')) {
        closeAllMenus();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAllMenus();
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (state.sidebarCollapsed) setSidebarCollapsed(false);
        dom.searchWrap.classList.remove('hidden');
        dom.searchInput.focus();
      }
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'o') {
        e.preventDefault();
        startNewChat();
      }
    });
  }

  function init() {
    loadState();
    syncThemeUI();
    renderModels();
    renderGpts();
    renderHistory();
    renderZeroSuggestions();
    renderConversation();
    updatePrimaryButton();
    bindEvents();
  }

  init();
})();
