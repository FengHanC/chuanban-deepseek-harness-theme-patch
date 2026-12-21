window.__ModuleLoader__.load({id:`chuanban-dsh-theme-patch`,factory:require=>{
var module={exports:{}};var exports=module.exports;
Object.defineProperty(exports,Symbol.toStringTag,{value:`Module`});
/**
 * 川版 · DeepSeek Harness 主题补丁 —— 浏览器端 Cordis 插件（可读源码）
 *
 * build.mjs 会把本文件包进 window.__ModuleLoader__.load(...) 外壳，并把
 *   /*__THEMES__*\/ []      → 构建出的 8 套皮肤（令牌 + 预览色）
 *   /*__STYLE_CSS__*\/ ''   → src/plugin.css
 * 两处占位符替换为真实数据后写入 lib/client.js。
 *
 * 机制（全部走 dsh 官方扩展点，不修改应用本体）：
 *   - ctx.theme.register()  注册 8 套主题（别名层令牌覆盖 + Shiki 语法色）
 *   - ctx.theme.setTheme()  切换当前主题
 *   - ctx.slots.register()  settings.general.item → 「皮肤主题」胶囊面板
 *                           sidebar.footer.action → 左下角「配额卡片」
 *                           sidebar.panellist     → 侧栏「Token 统计」入口
 *                           main (key)            → 「Token 统计」整页视图
 *   - localStorage          记住 皮肤/排版/打磨/配额卡片 偏好
 *   - fetch('/chuanban-api') 由 Host 半边（lib/index.js）提供本机用量只读聚合
 */
const React = require('react')
const h = React.createElement
// 明细浮层需要挂到 document.body（侧栏容器可能 overflow:hidden / 有层叠上下文），失败时降级为原地 fixed
let ReactDOM = null
try {
  ReactDOM = require('react-dom')
} catch {
  ReactDOM = null
}

const THEMES = [{"id":"chuanban-morandi-light","zhLabel":"莫兰迪矿灰","enLabel":"Morandi Mineral","badge":"MO","order":10,"colorScheme":"light","typography":"editorial-serif","preview":{"bg":"#f4f1ea","sidebar":"#e8e3d9","card":"#faf8f3","line":"#d7d4ce","fg":"#24221f","primary":"#c86d51","onPrimary":"#ffffff","glow":"#3F6E7A0D","link":"#3f6e7a"},"tokens":{"--dsw-alias-bg-base":"#f4f1ea","--dsw-alias-bg-document-preview":"#e8e3d9","--dsw-alias-bg-document-selection":"rgba(200, 109, 81, 0.32)","--dsw-alias-label-document-preview":"#5e5c58","--dsw-alias-bg-layer-1":"#faf8f3","--dsw-alias-bg-layer-2":"#fcfbf7","--dsw-alias-bg-layer-3":"#fcfbf7","--dsw-alias-bg-overlay":"#dfd9cd","--dsw-alias-bg-module-platform":"#dfd9cd","--dsw-alias-bg-multi-select":"#dfd9cd","--dsw-alias-bg-skeleton":"rgba(36, 34, 31, 0.05)","--dsw-alias-bg-mask-1":"rgba(20, 16, 12, 0.28)","--dsw-alias-bg-mask-2":"rgba(20, 16, 12, 0.12)","--dsw-alias-bg-mask-3":"rgba(0, 0, 0, 0.48)","--dsw-alias-bg-mask-drop":"rgba(252, 251, 247, 0.72)","--dsw-alias-bg-presentation-stage":"#dfd9cd","--dsw-alias-border-inverted2":"rgba(0, 0, 0, 0)","--dsw-alias-border-inverted":"rgba(0, 0, 0, 0)","--dsw-alias-border-l1":"rgba(36, 34, 31, 0.05)","--dsw-alias-border-l2":"rgba(199, 195, 188, 0.12)","--dsw-alias-border-l2-darkmode-thin":"rgba(36, 34, 31, 0.06)","--dsw-alias-border-l3":"rgba(36, 34, 31, 0.15)","--dsw-alias-border-l4":"rgba(36, 34, 31, 0.22)","--dsw-alias-border-selected":"#c86d51","--dsw-alias-brand-primary":"#24221f","--dsw-alias-brand-primary-invert":"#f4f1ea","--dsw-alias-brand-primary-new-colorprimary-new-color":"#c86d51","--dsw-alias-brand-text":"#24221f","--dsw-alias-button-contrast-fill":"#24221f","--dsw-alias-button-elevated-fill":"#faf8f3","--dsw-alias-button-floating-fill":"#faf8f3","--dsw-alias-button-floating-hover":"#e8e3d9","--dsw-alias-button-ghost-active-border":"rgba(36, 34, 31, 0.42)","--dsw-alias-button-ghost-active-fill":"#f1e9e1","--dsw-alias-button-ghost-active-hover":"#efe1d8","--dsw-alias-button-info-fill":"#c86d51","--dsw-alias-button-info-hover":"#3e2e27","--dsw-alias-button-primary-dimmed":"#efe1d8","--dsw-alias-button-primary-fill":"#c86d51","--dsw-alias-button-primary-hover":"#3e2e27","--dsw-alias-appearance-selected-fill":"#f1e9e1","--dsw-alias-appearance-selected-border":"#c86d51","--dsw-alias-card-fill":"#faf8f3","--dsw-alias-card-fill-hover":"#2b2926","--dsw-alias-card-tile-fill":"rgba(252, 251, 247, 0.55)","--dsw-alias-label-primary":"#24221f","--dsw-alias-label-primary-bluish":"#6e4436","--dsw-alias-label-primary-dimmed":"#24221f","--dsw-alias-label-primary-foreground":"#faf8f3","--dsw-alias-label-primary-inverted":"#f4f1ea","--dsw-alias-label-secondary":"#5e5c58","--dsw-alias-label-tertiary":"#827f7a","--dsw-alias-label-caption":"#9d9a95","--dsw-alias-label-dimmed":"#bab7b1","--dsw-alias-label-on-color":"#faf8f3","--dsw-alias-label-shimmer":"rgba(36, 34, 31, 0.28)","--dsw-alias-link":"#3f6e7a","--dsw-alias-menu-icon":"#5e5c58","--dsw-alias-interactive-bg-hover":"rgba(36, 34, 31, 0.055)","--dsw-alias-interactive-bg-active":"rgba(36, 34, 31, 0.09)","--dsw-alias-interactive-bg-hover-accent":"rgba(200, 109, 81, 0.16)","--dsw-alias-interactive-bg-hover-danger":"rgba(184, 74, 62, 0.08)","--dsw-alias-interactive-bg-hover-solid":"#eae7e0","--dsw-alias-markdown-citation":"#e8e5de","--dsw-alias-markdown-code-block":"#ebe8e1","--dsw-alias-markdown-code-block-banner":"#eeebe4","--dsw-alias-markdown-code-segment-selected":"#faf8f3","--dsw-alias-markdown-code-segment-unselected":"#ebe8e1","--dsw-alias-markdown-inline-code":"#ebe8e1","--dsw-alias-markdown-placeholder":"#ebe8e1","--dsw-alias-markdown-tag":"#e3e0da","--dsw-alias-turn-trigger-bg":"#ebe8e1","--dsw-alias-turn-trigger-bg-hover":"rgba(36, 34, 31, 0.055)","--dsw-alias-hovercard-bg":"#393733","--dsw-alias-hovercard-label-primary":"#f4f1ea","--dsw-alias-hovercard-label-secondary":"#c0bdb7","--dsw-alias-hovercard-label-tertiary":"#a09d98","--dsw-alias-hovercard-state-done":"#bcccd0","--dsw-alias-hovercard-state-error":"#edd2cf","--dsw-alias-toast-bg":"#393733","--dsw-alias-toast-label":"#f4f1ea","--dsw-alias-toast-action":"#3f6e7a","--dsw-alias-tooltip-bg":"#393733","--dsw-alias-tooltip-label":"#f4f1ea","--dsw-alias-tooltip-key-bg":"#575550","--dsw-alias-scrollbar-bg-l1":"#d9d6d0","--dsw-alias-scrollbar-bg-l2":"#d9d6d0","--dsw-alias-scrollbar-hover-l1":"#c2bfb9","--dsw-alias-scrollbar-hover-l2":"#c2bfb9","--dsw-alias-state-business-primary":"#c86d51","--dsw-alias-state-business-tertiary":"#efe1d8","--dsw-alias-state-done-primary":"#6e5679","--dsw-alias-state-error-primary":"#b84a3e","--dsw-alias-state-error-secondary":"#c56f64","--dsw-alias-state-idle-primary":"#bab7b1","--dsw-alias-state-success-primary":"#2b5e53","--dsw-alias-state-success-secondary":"#577e74","--dsw-alias-state-success-tertiary":"#d8dcd5","--dsw-alias-state-warn-label":"#9a6b28","--dsw-alias-state-warn-primary":"#9a6b28","--dsw-alias-state-warn-secondary":"#ae8853","--dsw-alias-state-warn-tertiary":"#e7decf","--dsw-alias-code-diff-added":"rgba(43, 94, 83, 0.12)","--dsw-alias-code-diff-deleted":"rgba(184, 74, 62, 0.12)","--dsw-alias-file-diff-added-bg":"#d8dcd5","--dsw-alias-file-diff-added-gutter":"#e4e5de","--dsw-alias-file-diff-added-marker":"#2b5e53","--dsw-alias-file-diff-deleted-bg":"#edddd5","--dsw-alias-file-diff-deleted-gutter":"#f0e5de","--dsw-alias-file-diff-deleted-marker":"#b84a3e","--dsw-alias-switch-thumb":"#fcfbf7","--dsw-alias-chart-messages":"#c86d51","--dsw-alias-chart-system":"#827f7a","--dsw-alias-chart-tools":"#6e5679","--dsw-alias-trajectory-accent":"#c86d51","--dsw-alias-illustration-background":"#e8e3d9","--dsw-alias-illustration-backing":"#d3d0ca","--dsw-alias-illustration-detail":"#b6b3ad","--dsw-alias-illustration-inset":"#dfd9cd","--dsw-alias-illustration-shadow":"#dfd9cd","--dsw-alias-illustration-surface":"#dfd9cd","--dsw-specific-bubble":"#f1e8df","--dsw-specific-bubble-highlight":"#ebd7cb","--dsw-specific-file-upload-track":"rgba(36, 34, 31, 0.08)","--dsw-specific-guide-hero":"#dfd9cd","--dsw-specific-input-major":"#faf8f3","--dsw-specific-login-input":"#e8e3d9","--dsw-specific-menu":"rgba(247, 245, 239, 0.72)","--dsw-alias-menu-group-header-fill":"rgba(232, 227, 217, 0.94)","--dsw-specific-selector":"#dfd9cd","--dsw-specific-sidebar-fill":"#e8e3d9","--dsw-specific-sidebar-nav-item-active":"#dfd9cd","--dsw-specific-sidebar-nav-item-active-accent":"#efe1d8","--dsw-specific-sidebar-right-flash":"#c86d51","--dsw-specific-tip":"#dfd9cd","--cb-glow":"#3F6E7A0D","--shiki-token-comment":"#857E73","--shiki-token-keyword":"#3F6E7A","--shiki-token-string":"#2B5E53","--shiki-token-string-expression":"#2B5E53","--shiki-token-constant":"#6E5679","--shiki-token-function":"#B3583D","--shiki-token-parameter":"#9A6B28","--shiki-token-punctuation":"#6E685E","--shiki-token-link":"#3F6E7A"},"syntax":{"comment":"#857E73","punctuation":"#6E685E","property":"#6E5679","deleted":"#B84A3E","inserted":"#2B5E53","tag":"#655070","constant":"#6E5679","number":"#8A6228","string":"#2B5E53","attrName":"#386B5F","builtin":"#386B5F","operator":"#7D5E3C","variable":"#9A6B28","attrValue":"#3F6E7A","keyword":"#3F6E7A","function":"#B3583D","className":"#9E4A32","regex":"#8A6228"}},{"id":"chuanban-absolutely-light","zhLabel":"Absolutely!","enLabel":"Absolutely!","badge":"✳️","order":20,"colorScheme":"light","typography":"editorial-serif","preview":{"bg":"#fcfcfb","sidebar":"#f7f5f0","card":"#ffffff","line":"#dddddc","fg":"#1f1e1d","primary":"#d97757","onPrimary":"#ffffff","glow":"#00000000","link":"#b85b3c"},"tokens":{"--dsw-alias-bg-base":"#fcfcfb","--dsw-alias-bg-document-preview":"#f7f5f0","--dsw-alias-bg-document-selection":"rgba(217, 119, 87, 0.32)","--dsw-alias-label-document-preview":"#5d5c5b","--dsw-alias-bg-layer-1":"#ffffff","--dsw-alias-bg-layer-2":"#ffffff","--dsw-alias-bg-layer-3":"#ffffff","--dsw-alias-bg-overlay":"#efece5","--dsw-alias-bg-module-platform":"#efece5","--dsw-alias-bg-multi-select":"#efece5","--dsw-alias-bg-skeleton":"rgba(31, 30, 29, 0.05)","--dsw-alias-bg-mask-1":"rgba(20, 16, 12, 0.28)","--dsw-alias-bg-mask-2":"rgba(20, 16, 12, 0.12)","--dsw-alias-bg-mask-3":"rgba(0, 0, 0, 0.48)","--dsw-alias-bg-mask-drop":"rgba(255, 255, 255, 0.72)","--dsw-alias-bg-presentation-stage":"#efece5","--dsw-alias-border-inverted2":"rgba(0, 0, 0, 0)","--dsw-alias-border-inverted":"rgba(0, 0, 0, 0)","--dsw-alias-border-l1":"rgba(31, 30, 29, 0.05)","--dsw-alias-border-l2":"rgba(156, 156, 156, 0.12)","--dsw-alias-border-l2-darkmode-thin":"rgba(31, 30, 29, 0.06)","--dsw-alias-border-l3":"rgba(31, 30, 29, 0.15)","--dsw-alias-border-l4":"rgba(31, 30, 29, 0.22)","--dsw-alias-border-selected":"#d97757","--dsw-alias-brand-primary":"#1f1e1d","--dsw-alias-brand-primary-invert":"#fcfcfb","--dsw-alias-brand-primary-new-colorprimary-new-color":"#d97757","--dsw-alias-brand-text":"#1f1e1d","--dsw-alias-button-contrast-fill":"#1f1e1d","--dsw-alias-button-elevated-fill":"#ffffff","--dsw-alias-button-floating-fill":"#ffffff","--dsw-alias-button-floating-hover":"#f7f5f0","--dsw-alias-button-ghost-active-border":"rgba(31, 30, 29, 0.42)","--dsw-alias-button-ghost-active-fill":"#faf4f1","--dsw-alias-button-ghost-active-hover":"#f8ece7","--dsw-alias-button-info-fill":"#d97757","--dsw-alias-button-info-hover":"#3d2c26","--dsw-alias-button-primary-dimmed":"#f8ece7","--dsw-alias-button-primary-fill":"#d97757","--dsw-alias-button-primary-hover":"#3d2c26","--dsw-alias-appearance-selected-fill":"#faf4f1","--dsw-alias-appearance-selected-border":"#d97757","--dsw-alias-card-fill":"#ffffff","--dsw-alias-card-fill-hover":"#272625","--dsw-alias-card-tile-fill":"rgba(255, 255, 255, 0.55)","--dsw-alias-label-primary":"#1f1e1d","--dsw-alias-label-primary-bluish":"#734637","--dsw-alias-label-primary-dimmed":"#1f1e1d","--dsw-alias-label-primary-foreground":"#ffffff","--dsw-alias-label-primary-inverted":"#fcfcfb","--dsw-alias-label-secondary":"#5d5c5b","--dsw-alias-label-tertiary":"#828281","--dsw-alias-label-caption":"#9f9f9e","--dsw-alias-label-dimmed":"#bebebd","--dsw-alias-label-on-color":"#ffffff","--dsw-alias-label-shimmer":"rgba(31, 30, 29, 0.28)","--dsw-alias-link":"#b85b3c","--dsw-alias-menu-icon":"#5d5c5b","--dsw-alias-interactive-bg-hover":"rgba(31, 30, 29, 0.055)","--dsw-alias-interactive-bg-active":"rgba(31, 30, 29, 0.09)","--dsw-alias-interactive-bg-hover-accent":"rgba(217, 119, 87, 0.16)","--dsw-alias-interactive-bg-hover-danger":"rgba(220, 38, 38, 0.08)","--dsw-alias-interactive-bg-hover-solid":"#f1f1f0","--dsw-alias-markdown-citation":"#efefee","--dsw-alias-markdown-code-block":"#f2f2f1","--dsw-alias-markdown-code-block-banner":"#f6f6f5","--dsw-alias-markdown-code-segment-selected":"#ffffff","--dsw-alias-markdown-code-segment-unselected":"#f2f2f1","--dsw-alias-markdown-inline-code":"#f2f2f1","--dsw-alias-markdown-placeholder":"#f2f2f1","--dsw-alias-markdown-tag":"#eaeae9","--dsw-alias-turn-trigger-bg":"#f2f2f1","--dsw-alias-turn-trigger-bg-hover":"rgba(31, 30, 29, 0.055)","--dsw-alias-hovercard-bg":"#353433","--dsw-alias-hovercard-label-primary":"#fcfcfb","--dsw-alias-hovercard-label-secondary":"#c4c4c3","--dsw-alias-hovercard-label-tertiary":"#a2a2a1","--dsw-alias-hovercard-state-done":"#e6c6bb","--dsw-alias-hovercard-state-error":"#f6c9c9","--dsw-alias-toast-bg":"#353433","--dsw-alias-toast-label":"#fcfcfb","--dsw-alias-toast-action":"#b85b3c","--dsw-alias-tooltip-bg":"#353433","--dsw-alias-tooltip-label":"#fcfcfb","--dsw-alias-tooltip-key-bg":"#555453","--dsw-alias-scrollbar-bg-l1":"#dfdfde","--dsw-alias-scrollbar-bg-l2":"#dfdfde","--dsw-alias-scrollbar-hover-l1":"#c7c7c6","--dsw-alias-scrollbar-hover-l2":"#c7c7c6","--dsw-alias-state-business-primary":"#d97757","--dsw-alias-state-business-tertiary":"#f8ece7","--dsw-alias-state-done-primary":"#7b4e6e","--dsw-alias-state-error-primary":"#dc2626","--dsw-alias-state-error-secondary":"#e35555","--dsw-alias-state-idle-primary":"#bebebd","--dsw-alias-state-success-primary":"#15803d","--dsw-alias-state-success-secondary":"#489b67","--dsw-alias-state-success-tertiary":"#dcebe0","--dsw-alias-state-warn-label":"#b45309","--dsw-alias-state-warn-primary":"#b45309","--dsw-alias-state-warn-secondary":"#c4783e","--dsw-alias-state-warn-tertiary":"#f2e4d9","--dsw-alias-code-diff-added":"rgba(21, 128, 61, 0.12)","--dsw-alias-code-diff-deleted":"rgba(220, 38, 38, 0.12)","--dsw-alias-file-diff-added-bg":"#dcebe0","--dsw-alias-file-diff-added-gutter":"#eaf2ec","--dsw-alias-file-diff-added-marker":"#15803d","--dsw-alias-file-diff-deleted-bg":"#f8e2e1","--dsw-alias-file-diff-deleted-gutter":"#faedec","--dsw-alias-file-diff-deleted-marker":"#dc2626","--dsw-alias-switch-thumb":"#ffffff","--dsw-alias-chart-messages":"#d97757","--dsw-alias-chart-system":"#828281","--dsw-alias-chart-tools":"#7b4e6e","--dsw-alias-trajectory-accent":"#d97757","--dsw-alias-illustration-background":"#f7f5f0","--dsw-alias-illustration-backing":"#d9d8d7","--dsw-alias-illustration-detail":"#bab9b8","--dsw-alias-illustration-inset":"#efece5","--dsw-alias-illustration-shadow":"#efece5","--dsw-alias-illustration-surface":"#efece5","--dsw-specific-bubble":"#faf3f0","--dsw-specific-bubble-highlight":"#f5e1da","--dsw-specific-file-upload-track":"rgba(31, 30, 29, 0.08)","--dsw-specific-guide-hero":"#efece5","--dsw-specific-input-major":"#ffffff","--dsw-specific-login-input":"#f7f5f0","--dsw-specific-menu":"rgba(254, 254, 253, 0.72)","--dsw-alias-menu-group-header-fill":"rgba(247, 245, 240, 0.94)","--dsw-specific-selector":"#efece5","--dsw-specific-sidebar-fill":"#f7f5f0","--dsw-specific-sidebar-nav-item-active":"#efece5","--dsw-specific-sidebar-nav-item-active-accent":"#f8ece7","--dsw-specific-sidebar-right-flash":"#d97757","--dsw-specific-tip":"#efece5","--cb-glow":"#00000000","--shiki-token-comment":"#847C73","--shiki-token-keyword":"#2B647A","--shiki-token-string":"#1D6F42","--shiki-token-string-expression":"#1D6F42","--shiki-token-constant":"#8B5424","--shiki-token-function":"#B85134","--shiki-token-parameter":"#9B5E1F","--shiki-token-punctuation":"#6A645D","--shiki-token-link":"#2B647A"},"syntax":{"comment":"#847C73","punctuation":"#6A645D","property":"#7B4E6E","deleted":"#C63A32","inserted":"#1D6F42","tag":"#A64229","constant":"#8B5424","number":"#8B5424","string":"#1D6F42","attrName":"#2F6B5D","builtin":"#2F6B5D","operator":"#7A5A3A","variable":"#9B5E1F","attrValue":"#2B647A","keyword":"#2B647A","function":"#B85134","className":"#9E3F26","regex":"#8B5424"}},{"id":"chuanban-claude-purewhite-light","zhLabel":"素绢浅雾","enLabel":"Silk Mist","badge":"PW","order":30,"colorScheme":"light","typography":"editorial-serif","preview":{"bg":"#f8f6f1","sidebar":"#efece5","card":"#fcfbf8","line":"#dbd9d4","fg":"#262421","primary":"#c86d51","onPrimary":"#ffffff","glow":"#3F6E7A0A","link":"#3f6e7a"},"tokens":{"--dsw-alias-bg-base":"#f8f6f1","--dsw-alias-bg-document-preview":"#efece5","--dsw-alias-bg-document-selection":"rgba(200, 109, 81, 0.32)","--dsw-alias-label-document-preview":"#615f5b","--dsw-alias-bg-layer-1":"#fcfbf8","--dsw-alias-bg-layer-2":"#ffffff","--dsw-alias-bg-layer-3":"#ffffff","--dsw-alias-bg-overlay":"#e6e2d9","--dsw-alias-bg-module-platform":"#e6e2d9","--dsw-alias-bg-multi-select":"#e6e2d9","--dsw-alias-bg-skeleton":"rgba(38, 36, 33, 0.05)","--dsw-alias-bg-mask-1":"rgba(20, 16, 12, 0.28)","--dsw-alias-bg-mask-2":"rgba(20, 16, 12, 0.12)","--dsw-alias-bg-mask-3":"rgba(0, 0, 0, 0.48)","--dsw-alias-bg-mask-drop":"rgba(255, 255, 255, 0.72)","--dsw-alias-bg-presentation-stage":"#e6e2d9","--dsw-alias-border-inverted2":"rgba(0, 0, 0, 0)","--dsw-alias-border-inverted":"rgba(0, 0, 0, 0)","--dsw-alias-border-l1":"rgba(38, 36, 33, 0.05)","--dsw-alias-border-l2":"rgba(219, 217, 211, 0.12)","--dsw-alias-border-l2-darkmode-thin":"rgba(38, 36, 33, 0.06)","--dsw-alias-border-l3":"rgba(38, 36, 33, 0.15)","--dsw-alias-border-l4":"rgba(38, 36, 33, 0.22)","--dsw-alias-border-selected":"#c86d51","--dsw-alias-brand-primary":"#262421","--dsw-alias-brand-primary-invert":"#f8f6f1","--dsw-alias-brand-primary-new-colorprimary-new-color":"#c86d51","--dsw-alias-brand-text":"#262421","--dsw-alias-button-contrast-fill":"#262421","--dsw-alias-button-elevated-fill":"#fcfbf8","--dsw-alias-button-floating-fill":"#fcfbf8","--dsw-alias-button-floating-hover":"#efece5","--dsw-alias-button-ghost-active-border":"rgba(38, 36, 33, 0.42)","--dsw-alias-button-ghost-active-fill":"#f5eee7","--dsw-alias-button-ghost-active-hover":"#f2e6de","--dsw-alias-button-info-fill":"#c86d51","--dsw-alias-button-info-hover":"#403029","--dsw-alias-button-primary-dimmed":"#f2e6de","--dsw-alias-button-primary-fill":"#c86d51","--dsw-alias-button-primary-hover":"#403029","--dsw-alias-appearance-selected-fill":"#f5eee7","--dsw-alias-appearance-selected-border":"#c86d51","--dsw-alias-card-fill":"#fcfbf8","--dsw-alias-card-fill-hover":"#2d2c29","--dsw-alias-card-tile-fill":"rgba(255, 255, 255, 0.55)","--dsw-alias-label-primary":"#262421","--dsw-alias-label-primary-bluish":"#6f4537","--dsw-alias-label-primary-dimmed":"#262421","--dsw-alias-label-primary-foreground":"#fcfbf8","--dsw-alias-label-primary-inverted":"#f8f6f1","--dsw-alias-label-secondary":"#615f5b","--dsw-alias-label-tertiary":"#85837f","--dsw-alias-label-caption":"#a09e9a","--dsw-alias-label-dimmed":"#bdbbb7","--dsw-alias-label-on-color":"#fcfbf8","--dsw-alias-label-shimmer":"rgba(38, 36, 33, 0.28)","--dsw-alias-link":"#3f6e7a","--dsw-alias-menu-icon":"#615f5b","--dsw-alias-interactive-bg-hover":"rgba(38, 36, 33, 0.055)","--dsw-alias-interactive-bg-active":"rgba(38, 36, 33, 0.09)","--dsw-alias-interactive-bg-hover-accent":"rgba(200, 109, 81, 0.16)","--dsw-alias-interactive-bg-hover-danger":"rgba(184, 74, 62, 0.08)","--dsw-alias-interactive-bg-hover-solid":"#eeece7","--dsw-alias-markdown-citation":"#ebe9e5","--dsw-alias-markdown-code-block":"#efede8","--dsw-alias-markdown-code-block-banner":"#f2f0eb","--dsw-alias-markdown-code-segment-selected":"#fcfbf8","--dsw-alias-markdown-code-segment-unselected":"#efede8","--dsw-alias-markdown-inline-code":"#efede8","--dsw-alias-markdown-placeholder":"#efede8","--dsw-alias-markdown-tag":"#e7e5e0","--dsw-alias-turn-trigger-bg":"#efede8","--dsw-alias-turn-trigger-bg-hover":"rgba(38, 36, 33, 0.055)","--dsw-alias-hovercard-bg":"#3b3936","--dsw-alias-hovercard-label-primary":"#f8f6f1","--dsw-alias-hovercard-label-secondary":"#c3c1bd","--dsw-alias-hovercard-label-tertiary":"#a3a19d","--dsw-alias-hovercard-state-done":"#bcccd0","--dsw-alias-hovercard-state-error":"#edd2cf","--dsw-alias-toast-bg":"#3b3936","--dsw-alias-toast-label":"#f8f6f1","--dsw-alias-toast-action":"#3f6e7a","--dsw-alias-tooltip-bg":"#3b3936","--dsw-alias-tooltip-label":"#f8f6f1","--dsw-alias-tooltip-key-bg":"#595754","--dsw-alias-scrollbar-bg-l1":"#dddbd6","--dsw-alias-scrollbar-bg-l2":"#dddbd6","--dsw-alias-scrollbar-hover-l1":"#c6c4bf","--dsw-alias-scrollbar-hover-l2":"#c6c4bf","--dsw-alias-state-business-primary":"#c86d51","--dsw-alias-state-business-tertiary":"#f2e6de","--dsw-alias-state-done-primary":"#6e5679","--dsw-alias-state-error-primary":"#b84a3e","--dsw-alias-state-error-secondary":"#c67065","--dsw-alias-state-idle-primary":"#bdbbb7","--dsw-alias-state-success-primary":"#2b5e53","--dsw-alias-state-success-secondary":"#587f76","--dsw-alias-state-success-tertiary":"#dbe1db","--dsw-alias-state-warn-label":"#9a6b28","--dsw-alias-state-warn-primary":"#9a6b28","--dsw-alias-state-warn-secondary":"#af8a54","--dsw-alias-state-warn-tertiary":"#ebe3d5","--dsw-alias-code-diff-added":"rgba(43, 94, 83, 0.12)","--dsw-alias-code-diff-deleted":"rgba(184, 74, 62, 0.12)","--dsw-alias-file-diff-added-bg":"#dbe1db","--dsw-alias-file-diff-added-gutter":"#e8eae4","--dsw-alias-file-diff-added-marker":"#2b5e53","--dsw-alias-file-diff-deleted-bg":"#f0e1dc","--dsw-alias-file-diff-deleted-gutter":"#f4eae4","--dsw-alias-file-diff-deleted-marker":"#b84a3e","--dsw-alias-switch-thumb":"#ffffff","--dsw-alias-chart-messages":"#c86d51","--dsw-alias-chart-system":"#85837f","--dsw-alias-chart-tools":"#6e5679","--dsw-alias-trajectory-accent":"#c86d51","--dsw-alias-illustration-background":"#efece5","--dsw-alias-illustration-backing":"#d6d4d0","--dsw-alias-illustration-detail":"#b9b7b3","--dsw-alias-illustration-inset":"#e6e2d9","--dsw-alias-illustration-shadow":"#e6e2d9","--dsw-alias-illustration-surface":"#e6e2d9","--dsw-specific-bubble":"#f5ece6","--dsw-specific-bubble-highlight":"#eedbd1","--dsw-specific-file-upload-track":"rgba(38, 36, 33, 0.08)","--dsw-specific-guide-hero":"#e6e2d9","--dsw-specific-input-major":"#fcfbf8","--dsw-specific-login-input":"#efece5","--dsw-specific-menu":"rgba(250, 249, 245, 0.72)","--dsw-alias-menu-group-header-fill":"rgba(239, 236, 229, 0.94)","--dsw-specific-selector":"#e6e2d9","--dsw-specific-sidebar-fill":"#efece5","--dsw-specific-sidebar-nav-item-active":"#e6e2d9","--dsw-specific-sidebar-nav-item-active-accent":"#f2e6de","--dsw-specific-sidebar-right-flash":"#c86d51","--dsw-specific-tip":"#e6e2d9","--cb-glow":"#3F6E7A0A","--shiki-token-comment":"#857E73","--shiki-token-keyword":"#3F6E7A","--shiki-token-string":"#2B5E53","--shiki-token-string-expression":"#2B5E53","--shiki-token-constant":"#6E5679","--shiki-token-function":"#B3583D","--shiki-token-parameter":"#9A6B28","--shiki-token-punctuation":"#6E685E","--shiki-token-link":"#3F6E7A"},"syntax":{"comment":"#857E73","punctuation":"#6E685E","property":"#6E5679","deleted":"#B84A3E","inserted":"#2B5E53","tag":"#655070","constant":"#6E5679","number":"#8A6228","string":"#2B5E53","attrName":"#386B5F","builtin":"#386B5F","operator":"#7D5E3C","variable":"#9A6B28","attrValue":"#3F6E7A","keyword":"#3F6E7A","function":"#B3583D","className":"#9E4A32","regex":"#8A6228"}},{"id":"chuanban-vintage-deep-light","zhLabel":"敦煌古壁","enLabel":"Dunhuang Fresco","badge":"VD","order":40,"colorScheme":"light","typography":"editorial-serif","preview":{"bg":"#efe8dc","sidebar":"#e3d9c8","card":"#f6f0e6","line":"#d3cdc2","fg":"#28241f","primary":"#c2664a","onPrimary":"#ffffff","glow":"#3F6E7A0D","link":"#3f6e7a"},"tokens":{"--dsw-alias-bg-base":"#efe8dc","--dsw-alias-bg-document-preview":"#e3d9c8","--dsw-alias-bg-document-selection":"rgba(194, 102, 74, 0.32)","--dsw-alias-label-document-preview":"#605b54","--dsw-alias-bg-layer-1":"#f6f0e6","--dsw-alias-bg-layer-2":"#faf5ec","--dsw-alias-bg-layer-3":"#faf5ec","--dsw-alias-bg-overlay":"#d9ccb8","--dsw-alias-bg-module-platform":"#d9ccb8","--dsw-alias-bg-multi-select":"#d9ccb8","--dsw-alias-bg-skeleton":"rgba(40, 36, 31, 0.05)","--dsw-alias-bg-mask-1":"rgba(20, 16, 12, 0.28)","--dsw-alias-bg-mask-2":"rgba(20, 16, 12, 0.12)","--dsw-alias-bg-mask-3":"rgba(0, 0, 0, 0.48)","--dsw-alias-bg-mask-drop":"rgba(250, 245, 236, 0.72)","--dsw-alias-bg-presentation-stage":"#d9ccb8","--dsw-alias-border-inverted2":"rgba(0, 0, 0, 0)","--dsw-alias-border-inverted":"rgba(0, 0, 0, 0)","--dsw-alias-border-l1":"rgba(40, 36, 31, 0.05)","--dsw-alias-border-l2":"rgba(203, 195, 182, 0.12)","--dsw-alias-border-l2-darkmode-thin":"rgba(40, 36, 31, 0.06)","--dsw-alias-border-l3":"rgba(40, 36, 31, 0.15)","--dsw-alias-border-l4":"rgba(40, 36, 31, 0.22)","--dsw-alias-border-selected":"#c2664a","--dsw-alias-brand-primary":"#28241f","--dsw-alias-brand-primary-invert":"#efe8dc","--dsw-alias-brand-primary-new-colorprimary-new-color":"#c2664a","--dsw-alias-brand-text":"#28241f","--dsw-alias-button-contrast-fill":"#28241f","--dsw-alias-button-elevated-fill":"#f6f0e6","--dsw-alias-button-floating-fill":"#f6f0e6","--dsw-alias-button-floating-hover":"#e3d9c8","--dsw-alias-button-ghost-active-border":"rgba(40, 36, 31, 0.42)","--dsw-alias-button-ghost-active-fill":"#ece0d3","--dsw-alias-button-ghost-active-hover":"#ead8ca","--dsw-alias-button-info-fill":"#c2664a","--dsw-alias-button-info-hover":"#412f26","--dsw-alias-button-primary-dimmed":"#ead8ca","--dsw-alias-button-primary-fill":"#c2664a","--dsw-alias-button-primary-hover":"#412f26","--dsw-alias-appearance-selected-fill":"#ece0d3","--dsw-alias-appearance-selected-border":"#c2664a","--dsw-alias-card-fill":"#f6f0e6","--dsw-alias-card-fill-hover":"#2f2b26","--dsw-alias-card-tile-fill":"rgba(250, 245, 236, 0.55)","--dsw-alias-label-primary":"#28241f","--dsw-alias-label-primary-bluish":"#6d4232","--dsw-alias-label-primary-dimmed":"#28241f","--dsw-alias-label-primary-foreground":"#faf6ee","--dsw-alias-label-primary-inverted":"#efe8dc","--dsw-alias-label-secondary":"#605b54","--dsw-alias-label-tertiary":"#827c74","--dsw-alias-label-caption":"#9b968d","--dsw-alias-label-dimmed":"#b7b1a7","--dsw-alias-label-on-color":"#faf6ee","--dsw-alias-label-shimmer":"rgba(40, 36, 31, 0.28)","--dsw-alias-link":"#3f6e7a","--dsw-alias-menu-icon":"#605b54","--dsw-alias-interactive-bg-hover":"rgba(40, 36, 31, 0.055)","--dsw-alias-interactive-bg-active":"rgba(40, 36, 31, 0.09)","--dsw-alias-interactive-bg-hover-accent":"rgba(194, 102, 74, 0.16)","--dsw-alias-interactive-bg-hover-danger":"rgba(184, 74, 62, 0.08)","--dsw-alias-interactive-bg-hover-solid":"#e5ded3","--dsw-alias-markdown-citation":"#e3dcd1","--dsw-alias-markdown-code-block":"#e6dfd3","--dsw-alias-markdown-code-block-banner":"#e9e3d7","--dsw-alias-markdown-code-segment-selected":"#f6f0e6","--dsw-alias-markdown-code-segment-unselected":"#e6dfd3","--dsw-alias-markdown-inline-code":"#e6dfd3","--dsw-alias-markdown-placeholder":"#e6dfd3","--dsw-alias-markdown-tag":"#dfd8cd","--dsw-alias-turn-trigger-bg":"#e6dfd3","--dsw-alias-turn-trigger-bg-hover":"rgba(40, 36, 31, 0.055)","--dsw-alias-hovercard-bg":"#3c3832","--dsw-alias-hovercard-label-primary":"#efe8dc","--dsw-alias-hovercard-label-secondary":"#bdb7ac","--dsw-alias-hovercard-label-tertiary":"#9e9990","--dsw-alias-hovercard-state-done":"#bcccd0","--dsw-alias-hovercard-state-error":"#edd2cf","--dsw-alias-toast-bg":"#3c3832","--dsw-alias-toast-label":"#efe8dc","--dsw-alias-toast-action":"#3f6e7a","--dsw-alias-tooltip-bg":"#3c3832","--dsw-alias-tooltip-label":"#efe8dc","--dsw-alias-tooltip-key-bg":"#59544d","--dsw-alias-scrollbar-bg-l1":"#d5cfc3","--dsw-alias-scrollbar-bg-l2":"#d5cfc3","--dsw-alias-scrollbar-hover-l1":"#bfb9af","--dsw-alias-scrollbar-hover-l2":"#bfb9af","--dsw-alias-state-business-primary":"#c2664a","--dsw-alias-state-business-tertiary":"#ead8ca","--dsw-alias-state-done-primary":"#6e5679","--dsw-alias-state-error-primary":"#b84a3e","--dsw-alias-state-error-secondary":"#c46d61","--dsw-alias-state-idle-primary":"#b7b1a7","--dsw-alias-state-success-primary":"#2b5e53","--dsw-alias-state-success-secondary":"#567c71","--dsw-alias-state-success-tertiary":"#d4d5c9","--dsw-alias-state-warn-label":"#9a6b28","--dsw-alias-state-warn-primary":"#9a6b28","--dsw-alias-state-warn-secondary":"#ad8750","--dsw-alias-state-warn-tertiary":"#e3d7c3","--dsw-alias-code-diff-added":"rgba(43, 94, 83, 0.12)","--dsw-alias-code-diff-deleted":"rgba(184, 74, 62, 0.12)","--dsw-alias-file-diff-added-bg":"#d4d5c9","--dsw-alias-file-diff-added-gutter":"#dfddd1","--dsw-alias-file-diff-added-marker":"#2b5e53","--dsw-alias-file-diff-deleted-bg":"#e8d5c9","--dsw-alias-file-diff-deleted-gutter":"#ebddd1","--dsw-alias-file-diff-deleted-marker":"#b84a3e","--dsw-alias-switch-thumb":"#faf5ec","--dsw-alias-chart-messages":"#c2664a","--dsw-alias-chart-system":"#827c74","--dsw-alias-chart-tools":"#6e5679","--dsw-alias-trajectory-accent":"#c2664a","--dsw-alias-illustration-background":"#e3d9c8","--dsw-alias-illustration-backing":"#cfc9be","--dsw-alias-illustration-detail":"#b3ada3","--dsw-alias-illustration-inset":"#d9ccb8","--dsw-alias-illustration-shadow":"#d9ccb8","--dsw-alias-illustration-surface":"#d9ccb8","--dsw-specific-bubble":"#ecdfd2","--dsw-specific-bubble-highlight":"#e6cebf","--dsw-specific-file-upload-track":"rgba(40, 36, 31, 0.08)","--dsw-specific-guide-hero":"#d9ccb8","--dsw-specific-input-major":"#f6f0e6","--dsw-specific-login-input":"#e3d9c8","--dsw-specific-menu":"rgba(243, 236, 226, 0.72)","--dsw-alias-menu-group-header-fill":"rgba(227, 217, 200, 0.94)","--dsw-specific-selector":"#d9ccb8","--dsw-specific-sidebar-fill":"#e3d9c8","--dsw-specific-sidebar-nav-item-active":"#d9ccb8","--dsw-specific-sidebar-nav-item-active-accent":"#ead8ca","--dsw-specific-sidebar-right-flash":"#c2664a","--dsw-specific-tip":"#d9ccb8","--cb-glow":"#3F6E7A0D","--shiki-token-comment":"#857E73","--shiki-token-keyword":"#3F6E7A","--shiki-token-string":"#2B5E53","--shiki-token-string-expression":"#2B5E53","--shiki-token-constant":"#6E5679","--shiki-token-function":"#B3583D","--shiki-token-parameter":"#9A6B28","--shiki-token-punctuation":"#6E685E","--shiki-token-link":"#3F6E7A"},"syntax":{"comment":"#857E73","punctuation":"#6E685E","property":"#6E5679","deleted":"#B84A3E","inserted":"#2B5E53","tag":"#655070","constant":"#6E5679","number":"#8A6228","string":"#2B5E53","attrName":"#386B5F","builtin":"#386B5F","operator":"#7D5E3C","variable":"#9A6B28","attrValue":"#3F6E7A","keyword":"#3F6E7A","function":"#B3583D","className":"#9E4A32","regex":"#8A6228"}},{"id":"chuanban-meadow-light","zhLabel":"草墨石砚","enLabel":"Meadow Inkstone","badge":"🌱","order":50,"colorScheme":"light","typography":"native-sans","preview":{"bg":"#fafbf9","sidebar":"#e9ede9","card":"#ffffff","line":"#dadbd9","fg":"#141614","primary":"#386b4b","onPrimary":"#ffffff","glow":"#00000000","link":"#337044"},"tokens":{"--dsw-alias-bg-base":"#fafbf9","--dsw-alias-bg-document-preview":"#e9ede9","--dsw-alias-bg-document-selection":"rgba(56, 107, 75, 0.32)","--dsw-alias-label-document-preview":"#545654","--dsw-alias-bg-layer-1":"#ffffff","--dsw-alias-bg-layer-2":"#ffffff","--dsw-alias-bg-layer-3":"#ffffff","--dsw-alias-bg-overlay":"#dfe5df","--dsw-alias-bg-module-platform":"#dfe5df","--dsw-alias-bg-multi-select":"#dfe5df","--dsw-alias-bg-skeleton":"rgba(20, 22, 20, 0.05)","--dsw-alias-bg-mask-1":"rgba(20, 16, 12, 0.28)","--dsw-alias-bg-mask-2":"rgba(20, 16, 12, 0.12)","--dsw-alias-bg-mask-3":"rgba(0, 0, 0, 0.48)","--dsw-alias-bg-mask-drop":"rgba(255, 255, 255, 0.72)","--dsw-alias-bg-presentation-stage":"#dfe5df","--dsw-alias-border-inverted2":"rgba(0, 0, 0, 0)","--dsw-alias-border-inverted":"rgba(0, 0, 0, 0)","--dsw-alias-border-l1":"rgba(20, 22, 20, 0.05)","--dsw-alias-border-l2":"rgba(214, 221, 214, 0.12)","--dsw-alias-border-l2-darkmode-thin":"rgba(20, 22, 20, 0.06)","--dsw-alias-border-l3":"rgba(20, 22, 20, 0.15)","--dsw-alias-border-l4":"rgba(20, 22, 20, 0.22)","--dsw-alias-border-selected":"#386b4b","--dsw-alias-brand-primary":"#141614","--dsw-alias-brand-primary-invert":"#fafbf9","--dsw-alias-brand-primary-new-colorprimary-new-color":"#386b4b","--dsw-alias-brand-text":"#141614","--dsw-alias-button-contrast-fill":"#141614","--dsw-alias-button-elevated-fill":"#ffffff","--dsw-alias-button-floating-fill":"#ffffff","--dsw-alias-button-floating-hover":"#e9ede9","--dsw-alias-button-ghost-active-border":"rgba(20, 22, 20, 0.42)","--dsw-alias-button-ghost-active-fill":"#eef2ef","--dsw-alias-button-ghost-active-hover":"#e3eae4","--dsw-alias-button-info-fill":"#386b4b","--dsw-alias-button-info-hover":"#1a241d","--dsw-alias-button-primary-dimmed":"#e3eae4","--dsw-alias-button-primary-fill":"#386b4b","--dsw-alias-button-primary-hover":"#1a241d","--dsw-alias-appearance-selected-fill":"#eef2ef","--dsw-alias-appearance-selected-border":"#386b4b","--dsw-alias-card-fill":"#ffffff","--dsw-alias-card-fill-hover":"#1c1e1c","--dsw-alias-card-tile-fill":"rgba(255, 255, 255, 0.55)","--dsw-alias-label-primary":"#141614","--dsw-alias-label-primary-bluish":"#243c2d","--dsw-alias-label-primary-dimmed":"#141614","--dsw-alias-label-primary-foreground":"#fdfdfd","--dsw-alias-label-primary-inverted":"#fafbf9","--dsw-alias-label-secondary":"#545654","--dsw-alias-label-tertiary":"#7b7d7b","--dsw-alias-label-caption":"#999b99","--dsw-alias-label-dimmed":"#babbb9","--dsw-alias-label-on-color":"#fdfdfd","--dsw-alias-label-shimmer":"rgba(20, 22, 20, 0.28)","--dsw-alias-link":"#337044","--dsw-alias-menu-icon":"#545654","--dsw-alias-interactive-bg-hover":"rgba(20, 22, 20, 0.055)","--dsw-alias-interactive-bg-active":"rgba(20, 22, 20, 0.09)","--dsw-alias-interactive-bg-hover-accent":"rgba(56, 107, 75, 0.16)","--dsw-alias-interactive-bg-hover-danger":"rgba(214, 72, 67, 0.08)","--dsw-alias-interactive-bg-hover-solid":"#eff0ee","--dsw-alias-markdown-citation":"#ecedeb","--dsw-alias-markdown-code-block":"#f0f1ef","--dsw-alias-markdown-code-block-banner":"#f4f5f3","--dsw-alias-markdown-code-segment-selected":"#ffffff","--dsw-alias-markdown-code-segment-unselected":"#f0f1ef","--dsw-alias-markdown-inline-code":"#f0f1ef","--dsw-alias-markdown-placeholder":"#f0f1ef","--dsw-alias-markdown-tag":"#e8e9e7","--dsw-alias-turn-trigger-bg":"#f0f1ef","--dsw-alias-turn-trigger-bg-hover":"rgba(20, 22, 20, 0.055)","--dsw-alias-hovercard-bg":"#2b2d2b","--dsw-alias-hovercard-label-primary":"#fafbf9","--dsw-alias-hovercard-label-secondary":"#c0c1bf","--dsw-alias-hovercard-label-tertiary":"#9d9e9c","--dsw-alias-hovercard-state-done":"#b8cdbe","--dsw-alias-hovercard-state-error":"#f5d1d0","--dsw-alias-toast-bg":"#2b2d2b","--dsw-alias-toast-label":"#fafbf9","--dsw-alias-toast-action":"#337044","--dsw-alias-tooltip-bg":"#2b2d2b","--dsw-alias-tooltip-label":"#fafbf9","--dsw-alias-tooltip-key-bg":"#4c4e4c","--dsw-alias-scrollbar-bg-l1":"#dcdddb","--dsw-alias-scrollbar-bg-l2":"#dcdddb","--dsw-alias-scrollbar-hover-l1":"#c3c4c2","--dsw-alias-scrollbar-hover-l2":"#c3c4c2","--dsw-alias-state-business-primary":"#386b4b","--dsw-alias-state-business-tertiary":"#e3eae4","--dsw-alias-state-done-primary":"#2b629e","--dsw-alias-state-error-primary":"#d64843","--dsw-alias-state-error-secondary":"#de6f6b","--dsw-alias-state-idle-primary":"#babbb9","--dsw-alias-state-success-primary":"#4e9e60","--dsw-alias-state-success-secondary":"#74b282","--dsw-alias-state-success-tertiary":"#e2eee4","--dsw-alias-state-warn-label":"#c98a2c","--dsw-alias-state-warn-primary":"#c98a2c","--dsw-alias-state-warn-secondary":"#d4a359","--dsw-alias-state-warn-tertiary":"#f3ebdc","--dsw-alias-code-diff-added":"rgba(78, 158, 96, 0.12)","--dsw-alias-code-diff-deleted":"rgba(214, 72, 67, 0.12)","--dsw-alias-file-diff-added-bg":"#e2eee4","--dsw-alias-file-diff-added-gutter":"#ecf4ed","--dsw-alias-file-diff-added-marker":"#4e9e60","--dsw-alias-file-diff-deleted-bg":"#f6e6e3","--dsw-alias-file-diff-deleted-gutter":"#f7eeec","--dsw-alias-file-diff-deleted-marker":"#d64843","--dsw-alias-switch-thumb":"#ffffff","--dsw-alias-chart-messages":"#386b4b","--dsw-alias-chart-system":"#7b7d7b","--dsw-alias-chart-tools":"#2b629e","--dsw-alias-trajectory-accent":"#386b4b","--dsw-alias-illustration-background":"#e9ede9","--dsw-alias-illustration-backing":"#d5d6d4","--dsw-alias-illustration-detail":"#b5b6b4","--dsw-alias-illustration-inset":"#dfe5df","--dsw-alias-illustration-shadow":"#dfe5df","--dsw-alias-illustration-surface":"#dfe5df","--dsw-specific-bubble":"#ecf1ed","--dsw-specific-bubble-highlight":"#d3ded6","--dsw-specific-file-upload-track":"rgba(20, 22, 20, 0.08)","--dsw-specific-guide-hero":"#dfe5df","--dsw-specific-input-major":"#ffffff","--dsw-specific-login-input":"#e9ede9","--dsw-specific-menu":"rgba(253, 253, 252, 0.72)","--dsw-alias-menu-group-header-fill":"rgba(233, 237, 233, 0.94)","--dsw-specific-selector":"#dfe5df","--dsw-specific-sidebar-fill":"#e9ede9","--dsw-specific-sidebar-nav-item-active":"#dfe5df","--dsw-specific-sidebar-nav-item-active-accent":"#e3eae4","--dsw-specific-sidebar-right-flash":"#386b4b","--dsw-specific-tip":"#dfe5df","--cb-glow":"#00000000","--shiki-token-comment":"#838C84","--shiki-token-keyword":"#256847","--shiki-token-string":"#357A42","--shiki-token-string-expression":"#357A42","--shiki-token-constant":"#685094","--shiki-token-function":"#2B629E","--shiki-token-parameter":"#2A5C43","--shiki-token-punctuation":"#5E665F","--shiki-token-link":"#2E6B7E"},"syntax":{"comment":"#838C84","punctuation":"#5E665F","property":"#2B629E","deleted":"#C9423D","inserted":"#357A42","tag":"#256847","constant":"#685094","number":"#9C5A25","string":"#357A42","attrName":"#2B6E57","builtin":"#2B6E57","operator":"#526155","variable":"#2A5C43","attrValue":"#2E6B7E","keyword":"#256847","function":"#2B629E","className":"#8F5B24","regex":"#8A5A28"}},{"id":"chuanban-onyx-slate-dark","zhLabel":"深海石青","enLabel":"Deep Mineral Slate","badge":"🌙","order":60,"colorScheme":"dark","typography":"editorial-serif","preview":{"bg":"#15191c","sidebar":"#101417","card":"#1b2125","line":"#323639","fg":"#e4e8e9","primary":"#4c7c89","onPrimary":"#ffffff","glow":"#6E9AA61A","link":"#86b0bc"},"tokens":{"--dsw-alias-bg-base":"#15191c","--dsw-alias-bg-document-preview":"#101417","--dsw-alias-bg-document-selection":"rgba(76, 124, 137, 0.32)","--dsw-alias-label-document-preview":"#aaaeb0","--dsw-alias-bg-layer-1":"#1b2125","--dsw-alias-bg-layer-2":"#20272c","--dsw-alias-bg-layer-3":"#20272c","--dsw-alias-bg-overlay":"#0c0f12","--dsw-alias-bg-module-platform":"#0c0f12","--dsw-alias-bg-multi-select":"#0c0f12","--dsw-alias-bg-skeleton":"rgba(255, 255, 255, 0.07)","--dsw-alias-bg-mask-1":"rgba(0, 0, 0, 0.52)","--dsw-alias-bg-mask-2":"rgba(0, 0, 0, 0.24)","--dsw-alias-bg-mask-3":"rgba(0, 0, 0, 0.48)","--dsw-alias-bg-mask-drop":"rgba(12, 15, 18, 0.72)","--dsw-alias-bg-presentation-stage":"#0c0f12","--dsw-alias-border-inverted2":"rgba(0, 0, 0, 0)","--dsw-alias-border-inverted":"rgba(255, 255, 255, 0.06)","--dsw-alias-border-l1":"rgba(228, 232, 233, 0.08)","--dsw-alias-border-l2":"rgba(40, 44, 47, 0.14)","--dsw-alias-border-l2-darkmode-thin":"rgba(228, 232, 233, 0.08)","--dsw-alias-border-l3":"rgba(228, 232, 233, 0.17)","--dsw-alias-border-l4":"rgba(228, 232, 233, 0.22)","--dsw-alias-border-selected":"#4c7c89","--dsw-alias-brand-primary":"#e4e8e9","--dsw-alias-brand-primary-invert":"#15191c","--dsw-alias-brand-primary-new-colorprimary-new-color":"#4c7c89","--dsw-alias-brand-text":"#e4e8e9","--dsw-alias-button-contrast-fill":"#e4e8e9","--dsw-alias-button-elevated-fill":"#1b2125","--dsw-alias-button-floating-fill":"#1b2125","--dsw-alias-button-floating-hover":"#101417","--dsw-alias-button-ghost-active-border":"rgba(228, 232, 233, 0.42)","--dsw-alias-button-ghost-active-fill":"#1b2327","--dsw-alias-button-ghost-active-hover":"#212f34","--dsw-alias-button-info-fill":"#4c7c89","--dsw-alias-button-info-hover":"#ccd7da","--dsw-alias-button-primary-dimmed":"#212f34","--dsw-alias-button-primary-fill":"#4c7c89","--dsw-alias-button-primary-hover":"#ccd7da","--dsw-alias-appearance-selected-fill":"#1b2327","--dsw-alias-appearance-selected-border":"#4c7c89","--dsw-alias-card-fill":"#1b2125","--dsw-alias-card-fill-hover":"#dde1e2","--dsw-alias-card-tile-fill":"rgba(32, 39, 44, 0.06)","--dsw-alias-label-primary":"#e4e8e9","--dsw-alias-label-primary-bluish":"#e4e8e9","--dsw-alias-label-primary-dimmed":"#e4e8e9","--dsw-alias-label-primary-foreground":"#f5f8f9","--dsw-alias-label-primary-inverted":"#15191c","--dsw-alias-label-secondary":"#aaaeb0","--dsw-alias-label-tertiary":"#878b8d","--dsw-alias-label-caption":"#6c7072","--dsw-alias-label-dimmed":"#4f5355","--dsw-alias-label-on-color":"#f5f8f9","--dsw-alias-label-shimmer":"rgba(228, 232, 233, 0.42)","--dsw-alias-link":"#86b0bc","--dsw-alias-menu-icon":"#aaaeb0","--dsw-alias-interactive-bg-hover":"rgba(255, 255, 255, 0.07)","--dsw-alias-interactive-bg-active":"rgba(255, 255, 255, 0.11)","--dsw-alias-interactive-bg-hover-accent":"rgba(76, 124, 137, 0.22)","--dsw-alias-interactive-bg-hover-danger":"rgba(217, 115, 104, 0.08)","--dsw-alias-interactive-bg-hover-solid":"#262a2c","--dsw-alias-markdown-citation":"#212528","--dsw-alias-markdown-code-block":"#25292b","--dsw-alias-markdown-code-block-banner":"#1e2225","--dsw-alias-markdown-code-segment-selected":"#1b2125","--dsw-alias-markdown-code-segment-unselected":"#25292b","--dsw-alias-markdown-inline-code":"#25292b","--dsw-alias-markdown-placeholder":"#1e2225","--dsw-alias-markdown-tag":"#262a2c","--dsw-alias-turn-trigger-bg":"#25292b","--dsw-alias-turn-trigger-bg-hover":"rgba(255, 255, 255, 0.07)","--dsw-alias-hovercard-bg":"#363a3d","--dsw-alias-hovercard-label-primary":"#e4e8e9","--dsw-alias-hovercard-label-secondary":"#b3b7b9","--dsw-alias-hovercard-label-tertiary":"#969a9c","--dsw-alias-hovercard-state-done":"#bea9ca","--dsw-alias-hovercard-state-error":"#d97368","--dsw-alias-toast-bg":"#363a3d","--dsw-alias-toast-label":"#e4e8e9","--dsw-alias-toast-action":"#86b0bc","--dsw-alias-tooltip-bg":"#363a3d","--dsw-alias-tooltip-label":"#e4e8e9","--dsw-alias-tooltip-key-bg":"#525659","--dsw-alias-scrollbar-bg-l1":"#3e4245","--dsw-alias-scrollbar-bg-l2":"#3e4245","--dsw-alias-scrollbar-hover-l1":"#5b5f62","--dsw-alias-scrollbar-hover-l2":"#5b5f62","--dsw-alias-state-business-primary":"#4c7c89","--dsw-alias-state-business-tertiary":"#212f34","--dsw-alias-state-done-primary":"#bea9ca","--dsw-alias-state-error-primary":"#d97368","--dsw-alias-state-error-secondary":"#ae5f57","--dsw-alias-state-idle-primary":"#4f5355","--dsw-alias-state-success-primary":"#8ec0af","--dsw-alias-state-success-secondary":"#739b8f","--dsw-alias-state-success-tertiary":"#263031","--dsw-alias-state-warn-label":"#d6b475","--dsw-alias-state-warn-primary":"#d6b475","--dsw-alias-state-warn-secondary":"#ac9261","--dsw-alias-state-warn-tertiary":"#302f28","--dsw-alias-code-diff-added":"rgba(142, 192, 175, 0.12)","--dsw-alias-code-diff-deleted":"rgba(217, 115, 104, 0.12)","--dsw-alias-file-diff-added-bg":"#2d3a39","--dsw-alias-file-diff-added-gutter":"#242d2e","--dsw-alias-file-diff-added-marker":"#8ec0af","--dsw-alias-file-diff-deleted-bg":"#3c2b2b","--dsw-alias-file-diff-deleted-gutter":"#2d2425","--dsw-alias-file-diff-deleted-marker":"#d97368","--dsw-alias-switch-thumb":"#e4e8e9","--dsw-alias-chart-messages":"#4c7c89","--dsw-alias-chart-system":"#878b8d","--dsw-alias-chart-tools":"#bea9ca","--dsw-alias-trajectory-accent":"#4c7c89","--dsw-alias-illustration-background":"#101417","--dsw-alias-illustration-backing":"#363a3d","--dsw-alias-illustration-detail":"#535759","--dsw-alias-illustration-inset":"#0c0f12","--dsw-alias-illustration-shadow":"#0c0f12","--dsw-alias-illustration-surface":"#0c0f12","--dsw-specific-bubble":"#262a2c","--dsw-specific-bubble-highlight":"#26373d","--dsw-specific-file-upload-track":"rgba(228, 232, 233, 0.08)","--dsw-specific-guide-hero":"#0c0f12","--dsw-specific-input-major":"#1b2125","--dsw-specific-login-input":"#101417","--dsw-specific-menu":"rgba(27, 33, 37, 0.78)","--dsw-alias-menu-group-header-fill":"rgba(16, 20, 23, 0.94)","--dsw-specific-selector":"#0c0f12","--dsw-specific-sidebar-fill":"#101417","--dsw-specific-sidebar-nav-item-active":"#0c0f12","--dsw-specific-sidebar-nav-item-active-accent":"#212f34","--dsw-specific-sidebar-right-flash":"#b6babc","--dsw-specific-tip":"#0c0f12","--cb-glow":"#6E9AA61A","--shiki-token-comment":"#7D8B90","--shiki-token-keyword":"#8EB6C2","--shiki-token-string":"#93C4B0","--shiki-token-string-expression":"#93C4B0","--shiki-token-constant":"#BEA9CA","--shiki-token-function":"#E59B82","--shiki-token-parameter":"#DFBE82","--shiki-token-punctuation":"#95A3A8","--shiki-token-link":"#8EB6C2"},"syntax":{"comment":"#7D8B90","punctuation":"#95A3A8","property":"#BEA9CA","deleted":"#E08075","inserted":"#93C4B0","tag":"#B49EC0","constant":"#BEA9CA","number":"#DFBE82","string":"#93C4B0","attrName":"#85B8A6","builtin":"#85B8A6","operator":"#C7B293","variable":"#DFBE82","attrValue":"#8EB6C2","keyword":"#8EB6C2","function":"#E59B82","className":"#E08567","regex":"#CFA063"}},{"id":"chuanban-claude-warm-dark","zhLabel":"暖纸深色","enLabel":"Warm Parchment Night","badge":"📖","order":70,"colorScheme":"dark","typography":"editorial-serif","preview":{"bg":"#242320","sidebar":"#1b1a18","card":"#2b2a26","line":"#41403b","fg":"#f3f0e4","primary":"#d97757","onPrimary":"#ffffff","glow":"#D977571A","link":"#dfa07e"},"tokens":{"--dsw-alias-bg-base":"#242320","--dsw-alias-bg-document-preview":"#1b1a18","--dsw-alias-bg-document-selection":"rgba(217, 119, 87, 0.32)","--dsw-alias-label-document-preview":"#b9b7ad","--dsw-alias-bg-layer-1":"#2b2a26","--dsw-alias-bg-layer-2":"#32302b","--dsw-alias-bg-layer-3":"#32302b","--dsw-alias-bg-overlay":"#151412","--dsw-alias-bg-module-platform":"#151412","--dsw-alias-bg-multi-select":"#151412","--dsw-alias-bg-skeleton":"rgba(255, 255, 255, 0.07)","--dsw-alias-bg-mask-1":"rgba(0, 0, 0, 0.52)","--dsw-alias-bg-mask-2":"rgba(0, 0, 0, 0.24)","--dsw-alias-bg-mask-3":"rgba(0, 0, 0, 0.48)","--dsw-alias-bg-mask-drop":"rgba(21, 20, 18, 0.72)","--dsw-alias-bg-presentation-stage":"#151412","--dsw-alias-border-inverted2":"rgba(0, 0, 0, 0)","--dsw-alias-border-inverted":"rgba(255, 255, 255, 0.06)","--dsw-alias-border-l1":"rgba(243, 240, 228, 0.08)","--dsw-alias-border-l2":"rgba(55, 53, 50, 0.14)","--dsw-alias-border-l2-darkmode-thin":"rgba(243, 240, 228, 0.08)","--dsw-alias-border-l3":"rgba(243, 240, 228, 0.17)","--dsw-alias-border-l4":"rgba(243, 240, 228, 0.22)","--dsw-alias-border-selected":"#d97757","--dsw-alias-brand-primary":"#f3f0e4","--dsw-alias-brand-primary-invert":"#242320","--dsw-alias-brand-primary-new-colorprimary-new-color":"#d97757","--dsw-alias-brand-text":"#f3f0e4","--dsw-alias-button-contrast-fill":"#f3f0e4","--dsw-alias-button-elevated-fill":"#2b2a26","--dsw-alias-button-floating-fill":"#2b2a26","--dsw-alias-button-floating-hover":"#1b1a18","--dsw-alias-button-ghost-active-border":"rgba(243, 240, 228, 0.42)","--dsw-alias-button-ghost-active-fill":"#362b26","--dsw-alias-button-ghost-active-hover":"#4c352c","--dsw-alias-button-info-fill":"#d97757","--dsw-alias-button-info-hover":"#efddcd","--dsw-alias-button-primary-dimmed":"#4c352c","--dsw-alias-button-primary-fill":"#d97757","--dsw-alias-button-primary-hover":"#efddcd","--dsw-alias-appearance-selected-fill":"#362b26","--dsw-alias-appearance-selected-border":"#d97757","--dsw-alias-card-fill":"#2b2a26","--dsw-alias-card-fill-hover":"#ece9dd","--dsw-alias-card-tile-fill":"rgba(50, 48, 43, 0.06)","--dsw-alias-label-primary":"#f3f0e4","--dsw-alias-label-primary-bluish":"#f3f0e4","--dsw-alias-label-primary-dimmed":"#f3f0e4","--dsw-alias-label-primary-foreground":"#fffbf2","--dsw-alias-label-primary-inverted":"#242320","--dsw-alias-label-secondary":"#b9b7ad","--dsw-alias-label-tertiary":"#96948c","--dsw-alias-label-caption":"#7b7972","--dsw-alias-label-dimmed":"#5e5c57","--dsw-alias-label-on-color":"#fffbf2","--dsw-alias-label-shimmer":"rgba(243, 240, 228, 0.42)","--dsw-alias-link":"#dfa07e","--dsw-alias-menu-icon":"#b9b7ad","--dsw-alias-interactive-bg-hover":"rgba(255, 255, 255, 0.07)","--dsw-alias-interactive-bg-active":"rgba(255, 255, 255, 0.11)","--dsw-alias-interactive-bg-hover-accent":"rgba(217, 119, 87, 0.22)","--dsw-alias-interactive-bg-hover-danger":"rgba(224, 115, 92, 0.08)","--dsw-alias-interactive-bg-hover-solid":"#353330","--dsw-alias-markdown-citation":"#302f2c","--dsw-alias-markdown-code-block":"#34322f","--dsw-alias-markdown-code-block-banner":"#2d2c29","--dsw-alias-markdown-code-segment-selected":"#2b2a26","--dsw-alias-markdown-code-segment-unselected":"#34322f","--dsw-alias-markdown-inline-code":"#34322f","--dsw-alias-markdown-placeholder":"#2d2c29","--dsw-alias-markdown-tag":"#353330","--dsw-alias-turn-trigger-bg":"#34322f","--dsw-alias-turn-trigger-bg-hover":"rgba(255, 255, 255, 0.07)","--dsw-alias-hovercard-bg":"#45443f","--dsw-alias-hovercard-label-primary":"#f3f0e4","--dsw-alias-hovercard-label-secondary":"#c2c0b6","--dsw-alias-hovercard-label-tertiary":"#a5a39a","--dsw-alias-hovercard-state-done":"#c8b0d2","--dsw-alias-hovercard-state-error":"#e0735c","--dsw-alias-toast-bg":"#45443f","--dsw-alias-toast-label":"#f3f0e4","--dsw-alias-toast-action":"#dfa07e","--dsw-alias-tooltip-bg":"#45443f","--dsw-alias-tooltip-label":"#f3f0e4","--dsw-alias-tooltip-key-bg":"#616059","--dsw-alias-scrollbar-bg-l1":"#4d4c47","--dsw-alias-scrollbar-bg-l2":"#4d4c47","--dsw-alias-scrollbar-hover-l1":"#6a6963","--dsw-alias-scrollbar-hover-l2":"#6a6963","--dsw-alias-state-business-primary":"#d97757","--dsw-alias-state-business-tertiary":"#4c352c","--dsw-alias-state-done-primary":"#c8b0d2","--dsw-alias-state-error-primary":"#e0735c","--dsw-alias-state-error-secondary":"#b7614f","--dsw-alias-state-idle-primary":"#5e5c57","--dsw-alias-state-success-primary":"#93ae78","--dsw-alias-state-success-secondary":"#7b8f65","--dsw-alias-state-success-tertiary":"#34362c","--dsw-alias-state-warn-label":"#dfaf5f","--dsw-alias-state-warn-primary":"#dfaf5f","--dsw-alias-state-warn-secondary":"#b69051","--dsw-alias-state-warn-tertiary":"#3e3729","--dsw-alias-code-diff-added":"rgba(147, 174, 120, 0.12)","--dsw-alias-code-diff-deleted":"rgba(224, 115, 92, 0.12)","--dsw-alias-file-diff-added-bg":"#3a3f32","--dsw-alias-file-diff-added-gutter":"#31342b","--dsw-alias-file-diff-added-marker":"#93ae78","--dsw-alias-file-diff-deleted-bg":"#4a332c","--dsw-alias-file-diff-deleted-gutter":"#3b2d27","--dsw-alias-file-diff-deleted-marker":"#e0735c","--dsw-alias-switch-thumb":"#f3f0e4","--dsw-alias-chart-messages":"#d97757","--dsw-alias-chart-system":"#96948c","--dsw-alias-chart-tools":"#c8b0d2","--dsw-alias-trajectory-accent":"#d97757","--dsw-alias-illustration-background":"#1b1a18","--dsw-alias-illustration-backing":"#45443f","--dsw-alias-illustration-detail":"#62615b","--dsw-alias-illustration-inset":"#151412","--dsw-alias-illustration-shadow":"#151412","--dsw-alias-illustration-surface":"#151412","--dsw-specific-bubble":"#353330","--dsw-specific-bubble-highlight":"#5a3c31","--dsw-specific-file-upload-track":"rgba(243, 240, 228, 0.08)","--dsw-specific-guide-hero":"#151412","--dsw-specific-input-major":"#2b2a26","--dsw-specific-login-input":"#1b1a18","--dsw-specific-menu":"rgba(44, 42, 38, 0.78)","--dsw-alias-menu-group-header-fill":"rgba(27, 26, 24, 0.94)","--dsw-specific-selector":"#151412","--dsw-specific-sidebar-fill":"#1b1a18","--dsw-specific-sidebar-nav-item-active":"#151412","--dsw-specific-sidebar-nav-item-active-accent":"#4c352c","--dsw-specific-sidebar-right-flash":"#c5c3b9","--dsw-specific-tip":"#151412","--cb-glow":"#D977571A","--shiki-token-comment":"#8E8979","--shiki-token-keyword":"#9BC0CA","--shiki-token-string":"#9FC49A","--shiki-token-string-expression":"#9FC49A","--shiki-token-constant":"#C8B0D2","--shiki-token-function":"#E89B80","--shiki-token-parameter":"#E4C083","--shiki-token-punctuation":"#A8A292","--shiki-token-link":"#9BC0CA"},"syntax":{"comment":"#8E8979","punctuation":"#A8A292","property":"#C8B0D2","deleted":"#E08075","inserted":"#9FC49A","tag":"#C2A8CE","constant":"#C8B0D2","number":"#E4C083","string":"#9FC49A","attrName":"#8EC0AF","builtin":"#8EC0AF","operator":"#CBB697","variable":"#E4C083","attrValue":"#9BC0CA","keyword":"#9BC0CA","function":"#E89B80","className":"#E28668","regex":"#D4A366"}},{"id":"chuanban-forest-night-dark","zhLabel":"幽林深色","enLabel":"Forest Night","badge":"🌲","order":80,"colorScheme":"dark","typography":"native-sans","preview":{"bg":"#181b18","sidebar":"#131614","card":"#202420","line":"#353935","fg":"#eaefea","primary":"#469155","onPrimary":"#ffffff","glow":"#00000000","link":"#7ad482"},"tokens":{"--dsw-alias-bg-base":"#181b18","--dsw-alias-bg-document-preview":"#131614","--dsw-alias-bg-document-selection":"rgba(70, 145, 85, 0.32)","--dsw-alias-label-document-preview":"#afb4af","--dsw-alias-bg-layer-1":"#202420","--dsw-alias-bg-layer-2":"#252b25","--dsw-alias-bg-layer-3":"#252b25","--dsw-alias-bg-overlay":"#0e110f","--dsw-alias-bg-module-platform":"#0e110f","--dsw-alias-bg-multi-select":"#0e110f","--dsw-alias-bg-skeleton":"rgba(255, 255, 255, 0.07)","--dsw-alias-bg-mask-1":"rgba(0, 0, 0, 0.52)","--dsw-alias-bg-mask-2":"rgba(0, 0, 0, 0.24)","--dsw-alias-bg-mask-3":"rgba(0, 0, 0, 0.48)","--dsw-alias-bg-mask-drop":"rgba(14, 17, 15, 0.72)","--dsw-alias-bg-presentation-stage":"#0e110f","--dsw-alias-border-inverted2":"rgba(0, 0, 0, 0)","--dsw-alias-border-inverted":"rgba(255, 255, 255, 0.06)","--dsw-alias-border-l1":"rgba(234, 239, 234, 0.08)","--dsw-alias-border-l2":"rgba(45, 52, 46, 0.14)","--dsw-alias-border-l2-darkmode-thin":"rgba(234, 239, 234, 0.08)","--dsw-alias-border-l3":"rgba(234, 239, 234, 0.17)","--dsw-alias-border-l4":"rgba(234, 239, 234, 0.22)","--dsw-alias-border-selected":"#469155","--dsw-alias-brand-primary":"#eaefea","--dsw-alias-brand-primary-invert":"#181b18","--dsw-alias-brand-primary-new-colorprimary-new-color":"#469155","--dsw-alias-brand-text":"#eaefea","--dsw-alias-button-contrast-fill":"#eaefea","--dsw-alias-button-elevated-fill":"#202420","--dsw-alias-button-floating-fill":"#202420","--dsw-alias-button-floating-hover":"#131614","--dsw-alias-button-ghost-active-border":"rgba(234, 239, 234, 0.42)","--dsw-alias-button-ghost-active-fill":"#1d271e","--dsw-alias-button-ghost-active-hover":"#223525","--dsw-alias-button-info-fill":"#469155","--dsw-alias-button-info-hover":"#d0e0d2","--dsw-alias-button-primary-dimmed":"#223525","--dsw-alias-button-primary-fill":"#469155","--dsw-alias-button-primary-hover":"#d0e0d2","--dsw-alias-appearance-selected-fill":"#1d271e","--dsw-alias-appearance-selected-border":"#469155","--dsw-alias-card-fill":"#202420","--dsw-alias-card-fill-hover":"#e3e8e3","--dsw-alias-card-tile-fill":"rgba(37, 43, 37, 0.06)","--dsw-alias-label-primary":"#eaefea","--dsw-alias-label-primary-bluish":"#eaefea","--dsw-alias-label-primary-dimmed":"#eaefea","--dsw-alias-label-primary-foreground":"#f7fbf7","--dsw-alias-label-primary-inverted":"#181b18","--dsw-alias-label-secondary":"#afb4af","--dsw-alias-label-tertiary":"#8c908c","--dsw-alias-label-caption":"#707470","--dsw-alias-label-dimmed":"#535653","--dsw-alias-label-on-color":"#f7fbf7","--dsw-alias-label-shimmer":"rgba(234, 239, 234, 0.42)","--dsw-alias-link":"#7ad482","--dsw-alias-menu-icon":"#afb4af","--dsw-alias-interactive-bg-hover":"rgba(255, 255, 255, 0.07)","--dsw-alias-interactive-bg-active":"rgba(255, 255, 255, 0.11)","--dsw-alias-interactive-bg-hover-accent":"rgba(70, 145, 85, 0.22)","--dsw-alias-interactive-bg-hover-danger":"rgba(236, 98, 94, 0.08)","--dsw-alias-interactive-bg-hover-solid":"#292c29","--dsw-alias-markdown-citation":"#252825","--dsw-alias-markdown-code-block":"#282b28","--dsw-alias-markdown-code-block-banner":"#212521","--dsw-alias-markdown-code-segment-selected":"#202420","--dsw-alias-markdown-code-segment-unselected":"#282b28","--dsw-alias-markdown-inline-code":"#282b28","--dsw-alias-markdown-placeholder":"#212521","--dsw-alias-markdown-tag":"#292c29","--dsw-alias-turn-trigger-bg":"#282b28","--dsw-alias-turn-trigger-bg-hover":"rgba(255, 255, 255, 0.07)","--dsw-alias-hovercard-bg":"#3a3d3a","--dsw-alias-hovercard-label-primary":"#eaefea","--dsw-alias-hovercard-label-secondary":"#b9bdb9","--dsw-alias-hovercard-label-tertiary":"#9b9f9b","--dsw-alias-hovercard-state-done":"#8ac2f7","--dsw-alias-hovercard-state-error":"#ec625e","--dsw-alias-toast-bg":"#3a3d3a","--dsw-alias-toast-label":"#eaefea","--dsw-alias-toast-action":"#7ad482","--dsw-alias-tooltip-bg":"#3a3d3a","--dsw-alias-tooltip-label":"#eaefea","--dsw-alias-tooltip-key-bg":"#565956","--dsw-alias-scrollbar-bg-l1":"#424542","--dsw-alias-scrollbar-bg-l2":"#424542","--dsw-alias-scrollbar-hover-l1":"#5f635f","--dsw-alias-scrollbar-hover-l2":"#5f635f","--dsw-alias-state-business-primary":"#469155","--dsw-alias-state-business-tertiary":"#223525","--dsw-alias-state-done-primary":"#8ac2f7","--dsw-alias-state-error-primary":"#ec625e","--dsw-alias-state-error-secondary":"#bd524f","--dsw-alias-state-idle-primary":"#535653","--dsw-alias-state-success-primary":"#73cd94","--dsw-alias-state-success-secondary":"#5fa679","--dsw-alias-state-success-tertiary":"#253429","--dsw-alias-state-warn-label":"#e5a93c","--dsw-alias-state-warn-primary":"#e5a93c","--dsw-alias-state-warn-secondary":"#b88a34","--dsw-alias-state-warn-tertiary":"#352f1d","--dsw-alias-code-diff-added":"rgba(115, 205, 148, 0.12)","--dsw-alias-code-diff-deleted":"rgba(236, 98, 94, 0.12)","--dsw-alias-file-diff-added-bg":"#2a3f31","--dsw-alias-file-diff-added-gutter":"#233027","--dsw-alias-file-diff-added-marker":"#73cd94","--dsw-alias-file-diff-deleted-bg":"#422926","--dsw-alias-file-diff-deleted-gutter":"#312420","--dsw-alias-file-diff-deleted-marker":"#ec625e","--dsw-alias-switch-thumb":"#eaefea","--dsw-alias-chart-messages":"#469155","--dsw-alias-chart-system":"#8c908c","--dsw-alias-chart-tools":"#8ac2f7","--dsw-alias-trajectory-accent":"#469155","--dsw-alias-illustration-background":"#131614","--dsw-alias-illustration-backing":"#3a3d3a","--dsw-alias-illustration-detail":"#575b57","--dsw-alias-illustration-inset":"#0e110f","--dsw-alias-illustration-shadow":"#0e110f","--dsw-alias-illustration-surface":"#0e110f","--dsw-specific-bubble":"#292c29","--dsw-specific-bubble-highlight":"#263e2a","--dsw-specific-file-upload-track":"rgba(234, 239, 234, 0.08)","--dsw-specific-guide-hero":"#0e110f","--dsw-specific-input-major":"#202420","--dsw-specific-login-input":"#131614","--dsw-specific-menu":"rgba(31, 36, 31, 0.78)","--dsw-alias-menu-group-header-fill":"rgba(19, 22, 20, 0.94)","--dsw-specific-selector":"#0e110f","--dsw-specific-sidebar-fill":"#131614","--dsw-specific-sidebar-nav-item-active":"#0e110f","--dsw-specific-sidebar-nav-item-active-accent":"#223525","--dsw-specific-sidebar-right-flash":"#bcc0bc","--dsw-specific-tip":"#0e110f","--cb-glow":"#00000000","--shiki-token-comment":"#768277","--shiki-token-keyword":"#80D488","--shiki-token-string":"#9BE6B3","--shiki-token-string-expression":"#9BE6B3","--shiki-token-constant":"#C5A8F0","--shiki-token-function":"#7EB8F7","--shiki-token-parameter":"#B2E2BE","--shiki-token-punctuation":"#94A195","--shiki-token-link":"#7AD6BA"},"syntax":{"comment":"#768277","punctuation":"#94A195","property":"#8AC2F7","deleted":"#F0807C","inserted":"#9BE6B3","tag":"#80D488","constant":"#C5A8F0","number":"#E5B976","string":"#9BE6B3","attrName":"#82CFA8","builtin":"#82CFA8","operator":"#A8B8AA","variable":"#B2E2BE","attrValue":"#7AD6BA","keyword":"#80D488","function":"#7EB8F7","className":"#E5B976","regex":"#D9AD6B"}}]
const PATCH_CSS = "/* ==========================================================================\n   川版 · DeepSeek Harness 主题补丁 —— 注入样式表\n   1) 设置页「皮肤主题」面板（.cb-*）\n   2) 编辑衬线排版（body[data-chuanban-typo=\"serif\"]）\n   3) 细节打磨（body[data-chuanban-polish=\"1\"]）\n   全部基于 dsh 的 --dsw-alias-* / --dsw-specific-* 令牌，随皮肤自动换色。\n   ========================================================================== */\n\n/* ── 1. 设置页皮肤面板 ─────────────────────────────────────────────── */\n.cb-root {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  min-width: 0;\n  padding: 16px 0;\n  border-bottom: 0.5px solid var(--dsw-alias-border-l2);\n  color: var(--dsw-alias-label-primary);\n  user-select: none;\n}\n\n.cb-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  min-width: 0;\n}\n\n.cb-title {\n  display: flex;\n  align-items: baseline;\n  gap: 8px;\n  font-size: 14px;\n  font-weight: 400;\n  color: var(--dsw-alias-label-primary);\n}\n\n.cb-title-en {\n  font-size: 11px;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n  color: var(--dsw-alias-label-caption);\n}\n\n.cb-now {\n  flex-shrink: 0;\n  max-width: 60%;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  padding: 2px 10px;\n  border-radius: 999px;\n  font-size: 12px;\n  line-height: 18px;\n  color: var(--dsw-alias-label-secondary);\n  background: var(--dsw-specific-tip);\n  border: 0.5px solid var(--dsw-alias-border-l2);\n}\n\n.cb-capsule {\n  display: flex;\n  flex-direction: column;\n  align-items: stretch;\n  gap: 6px;\n  padding: 6px;\n  border-radius: 18px;\n  background: var(--dsw-specific-tip);\n  border: 0.5px solid var(--dsw-alias-border-l2);\n}\n\n/* 固定两行、每行 4 个：不随面板宽度变成 5:3（类名避开宿主已有的 .cb-row） */\n.cb-theme-row {\n  display: flex;\n  flex-wrap: nowrap;\n  align-items: center;\n  gap: 6px;\n  min-width: 0;\n}\n\n.cb-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  min-width: 0;\n  padding: 4px 8px 4px 4px;\n  border-radius: 999px;\n  border: 1px solid transparent;\n  background: transparent;\n  color: var(--dsw-alias-label-secondary);\n  font: inherit;\n  font-size: 12px;\n  line-height: 18px;\n  cursor: pointer;\n  transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease;\n}\n\n.cb-chip:hover {\n  background: var(--dsw-alias-interactive-bg-hover);\n  color: var(--dsw-alias-label-primary);\n}\n\n.cb-chip[data-on='1'] {\n  background: var(--dsw-alias-bg-layer-1);\n  color: var(--dsw-alias-label-primary);\n  border-color: var(--dsw-alias-border-selected);\n  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.10);\n}\n\n.cb-chip[data-live='1'] .cb-name::after {\n  content: ' ●';\n  font-size: 8px;\n  vertical-align: 1px;\n  color: var(--dsw-alias-state-business-primary);\n}\n\n.cb-swatch {\n  position: relative;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 22px;\n  height: 22px;\n  border-radius: 50%;\n  font-size: 10px;\n  font-weight: 600;\n  line-height: 1;\n  letter-spacing: -0.02em;\n  flex-shrink: 0;\n}\n\n.cb-swatch-dot {\n  position: absolute;\n  right: -1px;\n  bottom: -1px;\n  width: 9px;\n  height: 9px;\n  border-radius: 50%;\n  border: 1.5px solid transparent;\n  box-sizing: border-box;\n}\n\n.cb-name {\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.cb-tag {\n  flex-shrink: 0;\n  padding: 0 5px;\n  border-radius: 4px;\n  font-size: 10px;\n  line-height: 14px;\n  color: var(--dsw-alias-label-tertiary);\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n\n/* 窄窗口下进一步收紧主题胶囊间距，保证 4:4 且名称仍完整可读 */\n@media (max-width: 960px) {\n  .cb-theme-row {\n    gap: 4px;\n  }\n  .cb-theme-row .cb-chip {\n    gap: 4px;\n    padding: 4px 5px 4px 4px;\n  }\n  .cb-theme-row .cb-tag {\n    padding: 0 3px;\n  }\n  .cb-theme-row .cb-swatch {\n    width: 20px;\n    height: 20px;\n  }\n}\n\n.cb-toggles {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 8px;\n}\n\n.cb-toggle {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 4px 10px;\n  border-radius: 999px;\n  border: 0.5px solid var(--dsw-alias-border-l3);\n  background: transparent;\n  color: var(--dsw-alias-label-secondary);\n  font: inherit;\n  font-size: 12px;\n  line-height: 18px;\n  cursor: pointer;\n  transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease;\n}\n\n.cb-toggle:hover {\n  color: var(--dsw-alias-label-primary);\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n\n.cb-toggle[data-on='1'] {\n  color: var(--dsw-alias-label-primary);\n  background: var(--dsw-alias-button-ghost-active-fill);\n  border-color: var(--dsw-alias-border-selected);\n}\n\n.cb-led {\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: var(--dsw-alias-label-caption);\n  opacity: 0.5;\n}\n\n.cb-toggle[data-on='1'] .cb-led {\n  background: var(--dsw-alias-state-business-primary);\n  opacity: 1;\n}\n\n.cb-reset {\n  margin-left: auto;\n  padding: 4px 6px;\n  border: none;\n  border-radius: 6px;\n  background: transparent;\n  color: var(--dsw-alias-label-tertiary);\n  font: inherit;\n  font-size: 12px;\n  cursor: pointer;\n}\n\n.cb-reset:hover {\n  color: var(--dsw-alias-label-primary);\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n\n.cb-hint {\n  font-size: 11px;\n  line-height: 16px;\n  color: var(--dsw-alias-label-caption);\n}\n\n/* ── 2. 编辑衬线排版 ───────────────────────────────────────────────── */\n/* 仅作用于正文 Markdown 根节点（CSS Modules 类名含 _markdown），\n   代码块/工具栏仍走等宽与界面字体；用户在 dsh 原生字体设置里自选的\n   字体优先（--dsh-font-family-text）。 */\nbody[data-chuanban-typo='serif'] [class*='_markdown'] {\n  font-family: var(--dsh-font-family-text, 'LXGW WenKai', '霞鹜文楷', 'Noto Serif SC', 'Source Han Serif SC', 'Songti SC', 'STSong', 'SimSun', Georgia, 'Times New Roman', serif);\n}\n\nbody[data-chuanban-typo='serif'] [class*='_markdown'] :where(h1, h2, h3, h4, h5, h6, p, li, blockquote, td, th, strong, em, a) {\n  font-family: inherit;\n}\n\n/* ── 3. 细节打磨 ───────────────────────────────────────────────────── */\nbody[data-chuanban-polish='1'] {\n  background-image: radial-gradient(1100px 520px at 84% -10%, var(--cb-glow, transparent), transparent 70%);\n  background-attachment: fixed;\n}\n\nbody[data-chuanban-polish='1'] ::selection {\n  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 28%, transparent);\n}\n\nbody[data-chuanban-polish='1'] *::-webkit-scrollbar-thumb {\n  border-radius: 999px;\n}\n\nbody[data-chuanban-polish='1'] *::-webkit-scrollbar-thumb:hover {\n  border-radius: 999px;\n}\n\nbody[data-chuanban-polish='1'] {\n  accent-color: var(--dsw-alias-state-business-primary);\n}\n\nbody[data-chuanban-polish='1'] [class*='_markdown'] a {\n  text-decoration-color: color-mix(in srgb, currentColor 40%, transparent);\n  text-underline-offset: 3px;\n}\n\nbody[data-chuanban-polish='1'] [class*='_markdown'] blockquote {\n  border-left: 3px solid color-mix(in srgb, var(--dsw-alias-state-business-primary) 55%, transparent);\n  border-radius: 2px;\n}\n\n/* ── 4. 设置页：配额卡片与 Token 统计（设置项） ─────────────────────── */\n.cb-divider {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  margin-top: 4px;\n  padding-top: 14px;\n  border-top: 0.5px solid var(--dsw-alias-border-l2);\n}\n\n.cb-linkbtn {\n  flex-shrink: 0;\n  padding: 3px 8px;\n  border: 0.5px solid var(--dsw-alias-border-l3);\n  border-radius: 6px;\n  background: transparent;\n  color: var(--dsw-alias-state-business-primary);\n  font: inherit;\n  font-size: 12px;\n  line-height: 18px;\n  cursor: pointer;\n}\n\n.cb-linkbtn:hover {\n  background: var(--dsw-alias-interactive-bg-hover);\n  border-color: var(--dsw-alias-border-selected);\n}\n\n.cb-row {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 10px 14px;\n}\n\n.cb-row-label {\n  font-size: 12px;\n  color: var(--dsw-alias-label-secondary);\n}\n\n.cb-segs {\n  display: inline-flex;\n  align-items: center;\n  gap: 2px;\n  padding: 2px;\n  border-radius: 999px;\n  background: var(--dsw-specific-tip);\n  border: 0.5px solid var(--dsw-alias-border-l2);\n}\n\n.cb-seg {\n  padding: 3px 10px;\n  border: none;\n  border-radius: 999px;\n  background: transparent;\n  color: var(--dsw-alias-label-secondary);\n  font: inherit;\n  font-size: 12px;\n  line-height: 18px;\n  cursor: pointer;\n  transition: background 0.15s ease, color 0.15s ease;\n}\n\n.cb-seg:hover {\n  color: var(--dsw-alias-label-primary);\n}\n\n.cb-seg[data-on='1'] {\n  background: var(--dsw-alias-bg-layer-1);\n  color: var(--dsw-alias-label-primary);\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12);\n}\n\n.cb-budget {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  margin-left: auto;\n  font-size: 12px;\n  color: var(--dsw-alias-label-secondary);\n}\n\n.cb-budget input {\n  width: 112px;\n  padding: 4px 8px;\n  border-radius: 8px;\n  border: 0.5px solid var(--dsw-alias-border-l3);\n  background: var(--dsw-alias-bg-layer-1);\n  color: var(--dsw-alias-label-primary);\n  font: inherit;\n  font-size: 12px;\n  line-height: 18px;\n  outline: none;\n  box-sizing: border-box;\n}\n\n.cb-budget input:focus {\n  border-color: var(--dsw-alias-border-selected);\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--dsw-alias-state-business-primary) 22%, transparent);\n}\n\n.cb-budget input::placeholder {\n  color: var(--dsw-alias-label-caption);\n}\n\n/* ── 5. 左下角配额卡片（sidebar.footer.action） ─────────────────────── */\n.cb-quota {\n  position: relative;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  margin: 0 8px 8px;\n  padding: 9px 10px 9px 12px;\n  border-radius: 12px;\n  border: 0.5px solid var(--dsw-alias-border-l2);\n  background: var(--dsw-alias-bg-layer-1);\n  color: var(--dsw-alias-label-primary);\n  cursor: pointer;\n  user-select: none;\n  box-sizing: border-box;\n  min-width: 0;\n  overflow: hidden;\n  transition: opacity 0.18s ease, border-color 0.18s ease, background 0.18s ease, box-shadow 0.18s ease;\n}\n\n/* 悬停 / 浮层打开时的柔光扫过（对齐原版卡片的 prism-sweep 渐进显色） */\n.cb-quota::before {\n  content: '';\n  position: absolute;\n  inset: 0;\n  border-radius: inherit;\n  pointer-events: none;\n  background: linear-gradient(\n    115deg,\n    transparent 18%,\n    color-mix(in srgb, var(--dsw-alias-state-business-primary) 10%, transparent) 46%,\n    transparent 74%\n  );\n  background-size: 240% 100%;\n  background-position: 130% 0;\n  opacity: 0;\n  transition: opacity 0.28s ease, background-position 0.7s ease;\n}\n\n.cb-quota:hover::before,\n.cb-quota[data-open='1']::before,\n.cb-quota:focus-visible::before {\n  opacity: 1;\n  background-position: 15% 0;\n}\n\n.cb-quota-main,\n.cb-quota-refresh {\n  position: relative;\n  z-index: 1;\n}\n\n.cb-quota:hover,\n.cb-quota:focus-visible,\n.cb-quota[data-open='1'] {\n  border-color: var(--dsw-alias-border-l4);\n  background: var(--dsw-alias-bg-layer-2);\n  outline: none;\n  opacity: 1;\n  box-shadow:\n    0 2px 10px color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent),\n    0 1px 2px color-mix(in srgb, var(--dsw-alias-label-primary) 6%, transparent);\n}\n\n.cb-quota[data-open='1'] {\n  border-color: var(--dsw-alias-border-selected);\n}\n\n.cb-quota[data-dim='1'] {\n  opacity: 0.58;\n}\n\n.cb-quota[data-dim='1']:hover,\n.cb-quota[data-dim='1']:focus-visible,\n.cb-quota[data-dim='1'][data-open='1'] {\n  opacity: 1;\n}\n\n.cb-quota-main {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n  flex: 1 1 auto;\n  min-width: 0;\n}\n\n.cb-quota-row {\n  display: flex;\n  align-items: baseline;\n  gap: 6px;\n  min-width: 0;\n}\n\n.cb-quota-label {\n  flex-shrink: 0;\n  font-size: 11px;\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.cb-quota-value {\n  font-size: 13px;\n  font-weight: 600;\n  line-height: 18px;\n  letter-spacing: -0.01em;\n  color: var(--dsw-alias-label-primary);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.cb-quota-badge {\n  flex-shrink: 0;\n  margin-left: auto;\n  padding: 0 6px;\n  border-radius: 999px;\n  font-size: 10px;\n  font-style: normal;\n  font-weight: 500;\n  line-height: 16px;\n  color: var(--dsw-alias-state-business-primary);\n  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 12%, transparent);\n}\n\n.cb-quota-bar {\n  position: relative;\n  height: 4px;\n  border-radius: 999px;\n  background: var(--dsw-alias-interactive-bg-hover);\n  overflow: hidden;\n}\n\n.cb-quota-bar > i {\n  display: block;\n  height: 100%;\n  min-width: 2px;\n  border-radius: 999px;\n  background: var(--dsw-alias-state-success-primary);\n  transition: width 0.35s ease, background-color 0.2s ease;\n}\n\n.cb-quota-bar > i[data-level='warn'] {\n  background: var(--dsw-alias-state-warn-primary);\n}\n\n.cb-quota-bar > i[data-level='crit'] {\n  background: var(--dsw-alias-state-error-primary);\n}\n\n.cb-quota-bar > i[data-level='muted'] {\n  background: var(--dsw-alias-label-caption);\n  opacity: 0.45;\n}\n\n.cb-quota-sub {\n  font-size: 11px;\n  line-height: 15px;\n  color: var(--dsw-alias-label-tertiary);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  font-variant-numeric: tabular-nums;\n}\n\n.cb-quota-count {\n  color: var(--dsw-alias-label-caption);\n}\n\n.cb-quota-refresh {\n  flex-shrink: 0;\n  width: 22px;\n  height: 22px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  padding: 0;\n  border: none;\n  border-radius: 6px;\n  background: transparent;\n  color: var(--dsw-alias-label-caption);\n  font-size: 13px;\n  line-height: 1;\n  cursor: pointer;\n  opacity: 0;\n  transition: opacity 0.15s ease, background 0.15s ease, color 0.15s ease;\n}\n\n.cb-quota:hover .cb-quota-refresh,\n.cb-quota:focus-within .cb-quota-refresh {\n  opacity: 1;\n}\n\n.cb-quota-refresh:hover {\n  background: var(--dsw-alias-interactive-bg-hover);\n  color: var(--dsw-alias-label-primary);\n}\n\n.cb-quota-refresh.is-loading {\n  opacity: 1;\n  animation: cb-spin 1s linear infinite;\n}\n\n@keyframes cb-spin {\n  to { transform: rotate(360deg); }\n}\n\n/* 圆环样式 */\n.cb-quota[data-style='ring'] .cb-quota-main {\n  flex-direction: row;\n  align-items: center;\n  gap: 9px;\n}\n\n.cb-quota-ringwrap {\n  position: relative;\n  flex-shrink: 0;\n  width: 38px;\n  height: 38px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n}\n\n.cb-quota-ring {\n  display: block;\n}\n\n.cb-ring-track {\n  fill: none;\n  stroke: var(--dsw-alias-interactive-bg-hover);\n  stroke-width: 3;\n}\n\n.cb-ring-fill {\n  fill: none;\n  stroke: var(--dsw-alias-state-success-primary);\n  stroke-width: 3;\n  stroke-linecap: round;\n  transition: stroke-dashoffset 0.4s ease, stroke 0.2s ease;\n}\n\n.cb-ring-fill[data-level='warn'] {\n  stroke: var(--dsw-alias-state-warn-primary);\n}\n\n.cb-ring-fill[data-level='crit'] {\n  stroke: var(--dsw-alias-state-error-primary);\n}\n\n.cb-ring-fill[data-level='muted'] {\n  stroke: var(--dsw-alias-label-caption);\n  opacity: 0.45;\n}\n\n.cb-ring-text {\n  position: absolute;\n  inset: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 10px;\n  font-weight: 600;\n  color: var(--dsw-alias-label-primary);\n  font-variant-numeric: tabular-nums;\n}\n\n.cb-quota-col {\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n  min-width: 0;\n  flex: 1 1 auto;\n}\n\n.cb-quota-col .cb-quota-value {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n\n.cb-quota-col .cb-quota-badge {\n  margin-left: 0;\n}\n\n/* 极简样式 */\n.cb-quota[data-style='minimal'] {\n  padding: 6px 10px;\n  border-radius: 10px;\n}\n\n.cb-quota[data-style='minimal'] .cb-quota-main {\n  flex-direction: row;\n  align-items: center;\n  gap: 6px;\n}\n\n.cb-quota-dot {\n  flex-shrink: 0;\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: var(--dsw-alias-state-success-primary);\n}\n\n.cb-quota-dot[data-level='warn'] {\n  background: var(--dsw-alias-state-warn-primary);\n}\n\n.cb-quota-dot[data-level='crit'] {\n  background: var(--dsw-alias-state-error-primary);\n}\n\n.cb-quota-dot[data-level='muted'] {\n  background: var(--dsw-alias-label-caption);\n  opacity: 0.6;\n}\n\n.cb-quota-min-text {\n  font-size: 11px;\n  line-height: 16px;\n  color: var(--dsw-alias-label-secondary);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  font-variant-numeric: tabular-nums;\n}\n\n/* ── 5b. 配额卡片悬停明细浮层（对齐原版 #ag-quota-tooltip） ─────────────── */\n.cb-qt {\n  --cb-qt-bg: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 86%, var(--dsw-alias-bg-overlay) 14%);\n  --cb-qt-card-bg: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 72%, transparent);\n  --cb-qt-shadow:\n    0 12px 30px color-mix(in srgb, var(--dsw-alias-label-primary) 14%, transparent),\n    0 1px 3px color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent);\n  position: fixed;\n  z-index: 2147483000;\n  width: 318px;\n  max-width: calc(100vw - 24px);\n  max-height: calc(100vh - 20px);\n  overflow-y: auto;\n  box-sizing: border-box;\n  padding: 12px 14px;\n  border-radius: 12px;\n  border: 1px solid var(--dsw-alias-border-l3);\n  background: var(--cb-qt-bg);\n  color: var(--dsw-alias-label-primary);\n  box-shadow: var(--cb-qt-shadow);\n  font-family: inherit;\n  font-size: 12px;\n  line-height: 1.45;\n  text-align: left;\n  -webkit-font-smoothing: antialiased;\n  opacity: 0;\n  transform: translateY(5px) scale(0.985);\n  transform-origin: left bottom;\n  pointer-events: auto;\n  transition: opacity 0.14s ease, transform 0.14s ease;\n}\n\nbody[data-ds-dark-theme] .cb-qt {\n  --cb-qt-bg: var(--dsw-alias-bg-layer-2);\n  --cb-qt-card-bg: color-mix(in srgb, var(--dsw-alias-bg-base) 52%, transparent);\n  --cb-qt-shadow:\n    0 14px 34px rgba(0, 0, 0, 0.46),\n    0 1px 3px rgba(0, 0, 0, 0.3);\n}\n\n.cb-qt[data-visible='1'] {\n  opacity: 1;\n  transform: none;\n}\n\n.cb-qt * {\n  box-sizing: border-box;\n}\n\n.cb-qt-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  margin-bottom: 10px;\n}\n\n.cb-qt-title-wrap {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  min-width: 0;\n  flex-wrap: wrap;\n}\n\n.cb-qt-title {\n  font-size: 12.5px;\n  font-weight: 600;\n  color: var(--dsw-alias-label-primary);\n}\n\n.cb-qt-badge {\n  display: inline-flex;\n  align-items: center;\n  padding: 1px 6px;\n  border-radius: 999px;\n  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 12%, transparent);\n  color: color-mix(in srgb, var(--dsw-alias-state-business-primary) 66%, var(--dsw-alias-label-primary));\n  font-size: 10px;\n  font-weight: 600;\n  letter-spacing: 0.02em;\n  white-space: nowrap;\n}\n\n.cb-qt-meta {\n  font-size: 10.5px;\n  color: var(--dsw-alias-label-tertiary);\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  max-width: 140px;\n}\n\n.cb-qt-list {\n  display: flex;\n  flex-direction: column;\n  gap: 9px;\n}\n\n.cb-qt-card {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  padding: 8px 10px;\n  border-radius: 8px;\n  border: 1px solid var(--dsw-alias-border-l2);\n  background: var(--cb-qt-card-bg);\n}\n\n.cb-qt-card[data-active='1'] {\n  border-color: var(--dsw-alias-border-l3);\n}\n\n.cb-qt-card-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 6px;\n  font-size: 11.5px;\n  font-weight: 600;\n  color: var(--dsw-alias-label-primary);\n}\n\n.cb-qt-tag {\n  font-size: 10px;\n  font-weight: 600;\n  padding: 1px 6px;\n  border-radius: 999px;\n  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 12%, transparent);\n  color: color-mix(in srgb, var(--dsw-alias-state-business-primary) 66%, var(--dsw-alias-label-primary));\n  white-space: nowrap;\n}\n\n.cb-qt-row {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n}\n\n.cb-qt-top {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 8px;\n  font-size: 11px;\n}\n\n.cb-qt-k {\n  color: var(--dsw-alias-label-tertiary);\n  font-weight: 500;\n}\n\n.cb-qt-v {\n  color: var(--dsw-alias-label-primary);\n  font-weight: 600;\n  font-size: 11px;\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n}\n\n.cb-qt-v[data-level='warn'] {\n  color: var(--dsw-alias-state-warn-label);\n}\n\n.cb-qt-v[data-level='crit'] {\n  color: var(--dsw-alias-state-error-primary);\n}\n\n.cb-qt-v[data-level='muted'] {\n  color: var(--dsw-alias-label-secondary);\n}\n\n.cb-qt-track {\n  width: 100%;\n  height: 5px;\n  border-radius: 999px;\n  background: var(--dsw-alias-interactive-bg-hover);\n  overflow: hidden;\n}\n\n.cb-qt-fill {\n  display: block;\n  height: 100%;\n  border-radius: 999px;\n  background: var(--dsw-alias-state-success-primary);\n  transition: width 0.26s ease, background-color 0.2s ease;\n}\n\n.cb-qt-fill[data-level='warn'] {\n  background: var(--dsw-alias-state-warn-primary);\n}\n\n.cb-qt-fill[data-level='crit'] {\n  background: var(--dsw-alias-state-error-primary);\n}\n\n.cb-qt-fill[data-level='muted'] {\n  background: var(--dsw-alias-label-caption);\n  opacity: 0.45;\n}\n\n.cb-qt-sub {\n  font-size: 10.5px;\n  line-height: 1.3;\n  color: var(--dsw-alias-label-tertiary);\n  font-variant-numeric: tabular-nums;\n}\n\n.cb-qt-empty {\n  padding: 6px 2px 2px;\n  font-size: 11px;\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.cb-qt-foot {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  margin-top: 10px;\n  padding-top: 8px;\n  border-top: 1px solid var(--dsw-alias-border-l2);\n  font-size: 10.5px;\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.cb-qt-foot-left {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  min-width: 0;\n}\n\n.cb-qt-updated {\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.cb-qt-iconbtn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  width: 24px;\n  height: 24px;\n  padding: 0;\n  border-radius: 6px;\n  border: 1px solid var(--dsw-alias-border-l3);\n  background: transparent;\n  color: var(--dsw-alias-label-tertiary);\n  cursor: pointer;\n  transition: background-color 0.12s ease, color 0.12s ease, border-color 0.12s ease;\n}\n\n.cb-qt-iconbtn:hover {\n  background: var(--dsw-alias-interactive-bg-hover);\n  border-color: var(--dsw-alias-border-l4);\n  color: var(--dsw-alias-label-primary);\n}\n\n.cb-qt-iconbtn.is-loading svg {\n  animation: cb-qt-spin 0.8s linear infinite;\n}\n\n@keyframes cb-qt-spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n\n.cb-qt-actions {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  flex-shrink: 0;\n}\n\n.cb-qt-linkbtn {\n  border: 1px solid var(--dsw-alias-border-l3);\n  background: transparent;\n  color: var(--dsw-alias-label-primary);\n  border-radius: 6px;\n  padding: 3px 8px;\n  font: inherit;\n  font-size: 10.5px;\n  font-weight: 500;\n  line-height: 16px;\n  cursor: pointer;\n  white-space: nowrap;\n  transition: background-color 0.12s ease, border-color 0.12s ease;\n}\n\n.cb-qt-linkbtn:hover {\n  background: var(--dsw-alias-interactive-bg-hover);\n  border-color: var(--dsw-alias-border-l4);\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .cb-qt,\n  .cb-quota,\n  .cb-quota::before {\n    transition: none;\n  }\n}\n\n/* ── 6. Token 统计整页 ─────────────────────────────────────────────── */\n.cb-stats {\n  /* main 插槽外层是 display:contents，本页直接作为 .mainPanel(flex) 的子项占满主区；\n     不能用 position:absolute; inset:0 —— 那会相对 .frame 定位并盖住左侧栏（配额卡片/导航）。 */\n  position: relative;\n  flex: 1 1 auto;\n  align-self: stretch;\n  width: 100%;\n  height: 100%;\n  min-width: 0;\n  min-height: 0;\n  box-sizing: border-box;\n  overflow-y: auto;\n  overflow-x: hidden;\n  padding: 26px 34px 56px;\n  background: var(--dsw-alias-bg-base);\n  color: var(--dsw-alias-label-primary);\n}\n\n.cb-stats * {\n  box-sizing: border-box;\n}\n\n.cb-stats-head {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: flex-end;\n  justify-content: space-between;\n  gap: 14px 24px;\n  margin-bottom: 18px;\n}\n\n.cb-stats-heading {\n  min-width: 0;\n}\n\n.cb-stats-title {\n  margin: 0;\n  display: flex;\n  align-items: baseline;\n  gap: 10px;\n  font-size: 22px;\n  font-weight: 600;\n  letter-spacing: -0.01em;\n  line-height: 30px;\n  color: var(--dsw-alias-label-primary);\n}\n\n.cb-stats-en {\n  font-size: 11px;\n  font-weight: 500;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n  color: var(--dsw-alias-label-caption);\n}\n\n.cb-stats-sub {\n  margin: 4px 0 0;\n  font-size: 12px;\n  line-height: 18px;\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.cb-stats-actions {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n\n.cb-range {\n  display: inline-flex;\n  align-items: center;\n  gap: 2px;\n  padding: 2px;\n  border-radius: 999px;\n  background: var(--dsw-specific-tip);\n  border: 0.5px solid var(--dsw-alias-border-l2);\n}\n\n.cb-range-btn {\n  padding: 4px 12px;\n  border: none;\n  border-radius: 999px;\n  background: transparent;\n  color: var(--dsw-alias-label-secondary);\n  font: inherit;\n  font-size: 12px;\n  line-height: 18px;\n  cursor: pointer;\n  transition: background 0.15s ease, color 0.15s ease;\n}\n\n.cb-range-btn:hover {\n  color: var(--dsw-alias-label-primary);\n}\n\n.cb-range-btn[data-on='1'] {\n  background: var(--dsw-alias-bg-layer-1);\n  color: var(--dsw-alias-label-primary);\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12);\n}\n\n.cb-btn {\n  padding: 6px 14px;\n  border-radius: 999px;\n  border: 0.5px solid var(--dsw-alias-border-l3);\n  background: transparent;\n  color: var(--dsw-alias-label-primary);\n  font: inherit;\n  font-size: 12px;\n  line-height: 18px;\n  cursor: pointer;\n  transition: background 0.15s ease, border-color 0.15s ease, opacity 0.15s ease;\n}\n\n.cb-btn:hover {\n  background: var(--dsw-alias-interactive-bg-hover);\n  border-color: var(--dsw-alias-border-selected);\n}\n\n.cb-btn:disabled {\n  opacity: 0.55;\n  cursor: default;\n}\n\n.cb-stats-state {\n  margin-top: 48px;\n  padding: 36px 24px;\n  border-radius: 14px;\n  border: 0.5px dashed var(--dsw-alias-border-l3);\n  text-align: center;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 10px;\n}\n\n.cb-stats-state-title {\n  margin: 0;\n  font-size: 14px;\n  color: var(--dsw-alias-label-primary);\n}\n\n.cb-stats-state-sub {\n  margin: 0;\n  font-size: 12px;\n  color: var(--dsw-alias-label-tertiary);\n  max-width: 560px;\n  word-break: break-word;\n}\n\n.cb-cards {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: 12px;\n}\n\n@media (max-width: 900px) {\n  .cb-cards { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n}\n\n.cb-stat-card {\n  padding: 14px 16px 13px;\n  border-radius: 14px;\n  border: 0.5px solid var(--dsw-alias-border-l2);\n  background: var(--dsw-alias-bg-layer-1);\n  min-width: 0;\n}\n\n.cb-stat-top {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n}\n\n.cb-stat-label {\n  font-size: 12px;\n  line-height: 18px;\n  color: var(--dsw-alias-label-secondary);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.cb-stat-value {\n  margin-top: 6px;\n  font-size: 24px;\n  font-weight: 600;\n  line-height: 32px;\n  letter-spacing: -0.02em;\n  color: var(--dsw-alias-label-primary);\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.cb-stat-sub {\n  margin-top: 4px;\n  font-size: 11px;\n  line-height: 16px;\n  color: var(--dsw-alias-label-tertiary);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.cb-delta {\n  flex-shrink: 0;\n  padding: 0 6px;\n  border-radius: 999px;\n  font-size: 10px;\n  line-height: 16px;\n  font-variant-numeric: tabular-nums;\n  color: var(--dsw-alias-label-tertiary);\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n\n.cb-delta[data-dir='up'] {\n  color: var(--dsw-alias-state-business-primary);\n  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 12%, transparent);\n}\n\n.cb-facts {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 6px 14px;\n  margin: 12px 0 16px;\n  padding: 9px 14px;\n  border-radius: 10px;\n  background: var(--dsw-specific-tip);\n  border: 0.5px solid var(--dsw-alias-border-l2);\n  font-size: 11px;\n  line-height: 16px;\n  color: var(--dsw-alias-label-secondary);\n  font-variant-numeric: tabular-nums;\n}\n\n.cb-facts > span {\n  white-space: nowrap;\n}\n\n.cb-panel {\n  margin-top: 14px;\n  padding: 16px 18px 16px;\n  border-radius: 14px;\n  border: 0.5px solid var(--dsw-alias-border-l2);\n  background: var(--dsw-alias-bg-layer-1);\n  min-width: 0;\n}\n\n.cb-panel-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  margin-bottom: 10px;\n}\n\n.cb-panel-title {\n  margin: 0;\n  font-size: 13px;\n  font-weight: 600;\n  line-height: 20px;\n  color: var(--dsw-alias-label-primary);\n}\n\n.cb-panel-note {\n  font-size: 11px;\n  color: var(--dsw-alias-label-caption);\n}\n\n.cb-legend {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 4px 12px;\n  font-size: 11px;\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.cb-legend > span {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  white-space: nowrap;\n}\n\n.cb-leg {\n  display: inline-block;\n  width: 8px;\n  height: 8px;\n  border-radius: 2px;\n  background: var(--dsw-alias-state-business-primary);\n}\n\n.cb-leg-in { opacity: 0.45; }\n.cb-leg-cache { opacity: 0.18; }\n.cb-leg-cw { opacity: 0.3; }\n\n.cb-chart-wrap {\n  min-width: 0;\n}\n\n.cb-chart-scroll {\n  overflow-x: auto;\n  overflow-y: hidden;\n  padding-bottom: 4px;\n}\n\n.cb-chart {\n  display: block;\n  height: 164px;\n}\n\n.cb-bar-out { fill: var(--dsw-alias-state-business-primary); opacity: 0.95; }\n.cb-bar-in { fill: var(--dsw-alias-state-business-primary); opacity: 0.45; }\n.cb-bar-cache { fill: var(--dsw-alias-state-business-primary); opacity: 0.18; }\n.cb-bar-cw { fill: var(--dsw-alias-state-business-primary); opacity: 0.3; }\n\n.cb-bar-hit {\n  cursor: default;\n}\n\n.cb-chart-axis {\n  display: flex;\n  justify-content: space-between;\n  padding-top: 4px;\n  font-size: 10px;\n  color: var(--dsw-alias-label-caption);\n  font-variant-numeric: tabular-nums;\n}\n\n.cb-empty {\n  padding: 22px 12px;\n  text-align: center;\n  font-size: 12px;\n  color: var(--dsw-alias-label-caption);\n}\n\n.cb-split {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);\n  gap: 14px;\n}\n\n@media (max-width: 900px) {\n  .cb-split { grid-template-columns: minmax(0, 1fr); }\n}\n\n.cb-panel-half {\n  margin-top: 0;\n}\n\n.cb-split {\n  margin-top: 14px;\n}\n\n.cb-list {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n\n.cb-list-item {\n  min-width: 0;\n}\n\n.cb-list-top {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 10px;\n}\n\n.cb-list-name {\n  font-size: 12px;\n  line-height: 18px;\n  color: var(--dsw-alias-label-primary);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  font-family: var(--dsw-alias-mono-font-family, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace);\n}\n\n.cb-list-val {\n  flex-shrink: 0;\n  font-size: 12px;\n  line-height: 18px;\n  color: var(--dsw-alias-label-primary);\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n}\n\n.cb-list-val em {\n  font-style: normal;\n  font-size: 11px;\n  color: var(--dsw-alias-label-caption);\n}\n\n.cb-list-bar {\n  margin-top: 4px;\n  height: 5px;\n  border-radius: 999px;\n  background: var(--dsw-alias-interactive-bg-hover);\n  overflow: hidden;\n}\n\n.cb-list-bar > i {\n  display: block;\n  height: 100%;\n  min-width: 3px;\n  border-radius: 999px;\n  background: var(--dsw-alias-state-business-primary);\n  opacity: 0.82;\n}\n\n.cb-list-sub {\n  margin-top: 3px;\n  font-size: 11px;\n  line-height: 15px;\n  color: var(--dsw-alias-label-tertiary);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.cb-table-wrap {\n  overflow-x: auto;\n  margin: 0 -4px;\n}\n\n.cb-table {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 12px;\n  line-height: 18px;\n  font-variant-numeric: tabular-nums;\n}\n\n.cb-table th {\n  padding: 6px 8px;\n  text-align: left;\n  font-size: 11px;\n  font-weight: 500;\n  color: var(--dsw-alias-label-caption);\n  border-bottom: 0.5px solid var(--dsw-alias-border-l2);\n  white-space: nowrap;\n}\n\n.cb-table td {\n  padding: 8px;\n  vertical-align: middle;\n  border-bottom: 0.5px solid var(--dsw-alias-border-l2);\n  color: var(--dsw-alias-label-secondary);\n  white-space: nowrap;\n}\n\n.cb-table tbody tr:last-child td {\n  border-bottom: none;\n}\n\n.cb-tr {\n  cursor: pointer;\n  transition: background 0.12s ease;\n}\n\n.cb-tr:hover td {\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n\n.cb-num {\n  text-align: right !important;\n}\n\n.cb-th-session {\n  min-width: 190px;\n}\n\n.cb-td-session {\n  max-width: 300px;\n  min-width: 180px;\n}\n\n.cb-td-title {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  min-width: 0;\n}\n\n.cb-td-title-text {\n  color: var(--dsw-alias-label-primary);\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  max-width: 240px;\n}\n\n.cb-td-id {\n  margin-top: 1px;\n  font-size: 10px;\n  color: var(--dsw-alias-label-caption);\n  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\n}\n\n.cb-badge-sub {\n  flex-shrink: 0;\n  padding: 0 5px;\n  border-radius: 4px;\n  font-size: 10px;\n  line-height: 15px;\n  color: var(--dsw-alias-state-business-primary);\n  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 12%, transparent);\n}\n\n.cb-td-ws {\n  color: var(--dsw-alias-label-primary) !important;\n  max-width: 150px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.cb-td-model {\n  color: var(--dsw-alias-label-tertiary) !important;\n  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\n  font-size: 11px;\n  max-width: 150px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.cb-td-time {\n  color: var(--dsw-alias-label-tertiary) !important;\n}\n\n.cb-td-total {\n  position: relative;\n  min-width: 86px;\n  color: var(--dsw-alias-label-primary) !important;\n}\n\n.cb-total-bar {\n  position: absolute;\n  right: 8px;\n  bottom: 3px;\n  height: 2px;\n  border-radius: 2px;\n  background: var(--dsw-alias-state-business-primary);\n  opacity: 0.5;\n  max-width: calc(100% - 16px);\n}\n\n.cb-td-total b {\n  font-weight: 600;\n  color: var(--dsw-alias-label-primary);\n}\n\n.cb-stats-foot {\n  margin: 16px 0 0;\n  font-size: 11px;\n  line-height: 17px;\n  color: var(--dsw-alias-label-caption);\n}"

const STORAGE_KEY = 'chuanban.dsh.theme.v1'
const QUOTA_META_KEY = 'chuanban.dsh.quota.v1'
const STYLE_ID = 'chuanban-dsh-theme-patch-style'
const ATTR_SKIN = 'data-chuanban-skin'
const ATTR_TYPO = 'data-chuanban-typo'
const ATTR_POLISH = 'data-chuanban-polish'
const SLOT_NAME = 'settings.general.item'
const SLOT_ID = 'chuanban-theme'
const PANEL_ID = 'chuanban-stats'
const API_BASE = '/chuanban-api'
const QUOTA_STYLES = ['bar', 'ring', 'minimal']

const byId = new Map(THEMES.map((t) => [t.id, t]))
const DEFAULT_LIGHT = 'chuanban-morandi-light'
const DEFAULT_DARK = 'chuanban-onyx-slate-dark'

const QUOTA_DEFAULTS = Object.freeze({
  quotaCard: true,
  quotaStyle: 'bar',
  quotaWindows: true,
  quotaCountdown: false,
  quotaDim: true,
  quotaAuto: false,
  quotaBudget: 0,
})

const DEFAULT_STATE = Object.freeze({
  light: DEFAULT_LIGHT,
  dark: DEFAULT_DARK,
  auto: true,
  active: DEFAULT_LIGHT,
  typography: true,
  polish: true,
  ...QUOTA_DEFAULTS,
})

function normalizeState(raw) {
  const src = raw && typeof raw === 'object' ? raw : {}
  const light = byId.get(src.light)?.colorScheme === 'light' ? src.light : DEFAULT_LIGHT
  const dark = byId.get(src.dark)?.colorScheme === 'dark' ? src.dark : DEFAULT_DARK
  // active === null 表示用户主动「还原原生主题」（固定使用 dsh 内置主题）
  const active = src.active === null ? null : byId.has(src.active) ? src.active : light
  const budget = Number(src.quotaBudget)
  return {
    light,
    dark,
    auto: src.auto !== false,
    active,
    typography: src.typography !== false,
    polish: src.polish !== false,
    quotaCard: src.quotaCard !== false,
    quotaStyle: QUOTA_STYLES.includes(src.quotaStyle) ? src.quotaStyle : 'bar',
    quotaWindows: src.quotaWindows !== false,
    quotaCountdown: src.quotaCountdown === true,
    quotaDim: src.quotaDim !== false,
    quotaAuto: src.quotaAuto === true,
    quotaBudget: Number.isFinite(budget) && budget > 0 ? budget : 0,
  }
}

function loadState() {
  try {
    const raw = globalThis.localStorage?.getItem(STORAGE_KEY)
    if (!raw) return { ...DEFAULT_STATE }
    return normalizeState(JSON.parse(raw))
  } catch {
    return { ...DEFAULT_STATE }
  }
}

function saveState(state) {
  try {
    globalThis.localStorage?.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    /* 隐私模式或存储被禁用时静默降级为仅本次会话有效 */
  }
}

function isOurId(id) {
  return byId.has(id)
}

/* ────────────────────────── 格式化小工具 ────────────────────────── */

function fmtTokens(n) {
  const v = Number(n) || 0
  if (v >= 1e9) return (v / 1e9).toFixed(2) + 'B'
  if (v >= 1e6) return (v / 1e6).toFixed(v >= 1e8 ? 0 : 1) + 'M'
  if (v >= 1e3) return (v / 1e3).toFixed(v >= 1e5 ? 0 : 1) + 'K'
  return String(Math.round(v))
}

function fmtInt(n) {
  return (Number(n) || 0).toLocaleString('en-US')
}

function pad2(n) {
  return String(n).padStart(2, '0')
}

function fmtClock(ts) {
  const d = new Date(ts)
  return pad2(d.getHours()) + ':' + pad2(d.getMinutes()) + ':' + pad2(d.getSeconds())
}

function fmtDateTime(ts) {
  const d = new Date(ts)
  return d.getMonth() + 1 + '/' + d.getDate() + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes())
}

function fmtDayShort(dateStr) {
  const parts = String(dateStr || '').split('-')
  return parts.length === 3 ? Number(parts[1]) + '/' + Number(parts[2]) : String(dateStr || '')
}

function fmtRelative(ts, now) {
  if (!ts) return '—'
  const diff = Math.max(0, now - ts)
  if (diff < 60e3) return '刚刚'
  if (diff < 3600e3) return Math.floor(diff / 60e3) + ' 分钟前'
  if (diff < 86400e3) return Math.floor(diff / 3600e3) + ' 小时前'
  if (diff < 30 * 86400e3) return Math.floor(diff / 86400e3) + ' 天前'
  return fmtDateTime(ts)
}

function fmtCountdown(ms) {
  if (!(ms > 0)) return '即将重置'
  const s = Math.floor(ms / 1000)
  const hh = Math.floor(s / 3600)
  const mm = Math.floor((s % 3600) / 60)
  const ss = s % 60
  if (hh > 0) return hh + ':' + pad2(mm) + ':' + pad2(ss)
  return mm + ':' + pad2(ss)
}

/** 原版口径的自然语言倒计时："3小时14分" / "6天16小时"（浮层「N后重置」用） */
function fmtResetDuration(ms) {
  if (!(ms > 0)) return ''
  const s = Math.floor(ms / 1000)
  if (s < 60) return '<1分钟'
  const mins = Math.floor(s / 60)
  if (mins < 60) return mins + '分钟'
  const hours = Math.floor(mins / 60)
  const remMins = mins % 60
  if (hours < 24) return remMins > 0 ? hours + '小时' + remMins + '分' : hours + '小时'
  const days = Math.floor(hours / 24)
  const remHours = hours % 24
  return remHours > 0 ? days + '天' + remHours + '小时' : days + '天'
}

/** 原版口径的重置时刻：当天只显示 HH:MM，跨天显示 MM/DD HH:MM */
function fmtResetClock(ts) {
  const d = new Date(ts)
  const now = new Date()
  const hh = pad2(d.getHours()) + ':' + pad2(d.getMinutes())
  const sameDay = d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth() && d.getDate() === now.getDate()
  return sameDay ? hh : pad2(d.getMonth() + 1) + '/' + pad2(d.getDate()) + ' ' + hh
}

/** 浮层底部「N 分钟前更新」（对齐原版「6分钟前手动查询」） */
function fmtUpdatedAgo(ts, now) {
  if (!ts) return '待刷新'
  const diff = Math.max(0, Math.floor((now - ts) / 1000))
  if (diff < 15) return '刚刚更新'
  if (diff < 60) return diff + ' 秒前更新'
  const mins = Math.floor(diff / 60)
  if (mins < 60) return mins + ' 分钟前更新'
  const hours = Math.floor(mins / 60)
  if (hours < 24) return hours + ' 小时前更新'
  return Math.floor(hours / 24) + ' 天前更新'
}

/** 剩余比例 → 档位（沿用原版阈值：≤10% crit，≤25% warn，其余 ok） */
function levelOfRemaining(pct) {
  if (typeof pct !== 'number' || !Number.isFinite(pct)) return 'muted'
  if (pct <= 10) return 'crit'
  if (pct <= 25) return 'warn'
  return 'ok'
}

function clamp01(v) {
  return Math.max(0, Math.min(1, v))
}

function pctText(v) {
  return Math.round((Number(v) || 0) * 100) + '%'
}

function currencySymbol(c) {
  if (c === 'USD') return '$'
  if (c === 'CNY' || c === 'RMB') return '¥'
  return c ? String(c) + ' ' : '¥'
}

/** 环比（上一周期 → 本周期） */
function Delta(props) {
  const prev = Number(props.prev) || 0
  const cur = Number(props.cur) || 0
  if (!(prev > 0)) return null
  const p = ((cur - prev) / prev) * 100
  const dir = p > 0.5 ? 'up' : p < -0.5 ? 'down' : 'flat'
  const arrow = dir === 'up' ? '↑' : dir === 'down' ? '↓' : '→'
  return h('span', { className: 'cb-delta', 'data-dir': dir }, '较上期 ' + arrow + ' ' + Math.abs(p).toFixed(1) + '%')
}

/** 命中率环比（百分点） */
function HitDelta(props) {
  const prev = Number(props.prev) || 0
  const cur = Number(props.cur) || 0
  if (!(prev > 0)) return null
  const diff = (cur - prev) * 100
  const dir = diff > 0.15 ? 'up' : diff < -0.15 ? 'down' : 'flat'
  const arrow = dir === 'up' ? '↑' : dir === 'down' ? '↓' : '→'
  return h('span', { className: 'cb-delta', 'data-dir': dir }, '较上期 ' + arrow + ' ' + Math.abs(diff).toFixed(1) + 'pp')
}

/* ────────────────────────── 设置页面板 ────────────────────────── */

/** 设置页里的「皮肤主题」面板（React 函数组件，无 JSX）。 */
function ChuanbanPanel(props) {
  const view = React.useSyncExternalStore(props.subscribe, props.getSnapshot)
  const st = view.state
  const activeTheme = view.activeSkinId ? byId.get(view.activeSkinId) : null
  const nowLabel = activeTheme ? activeTheme.badge + ' ' + activeTheme.zhLabel : '原生主题 Native'

  const chip = (t) => {
    const on = st.auto
      ? (t.colorScheme === 'light' ? st.light === t.id : st.dark === t.id)
      : st.active === t.id
    const live = view.activeSkinId === t.id
    return h(
      'button',
      {
        key: t.id,
        type: 'button',
        className: 'cb-chip',
        'data-on': on ? '1' : '0',
        'data-live': live ? '1' : '0',
        'data-scheme': t.colorScheme,
        'aria-pressed': on ? 'true' : 'false',
        title: t.zhLabel + ' · ' + t.enLabel + '（' + (t.colorScheme === 'dark' ? '深色' : '浅色') + '）',
        onClick: () => props.select(t.id),
      },
      h(
        'span',
        {
          className: 'cb-swatch',
          style: {
            background: t.preview.bg,
            color: t.preview.fg,
            boxShadow: 'inset 0 0 0 1.5px ' + t.preview.line,
          },
        },
        t.badge,
        h('i', {
          className: 'cb-swatch-dot',
          style: { background: t.preview.primary, borderColor: t.preview.bg },
        }),
      ),
      h('span', { className: 'cb-name' }, t.zhLabel),
      st.auto ? h('span', { className: 'cb-tag' }, t.colorScheme === 'light' ? '浅' : '深') : null,
    )
  }

  const toggle = (key, label, on, onClick) =>
    h(
      'button',
      {
        key,
        type: 'button',
        className: 'cb-toggle',
        'data-on': on ? '1' : '0',
        'aria-pressed': on ? 'true' : 'false',
        onClick,
      },
      h('i', { className: 'cb-led' }),
      label,
    )

  const styleSeg = (value, label) =>
    h(
      'button',
      {
        key: value,
        type: 'button',
        className: 'cb-seg',
        'data-on': st.quotaStyle === value ? '1' : '0',
        'aria-pressed': st.quotaStyle === value ? 'true' : 'false',
        onClick: () => props.setQuota({ quotaStyle: value }),
      },
      label,
    )

  return h(
    'div',
    { className: 'cb-root', 'data-cb-panel': '' },
    h(
      'div',
      { className: 'cb-head' },
      h(
        'div',
        { className: 'cb-title' },
        '皮肤主题',
        h('span', { className: 'cb-title-en' }, 'Chuanban Themes'),
      ),
      h('span', { className: 'cb-now', title: nowLabel }, '当前：' + nowLabel),
    ),
    h(
      'div',
      { className: 'cb-capsule', role: 'group', 'aria-label': '川版皮肤主题' },
      h(
        'div',
        { className: 'cb-theme-row', 'data-row': '0' },
        THEMES.slice(0, 4).map(chip),
      ),
      h(
        'div',
        { className: 'cb-theme-row', 'data-row': '1' },
        THEMES.slice(4, 8).map(chip),
      ),
    ),
    h(
      'div',
      { className: 'cb-toggles' },
      toggle('auto', '跟随系统 Auto', st.auto, () => props.setAuto(!st.auto)),
      toggle('serif', '衬线排版 Serif', st.typography, () => props.setTypography(!st.typography)),
      toggle('polish', '细节打磨 Polish', st.polish, () => props.setPolish(!st.polish)),
      h('button', { type: 'button', className: 'cb-reset', onClick: () => props.reset() }, '还原原生主题'),
    ),
    h(
      'div',
      { className: 'cb-hint' },
      activeTheme
        ? '当前皮肤：' + activeTheme.zhLabel + '（' + activeTheme.enLabel + '） · ' + (st.auto ? '跟随系统在浅色/深色槽位间自动切换' : '已固定此皮肤')
        : '当前使用 DeepSeek Harness 原生主题；点选上方任意皮肤即可启用川版补丁。',
    ),

    /* ── 配额卡片与 Token 统计 ─────────────────────────────── */
    h(
      'div',
      { className: 'cb-divider' },
      h(
        'div',
        { className: 'cb-title' },
        '配额卡片与 Token 统计',
        h('span', { className: 'cb-title-en' }, 'Quota & Analytics'),
      ),
      h('button', { type: 'button', className: 'cb-linkbtn', onClick: () => props.openStats() }, '打开 Token 统计 →'),
    ),
    h(
      'div',
      { className: 'cb-toggles' },
      toggle('quotaCard', '左下角配额卡片', st.quotaCard, () => props.setQuota({ quotaCard: !st.quotaCard })),
      toggle('quotaWindows', '显示 5h / 7d 消耗', st.quotaWindows, () => props.setQuota({ quotaWindows: !st.quotaWindows })),
      toggle('quotaCountdown', '5h 重置倒计时', st.quotaCountdown, () => props.setQuota({ quotaCountdown: !st.quotaCountdown })),
      toggle('quotaDim', '卡片褪色', st.quotaDim, () => props.setQuota({ quotaDim: !st.quotaDim })),
      toggle('quotaAuto', '按消耗自动刷新', st.quotaAuto, () => props.setQuota({ quotaAuto: !st.quotaAuto })),
    ),
    h(
      'div',
      { className: 'cb-row' },
      h('span', { className: 'cb-row-label' }, '配额样式'),
      h(
        'div',
        { className: 'cb-segs', role: 'group', 'aria-label': '配额卡片样式' },
        styleSeg('bar', '进度条'),
        styleSeg('ring', '圆环'),
        styleSeg('minimal', '极简'),
      ),
      h(
        'label',
        { className: 'cb-budget' },
        h('span', null, '余额预算/预警线 ¥'),
        h('input', {
          type: 'number',
          min: 0,
          step: 10,
          value: st.quotaBudget === 0 ? '' : String(st.quotaBudget),
          placeholder: '0=按最高余额',
          onChange: (e) => {
            const v = Number(e.target.value)
            props.setQuota({ quotaBudget: Number.isFinite(v) && v > 0 ? v : 0 })
          },
        }),
      ),
    ),
    h(
      'div',
      { className: 'cb-hint' },
      '配额卡片读取 DeepSeek 账号余额（未登录时只展示本机 5h / 7d token 消耗）；「Token 统计」页面入口在侧栏，数据只读自本机会话日志。',
    ),
  )
}

/* ────────────────────────── 左下角配额卡片 ────────────────────────── */

/**
 * 配额卡片悬停明细浮层 —— 对齐原版 Antigravity 的 #ag-quota-tooltip：
 * 318px 浮层卡片，标题 + 状态徽标，分组的池卡片（标题 + 每项「标签 / 数值 / 细条进度 / 重置或口径说明」），
 * 底部左侧刷新图标 + 「N 分钟前更新」，右侧「Token 统计 →」按钮。
 */
function QuotaPopover(props) {
  const { vm, popRef, pos, onEnter, onLeave, onRefresh, openStats } = props
  const { st, now, loading, balance: bal, analytics: an, report } = vm
  const { amount, currency, ratio, remainPct, balanceText, budget, w5, w7, today, total30 } = vm
  const sym = currencySymbol(currency)

  const bonusText = (bal.bonus || [])
    .map((w) => currencySymbol(w.currency) + (Number(w.balance) || 0).toFixed(2))
    .join(' / ')

  let tag = '读取中'
  if (bal.status === 'ready' && amount !== null) tag = '实时'
  else if (bal.status === 'signed-out') tag = '未登录'
  else if (bal.status === 'failed') tag = '余额离线'
  else if (bal.status === 'unavailable') tag = '仅本机'

  const balLevel = levelOfRemaining(remainPct)
  let balSub
  if (amount !== null) balSub = (bonusText ? '赠送余额 ' + bonusText + ' · ' : '') + '实时读取自 DeepSeek 账号'
  else if (bal.status === 'signed-out') balSub = '登录 DeepSeek 账号后显示实时余额'
  else if (bal.status === 'failed') balSub = '余额查询失败' + (bal.error ? '：' + String(bal.error).slice(0, 42) : '')
  else if (bal.status === 'unavailable') balSub = '账号服务不可用，仅展示本机消耗'
  else balSub = '正在读取账号余额…'

  const manual = st.quotaBudget > 0
  const baselineLabel = manual ? '手动预算' : '历史最高余额'
  const baselineSub = remainPct !== null
    ? baselineLabel + ' ' + sym + Number(budget).toFixed(2) + ' · 余额占基线 ' + Math.round((1 - remainPct / 100) * 100) + '%' + (manual ? '' : '（可在设置 → 通用改预算）')
    : '余额读取后自动计算'

  const share5 = w5.total > 0 && w7.total > 0 ? clamp01(w5.total / w7.total) : 0
  const share7 = w7.total > 0 && total30 > 0 ? clamp01(w7.total / total30) : 0
  const shareToday = today.total > 0 && w7.total > 0 ? clamp01(today.total / w7.total) : 0
  const sub5 = w5.resetAt > now ? fmtResetDuration(w5.resetAt - now) + '后重置 (' + fmtResetClock(w5.resetAt) + ')' : '窗口空闲 · 近 5 小时无消耗'
  const sub7 = w7.resetAt > now ? fmtResetDuration(w7.resetAt - now) + '后重置 (' + fmtResetClock(w7.resetAt) + ')' : '窗口空闲 · 近 7 天无消耗'
  const subToday = '自 00:00 起 · 占近 7 天 ' + Math.round(shareToday * 100) + '%'

  const updatedAt = Math.max((bal && bal.at) || 0, (report && report.generatedAt) || 0)
  const updatedText = loading ? '更新中…' : fmtUpdatedAgo(updatedAt, now)

  const row = (key, k, v, fraction, level, sub, withBar) =>
    h(
      'div',
      { key, className: 'cb-qt-row' },
      h('div', { className: 'cb-qt-top' }, h('span', { className: 'cb-qt-k' }, k), h('span', { className: 'cb-qt-v', 'data-level': level }, v)),
      withBar === false
        ? null
        : h('div', { className: 'cb-qt-track' }, h('i', { className: 'cb-qt-fill', 'data-level': level, style: { width: (clamp01(fraction) * 100).toFixed(1) + '%' } })),
      sub ? h('div', { className: 'cb-qt-sub' }, sub) : null,
    )

  const tokenRow = (key, k, total, fraction, sub) =>
    row(key, k, fmtTokens(total) + ' tokens', fraction, total > 0 ? 'ok' : 'muted', sub, true)

  return h(
    'div',
    {
      ref: popRef,
      className: 'cb-qt',
      role: 'dialog',
      'aria-label': '账户与用量明细',
      'data-open': '1',
      'data-visible': pos ? '1' : '0',
      'data-style': st.quotaStyle,
      style: pos ? { left: pos.left + 'px', top: pos.top + 'px' } : { left: '-9999px', top: '-9999px', visibility: 'hidden' },
      onMouseEnter: onEnter,
      onMouseLeave: onLeave,
    },
    h(
      'div',
      { className: 'cb-qt-head' },
      h('div', { className: 'cb-qt-title-wrap' }, h('span', { className: 'cb-qt-title' }, '账户与用量'), h('span', { className: 'cb-qt-badge' }, tag)),
      h('span', { className: 'cb-qt-meta' }, '本机只读聚合'),
    ),
    h(
      'div',
      { className: 'cb-qt-list' },
      h(
        'div',
        { className: 'cb-qt-card', 'data-active': '1' },
        h('div', { className: 'cb-qt-card-head' }, h('span', null, 'DeepSeek 账号'), h('span', { className: 'cb-qt-tag' }, '余额')),
        row('bal', '账户余额', balanceText, ratio === null ? 0 : ratio, ratio === null ? 'muted' : balLevel, balSub, ratio !== null),
        amount !== null
          ? row('base', baselineLabel, remainPct !== null ? '剩 ' + remainPct + '%' : '—', 0, 'muted', baselineSub, false)
          : null,
      ),
      h(
        'div',
        { className: 'cb-qt-card' },
        h('div', { className: 'cb-qt-card-head' }, h('span', null, '本机 Token 消耗'), h('span', { className: 'cb-qt-tag' }, '只读')),
        an.status === 'error' && !report
          ? h('div', { className: 'cb-qt-empty' }, '用量读取失败：' + String(an.error || 'Host 半边接口不可用'))
          : [
              tokenRow('w5', '5 小时窗口', w5.total, share5, sub5),
              tokenRow('w7', '7 天窗口', w7.total, share7, sub7),
              tokenRow('today', '今日', today.total, shareToday, subToday),
            ],
      ),
    ),
    h(
      'div',
      { className: 'cb-qt-foot' },
      h(
        'div',
        { className: 'cb-qt-foot-left' },
        h(
          'button',
          {
            type: 'button',
            className: 'cb-qt-iconbtn' + (loading ? ' is-loading' : ''),
            'aria-label': '刷新余额与用量',
            onClick: (e) => {
              e.stopPropagation()
              onRefresh()
            },
          },
          h(
            'svg',
            { width: 13, height: 13, viewBox: '0 0 16 16', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true' },
            h('path', { d: 'M13.2 8a5.2 5.2 0 1 1-1.6-3.75' }),
            h('path', { d: 'M13.4 2.6v3.2h-3.2' }),
          ),
        ),
        h('span', { className: 'cb-qt-updated' }, updatedText),
      ),
      h(
        'div',
        { className: 'cb-qt-actions' },
        h(
          'button',
          {
            type: 'button',
            className: 'cb-qt-linkbtn',
            onClick: (e) => {
              e.stopPropagation()
              openStats()
            },
          },
          'Token 统计 →',
        ),
      ),
    ),
  )
}

function QuotaCard(props) {
  const themeView = React.useSyncExternalStore(props.theme.subscribe, props.theme.getSnapshot)
  const an = React.useSyncExternalStore(props.analytics.subscribe, props.analytics.getSnapshot)
  const bal = React.useSyncExternalStore(props.balance.subscribe, props.balance.getSnapshot)
  const st = themeView.state
  const [now, setNow] = React.useState(() => Date.now())
  const [hovered, setHovered] = React.useState(false)
  // ── 悬停明细浮层（对齐原版：悬停 260ms 打开、移出 180ms 收起；指针移入浮层保持打开）──
  const [popOpen, setPopOpen] = React.useState(false)
  const [popPos, setPopPos] = React.useState(null)
  const cardRef = React.useRef(null)
  const popRef = React.useRef(null)
  const openTimerRef = React.useRef(0)
  const closeTimerRef = React.useRef(0)

  const cancelOpenTimer = () => {
    if (openTimerRef.current) {
      clearTimeout(openTimerRef.current)
      openTimerRef.current = 0
    }
  }
  const cancelCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current)
      closeTimerRef.current = 0
    }
  }
  const closePop = () => {
    cancelOpenTimer()
    cancelCloseTimer()
    setPopOpen(false)
    setPopPos(null)
  }
  const schedulePopClose = () => {
    cancelOpenTimer()
    cancelCloseTimer()
    closeTimerRef.current = setTimeout(() => {
      closeTimerRef.current = 0
      setPopOpen(false)
      setPopPos(null)
    }, 180)
  }
  const openPopNow = () => {
    cancelOpenTimer()
    cancelCloseTimer()
    setPopOpen(true)
  }
  const schedulePopOpen = () => {
    cancelCloseTimer()
    if (popOpen) return
    cancelOpenTimer()
    openTimerRef.current = setTimeout(() => {
      openTimerRef.current = 0
      setPopOpen(true)
      props.onHoverRefresh()
    }, 260)
  }

  React.useEffect(() => {
    props.onMount()
    const t = setInterval(() => setNow(Date.now()), 20000)
    const onVis = () => {
      if (!document.hidden) props.onVisible()
    }
    document.addEventListener('visibilitychange', onVis)
    return () => {
      clearInterval(t)
      document.removeEventListener('visibilitychange', onVis)
      cancelOpenTimer()
      cancelCloseTimer()
      props.onUnmount()
    }
  }, [])

  // 浮层打开期间每秒走一次，让「N 分钟后重置」倒计时平滑更新
  React.useEffect(() => {
    if (!popOpen) return
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [popOpen])

  // 浮层定位：卡片正上方左对齐；上方放不下则落到下方；四周留 10px 安全边距（与原版 positionTooltip 一致）
  React.useLayoutEffect(() => {
    if (!popOpen) return
    const card = cardRef.current
    const pop = popRef.current
    if (!card || !pop) return
    const ar = card.getBoundingClientRect()
    // 用 offset 尺寸而不是 getBoundingClientRect：浮层入场时有 translateY/scale 过渡，rect 会偏小导致落位后与卡片错开几像素
    const tw = pop.offsetWidth
    const th = pop.offsetHeight
    if (!(tw > 0 && th > 0)) return
    const vw = window.innerWidth || 1280
    const vh = window.innerHeight || 820
    let left = ar.left
    let top = ar.top - th - 8
    if (top < 10) top = ar.bottom + 8
    left = Math.max(10, Math.min(left, vw - tw - 10))
    top = Math.max(10, Math.min(top, vh - th - 10))
    const nl = Math.round(left)
    const nt = Math.round(top)
    setPopPos((prev) => (prev && prev.left === nl && prev.top === nt ? prev : { left: nl, top: nt }))
  })

  // 浮层打开时：点浮层与卡片以外的任何地方、或按 Esc，立即收起
  React.useEffect(() => {
    if (!popOpen) return
    const onDown = (e) => {
      const c = cardRef.current
      const p = popRef.current
      if (c && c.contains(e.target)) return
      if (p && p.contains(e.target)) return
      closePop()
    }
    const onKey = (e) => {
      if (e.key === 'Escape') closePop()
    }
    document.addEventListener('pointerdown', onDown, true)
    document.addEventListener('keydown', onKey, true)
    return () => {
      document.removeEventListener('pointerdown', onDown, true)
      document.removeEventListener('keydown', onKey, true)
    }
  }, [popOpen])

  if (!st.quotaCard) return null

  const report = an.report
  const w5 = (report && report.windows && report.windows.h5) || { total: 0, messages: 0, resetAt: 0 }
  const w7 = (report && report.windows && report.windows.d7) || { total: 0, messages: 0, resetAt: 0 }
  const today = (report && report.windows && report.windows.today) || { total: 0, messages: 0 }
  const total30 = (report && report.ranges && report.ranges['30d'] && report.ranges['30d'].totals && report.ranges['30d'].totals.total) || 0
  const wallets = bal.wallets || []
  const primary = wallets[0] || null
  const amount = primary ? Number(primary.balance) || 0 : null
  const currency = (primary && primary.currency) || 'CNY'
  const budget = st.quotaBudget > 0 ? st.quotaBudget : Number((bal.peaks && bal.peaks[currency]) || 0)
  const ratio = amount !== null && budget > 0 ? clamp01(amount / budget) : null
  const remainPct = ratio === null ? null : Math.round(ratio * 100)
  const dim = st.quotaDim && !hovered && !popOpen

  const loading = an.status === 'loading' || bal.status === 'loading'
  let balanceText
  if (amount !== null) balanceText = currencySymbol(currency) + amount.toFixed(2)
  else if (bal.status === 'loading' || bal.status === 'idle') balanceText = '读取中…'
  else if (bal.status === 'signed-out') balanceText = '未登录账号'
  else if (bal.status === 'unavailable') balanceText = '本机用量'
  else if (bal.status === 'failed') balanceText = '余额暂不可用'
  else balanceText = '本机用量'

  const tokensText = '5h ' + fmtTokens(w5.total) + ' · 7d ' + fmtTokens(w7.total)
  const resetText = w5.resetAt ? '5h 重置 ' + fmtCountdown(w5.resetAt - now) : '5h 窗口空闲'
  const hasLocal = w5.total > 0 || w7.total > 0
  const balLevel = levelOfRemaining(remainPct)

  const common = {
    className: 'cb-quota',
    'data-style': st.quotaStyle,
    'data-dim': dim ? '1' : '0',
    'data-open': popOpen ? '1' : '0',
    'aria-haspopup': 'dialog',
    'aria-expanded': popOpen ? 'true' : 'false',
  }

  let body
  if (st.quotaStyle === 'minimal') {
    body = [
      h('i', { key: 'dot', className: 'cb-quota-dot', 'data-level': ratio === null ? 'muted' : balLevel }),
      h(
        'span',
        { key: 'txt', className: 'cb-quota-min-text' },
        balanceText,
        st.quotaWindows ? ' · ' + tokensText : null,
        st.quotaCountdown && w5.resetAt ? ' · ' + resetText : null,
      ),
    ]
  } else if (st.quotaStyle === 'ring') {
    const C = 2 * Math.PI * 15.5
    body = [
      h(
        'div',
        { key: 'ring', className: 'cb-quota-ringwrap' },
        h(
          'svg',
          { width: 38, height: 38, viewBox: '0 0 38 38', className: 'cb-quota-ring', 'aria-hidden': 'true' },
          h('circle', { cx: 19, cy: 19, r: 15.5, className: 'cb-ring-track' }),
          ratio !== null
            ? h('circle', {
                cx: 19,
                cy: 19,
                r: 15.5,
                className: 'cb-ring-fill',
                'data-level': balLevel,
                strokeDasharray: C.toFixed(2),
                strokeDashoffset: (C * (1 - ratio)).toFixed(2),
                transform: 'rotate(-90 19 19)',
              })
            : null,
        ),
        h('span', { className: 'cb-ring-text' }, remainPct !== null ? String(remainPct) : amount !== null ? currencySymbol(currency) : hasLocal ? fmtTokens(w7.total).replace(/[KMB]$/, '') : '◔'),
      ),
      h(
        'div',
        { key: 'col', className: 'cb-quota-col' },
        h('span', { className: 'cb-quota-value' }, balanceText, remainPct !== null ? h('em', { className: 'cb-quota-badge' }, '剩 ' + remainPct + '%') : null),
        st.quotaWindows ? h('span', { className: 'cb-quota-sub' }, tokensText) : null,
        st.quotaCountdown ? h('span', { className: 'cb-quota-sub cb-quota-count' }, resetText) : null,
      ),
    ]
  } else {
    body = [
      h(
        'div',
        { key: 'row', className: 'cb-quota-row' },
        h('span', { className: 'cb-quota-label' }, amount !== null ? '账户余额' : '配额'),
        h('span', { className: 'cb-quota-value' }, balanceText),
        remainPct !== null ? h('span', { className: 'cb-quota-badge' }, '剩 ' + remainPct + '%') : null,
      ),
      ratio !== null
        ? h('div', { key: 'bar', className: 'cb-quota-bar', role: 'presentation' }, h('i', { 'data-level': balLevel, style: { width: (ratio * 100).toFixed(1) + '%' } }))
        : null,
      st.quotaWindows ? h('div', { key: 'sub', className: 'cb-quota-sub' }, tokensText) : null,
      st.quotaCountdown ? h('div', { key: 'cnt', className: 'cb-quota-sub cb-quota-count' }, resetText) : null,
    ]
  }

  const vm = { st, now, loading, balance: bal, analytics: an, report, amount, currency, budget, ratio, remainPct, balanceText, w5, w7, today, total30 }

  const cardNode = h(
    'div',
    {
      ...common,
      ref: cardRef,
      role: 'button',
      tabIndex: 0,
      'aria-label': '川版配额卡片：悬停查看明细，点击打开 Token 统计',
      onClick: () => {
        closePop()
        props.openStats()
      },
      onKeyDown: (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          closePop()
          props.openStats()
        } else if (e.key === 'Escape') {
          closePop()
        }
      },
      onMouseEnter: () => {
        setHovered(true)
        schedulePopOpen()
      },
      onMouseLeave: () => {
        setHovered(false)
        cancelOpenTimer()
        schedulePopClose()
      },
      onFocus: (e) => {
        // 仅键盘 focus 打开浮层（鼠标点击走 onClick，避免闪一下）
        if (e.target === cardRef.current && cardRef.current && cardRef.current.matches(':focus-visible')) {
          openPopNow()
          props.onHoverRefresh()
        }
      },
      onBlur: (e) => {
        const rt = e.relatedTarget
        if (rt && ((popRef.current && popRef.current.contains(rt)) || (cardRef.current && cardRef.current.contains(rt)))) return
        schedulePopClose()
      },
    },
    h('div', { className: 'cb-quota-main' }, body),
    h(
      'button',
      {
        type: 'button',
        className: 'cb-quota-refresh' + (loading ? ' is-loading' : ''),
        'aria-label': '刷新余额与用量',
        onClick: (e) => {
          e.stopPropagation()
          props.onRefresh()
        },
      },
      '↻',
    ),
  )

  const popNode = popOpen
    ? h(QuotaPopover, {
        vm,
        popRef,
        pos: popPos,
        onEnter: () => cancelCloseTimer(),
        onLeave: () => schedulePopClose(),
        onRefresh: () => props.onRefresh(),
        openStats: () => {
          closePop()
          props.openStats()
        },
      })
    : null

  const canPortal = popNode && typeof document !== 'undefined' && document.body && ReactDOM && typeof ReactDOM.createPortal === 'function'
  return h(React.Fragment, null, cardNode, canPortal ? ReactDOM.createPortal(popNode, document.body) : popNode)
}

