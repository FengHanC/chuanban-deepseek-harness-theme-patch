/**
 * 把川版皮肤种子映射为 DeepSeek Harness（dsh 0.3.x）的设计令牌。
 *
 * dsh 的主题令牌体系分三层：
 *   --dsw-static-* 原始色板  →  --dsw-alias-* 语义别名  →  组件 CSS
 *   （另有 --dsw-specific-* 与 --shiki-token-* 供局部区域/代码高亮使用）
 * 通过 ctx.theme.register() 注册的主题，其 tokens 会以行内 CSS 变量的形式
 * 写到 <body> 上，天然覆盖浅/深两套基础色板，因此这里输出的是完整的
 * “别名层覆盖表”。所有值都在构建期算好，运行时不依赖 color-mix()。
 */
import { alpha, css, flatten, luminance, mix, parseColor } from './color.mjs'

/** 构建单套皮肤的 dsh 令牌。 */
export function buildTokens(theme) {
  const s = theme.seeds
  const syn = theme.syntax
  const dark = theme.mode === 'dark'

  const bg = s.background
  const fg = s.foreground
  const primary = s.primary
  const pfg = s.primaryForeground
  const sidebar = s.sidebar
  const sidebarStrong = s.sidebarStrong
  const card = s.card
  const cardStrong = s.cardStrong
  const link = s.link
  const success = s.success
  const warning = s.warning
  const error = s.error

  // 边框种子可能是半透明色（如 #36312B3D），先叠到底色上得到实色基调。
  const borderTone = flatten(s.border, bg)

  const primaryHover = mix(primary, fg, 0.16)
  const primarySoft = mix(primary, bg, dark ? 0.22 : 0.12)
  const primaryHair = mix(primary, bg, dark ? 0.10 : 0.06)

  const fgSecondary = mix(fg, bg, 0.72)
  const fgTertiary = mix(fg, bg, 0.55)
  const fgCaption = mix(fg, bg, 0.42)
  const fgDimmed = mix(fg, bg, 0.28)

  const hoverTint = dark ? alpha('#ffffff', 0.07) : alpha(fg, 0.055)
  const activeTint = dark ? alpha('#ffffff', 0.11) : alpha(fg, 0.09)
  const hoverSolid = mix(fg, bg, dark ? 0.08 : 0.05)

  const codeBg = mix(fg, bg, dark ? 0.075 : 0.045)
  const codeBanner = mix(fg, bg, dark ? 0.045 : 0.028)

  const tooltipBg = dark ? mix(fg, bg, 0.16) : mix(fg, bg, 0.90)
  const tooltipLabel = dark ? fg : bg
  const hovercardLabel2 = mix(tooltipLabel, tooltipBg, 0.72)
  const hovercardLabel3 = mix(tooltipLabel, tooltipBg, 0.55)

  const menuSurface = dark ? mix(cardStrong, bg, 0.55) : mix(card, bg, 0.55)

  const tokens = {
    // ── 画布与层级 ────────────────────────────────────────────────
    '--dsw-alias-bg-base': css(bg),
    '--dsw-alias-bg-document-preview': css(sidebar),
    '--dsw-alias-bg-document-selection': alpha(primary, 0.32),
    '--dsw-alias-label-document-preview': css(fgSecondary),
    '--dsw-alias-bg-layer-1': css(card),
    '--dsw-alias-bg-layer-2': css(cardStrong),
    '--dsw-alias-bg-layer-3': css(cardStrong),
    '--dsw-alias-bg-overlay': css(sidebarStrong),
    '--dsw-alias-bg-module-platform': css(sidebarStrong),
    '--dsw-alias-bg-multi-select': css(sidebarStrong),
    '--dsw-alias-bg-skeleton': dark ? alpha('#ffffff', 0.07) : alpha(fg, 0.05),
    '--dsw-alias-bg-mask-1': dark ? 'rgba(0, 0, 0, 0.52)' : 'rgba(20, 16, 12, 0.28)',
    '--dsw-alias-bg-mask-2': dark ? 'rgba(0, 0, 0, 0.24)' : 'rgba(20, 16, 12, 0.12)',
    '--dsw-alias-bg-mask-3': 'rgba(0, 0, 0, 0.48)',
    '--dsw-alias-bg-mask-drop': dark ? alpha(sidebarStrong, 0.72) : alpha(cardStrong, 0.72),
    '--dsw-alias-bg-presentation-stage': css(sidebarStrong),

    // ── 边框 ─────────────────────────────────────────────────────
    '--dsw-alias-border-inverted2': 'rgba(0, 0, 0, 0)',
    '--dsw-alias-border-inverted': dark ? alpha('#ffffff', 0.06) : 'rgba(0, 0, 0, 0)',
    '--dsw-alias-border-l1': css(alpha(fg, dark ? 0.08 : 0.05)),
    '--dsw-alias-border-l2': css(alpha(parseColor(css(borderTone)), dark ? 0.14 : 0.12)),
    '--dsw-alias-border-l2-darkmode-thin': css(alpha(fg, dark ? 0.08 : 0.06)),
    '--dsw-alias-border-l3': css(alpha(fg, dark ? 0.17 : 0.15)),
    '--dsw-alias-border-l4': css(alpha(fg, dark ? 0.22 : 0.22)),
    '--dsw-alias-border-selected': css(primary),

    // ── 品牌与按钮 ────────────────────────────────────────────────
    '--dsw-alias-brand-primary': css(fg),
    '--dsw-alias-brand-primary-invert': css(bg),
    '--dsw-alias-brand-primary-new-colorprimary-new-color': css(primary),
    '--dsw-alias-brand-text': css(fg),
    '--dsw-alias-button-contrast-fill': css(fg),
    '--dsw-alias-button-elevated-fill': css(card),
    '--dsw-alias-button-floating-fill': css(card),
    '--dsw-alias-button-floating-hover': css(sidebar),
    '--dsw-alias-button-ghost-active-border': css(alpha(fg, 0.42)),
    '--dsw-alias-button-ghost-active-fill': css(primaryHair),
    '--dsw-alias-button-ghost-active-hover': css(primarySoft),
    '--dsw-alias-button-info-fill': css(primary),
    '--dsw-alias-button-info-hover': css(primaryHover),
    '--dsw-alias-button-primary-dimmed': css(primarySoft),
    '--dsw-alias-button-primary-fill': css(primary),
    '--dsw-alias-button-primary-hover': css(primaryHover),
    '--dsw-alias-appearance-selected-fill': css(primaryHair),
    '--dsw-alias-appearance-selected-border': css(primary),

    // ── 卡片 ─────────────────────────────────────────────────────
    '--dsw-alias-card-fill': css(card),
    '--dsw-alias-card-fill-hover': css(mix(card, fg, 0.035)),
    '--dsw-alias-card-tile-fill': alpha(cardStrong, dark ? 0.06 : 0.55),

    // ── 文本 ─────────────────────────────────────────────────────
    '--dsw-alias-label-primary': css(fg),
    '--dsw-alias-label-primary-bluish': css(dark ? fg : mix(primary, fg, 0.45)),
    '--dsw-alias-label-primary-dimmed': css(fg),
    '--dsw-alias-label-primary-foreground': css(pfg),
    '--dsw-alias-label-primary-inverted': css(bg),
    '--dsw-alias-label-secondary': css(fgSecondary),
    '--dsw-alias-label-tertiary': css(fgTertiary),
    '--dsw-alias-label-caption': css(fgCaption),
    '--dsw-alias-label-dimmed': css(fgDimmed),
    '--dsw-alias-label-on-color': css(pfg),
    '--dsw-alias-label-shimmer': alpha(fg, dark ? 0.42 : 0.28),
    '--dsw-alias-link': css(link),
    '--dsw-alias-menu-icon': css(fgSecondary),

    // ── 交互底色 ─────────────────────────────────────────────────
    '--dsw-alias-interactive-bg-hover': hoverTint,
    '--dsw-alias-interactive-bg-active': activeTint,
    '--dsw-alias-interactive-bg-hover-accent': alpha(primary, dark ? 0.22 : 0.16),
    '--dsw-alias-interactive-bg-hover-danger': alpha(error, 0.08),
    '--dsw-alias-interactive-bg-hover-solid': css(hoverSolid),

    // ── Markdown / 代码块 ─────────────────────────────────────────
    '--dsw-alias-markdown-citation': css(mix(fg, bg, 0.06)),
    '--dsw-alias-markdown-code-block': css(codeBg),
    '--dsw-alias-markdown-code-block-banner': css(codeBanner),
    '--dsw-alias-markdown-code-segment-selected': css(card),
    '--dsw-alias-markdown-code-segment-unselected': css(codeBg),
    '--dsw-alias-markdown-inline-code': css(codeBg),
    '--dsw-alias-markdown-placeholder': css(mix(fg, bg, 0.045)),
    '--dsw-alias-markdown-tag': css(mix(fg, bg, 0.08)),
    '--dsw-alias-turn-trigger-bg': css(codeBg),
    '--dsw-alias-turn-trigger-bg-hover': hoverTint,

    // ── 悬浮卡 / Toast / Tooltip ──────────────────────────────────
    '--dsw-alias-hovercard-bg': css(tooltipBg),
    '--dsw-alias-hovercard-label-primary': css(tooltipLabel),
    '--dsw-alias-hovercard-label-secondary': css(hovercardLabel2),
    '--dsw-alias-hovercard-label-tertiary': css(hovercardLabel3),
    '--dsw-alias-hovercard-state-done': css(dark ? syn.property : mix(link, '#ffffff', 0.35)),
    '--dsw-alias-hovercard-state-error': css(dark ? error : mix(error, '#ffffff', 0.25)),
    '--dsw-alias-toast-bg': css(tooltipBg),
    '--dsw-alias-toast-label': css(tooltipLabel),
    '--dsw-alias-toast-action': css(link),
    '--dsw-alias-tooltip-bg': css(tooltipBg),
    '--dsw-alias-tooltip-label': css(tooltipLabel),
    '--dsw-alias-tooltip-key-bg': css(mix(tooltipLabel, tooltipBg, 0.16)),

    // ── 滚动条 ───────────────────────────────────────────────────
    '--dsw-alias-scrollbar-bg-l1': css(mix(fg, bg, dark ? 0.20 : 0.13)),
    '--dsw-alias-scrollbar-bg-l2': css(mix(fg, bg, dark ? 0.20 : 0.13)),
    '--dsw-alias-scrollbar-hover-l1': css(mix(fg, bg, dark ? 0.34 : 0.24)),
    '--dsw-alias-scrollbar-hover-l2': css(mix(fg, bg, dark ? 0.34 : 0.24)),

    // ── 状态色 ───────────────────────────────────────────────────
    '--dsw-alias-state-business-primary': css(primary),
    '--dsw-alias-state-business-tertiary': css(primarySoft),
    '--dsw-alias-state-done-primary': css(syn.property),
    '--dsw-alias-state-error-primary': css(error),
    '--dsw-alias-state-error-secondary': css(mix(error, bg, 0.78)),
    '--dsw-alias-state-idle-primary': css(fgDimmed),
    '--dsw-alias-state-success-primary': css(success),
    '--dsw-alias-state-success-secondary': css(mix(success, bg, 0.78)),
    '--dsw-alias-state-success-tertiary': css(mix(success, bg, 0.14)),
    '--dsw-alias-state-warn-label': css(warning),
    '--dsw-alias-state-warn-primary': css(warning),
    '--dsw-alias-state-warn-secondary': css(mix(warning, bg, 0.78)),
    '--dsw-alias-state-warn-tertiary': css(mix(warning, bg, 0.14)),

    // ── 代码 Diff ────────────────────────────────────────────────
    '--dsw-alias-code-diff-added': alpha(success, 0.12),
    '--dsw-alias-code-diff-deleted': alpha(error, 0.12),
    '--dsw-alias-file-diff-added-bg': css(mix(success, bg, dark ? 0.20 : 0.14)),
    '--dsw-alias-file-diff-added-gutter': css(mix(success, bg, dark ? 0.12 : 0.08)),
    '--dsw-alias-file-diff-added-marker': css(success),
    '--dsw-alias-file-diff-deleted-bg': css(mix(error, bg, dark ? 0.20 : 0.12)),
    '--dsw-alias-file-diff-deleted-gutter': css(mix(error, bg, dark ? 0.12 : 0.07)),
    '--dsw-alias-file-diff-deleted-marker': css(error),

    // ── 开关 ─────────────────────────────────────────────────────
    '--dsw-alias-switch-thumb': css(dark ? fg : cardStrong),

    // ── 图表 / 轨迹 ──────────────────────────────────────────────
    '--dsw-alias-chart-messages': css(primary),
    '--dsw-alias-chart-system': css(fgTertiary),
    '--dsw-alias-chart-tools': css(syn.property),
    '--dsw-alias-trajectory-accent': css(primary),

    // ── 插画 ─────────────────────────────────────────────────────
    '--dsw-alias-illustration-background': css(sidebar),
    '--dsw-alias-illustration-backing': css(mix(fg, bg, 0.16)),
    '--dsw-alias-illustration-detail': css(mix(fg, bg, 0.30)),
    '--dsw-alias-illustration-inset': css(sidebarStrong),
    '--dsw-alias-illustration-shadow': css(sidebarStrong),
    '--dsw-alias-illustration-surface': css(sidebarStrong),

    // ── specific 区域 ────────────────────────────────────────────
    '--dsw-specific-bubble': css(dark ? mix(fg, bg, 0.08) : mix(primary, bg, 0.07)),
    '--dsw-specific-bubble-highlight': css(dark ? mix(primary, bg, 0.30) : mix(primary, bg, 0.20)),
    '--dsw-specific-file-upload-track': css(alpha(fg, 0.08)),
    '--dsw-specific-guide-hero': css(sidebarStrong),
    '--dsw-specific-input-major': css(card),
    '--dsw-specific-login-input': css(sidebar),
    '--dsw-specific-menu': alpha(menuSurface, dark ? 0.78 : 0.72),
    '--dsw-alias-menu-group-header-fill': alpha(sidebar, 0.94),
    '--dsw-specific-selector': css(sidebarStrong),
    '--dsw-specific-sidebar-fill': css(sidebar),
    '--dsw-specific-sidebar-nav-item-active': css(sidebarStrong),
    '--dsw-specific-sidebar-nav-item-active-accent': css(primarySoft),
    '--dsw-specific-sidebar-right-flash': css(dark ? mix(fg, bg, 0.78) : primary),
    '--dsw-specific-tip': css(sidebarStrong),

    // ── 补丁自用：皮肤柔光（细节打磨的顶部氛围光） ────────────────
    '--cb-glow': s.homeGlow,

    // ── Shiki 代码高亮（shiki.css 的 :root 变量被行内变量覆盖） ──
    '--shiki-token-comment': syn.comment,
    '--shiki-token-keyword': syn.keyword,
    '--shiki-token-string': syn.string,
    '--shiki-token-string-expression': syn.inserted,
    '--shiki-token-constant': syn.constant,
    '--shiki-token-function': syn.function,
    '--shiki-token-parameter': syn.variable,
    '--shiki-token-punctuation': syn.punctuation,
    '--shiki-token-link': syn.attrValue,
  }

  // 自检：任何未解析成字符串/NaN 的值都直接失败，避免把坏值写进主题注册表。
  for (const [k, v] of Object.entries(tokens)) {
    if (typeof v !== 'string' || v.includes('NaN') || v.includes('undefined')) {
      throw new Error(`主题 ${theme.id} 令牌 ${k} 生成失败: ${String(v)}`)
    }
  }
  return tokens
}

/** 设置页色卡预览用的少量色值。 */
export function buildPreview(theme) {
  const s = theme.seeds
  const on = luminance(s.primary) > 0.5 ? '#1a1a1a' : '#ffffff'
  return {
    bg: css(s.background),
    sidebar: css(s.sidebar),
    card: css(s.card),
    line: css(mix(s.foreground, s.background, 0.14)),
    fg: css(s.foreground),
    primary: css(s.primary),
    onPrimary: on,
    glow: s.homeGlow,
    link: css(s.link),
  }
}

/** 把主题种子展开为客户端可直接消费的完整定义。 */
export function expandTheme(theme) {
  return {
    id: theme.id,
    zhLabel: theme.zhLabel,
    enLabel: theme.enLabel,
    badge: theme.badge,
    order: theme.order,
    colorScheme: theme.mode,
    typography: theme.typography,
    preview: buildPreview(theme),
    tokens: buildTokens(theme),
    syntax: theme.syntax,
  }
}