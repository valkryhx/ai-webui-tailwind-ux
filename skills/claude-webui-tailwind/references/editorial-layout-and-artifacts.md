# Claude 标志性交互布局与实战避坑指南

## 一、零状态居中 → 对话态底吸 Composer 实现方案

Claude WebUI 极具辨识度的一点是：新建对话时输入框并非贴在屏幕最底端，而是与问候语一起优雅居中；开始对话后才吸附到底部。

利用 Flex 列的 `mt-auto` / `mb-auto` 即可用极少代码实现丝滑切换：

```html
<div class="mx-auto flex min-h-full w-full max-w-[740px] flex-col">
  <!-- 零状态英雄区：mt-auto 推向垂直中心 -->
  <section id="zeroStateHero" class="mt-auto flex flex-col items-center pb-6 pt-10 text-center">
    ...
  </section>

  <!-- 对话流：零状态隐藏，对话时 flex-1 占满上方空间 -->
  <section id="messagesThread" class="hidden flex-1 space-y-7 pb-8 pt-2"></section>

  <!-- 输入栏锚点：零状态 mb-auto 配合上方 mt-auto 实现居中；对话态切换为 sticky bottom-0 -->
  <div id="composerDock" class="mb-auto w-full pb-6 pt-1">
    ...
  </div>
</div>
```

切换逻辑：
- **进入对话**：移除 `composerDock` 的 `mb-auto`，添加 `sticky bottom-0 bg-gradient-to-t from-canvas via-canvas to-transparent pt-3`。
- **回到零状态**：恢复 `mb-auto`，移除 `sticky bottom-0 ...`。

## 二、右侧 Artifacts 实时分屏预览模式

在主工作区外层采用水平 Flex 容器：
- 左侧为 `flex-1 min-w-0` 的对话列；
- 右侧为 `<aside id="artifactPanel" class="hidden h-full w-full flex-col border-l border-ink/[0.10] bg-surface md:w-[46%] md:max-w-[640px] md:shrink-0">`。
- 面板顶部放置「预览 / 代码」分段切换按钮 + 复制源码按钮 + 关闭按钮；点击对话中的 Artifact 卡片时将 `artifact.html` 注入预览区，并用安全高亮器渲染代码区。

## 三、复刻 Claude WebUI 常见避坑清单

1. **避免把 Claude 做成「冷白 + 蓝按钮」的通用聊天框**
   - 务必坚持 `#faf9f5` 暖纸底色、`#ba5b3c` 陶土橙与 `Newsreader` / `Noto Serif SC` 衬线正文。
2. **避免过度使用 `rounded-full`**
   - Claude 的按钮、模型菜单、Artifact 卡片、发送按钮统一使用克制的 `rounded-lg` (`8px`) 与 `rounded-xl` / `rounded-2xl` (`12px~16px`)，区别于 M3 的大胶囊圆角。
3. **默认主题不被系统深色偏好劫持**
   - 仅当 `localStorage` 显式记录 `'dark'` 时才添加 `.dark`，确保首屏永远呈现暖纸浅色质感。
4. **HTML 代码块高亮必须采用占位符单遍保护**
   - 先把注释与字符串替换为 `@@TOK_i@@`，再高亮标签与属性，最后回填占位符，彻底杜绝正则误伤已生成的 `<span class="tok-*">`。
5. **中文输入法（IME）防误发送**
   - `keydown` 事件中务必判断 `e.key === 'Enter' && !e.shiftKey && !e.isComposing`。