/* ────────────────────────── Token 统计整页 ────────────────────────── */

function StatsIcon(props) {
  const size = (props && props.size) || 18
  return h(
    'svg',
    {
      width: size,
      height: size,
      viewBox: '0 0 16 16',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 1.4,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      'aria-hidden': 'true',
    },
    h('path', { d: 'M2.5 13.5h11' }),
    h('path', { d: 'M4.6 13.5V8.2' }),
    h('path', { d: 'M8 13.5V4.4' }),
    h('path', { d: 'M11.4 13.5V6.6' }),
  )
}

function StatCard(props) {
  return h(
    'div',
    { className: 'cb-stat-card' },
    h('div', { className: 'cb-stat-top' }, h('span', { className: 'cb-stat-label' }, props.label), props.delta || null),
    h('div', { className: 'cb-stat-value', title: props.title || String(props.value) }, props.display),
    h('div', { className: 'cb-stat-sub' }, props.sub),
  )
}

function ShareList(props) {
  const items = props.items || []
  if (!items.length) return h('div', { className: 'cb-empty' }, props.emptyText || '暂无数据')
  const max = Math.max(1, ...items.map((it) => it.total || 0))
  return h(
    'div',
    { className: 'cb-list' },
    items.map((it) =>
      h(
        'div',
        { key: it.key, className: 'cb-list-item', title: it.title || it.name },
        h(
          'div',
          { className: 'cb-list-top' },
          h('span', { className: 'cb-list-name' }, it.name),
          h('span', { className: 'cb-list-val' }, fmtTokens(it.total), h('em', null, ' ' + pctText(it.share))),
        ),
        h('div', { className: 'cb-list-bar' }, h('i', { style: { width: clamp01((it.total || 0) / max) * 100 + '%' } })),
        it.sub ? h('div', { className: 'cb-list-sub' }, it.sub) : null,
      ),
    ),
  )
}

