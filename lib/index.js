/**
 * 川版 · DeepSeek Harness 主题补丁 —— Host 半边（Node/ESM）
 *
 * 浏览器端的主体在 lib/client.js；这里做三件 Node 侧才方便做的事：
 *   1. 把用户配置 user/config.json 转成一段「仅首次」的 localStorage 种子脚本，
 *      通过 dsh 官方的 webserver/index-inject 钩子注入首页 HTML；
 *   2. 把同目录下的 custom.css / custom.js（可选）原样注入首页，
 *      复刻 Antigravity 版的自定义 CSS / 自定义 JS 模块；
 *   3. 注册只读接口 GET /chuanban-api/usage，扫描本机 dsh 会话日志聚合出
 *      Token 统计页与左下角配额卡片需要的数据（不修改任何会话文件）。
 * 文件缺失、JSON 损坏都不会抛错，只是安静地跳过。
 */
import { readFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createUsageScanner } from '../core/usage-scan.mjs'

export const name = 'chuanban-theme-patch-host'
export const inject = ['webServer']

/** 原项目 config.json 的旧预设名 → 本项目的皮肤 id，方便直接抄旧配置。 */
const LEGACY_LIGHT = {
  morandi: 'chuanban-morandi-light',
  absolutely: 'chuanban-absolutely-light',
  purewhite: 'chuanban-claude-purewhite-light',
  'claude-purewhite': 'chuanban-claude-purewhite-light',
  vintage: 'chuanban-vintage-deep-light',
  meadow: 'chuanban-meadow-light',
}
const LEGACY_DARK = {
  onyx: 'chuanban-onyx-slate-dark',
  'claude-warm': 'chuanban-claude-warm-dark',
  warm: 'chuanban-claude-warm-dark',
  'forest-night': 'chuanban-forest-night-dark',
  forest: 'chuanban-forest-night-dark',
}

const LIGHT_IDS = new Set(Object.values(LEGACY_LIGHT))
const DARK_IDS = new Set(Object.values(LEGACY_DARK))
const STORAGE_KEY = 'chuanban.dsh.theme.v1'
const DEFAULT_LIGHT = 'chuanban-morandi-light'
const DEFAULT_DARK = 'chuanban-onyx-slate-dark'

function readOptional(url) {
  try {
    return readFileSync(url, 'utf8')
  } catch {
    return ''
  }
}

function readConfig(url) {
  const raw = readOptional(url)
  if (raw.trim() === '') return null
  try {
    const json = JSON.parse(raw)
    return json !== null && typeof json === 'object' ? json : null
  } catch {
    return null
  }
}

/** 把 user/config.json（含旧版字段 preset / darkPreset / channel）归一化成客户端状态。 */
function configToState(cfg) {
  const pickLight = (v) => (typeof v === 'string' ? (LEGACY_LIGHT[v] ?? (LIGHT_IDS.has(v) ? v : undefined)) : undefined)
  const pickDark = (v) => (typeof v === 'string' ? (LEGACY_DARK[v] ?? (DARK_IDS.has(v) ? v : undefined)) : undefined)
  const light = pickLight(cfg.light) ?? pickLight(cfg.preset) ?? DEFAULT_LIGHT
  const dark = pickDark(cfg.dark) ?? pickDark(cfg.darkPreset) ?? DEFAULT_DARK
  let auto = cfg.auto
  if (typeof auto !== 'boolean') auto = cfg.channel === undefined || cfg.channel === 'auto'
  // active 可显式指定某套皮肤（浅/深均可）；缺省时取浅色槽位
  const active = pickLight(cfg.active) ?? pickDark(cfg.active) ?? light
  const quotaStyles = new Set(['bar', 'ring', 'minimal'])
  const quotaBudget = Number(cfg.quotaBudget)
  return {
    light,
    dark,
    auto,
    active,
    typography: cfg.typography !== false && cfg.serif !== false,
    polish: cfg.polish !== false,
    quotaCard: cfg.quotaCard !== false,
    quotaStyle: quotaStyles.has(cfg.quotaStyle) ? cfg.quotaStyle : 'bar',
    quotaWindows: cfg.quotaWindows !== false,
    quotaCountdown: cfg.quotaCountdown === true,
    quotaDim: cfg.quotaDim !== false,
    quotaAuto: cfg.quotaAuto === true,
    quotaBudget: Number.isFinite(quotaBudget) && quotaBudget > 0 ? quotaBudget : 0,
  }
}

function seedScript(cfg) {
  const state = configToState(cfg)
  const payload = JSON.stringify(JSON.stringify(state))
  return `/* chuanban-theme-patch: seed defaults from user/config.json (first run only) */\n`
    + `try{if(!localStorage.getItem(${JSON.stringify(STORAGE_KEY)}))localStorage.setItem(${JSON.stringify(STORAGE_KEY)},${payload})}catch{}`
}

/**
 * Host 插件入口。
 * @param {import('@deepseek-ai/cordis').Context} ctx Host 上下文。
 */
function jsonResponse(status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
    },
  })
}

export function apply(ctx) {
  const configUrl = new URL('../user/config.json', import.meta.url)
  const cssUrl = new URL('../custom.css', import.meta.url)
  const jsUrl = new URL('../custom.js', import.meta.url)

  ctx.on('webserver/index-inject', (table) => {
    if (!Array.isArray(table)) return

    const cfg = readConfig(configUrl)
    if (cfg !== null) table.push({ kind: 'script', placement: 'body', text: seedScript(cfg) })

    const customCss = readOptional(cssUrl)
    if (customCss.trim() !== '') table.push({ kind: 'style', text: `/* chuanban custom.css */\n${customCss}` })

    const customJs = readOptional(jsUrl)
    if (customJs.trim() !== '') table.push({ kind: 'script', placement: 'body', text: customJs })
  })

  // 本机 Token 用量只读接口：GET /chuanban-api/usage（?refresh=1 跳过 20 秒缓存强制重扫）
  const dshHome = process.env.DSH_HOME || join(homedir(), '.dsh')
  const sessionsRoot = join(dshHome, 'sessions')
  const cacheFile = fileURLToPath(new URL('../user/.usage-cache.json', import.meta.url))
  const scanner = createUsageScanner({ sessionsRoot, cacheFile })

  if (ctx.webServer && typeof ctx.webServer.register === 'function') {
    ctx.effect(() => ctx.webServer.register({
      kind: 'prefix',
      path: '/chuanban-api',
      resource: async (request) => {
        try {
          const url = new URL(request.url)
          if (url.pathname === '/chuanban-api/usage') {
            const report = await scanner.getReport({ force: url.searchParams.get('refresh') === '1' })
            return jsonResponse(200, { ok: true, home: sessionsRoot, ...report })
          }
          if (url.pathname === '/chuanban-api/ping') {
            return jsonResponse(200, { ok: true, name })
          }
          return jsonResponse(404, { ok: false, error: 'not found' })
        } catch (error) {
          return jsonResponse(500, { ok: false, error: String((error && error.stack) || error) })
        }
      },
    }))
  }
}

export const __test__ = { fileURLToPath, configToState, seedScript }