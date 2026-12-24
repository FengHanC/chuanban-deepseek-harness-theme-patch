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

const THEMES = /*__THEMES__*/[]
const PATCH_CSS = /*__STYLE_CSS__*/''
// liquid-glass 零依赖 WebGL2 玻璃材质子集（MIT，随机构建内联；缺省失败时自动退回纯 CSS 外观）
const LIQUID_GLASS = /*__LIQUID_GLASS__*/null
const FULL_CSS = PATCH_CSS + (LIQUID_GLASS && typeof LIQUID_GLASS.GLASS_CSS === 'string' ? '\n' + LIQUID_GLASS.GLASS_CSS : '')
function hasLiquidGlass() {
  return !!(LIQUID_GLASS && typeof LIQUID_GLASS.GlassLayer === 'function')
}
function glassNode(on, key, props) {
  if (!on || !hasLiquidGlass()) return null
  const p = props && typeof props === 'object' ? props : {}
  return h(LIQUID_GLASS.GlassLayer, Object.assign({ key: 'cb-glass-' + key }, p))
}
function glassHostProps(on) {
  return on && hasLiquidGlass() ? { 'data-glass-host': '' } : null
}

/* ── 液态玻璃 sweep 页面转场辅助（从当前皮肤 accent 派生四段波形色） ── */
function parseCssColor(value) {
  const text = String(value || '').trim()
  if (!text) return null
  const hex = text.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i)
  if (hex) {
    let h = hex[1]
    if (h.length === 3) h = h.replace(/./g, '$&$&')
    const n = parseInt(h, 16)
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
  }
  const rgb = text.match(/^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/i)
  if (rgb) return [Number(rgb[1]), Number(rgb[2]), Number(rgb[3])]
  return null
}
function colorToHex(c) {
  return '#' + c.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('')
}
function rgbToHsl([r, g, b]) {
  r /= 255; g /= 255; b /= 255
  const max = Math.max(r, g, b), min = Math.min(r, g, b)
  const l = (max + min) / 2
  if (max === min) return [0, 0, l]
  const d = max - min
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
  let h
  if (max === r) h = ((g - b) / d + (g < b ? 6 : 0))
  else if (max === g) h = (b - r) / d + 2
  else h = (r - g) / d + 4
  return [h / 6, s, l]
}
function hslToHex(h, s, l) {
  s = Math.max(0, Math.min(1, s)); l = Math.max(0, Math.min(1, l))
  const hue = (p, q, t) => {
    if (t < 0) t += 1
    if (t > 1) t -= 1
    if (t < 1 / 6) return p + (q - p) * 6 * t
    if (t < 1 / 2) return q
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6
    return p
  }
  if (s === 0) return colorToHex([l * 255, l * 255, l * 255])
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s
  const p = 2 * l - q
  return colorToHex([hue(p, q, h + 1 / 3), hue(p, q, h), hue(p, q, h - 1 / 3)].map((v) => v * 255))
}
function sweepPalette() {
  let raw = ''
  try {
    const cs = getComputedStyle(document.body)
    raw = cs.getPropertyValue('--dsw-alias-state-business-primary') || cs.getPropertyValue('--dsw-alias-brand-primary') || cs.getPropertyValue('--dsw-alias-link')
  } catch {
    raw = ''
  }
  const base = parseCssColor(raw) || [65, 118, 230]
  const [h, s, l] = rgbToHsl(base)
  // 与上游示例 BLUE 相同的四段读法：deep → vivid → light → pale。
  // 保持色相不变，提高饱和度并拉大明度差，避免浅色主题下波浪被白底吞掉。
  return [
    hslToHex(h, s * 1.08 + 0.06, l * 0.56),
    hslToHex(h, s * 1.12 + 0.06, Math.min(0.58, Math.max(0.46, l))),
    hslToHex(h, s * 0.96, l + (0.94 - l) * 0.36),
    hslToHex(h, s * 0.82, l + (0.97 - l) * 0.68),
  ]
}
// 中心圆环在上游默认值里比边缘波浪柔和很多（strength/rimStrength 仅 0.6，aberration 为 0），
// 这里在保持约 1.6s 节奏的前提下把波峰、折射和高光边加强，保证浅色主题也能明显看到。
const SWEEP_WAVE = {
  anticipation: 0.15,
  travel: 2.1,
  rimFade: 1.75,
  hairlineLinger: 0.7,
  hairlineFade: 1.5,
  particleLife: 1.45,
  strength: 0.96,
  rimStrength: 0.95,
  aberration: 0.55,
  amplitude: 30,
  lensWidth: 150,
  swell: 22,
  blur: 16,
  rimWidth: 18,
  hairlineWidth: 2,
}
const SWEEP_MARK = '__chuanbanGlassSweep'