function DayChart(props) {
  const days = props.days || []
  if (!days.length) return h('div', { className: 'cb-empty' }, '所选范围内还没有按天数据')
  const max = Math.max(1, ...days.map((d) => d.total || 0))
  const n = days.length
  const barW = n > 120 ? 7 : n > 45 ? 11 : 16
  const gap = n > 120 ? 2 : 3
  const W = Math.max(560, n * (barW + gap) + gap)
  const H = 164
  const innerH = H - 8
  const bars = []
  for (let i = 0; i < n; i++) {
    const d = days[i]
    const total = d.total || 0
    const hgt = total > 0 ? Math.max(1.5, (total / max) * innerH) : 0
    const x = gap + i * (barW + gap)
    let y = H
    const segs = [
      ['out', d.output],
      ['in', d.input],
      ['cache', d.cacheRead],
      ['cw', d.cacheWrite],
    ]
    const rects = []
    if (hgt > 0) {
      for (let k = 0; k < segs.length; k++) {
        const cls = segs[k][0]
        const v = segs[k][1] || 0
        const sh = (v / total) * hgt
        if (sh > 0.2) {
          y -= sh
          rects.push(h('rect', { key: cls, className: 'cb-bar cb-bar-' + cls, x, y, width: barW, height: Math.max(0.8, sh - 0.3), rx: 0.6 }))
        }
      }
    }
    const tip = d.date + '\n合计 ' + fmtTokens(total) + ' · 消息 ' + (d.messages || 0) + '\n输出 ' + fmtTokens(d.output) + ' · 未缓存输入 ' + fmtTokens(d.input) + ' · 缓存读 ' + fmtTokens(d.cacheRead) + (d.cacheWrite ? ' · 缓存写 ' + fmtTokens(d.cacheWrite) : '')
    bars.push(
      h(
        'g',
        { key: d.date },
        rects,
        h('rect', { className: 'cb-bar-hit', x: Math.max(0, x - gap / 2), y: 0, width: barW + gap, height: H, fill: 'transparent' }, h('title', null, tip)),
      ),
    )
  }
  const first = days[0].date
  const last = days[days.length - 1].date
  const mid = days[Math.floor((days.length - 1) / 2)].date
  const axis = [fmtDayShort(first), fmtDayShort(mid), fmtDayShort(last)]
  return h(
    'div',
    { className: 'cb-chart-wrap' },
    h('div', { className: 'cb-chart-scroll' }, h('svg', { className: 'cb-chart', viewBox: '0 0 ' + W + ' ' + H, width: W, height: H, role: 'img', 'aria-label': '每日 token 用量柱状图' }, bars)),
    h(
      'div',
      { className: 'cb-chart-axis' },
      h('span', null, axis[0]),
      h('span', null, axis[1]),
      h('span', null, axis[2]),
    ),
  )
}

function ChuanbanStatsPage(props) {
  const snap = React.useSyncExternalStore(props.analytics.subscribe, props.analytics.getSnapshot)
  const [range, setRange] = React.useState('30d')
  const [now, setNow] = React.useState(() => Date.now())

  React.useEffect(() => {
    props.onMount()
    const t = setInterval(() => setNow(Date.now()), 30000)
    return () => clearInterval(t)
  }, [])

  const report = snap.report
  const busy = snap.status === 'loading' || snap.status === 'refreshing'

  const header = h(
    'header',
    { className: 'cb-stats-head' },
    h(
      'div',
      { className: 'cb-stats-heading' },
      h('h1', { className: 'cb-stats-title' }, 'Token 统计', h('span', { className: 'cb-stats-en' }, 'Token Analytics')),
      h(
        'p',
        { className: 'cb-stats-sub' },
        report
          ? '本地只读 · 共 ' + report.scan.files + ' 个会话日志（本次解压 ' + report.scan.scanned + ' 个，缓存 ' + report.scan.cached + ' 个，' + report.scan.ms + ' ms）· 更新于 ' + fmtClock(report.generatedAt)
          : '本地只读 · 扫描本机 DeepSeek Harness 会话日志',
      ),
    ),
    h(
      'div',
      { className: 'cb-stats-actions' },
      h(
        'div',
        { className: 'cb-range', role: 'group', 'aria-label': '时间范围' },
        [['7d', '7 天'], ['30d', '30 天'], ['90d', '90 天'], ['all', '全部']].map(([k, label]) =>
          h(
            'button',
            {
              key: k,
              type: 'button',
              className: 'cb-range-btn',
              'data-on': range === k ? '1' : '0',
              'aria-pressed': range === k ? 'true' : 'false',
              onClick: () => setRange(k),
            },
            label,
          ),
        ),
      ),
      h('button', { type: 'button', className: 'cb-btn', disabled: busy, onClick: () => props.refresh() }, busy ? '刷新中…' : '刷新'),
    ),
  )

  if (!report && (snap.status === 'error' || (snap.status !== 'loading' && snap.status !== 'idle' && snap.status !== 'refreshing'))) {
    return h(
      'div',
      { className: 'cb-stats' },
      header,
      h(
        'div',
        { className: 'cb-stats-state' },
        h('p', { className: 'cb-stats-state-title' }, '读取本机用量失败'),
        h('p', { className: 'cb-stats-state-sub' }, String(snap.error || 'Host 半边接口不可用（/chuanban-api/usage）')),
        h('button', { type: 'button', className: 'cb-btn', onClick: () => props.refresh() }, '重试'),
      ),
    )
  }
  if (!report) {
    return h('div', { className: 'cb-stats' }, header, h('div', { className: 'cb-stats-state' }, h('p', { className: 'cb-stats-state-title' }, '正在扫描本机会话日志…'), h('p', { className: 'cb-stats-state-sub' }, '首次会解压 ~/.dsh/sessions 下的 zstd 会话文件，通常只需几百毫秒。')))
  }

  const R = report.ranges[range] || report.ranges['30d']
  const T = R.totals || {}
  const P = R.prevTotals || {}
  const promptSide = (T.input || 0) + (T.cacheRead || 0) + (T.cacheWrite || 0)
  const prevPrompt = (P.input || 0) + (P.cacheRead || 0) + (P.cacheWrite || 0)
  const sessionTotal = Math.max(1, ...R.sessions.map((s) => s.total || 0))

  const cards = h(
    'section',
    { className: 'cb-cards' },
    h(StatCard, {
      label: '总 Token',
      display: fmtTokens(T.total),
      value: T.total,
      delta: h(Delta, { prev: P.total, cur: T.total }),
      sub: '消息 ' + fmtInt(T.messages) + ' · 轮次 ' + fmtInt(T.turns) + ' · 会话 ' + fmtInt(T.sessions),
    }),
    h(StatCard, {
      label: '输入 Token（提示侧）',
      display: fmtTokens(promptSide),
      value: promptSide,
      delta: h(Delta, { prev: prevPrompt, cur: promptSide }),
      sub: '未缓存 ' + fmtTokens(T.input) + ' · 缓存读 ' + fmtTokens(T.cacheRead) + (T.cacheWrite ? ' · 缓存写 ' + fmtTokens(T.cacheWrite) : ''),
    }),
    h(StatCard, {
      label: '输出 Token',
      display: fmtTokens(T.output),
      value: T.output,
      delta: h(Delta, { prev: P.output, cur: T.output }),
      sub: '平均每轮 ' + fmtTokens(T.turns > 0 ? T.output / T.turns : 0),
    }),
    h(StatCard, {
      label: '缓存命中率',
      display: pctText(T.cacheHitRate),
      value: T.cacheHitRate,
      delta: h(HitDelta, { prev: P.cacheHitRate || 0, cur: T.cacheHitRate || 0 }),
      sub: '缓存读 ' + fmtTokens(T.cacheRead) + ' / 提示侧 ' + fmtTokens(promptSide),
    }),
  )

  const facts = h(
    'div',
    { className: 'cb-facts' },
    h('span', null, '主会话 ' + fmtInt(R.main.sessions) + ' 个 · ' + fmtTokens(R.main.total)),
    h('span', null, '子会话 ' + fmtInt(R.subagent.sessions) + ' 个 · ' + fmtTokens(R.subagent.total)),
    h('span', null, '近 5 小时 ' + fmtTokens(report.windows.h5.total)),
    h('span', null, '近 7 天 ' + fmtTokens(report.windows.d7.total)),
    h('span', null, '今日 ' + fmtTokens(report.windows.today.total)),
    h('span', null, '工作区 ' + fmtInt(R.workspaces.length) + ' · 模型 ' + fmtInt(R.models.length)),
  )

  const chartPanel = h(
    'section',
    { className: 'cb-panel' },
    h(
      'div',
      { className: 'cb-panel-head' },
      h('h2', { className: 'cb-panel-title' }, '每日用量'),
      h(
        'div',
        { className: 'cb-legend' },
        h('span', null, h('i', { className: 'cb-leg cb-leg-out' }), '输出'),
        h('span', null, h('i', { className: 'cb-leg cb-leg-in' }), '未缓存输入'),
        h('span', null, h('i', { className: 'cb-leg cb-leg-cache' }), '缓存读'),
        h('span', null, h('i', { className: 'cb-leg cb-leg-cw' }), '缓存写'),
      ),
    ),
    h(DayChart, { days: R.days }),
  )

  const modelItems = R.models.map((m) => ({
    key: m.key,
    name: m.model === 'unknown' ? '未知模型' : m.model,
    title: m.provider + ' / ' + m.model,
    total: m.total,
    share: T.total > 0 ? m.total / T.total : 0,
    sub: m.provider + ' · 消息 ' + fmtInt(m.messages) + ' · 命中率 ' + pctText(m.cacheHitRate),
  }))
  const wsItems = R.workspaces.map((w) => ({
    key: w.path || '(none)',
    name: w.name,
    title: w.path,
    total: w.total,
    share: T.total > 0 ? w.total / T.total : 0,
    sub: fmtInt(w.sessions) + ' 个会话 · 消息 ' + fmtInt(w.messages) + ' · 命中率 ' + pctText(w.cacheHitRate),
  }))

  const breakdown = h(
    'section',
    { className: 'cb-split' },
    h('div', { className: 'cb-panel cb-panel-half' }, h('div', { className: 'cb-panel-head' }, h('h2', { className: 'cb-panel-title' }, '按模型')), h(ShareList, { items: modelItems, emptyText: '所选范围内没有模型数据' })),
    h('div', { className: 'cb-panel cb-panel-half' }, h('div', { className: 'cb-panel-head' }, h('h2', { className: 'cb-panel-title' }, '按工作区')), h(ShareList, { items: wsItems, emptyText: '所选范围内没有工作区数据' })),
  )

  const sessionRows = R.sessions
  const sessionsPanel = h(
    'section',
    { className: 'cb-panel' },
    h('div', { className: 'cb-panel-head' }, h('h2', { className: 'cb-panel-title' }, '会话明细'), h('span', { className: 'cb-panel-note' }, '共 ' + fmtInt(sessionRows.length) + ' 个会话 · 点击行可打开该会话')),
    !sessionRows.length
      ? h('div', { className: 'cb-empty' }, '所选范围内还没有带 usage 的会话')
      : h(
          'div',
          { className: 'cb-table-wrap' },
          h(
            'table',
            { className: 'cb-table' },
            h(
              'thead',
              null,
              h(
                'tr',
                null,
                h('th', { className: 'cb-th-session' }, '会话'),
                h('th', null, '工作区'),
                h('th', null, '模型'),
                h('th', null, '最近活动'),
                h('th', { className: 'cb-num' }, '消息'),
                h('th', { className: 'cb-num' }, '轮次'),
                h('th', { className: 'cb-num' }, '未缓存输入'),
                h('th', { className: 'cb-num' }, '输出'),
                h('th', { className: 'cb-num' }, '缓存读'),
                h('th', { className: 'cb-num' }, '命中率'),
                h('th', { className: 'cb-num cb-th-total' }, '合计'),
              ),
            ),
            h(
              'tbody',
              null,
              sessionRows.map((s) =>
                h(
                  'tr',
                  {
                    key: s.id,
                    className: 'cb-tr',
                    title: s.cwd ? s.cwd : undefined,
                    onClick: () => props.openSession(s.id),
                  },
                  h(
                    'td',
                    { className: 'cb-td-session' },
                    h('div', { className: 'cb-td-title' }, h('span', { className: 'cb-td-title-text' }, s.title || '(未命名会话)'), s.depth > 0 ? h('span', { className: 'cb-badge-sub' }, '子会话') : null),
                    h('div', { className: 'cb-td-id' }, String(s.id).slice(0, 18)),
                  ),
                  h('td', { className: 'cb-td-ws' }, s.workspace),
                  h('td', { className: 'cb-td-model', title: s.models.join(', ') }, s.models.join(', ')),
                  h('td', { className: 'cb-td-time', title: s.lastActive ? new Date(s.lastActive).toLocaleString() : '' }, fmtRelative(s.lastActive, now)),
                  h('td', { className: 'cb-num' }, fmtInt(s.messages)),
                  h('td', { className: 'cb-num' }, fmtInt(s.turns)),
                  h('td', { className: 'cb-num' }, fmtTokens(s.input)),
                  h('td', { className: 'cb-num' }, fmtTokens(s.output)),
                  h('td', { className: 'cb-num' }, fmtTokens(s.cacheRead)),
                  h('td', { className: 'cb-num' }, pctText(s.cacheHitRate)),
                  h('td', { className: 'cb-num cb-td-total' }, h('span', { className: 'cb-total-bar', style: { width: clamp01((s.total || 0) / sessionTotal) * 100 + '%' } }), h('b', null, fmtTokens(s.total))),
                ),
              ),
            ),
          ),
        ),
  )

  return h(
    'div',
    { className: 'cb-stats' },
    header,
    cards,
    facts,
    chartPanel,
    breakdown,
    sessionsPanel,
    h(
      'p',
      { className: 'cb-stats-foot' },
      '统计口径：只统计带 usage 的 assistant 消息；同一 (turn, step) 的重试以最后一次为准；数据只读自本机 ' + (report.home || '~/.dsh/sessions') + ' 下的会话日志，不上传任何内容。',
    ),
  )
}