// 对齐上游 GlassCard 的默认材质参数（glass-card.tsx）：牛奶磨砂 + 径向弯折 + 高光边；
// 关闭 cursorLight / swell，避免引擎因鼠标移动或点击持续重绘（这是桌面端卡顿的主因）。
const GLASS_CARD_LAYER = {
  material: 'clear',
  surface: 'frosted',
  tint: 0.85,
  blur: 3,
  live: false,
  swell: false,
  look: { amount: 0.5, adaptive: true },
  optics: {
    bendMode: 'radial',
    borderColor: '#000000',
    borderAlpha: 0,
    borderWidth: 0.95,
    outlineColor: '#000000',
    outlineAlpha: 0,
    outlineWidth: 0.1,
    frostMix: 1,
    frostEdge: 1,
    saturation: 1.5,
    refraction: 1,
    bendDepth: 0.7,
    bendCurve: 12,
    dispersion: 0,
    magnify: 0,
    light: 0,
    cursorLight: false,
    shadow: 0,
    dark: {
      tintColor: '#282828',
      tint: 0.62,
      borderColor: '#ffffff',
      borderAlpha: 0.45,
      outlineColor: '#000000',
      outlineAlpha: 0.17,
    },
  },
}

const STORAGE_KEY = 'chuanban.dsh.theme.v1'
const QUOTA_META_KEY = 'chuanban.dsh.quota.v1'
const STYLE_ID = 'chuanban-dsh-theme-patch-style'
const ATTR_SKIN = 'data-chuanban-skin'
const ATTR_TYPO = 'data-chuanban-typo'
const ATTR_POLISH = 'data-chuanban-polish'
const ATTR_GLASS = 'data-chuanban-glass'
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
  glass: false,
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
    glass: src.glass === true,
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
  const glassOn = !!st.glass && !!view.activeSkinId && hasLiquidGlass()
  const glassKey = 'panel:' + (view.activeSkinId || '')
  const gHost = glassHostProps(glassOn)
  const gLayer = (opts) => glassNode(glassOn, glassKey, opts)
  const rootRef = React.useRef(null)

  // 液态玻璃开启时，把设置弹窗整体（role=dialog 的圆角外壳）变成半透明磨砂玻璃；