/**
 * 客户端插件主体。
 * @param {object} ctx Cordis 客户端上下文（已注入 theme / slots 服务）。
 */
function apply(ctx) {
  const theme = ctx.theme
  const body = document.body
  const media = typeof window.matchMedia === 'function' ? window.matchMedia('(prefers-color-scheme: dark)') : null
  const initialPreference = theme.getTheme().preference

  let state = loadState()
  let view = null
  const listeners = new Set()
  /** 正在由本插件主动调用 setTheme（用于区分外部 theme/change 与自身调用） */
  let callingSetTheme = false
  let reassertQueued = false

  const safeGet = (name) => {
    try {
      if (typeof ctx.get === 'function') {
        const svc = ctx.get(name)
        if (svc !== undefined) return svc
      }
    } catch {
      /* 服务未提供 */
    }
    try {
      return ctx[name]
    } catch {
      return undefined
    }
  }

  // 说明：dsh 的 ui-theme 只把内置偏好（light/dark/system）持久化到 Host 设置；
  // 第三方主题 id 只存在于内存里，Host 设置一旦回灌（启动加载/其它设置变化）就会
  // 被 adopt() 覆盖回内置偏好。所以本插件在 theme/change 里发现「偏好被冲掉」时
  // 会用排队的微任务重新 setTheme 回目标皮肤，既尊重原生 Appearance 行的切换，
  // 又保证皮肤不会被 Host 回灌悄悄重置。
  const resolveTargetId = () => {
    if (!state.auto) return isOurId(state.active) ? state.active : null
    const osDark = media ? media.matches : false
    return osDark ? state.dark : state.light
  }

  /** 期望的主题偏好：有目标皮肤 → 该皮肤 id；否则恢复进入前的内置偏好 */
  const desiredPreference = (target) => target ?? initialPreference

  const buildView = () => {
    const preference = theme.getTheme().preference
    return {
      state: { ...state },
      preference,
      activeSkinId: isOurId(preference) ? preference : null,
      resolvedId: resolveTargetId(),
      osDark: media ? media.matches : false,
    }
  }

  const emit = () => {
    view = buildView()
    for (const listener of listeners) {
      try {
        listener()
      } catch (error) {
        console.warn('[chuanban-theme] listener failed', error)
      }
    }
  }

  const syncDom = () => {
    const active = view?.activeSkinId ? byId.get(view.activeSkinId) : null
    if (active) {
      body.setAttribute(ATTR_SKIN, active.id)
      if (state.typography && active.typography === 'editorial-serif') body.setAttribute(ATTR_TYPO, 'serif')
      else body.removeAttribute(ATTR_TYPO)
      if (state.polish) body.setAttribute(ATTR_POLISH, '1')
      else body.removeAttribute(ATTR_POLISH)
    } else {
      body.removeAttribute(ATTR_SKIN)
      body.removeAttribute(ATTR_TYPO)
      body.removeAttribute(ATTR_POLISH)
    }
  }

  const applySkin = () => {
    const target = resolveTargetId()
    const wanted = desiredPreference(target)
    if (theme.getTheme().preference !== wanted) {
      callingSetTheme = true
      try {
        theme.setTheme(wanted)
      } catch (error) {
        console.warn('[chuanban-theme] 无法切换到主题 ' + wanted, error)
      } finally {
        callingSetTheme = false
      }
    }
    emit()
    syncDom()
  }

  /** 外部（Host 设置回灌）把偏好冲回内置值时，排队重新应用目标皮肤 */
  const queueReassert = () => {
    if (reassertQueued) return
    reassertQueued = true
    queueMicrotask(() => {
      reassertQueued = false
      const wanted = desiredPreference(resolveTargetId())
      if (theme.getTheme().preference !== wanted) applySkin()
      else {
        emit()
        syncDom()
      }
    })
  }

  /* ── Token 统计（本机用量）数据源：GET /chuanban-api/usage ───────── */

  let analytics = { status: 'idle', report: null, error: '', fetchedAt: 0 }
  let analyticsSnap = { ...analytics }
  const analyticsListeners = new Set()
  let analyticsInflight = null

  const emitAnalytics = () => {
    analyticsSnap = { ...analytics }
    for (const l of analyticsListeners) {
      try { l() } catch { /* ignore */ }
    }
  }

  const loadAnalytics = (force) => {
    if (analyticsInflight) return analyticsInflight
    analytics = { ...analytics, status: analytics.report ? 'refreshing' : 'loading', error: '' }
    emitAnalytics()
    analyticsInflight = (async () => {
      try {
        const res = await fetch(API_BASE + '/usage' + (force ? '?refresh=1' : ''), {
          credentials: 'same-origin',
          headers: { accept: 'application/json' },
        })
        if (!res.ok) throw new Error('HTTP ' + res.status)
        const data = await res.json()
        if (!data || data.ok === false) throw new Error((data && data.error) || '接口返回异常')
        analytics = { status: 'ready', report: data, error: '', fetchedAt: Date.now() }
      } catch (error) {
        analytics = {
          ...analytics,
          status: analytics.report ? 'ready' : 'error',
          error: String((error && error.message) || error),
        }
      } finally {
        analyticsInflight = null
        emitAnalytics()
      }
      return analyticsSnap
    })()
    return analyticsInflight
  }

  const ensureAnalytics = (maxAge) => {
    if (analyticsInflight) return
    const age = Date.now() - analytics.fetchedAt
    if (analytics.status === 'idle' || analytics.status === 'error' || age > maxAge) loadAnalytics(false)
  }

  /* ── 配额数据源：ctx.remote.account.getBalance（DeepSeek 账号余额） ─ */

  const loadQuotaMeta = () => {
    try {
      const raw = JSON.parse(globalThis.localStorage?.getItem(QUOTA_META_KEY) || '{}')
      return raw && typeof raw === 'object' ? raw : {}
    } catch {
      return {}
    }
  }
  let quotaMeta = loadQuotaMeta()
  const saveQuotaMeta = () => {
    try {
      globalThis.localStorage?.setItem(QUOTA_META_KEY, JSON.stringify(quotaMeta))
    } catch { /* ignore */ }
  }

  let balance = { status: 'idle', wallets: [], bonus: [], at: 0, error: '', peaks: quotaMeta.peaks || {} }
  let balanceSnap = { ...balance }
  const balanceListeners = new Set()
  let balanceInflight = null

  const emitBalance = () => {
    balanceSnap = { ...balance }
    for (const l of balanceListeners) {
      try { l() } catch { /* ignore */ }
    }
  }

  const refreshBalance = () => {
    if (balanceInflight) return balanceInflight
    // 注意：ctx.remote 是 Cordis 的子服务命名空间，访问 remote.account 需要 inject 声明 'remote.account'，
    // 否则会抛 "cannot get property remote.account without inject"；这里同时包一层 try/catch 做降级。
    let account = null
    try {
      const remote = safeGet('remote')
      account = remote && remote.account && typeof remote.account.getBalance === 'function' ? remote.account : null
    } catch {
      account = null
    }
    if (!account) {
      balance = { ...balance, status: 'unavailable', error: '账号服务不可用' }
      emitBalance()
      return Promise.resolve(balanceSnap)
    }
    balance = { ...balance, status: 'loading', error: '' }
    emitBalance()
    balanceInflight = (async () => {
      try {
        const locale = (typeof navigator !== 'undefined' && navigator.language) || 'zh-CN'
        let meta = { version: '0.0.0', locale, timezoneOffsetSeconds: -new Date().getTimezoneOffset() * 60 }
        try {
          const accountUi = safeGet('accountUi')
          if (accountUi && typeof accountUi.clientMetadata === 'function') {
            const m = accountUi.clientMetadata(locale)
            if (m && typeof m === 'object') meta = { ...meta, ...m }
          }
        } catch { /* 使用默认元信息 */ }
        const raw = await account.getBalance(meta)
        // remote 方法返回 Result 包装 { ok, value }（与官方 settings-account 的 result.value 用法一致）
        let res = raw
        if (raw && typeof raw === 'object' && typeof raw.ok === 'boolean') {
          res = raw.ok ? raw.value : { status: 'failed' }
        }
        if (res === null || res === undefined) {
          balance = { ...balance, status: 'signed-out', wallets: [], bonus: [], error: '' }
        } else if (res.status === 'ready') {
          const wallets = Array.isArray(res.value) ? res.value : []
          const bonus = Array.isArray(res.bonusWallets) ? res.bonusWallets : []
          const peaks = { ...(quotaMeta.peaks || {}) }
          for (const w of wallets) {
            const cur = w.currency || 'CNY'
            const v = Number(w.balance) || 0
            if (!(peaks[cur] >= v)) peaks[cur] = v
          }
          quotaMeta = { ...quotaMeta, peaks }
          saveQuotaMeta()
          balance = { ...balance, status: 'ready', wallets, bonus, at: Date.now(), error: '', peaks }
        } else {
          balance = { ...balance, status: 'failed', error: String((res && (res.reason || res.error)) || '余额查询失败'), at: Date.now() }
        }
      } catch (error) {
        balance = { ...balance, status: 'failed', error: String((error && error.message) || error) }
      } finally {
        balanceInflight = null
        emitBalance()
      }
      return balanceSnap
    })()
    return balanceInflight
  }

  const ensureBalance = (maxAge) => {
    if (balanceInflight) return
    const age = Date.now() - balance.at
    if (balance.status === 'idle' || (balance.status !== 'unavailable' && age > maxAge)) refreshBalance()
  }

  /* ── 按消耗自动刷新（设置项 quotaAuto 开启时轮询本机用量 + 余额） ── */
  let quotaTimer = null
  const syncQuotaAuto = () => {
    const on = !!state.quotaCard && !!state.quotaAuto
    if (on && !quotaTimer) {
      quotaTimer = setInterval(() => {
        refreshBalance()
        loadAnalytics(true)
      }, 60000)
    } else if (!on && quotaTimer) {
      clearInterval(quotaTimer)
      quotaTimer = null
    }
  }

  const commit = () => {
    state = normalizeState(state)
    saveState(state)
    applySkin()
    syncQuotaAuto()
  }

  // 1) 注入样式表（面板 + 配额卡片 + 统计页 + 排版 + 打磨），随插件生命周期移除
  ctx.effect(() => {
    if (typeof document === 'undefined') return
    let style = document.getElementById(STYLE_ID)
    if (!style) {
      style = document.createElement('style')
      style.id = STYLE_ID
      document.head.append(style)
    }
    style.textContent = PATCH_CSS
    return () => {
      style.remove()
    }
  }, 'chuanban-theme: patch stylesheet')

  // 2) 注册 8 套皮肤（ctx.theme.register 返回 disposer）
  ctx.effect(() => {
    const disposers = []
    let disposed = false
    const register = (t) => theme.register({
      id: t.id,
      colorScheme: t.colorScheme,
      tokens: t.tokens,
    })
    for (const t of THEMES) {
      try {
        disposers.push(register(t))
      } catch (error) {
        // 热重载时上一实例的 effect 清理可能晚于本实例注册：稍后重试一次，避免皮肤丢失
        let retried = null
        const timer = setTimeout(() => {
          if (disposed) return
          try {
            retried = register(t)
          } catch (error2) {
            console.warn('[chuanban-theme] 跳过已存在的主题 ' + t.id, error2)
          }
        }, 120)
        disposers.push(() => {
          clearTimeout(timer)
          if (retried) {
            try { retried() } catch { /* 已释放 */ }
          }
        })
      }
    }
    return () => {
      disposed = true
      for (const dispose of disposers.reverse()) {
        try {
          dispose()
        } catch {
          /* 已释放 */
        }
      }
    }
  }, 'chuanban-theme: register skins')

  // 3) 主题变化（含原生 Appearance 行切换、系统配色变化、面板切换、Host 设置回灌）→ 同步 DOM 与面板状态
  ctx.on('theme/change', () => {
    emit()
    syncDom()
    if (!callingSetTheme) {
      const wanted = desiredPreference(resolveTargetId())
      if (theme.getTheme().preference !== wanted) queueReassert()
    }
  })

  // 4) 跟随系统：OS 浅/深切换时重选槽位皮肤（dsh 自己的 system 监听只在内置偏好 system 时生效）
  ctx.effect(() => {
    if (!media) return
    const onChange = () => {
      if (state.auto) applySkin()
      else emit()
    }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, 'chuanban-theme: prefers-color-scheme listener')

  // 5) 首次应用（等所有皮肤注册完再 setTheme）
  emit()
  applySkin()
  syncQuotaAuto()

  // 6) 插件卸载时：若当前仍是我们注册的皮肤，恢复到进入前的内置偏好，避免指针悬空
  ctx.effect(() => () => {
    if (quotaTimer) {
      clearInterval(quotaTimer)
      quotaTimer = null
    }
    try {
      if (isOurId(theme.getTheme().preference)) theme.setTheme(initialPreference)
    } catch {
      /* ui-theme 可能已先一步卸载 */
    }
    body.removeAttribute(ATTR_SKIN)
    body.removeAttribute(ATTR_TYPO)
    body.removeAttribute(ATTR_POLISH)
  }, 'chuanban-theme: restore on dispose')

  // 7) 设置 → 通用 → 皮肤主题 面板
  const openStatsPanel = () => {
    try {
      const layout = safeGet('layout')
      if (layout && typeof layout.selectPanel === 'function') {
        layout.selectPanel(PANEL_ID)
        // 入口按钮位于设置弹窗内：切完主面板后发送 Esc 关掉弹窗（Radix Dialog 监听 keydown Escape）
        if (typeof document !== 'undefined' && document.querySelector('.cb-chip')) {
          const target = document.activeElement || document.body
          target.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', keyCode: 27, which: 27, bubbles: true, cancelable: true }))
        }
        return
      }
      console.warn('[chuanban-theme] layout.selectPanel 不可用')
    } catch (error) {
      console.warn('[chuanban-theme] 无法打开 Token 统计面板', error)
    }
  }
  void openStatsPanel

  const face = {
    react: React,
    subscribe: (listener) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    getSnapshot: () => view,
    select: (id) => {
      const t = byId.get(id)
      if (!t) return
      if (state.auto) {
        // 点选任意皮肤都立即生效：写入对应槽位；若与当前系统深浅不一致，则退出跟随系统以便直接预览
        if (t.colorScheme === 'light') state = { ...state, light: id }
        else state = { ...state, dark: id }
        state = { ...state, active: id }
        if (resolveTargetId() !== id) state = { ...state, auto: false }
      } else {
        state = { ...state, active: id }
      }
      commit()
    },
    setAuto: (auto) => {
      const resolved = resolveTargetId()
      state = { ...state, auto: !!auto, active: resolved }
      commit()
    },
    setTypography: (value) => {
      state = { ...state, typography: !!value }
      commit()
    },
    setPolish: (value) => {
      state = { ...state, polish: !!value }
      commit()
    },
    setQuota: (patch) => {
      state = { ...state, ...(patch && typeof patch === 'object' ? patch : {}) }
      commit()
    },
    openStats: () => openStatsPanel(),
    reset: () => {
      // 还原 dsh 原生主题：固定为内置偏好（不再跟随系统/皮肤）
      state = { ...state, auto: false, active: null }
      saveState(state)
      applySkin()
    },
  }

  ctx.slots.inject(SLOT_NAME, () =>
    ctx.slots.register(
      {
        name: SLOT_NAME,
        id: SLOT_ID,
        order: 12,
        inject: () => face,
      },
      ChuanbanPanel,
    ),
  )

  // 8) 左下角「配额卡片」（sidebar.footer.action，位于账号/设置区上方）
  const quotaFace = {
    react: React,
    theme: { subscribe: (l) => { listeners.add(l); return () => listeners.delete(l) }, getSnapshot: () => view },
    analytics: { subscribe: (l) => { analyticsListeners.add(l); return () => analyticsListeners.delete(l) }, getSnapshot: () => analyticsSnap },
    balance: { subscribe: (l) => { balanceListeners.add(l); return () => balanceListeners.delete(l) }, getSnapshot: () => balanceSnap },
    onMount: () => {
      ensureAnalytics(30000)
      ensureBalance(30000)
    },
    onUnmount: () => {},
    onVisible: () => {
      ensureAnalytics(20000)
      ensureBalance(20000)
    },
    onHoverRefresh: () => {
      if (Date.now() - analytics.fetchedAt > 20000) loadAnalytics(false)
      if (Date.now() - balance.at > 20000) refreshBalance()
    },
    onRefresh: () => {
      loadAnalytics(true)
      refreshBalance()
    },
    openStats: () => openStatsPanel(),
  }

  ctx.slots.inject('sidebar.footer.action', () =>
    ctx.slots.register(
      {
        name: 'sidebar.footer.action',
        id: 'chuanban-quota',
        order: 30,
        inject: () => quotaFace,
      },
      QuotaCard,
    ),
  )

  // 9) 侧栏「Token 统计」入口 + 整页视图
  const statsFace = {
    react: React,
    analytics: { subscribe: (l) => { analyticsListeners.add(l); return () => analyticsListeners.delete(l) }, getSnapshot: () => analyticsSnap },
    onMount: () => {
      ensureAnalytics(5000)
    },
    refresh: () => loadAnalytics(true),
    openSession: (id) => {
      try {
        const ws = safeGet('uiWorkspace')
        if (ws && typeof ws.openSession === 'function') {
          ws.openSession(id)
          return
        }
        console.warn('[chuanban-theme] uiWorkspace.openSession 不可用')
      } catch (error) {
        console.warn('[chuanban-theme] 无法打开会话 ' + id, error)
      }
    },
  }

  ctx.slots.inject('sidebar.panellist', () =>
    ctx.slots.register(
      {
        name: 'sidebar.panellist',
        id: PANEL_ID,
        order: 30,
        label: () => 'Token 统计',
      },
      StatsIcon,
    ),
  )

  ctx.slots.inject('main', () =>
    ctx.slots.register(
      {
        name: 'main',
        key: PANEL_ID,
        inject: () => statsFace,
      },
      ChuanbanStatsPage,
    ),
  )
}

exports.NAME = 'chuanban-theme-patch'
exports.PANEL_ID = PANEL_ID
exports.THEMES = THEMES
exports.apply = apply
// layout：打开/切换「Token 统计」整页面板；remote + remote.account：读取 DeepSeek 账号余额作为配额
exports.inject = ['theme', 'slots', 'layout', 'remote', 'remote.account']
return module.exports}})