// 只改最外层弹窗，内部内容卡片保持透明/自然衔接，避免两层各自叠背景。
  React.useEffect(() => {
    if (!glassOn) return
    const root = rootRef.current
    if (!root) return
    let modal = root.closest ? root.closest('[role="dialog"], dialog') : null
    if (!modal) {
      let node = root.parentElement
      while (node && node !== document.body) {
        const cs = window.getComputedStyle(node)
        const radius = parseFloat(cs.borderRadius) || 0
        if (radius >= 20 && cs.backgroundColor && cs.backgroundColor !== 'rgba(0, 0, 0, 0)') {
          modal = node
          break
        }
        node = node.parentElement
      }
    }
    if (!modal) return
    modal.classList.add('cb-glass-modal')
    return () => modal.classList.remove('cb-glass-modal')
  }, [glassOn, view.activeSkinId])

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
    { ref: rootRef, className: 'cb-root', 'data-cb-panel': '' },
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
      { className: 'cb-capsule', role: 'group', 'aria-label': '川版皮肤主题', ...gHost },
      gLayer(GLASS_CARD_LAYER),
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
      toggle('glass', '液态玻璃 Glass', st.glass, () => props.setGlass(!st.glass)),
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
  const glassOn = !!st.glass && !!themeView.activeSkinId && hasLiquidGlass()
  const glassKey = 'quota:' + (themeView.activeSkinId || '')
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

  const vm = { st, now, loading, balance: bal, analytics: an, report, amount, currency, budget, ratio, remainPct, balanceText, w5, w7, today, total30, glassOn, glassKey }

  const cardNode = h(
    'div',
    {
      ...common,
      ...glassHostProps(glassOn),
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
    glassNode(glassOn, 'card-' + glassKey, GLASS_CARD_LAYER),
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
  const glassOn = !!props.glassOn && hasLiquidGlass()
  const glassKey = props.glassSkin || 'stats'
  return h(
    'div',
    { className: 'cb-stat-card', ...glassHostProps(glassOn) },
    glassNode(glassOn, 'stat-' + props.label + '-' + glassKey, GLASS_CARD_LAYER),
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
  const themeView = React.useSyncExternalStore(props.theme.subscribe, props.theme.getSnapshot)
  const glassOn = !!(themeView && themeView.state && themeView.state.glass) && !!themeView.activeSkinId && hasLiquidGlass()
  const glassSkin = (themeView && themeView.activeSkinId) || 'stats'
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
      glassOn,
      glassSkin,
    }),
    h(StatCard, {
      label: '输入 Token（提示侧）',
      display: fmtTokens(promptSide),
      value: promptSide,
      delta: h(Delta, { prev: prevPrompt, cur: promptSide }),
      sub: '未缓存 ' + fmtTokens(T.input) + ' · 缓存读 ' + fmtTokens(T.cacheRead) + (T.cacheWrite ? ' · 缓存写 ' + fmtTokens(T.cacheWrite) : ''),
      glassOn,
      glassSkin,
    }),
    h(StatCard, {
      label: '输出 Token',
      display: fmtTokens(T.output),
      value: T.output,
      delta: h(Delta, { prev: P.output, cur: T.output }),
      sub: '平均每轮 ' + fmtTokens(T.turns > 0 ? T.output / T.turns : 0),
      glassOn,
      glassSkin,
    }),
    h(StatCard, {
      label: '缓存命中率',
      display: pctText(T.cacheHitRate),
      value: T.cacheHitRate,
      delta: h(HitDelta, { prev: P.cacheHitRate || 0, cur: T.cacheHitRate || 0 }),
      sub: '缓存读 ' + fmtTokens(T.cacheRead) + ' / 提示侧 ' + fmtTokens(promptSide),
      glassOn,
      glassSkin,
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
  let applyRetryTimer = 0
  let applyRetryCount = 0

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
      if (state.glass) body.setAttribute(ATTR_GLASS, '1')
      else body.removeAttribute(ATTR_GLASS)
    } else {
      body.removeAttribute(ATTR_SKIN)
      body.removeAttribute(ATTR_TYPO)
      body.removeAttribute(ATTR_POLISH)
      body.removeAttribute(ATTR_GLASS)
    }
  }

  const applySkin = () => {
    const target = resolveTargetId()
    const wanted = desiredPreference(target)
    if (theme.getTheme().preference !== wanted) {
      callingSetTheme = true
      try {
        theme.setTheme(wanted)
        applyRetryCount = 0
      } catch (error) {
        console.warn('[chuanban-theme] 无法切换到主题 ' + wanted, error)
        // 热重载时旧实例的皮肤可能稍晚才注销，等 register 重试完成后再补一次，避免首屏停在原生主题
        if (applyRetryCount < 3 && !applyRetryTimer) {
          applyRetryCount += 1
          applyRetryTimer = setTimeout(() => {
            applyRetryTimer = 0
            applySkin()
          }, 180)
        }
      } finally {
        callingSetTheme = false
      }
    }
    emit()
    syncDom()
  }

  /* ── 液态玻璃开启时：主面板 / 会话切换走 sweep 全屏波浪转场 ─────────── */
  let sweepGestureEl = null
  let sweepGestureAt = 0
  const onSweepPointerDown = (event) => {
    sweepGestureEl = null
    if (!state.glass || !view?.activeSkinId) return
    if (event.pointerType === 'mouse' && event.button !== 0) return
    const target = event.target
    if (!(target instanceof Element)) return
    // 设置弹窗内的按钮（例如「打开 Token 统计」）不作为波形起点，改从画面中心展开
    if (target.closest('[role="dialog"], [aria-modal="true"]')) return
    sweepGestureEl = target.closest('button, a, [role="button"], [role="tab"], [role="menuitem"], [role="option"], .cb-quota') || target
    sweepGestureAt = performance.now()
  }
  const takeSweepTarget = () => {
    const el = sweepGestureEl
    sweepGestureEl = null
    if (!el || !el.isConnected || performance.now() - sweepGestureAt > 1500) return null
    const rect = el.getBoundingClientRect()
    if (rect.width < 2 || rect.height < 2) return null
    return el
  }
  const afterDomPaint = () => new Promise((resolve) => {
    if (typeof requestAnimationFrame !== 'function') {
      setTimeout(resolve, 0)
      return
    }
    requestAnimationFrame(() => requestAnimationFrame(resolve))
  })
  const playGlassSweep = (navigate) => {
    try {
      if (!state.glass || !view?.activeSkinId || typeof document === 'undefined') return navigate()
      if (!hasLiquidGlass() || typeof LIQUID_GLASS.sweepPage !== 'function') return navigate()
      if (typeof document.startViewTransition !== 'function' || document.hidden) return navigate()
      if (typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches) return navigate()
      if (document.documentElement.hasAttribute('data-sweep')) return navigate()
      const target = takeSweepTarget()
      let geometry = null
      if (target && typeof LIQUID_GLASS.sweepFrom === 'function') {
        try {
          geometry = LIQUID_GLASS.sweepFrom(target, 'center')
        } catch {
          geometry = null
        }
      }
      if (!geometry) {
        geometry = {
          at: { x: Math.round(innerWidth / 2), y: Math.round(innerHeight / 2) },
          from: 'center',
        }
      }
      let ran = false
      let result
      const change = () => {
        ran = true
        result = navigate()
        if (result && typeof result.then === 'function') return result.then(() => afterDomPaint())
        return afterDomPaint()
      }
      let played = false
      try {
        played = LIQUID_GLASS.sweepPage(Object.assign({}, geometry, {
          colors: sweepPalette(),
          work: Promise.resolve(),
          change,
          // 页面切换的节奏：中心圆环约 1.6s 扫过整屏（上游默认 4.2s 偏慢，不适合每次导航）
          tune: { wave: SWEEP_WAVE },
        }))
      } catch (error) {
        played = false
        console.warn('[chuanban-theme] sweep 播放失败，直接切换页面', error)
      }
      if (!played && !ran) return navigate()
      return result
    } catch (error) {
      console.warn('[chuanban-theme] sweep 不可用，直接切换页面', error)
      return navigate()
    }
  }
  // 打开 Glass 开关时立刻播一次不换页的预览波浪，方便确认转场效果已生效
  const playGlassPreview = () => {
    try {
      if (!state.glass || typeof document === 'undefined') return
      if (!hasLiquidGlass() || typeof LIQUID_GLASS.sweepPage !== 'function') return
      if (typeof document.startViewTransition !== 'function' || document.hidden) return
      if (typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches) return
      if (document.documentElement.hasAttribute('data-sweep')) return
      LIQUID_GLASS.sweepPage({
        at: { x: Math.round(innerWidth / 2), y: Math.round(innerHeight / 2) },
        from: 'center',
        colors: sweepPalette(),
        work: Promise.resolve(),
        change: () => {},
        tune: { wave: SWEEP_WAVE },
      })
    } catch (error) {
      console.warn('[chuanban-theme] sweep 预览播放失败', error)
    }
  }
  const installGlassSweep = () => {
    if (typeof document === 'undefined') return
    const layout = safeGet('layout')
    if (!layout || typeof layout.selectPanel !== 'function') return
    let rec = layout[SWEEP_MARK]
    if (!rec) {
      const orig = layout.selectPanel
      const stateRef = { handler: null }
      const wrapped = function (panelId) {
        const handler = stateRef.handler
        if (handler) return handler(() => orig.call(layout, panelId))
        return orig.call(layout, panelId)
      }
      try {
        layout.selectPanel = wrapped
        rec = { orig, wrapped, stateRef }
        Object.defineProperty(layout, SWEEP_MARK, { value: rec, configurable: true })
      } catch (error) {
        console.warn('[chuanban-theme] 无法安装 sweep 页面转场钩子', error)
        return
      }
    }
    const handler = (navigate) => playGlassSweep(navigate)
    rec.stateRef.handler = handler
    document.addEventListener('pointerdown', onSweepPointerDown, true)
    return () => {
      document.removeEventListener('pointerdown', onSweepPointerDown, true)
      if (rec.stateRef.handler === handler) rec.stateRef.handler = null
      sweepGestureEl = null
    }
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
    style.textContent = FULL_CSS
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

  // 5.5) 液态玻璃开启时：包装 layout.selectPanel（面板切换 / 打开会话 / 新建会话都会经过这里），
  //      先播放 sweep 全屏波浪，再在波浪后面把页面切过去；关闭玻璃或环境不支持时原样直接切换。
  ctx.effect(() => installGlassSweep(), 'chuanban-theme: glass sweep transitions')

  // 6) 插件卸载时：若当前仍是我们注册的皮肤，恢复到进入前的内置偏好，避免指针悬空
  ctx.effect(() => () => {
    if (quotaTimer) {
      clearInterval(quotaTimer)
      quotaTimer = null
    }
    if (applyRetryTimer) {
      clearTimeout(applyRetryTimer)
      applyRetryTimer = 0
    }
    try {
      if (isOurId(theme.getTheme().preference)) theme.setTheme(initialPreference)
    } catch {
      /* ui-theme 可能已先一步卸载 */
    }
    body.removeAttribute(ATTR_SKIN)
    body.removeAttribute(ATTR_TYPO)
    body.removeAttribute(ATTR_POLISH)
    body.removeAttribute(ATTR_GLASS)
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
    setGlass: (value) => {
      const was = state.glass
      state = { ...state, glass: !!value }
      commit()
      if (!was && state.glass) {
        // 等设置开关的 DOM 状态刷新后再起波，让用户立刻看到转场已开启
        setTimeout(playGlassPreview, 120)
      }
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
    theme: { subscribe: (l) => { listeners.add(l); return () => listeners.delete(l) }, getSnapshot: () => view },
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