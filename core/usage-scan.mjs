/**
 * 川版 · Token 统计 —— 本机 dsh 会话日志只读扫描器（Node 侧）
 *
 * 数据来源：$DSH_HOME/sessions/<工作区>/<会话>/session[.vN].jsonl.zstd
 * （每个会话目录取版本号最高的一份；事件是 JSON Lines，zstd 压缩。）
 *
 * 只做三件事：
 *   1. 逐行轻量提取 assistant/message 的 usage、模型来源、标题、会话元信息；
 *   2. 按文件 size+mtime 做内存 / 磁盘缓存，未改动的会话不重复解压；
 *   3. 聚合成「窗口（5h/7d）+ 四个时间范围」的报表，供前端「Token 统计」页与配额卡片直接使用。
 *
 * 不写任何会话文件、不读凭据、不发起网络请求。
 */
import { readdirSync, statSync, readFileSync, writeFileSync, renameSync, existsSync } from 'node:fs'
import { join, basename } from 'node:path'
import * as nodeZlib from 'node:zlib'

const CACHE_VERSION = 3
const HOUR = 3600_000
const DAY = 24 * HOUR
const RANGES = [
  { key: '7d', days: 7 },
  { key: '30d', days: 30 },
  { key: '90d', days: 90 },
  { key: 'all', days: null },
]

function pad2(n) {
  return String(n).padStart(2, '0')
}

/** 本地时区 YYYY-MM-DD */
export function ymd(t) {
  const d = new Date(t)
  return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate())
}

function startOfDay(t) {
  const d = new Date(t)
  d.setHours(0, 0, 0, 0)
  return d.getTime()
}

function addDays(dayStart, n) {
  const d = new Date(dayStart)
  d.setDate(d.getDate() + n)
  d.setHours(0, 0, 0, 0)
  return d.getTime()
}

function decodeZstd(buf) {
  // 测试环境（bun）优先用 Bun 自带实现；真实宿主（Electron Node 24）走 node:zlib
  if (typeof globalThis.Bun?.zstdDecompressSync === 'function') {
    return globalThis.Bun.zstdDecompressSync(buf)
  }
  if (typeof nodeZlib.zstdDecompressSync === 'function') {
    return nodeZlib.zstdDecompressSync(buf)
  }
  throw new Error('当前 Node 运行时不支持 zstd 解压')
}

function emptyTotals() {
  return { input: 0, output: 0, cacheRead: 0, cacheWrite: 0, total: 0, messages: 0, cacheHitRate: 0 }
}

function addPoint(bucket, p) {
  bucket.input += p.i
  bucket.output += p.o
  bucket.cacheRead += p.cr
  bucket.cacheWrite += p.cw
  bucket.total += p.i + p.o + p.cr + p.cw
  bucket.messages += 1
}

function finishTotals(bucket) {
  const promptSide = bucket.input + bucket.cacheRead + bucket.cacheWrite
  bucket.cacheHitRate = promptSide > 0 ? bucket.cacheRead / promptSide : 0
  return bucket
}

function addTotals(target, src) {
  target.input += src.input
  target.output += src.output
  target.cacheRead += src.cacheRead
  target.cacheWrite += src.cacheWrite
  target.total += src.total
  target.messages += src.messages
  return target
}

const RE_USAGE = /"usage":(\{[^{}]*\})/
const RE_SOURCE = /"source":\{"kind":"model","provider":"([^"]*)","model":"([^"]*)"/
const RE_HEADER_MODEL = /"config":\{"provider":"([^"]+)","model":"([^"]+)"/
const RE_TITLE = /"title":"((?:[^"\\]|\\.)*)"/

/**
 * 解析单个会话的 JSONL 文本。
 * @param {string} text - 解压后的完整文本。
 * @returns {{meta: object, title: string, points: Array<object>, lastActivity: number}}
 */
export function parseSessionText(text) {
  const meta = { id: '', cwd: '', createdAt: 0, delegationDepth: 0, parentSession: '', origin: '', agentPreset: '' }
  let title = ''
  let lastProvider = ''
  let lastModel = ''
  let lastActivity = 0
  const points = []
  const slot = new Map()
  const lines = text.split('\n')
  for (let n = 0; n < lines.length; n++) {
    const line = lines[n]
    if (line.length < 14) continue
    if (line.charCodeAt(0) !== 123) continue // '{'
    const tm = /^\{"type":"([^"]+)"/.exec(line)
    if (!tm) continue
    const type = tm[1]
    if (type === 'session') {
      try {
        const o = JSON.parse(line)
        if (o.id) meta.id = o.id
        if (o.cwd) meta.cwd = o.cwd
        if (o.createdAt) meta.createdAt = o.createdAt
        if (o.delegationDepth) meta.delegationDepth = o.delegationDepth
        if (o.parentSession) meta.parentSession = o.parentSession
        if (o.origin) meta.origin = typeof o.origin === 'string' ? o.origin : (o.origin.kind || '')
        if (o.agentPreset) meta.agentPreset = o.agentPreset
      } catch { /* 损坏的首行忽略 */ }
      continue
    }
    if (type === 'session/title') {
      const m = RE_TITLE.exec(line)
      if (m) {
        try { title = JSON.parse('"' + m[1] + '"') } catch { title = m[1] }
      }
      continue
    }
    if (type === 'model/selection') {
      try {
        const o = JSON.parse(line)
        if (o.data?.provider) lastProvider = o.data.provider
        if (o.data?.model) lastModel = o.data.model
      } catch { /* ignore */ }
      continue
    }
    if (type === 'request/header') {
      const m = RE_HEADER_MODEL.exec(line)
      if (m) { lastProvider = m[1]; lastModel = m[2] }
      const t = /^\{"type":"request\/header","seq":\d+,"time":(\d+)/.exec(line)
      if (t) lastActivity = Math.max(lastActivity, Number(t[1]))
      continue
    }
    if (type === 'turn/start' || type === 'turn/end' || type === 'user/message' || type === 'step/end') {
      const t = /^\{"type":"[^"]+","seq":\d+,"time":(\d+)/.exec(line)
      if (t) lastActivity = Math.max(lastActivity, Number(t[1]))
      continue
    }
    if (type !== 'assistant/message') continue
    const uM = RE_USAGE.exec(line)
    if (!uM) continue
    let usage
    try { usage = JSON.parse(uM[1]) } catch { continue }
    const head = line.slice(0, 600)
    const timeM = /^\{"type":"assistant\/message","seq":\d+,"time":(\d+)/.exec(head)
    const t = timeM ? Number(timeM[1]) : 0
    const dm = /"data":\{"turn":(\d+),"step":(\d+),/.exec(head)
    const turn = dm ? Number(dm[1]) : -1
    const step = dm ? Number(dm[2]) : -1
    const sm = RE_SOURCE.exec(line)
    const provider = sm ? sm[1] : lastProvider
    const model = sm ? sm[2] : lastModel
    const pt = {
      t,
      ti: turn,
      s: step,
      i: Number(usage.inputTokens) || 0,
      o: Number(usage.outputTokens) || 0,
      cr: Number(usage.cacheReadTokens) || 0,
      cw: Number(usage.cacheWriteTokens) || 0,
      p: provider || '',
      m: model || '',
    }
    if (t > lastActivity) lastActivity = t
    // 同一 (turn, step) 换重试时后一条覆盖前一条（与 tokenUsage projection 一致）
    const key = turn + ':' + step
    if (slot.has(key)) {
      const idx = slot.get(key)
      if (points[idx].t <= t) points[idx] = pt
    } else {
      slot.set(key, points.length)
      points.push(pt)
    }
  }
  return { meta, title, points, lastActivity }
}

function pickSessionFile(dirName, file, sessionDir) {
  const m = /^session(?:\.v(\d+))?\.jsonl(\.zstd)?$/.exec(file)
  if (!m) return null
  const version = m[1] ? Number(m[1]) : 0
  const full = join(sessionDir, file)
  let st
  try { st = statSync(full) } catch { return null }
  return { path: full, version, size: st.size, mtimeMs: st.mtimeMs }
}

/** 列出所有会话目录里「版本最高」的那份会话日志。 */
export function listSessionFiles(sessionsRoot) {
  const out = []
  let workspaces
  try { workspaces = readdirSync(sessionsRoot) } catch { return out }
  for (const ws of workspaces) {
    const wsDir = join(sessionsRoot, ws)
    let st
    try { st = statSync(wsDir) } catch { continue }
    if (!st.isDirectory()) continue
    let sids
    try { sids = readdirSync(wsDir) } catch { continue }
    for (const sid of sids) {
      const sDir = join(wsDir, sid)
      let sst
      try { sst = statSync(sDir) } catch { continue }
      if (!sst.isDirectory()) continue
      let files
      try { files = readdirSync(sDir) } catch { continue }
      let best = null
      for (const f of files) {
        const cand = pickSessionFile(sid, f, sDir)
        if (!cand) continue
        if (best === null || cand.version > best.version || (cand.version === best.version && cand.size > best.size)) best = cand
      }
      if (best) out.push({ ...best, workspaceSlug: ws, sessionDirName: sid })
    }
  }
  return out
}

function loadCache(cacheFile) {
  try {
    if (!cacheFile || !existsSync(cacheFile)) return { version: CACHE_VERSION, files: {} }
    const raw = JSON.parse(readFileSync(cacheFile, 'utf8'))
    if (raw && raw.version === CACHE_VERSION && raw.files && typeof raw.files === 'object') return raw
  } catch { /* 损坏的缓存直接重建 */ }
  return { version: CACHE_VERSION, files: {} }
}

function saveCache(cacheFile, cache) {
  if (!cacheFile) return
  try {
    const tmp = cacheFile + '.tmp'
    writeFileSync(tmp, JSON.stringify(cache))
    renameSync(tmp, cacheFile)
  } catch { /* 缓存写失败不影响统计 */ }
}

const nextTick = () => new Promise((resolve) => setImmediate(resolve))

/**
 * 创建一个会话用量扫描器（带内存 + 磁盘缓存）。
 * @param {{ sessionsRoot: string, cacheFile?: string }} options
 */
export function createUsageScanner({ sessionsRoot, cacheFile }) {
  const cache = loadCache(cacheFile)
  let lastCacheWrite = 0
  let inflight = null
  let lastReport = null
  let lastScanAt = 0

  async function scanFiles() {
    const started = Date.now()
    const files = listSessionFiles(sessionsRoot)
    const nextFiles = {}
    let scanned = 0
    let cached = 0
    let readBytes = 0
    let decompressedBytes = 0
    const sessions = []
    for (const f of files) {
      const prev = cache.files[f.path]
      let summary
      if (prev && prev.size === f.size && prev.mtimeMs === f.mtimeMs && Array.isArray(prev.points)) {
        summary = prev
        cached++
      } else {
        try {
          const raw = readFileSync(f.path)
          readBytes += raw.length
          const text = f.path.endsWith('.zstd') ? new TextDecoder().decode(decodeZstd(raw)) : raw.toString('utf8')
          decompressedBytes += text.length
          const parsed = parseSessionText(text)
          summary = {
            path: f.path,
            size: f.size,
            mtimeMs: f.mtimeMs,
            version: f.version,
            workspaceSlug: f.workspaceSlug,
            sessionDirName: f.sessionDirName,
            ...parsed,
          }
        } catch (error) {
          // 读不了的单个会话跳过，不拖垮整次统计
          summary = {
            path: f.path, size: f.size, mtimeMs: f.mtimeMs, version: f.version,
            workspaceSlug: f.workspaceSlug, sessionDirName: f.sessionDirName,
            meta: { id: '', cwd: '', createdAt: 0, delegationDepth: 0, parentSession: '', origin: '', agentPreset: '' },
            title: '', points: [], lastActivity: 0, error: String(error && error.message || error),
          }
        }
        scanned++
        if (scanned % 4 === 0) await nextTick()
      }
      nextFiles[f.path] = summary
      sessions.push(summary)
    }
    cache.files = nextFiles
    cache.version = CACHE_VERSION
    const now = Date.now()
    if (scanned > 0 || !existsSync(cacheFile || '')) {
      if (now - lastCacheWrite > 5000 || scanned > 0) {
        saveCache(cacheFile, cache)
        lastCacheWrite = now
      }
    }
    lastScanAt = now
    return { sessions, scanned, cached, readBytes, decompressedBytes, ms: Date.now() - started }
  }

  function buildReport(scanMeta, now) {
    const sessions = scanMeta.sessions
    // 让 id 尽量唯一：优先 meta.id，其次目录名
    const rows = sessions.map((s) => ({
      ...s,
      id: (s.meta && s.meta.id) || s.sessionDirName || s.path,
      cwd: (s.meta && s.meta.cwd) || '',
      createdAt: (s.meta && s.meta.createdAt) || 0,
      depth: (s.meta && s.meta.delegationDepth) || 0,
      parentSession: (s.meta && s.meta.parentSession) || '',
      title: s.title || '',
    }))

    const windows = {
      h5: buildWindow(rows, now - 5 * HOUR, now, 5 * HOUR),
      d7: buildWindow(rows, now - 7 * DAY, now, 7 * DAY),
      today: buildWindow(rows, startOfDay(now), now + 1, 0),
    }

    const ranges = {}
    for (const r of RANGES) ranges[r.key] = buildRange(rows, r, now)

    const modelSet = new Set()
    for (const s of rows) for (const p of s.points) modelSet.add(p.p || '')
    return {
      generatedAt: now,
      today: ymd(now),
      timezoneOffsetMinutes: -new Date(now).getTimezoneOffset(),
      scan: {
        files: sessions.length,
        scanned: scanMeta.scanned,
        cached: scanMeta.cached,
        readKB: Math.round(scanMeta.readBytes / 1024),
        ms: scanMeta.ms,
      },
      windows,
      ranges,
    }
  }

  async function getReport({ force = false } = {}) {
    const now = Date.now()
    if (!force && lastReport && now - lastScanAt < 20_000) return lastReport
    if (inflight) return inflight
    inflight = (async () => {
      const scanMeta = await scanFiles()
      lastReport = buildReport(scanMeta, Date.now())
      return lastReport
    })()
    try {
      return await inflight
    } finally {
      inflight = null
    }
  }

  return { getReport, get lastReport() { return lastReport } }
}

function buildWindow(rows, since, until, span) {
  const totals = emptyTotals()
  let earliest = 0
  for (const s of rows) {
    for (const p of s.points) {
      if (p.t >= since && p.t < until) {
        addPoint(totals, p)
        if (earliest === 0 || p.t < earliest) earliest = p.t
      }
    }
  }
  finishTotals(totals)
  return {
    ...totals,
    since,
    resetAt: span > 0 && earliest > 0 ? earliest + span : 0,
  }
}

function workspaceName(cwd) {
  if (!cwd) return '(未知工作区)'
  const cleaned = cwd.replace(/[\\/]+$/, '')
  const name = basename(cleaned)
  return name || cleaned
}

function buildRange(rows, range, now) {
  const todayStart = startOfDay(now)
  let start
  let prevStart
  let prevEnd
  if (range.days === null) {
    start = 0
  } else {
    start = addDays(todayStart, -(range.days - 1))
    prevStart = addDays(start, -range.days)
    prevEnd = start
  }

  const totals = emptyTotals()
  const prevTotals = emptyTotals()
  const dayMap = new Map()
  const modelMap = new Map()
  const wsMap = new Map()
  const sessionRows = []

  const addToBucket = (map, key, init, p) => {
    let b = map.get(key)
    if (!b) { b = { ...init() }; map.set(key, b) }
    addPoint(b, p)
    return b
  }

  for (const s of rows) {
    let sTotals = null
    let sLast = 0
    const sModels = new Set()
    const sTurns = new Set()
    for (const p of s.points) {
      if (p.t < start || p.t > now + DAY) {
        // 之前时间段（用于环比）
        if (prevStart !== undefined && p.t >= prevStart && p.t < prevEnd) addPoint(prevTotals, p)
        continue
      }
      addPoint(totals, p)
      const day = ymd(p.t)
      addToBucket(dayMap, day, () => ({ date: day, input: 0, output: 0, cacheRead: 0, cacheWrite: 0, total: 0, messages: 0 }), p)
      addToBucket(modelMap, (p.p || 'unknown') + '/' + (p.m || 'unknown'), () => ({ key: (p.p || 'unknown') + '/' + (p.m || 'unknown'), provider: p.p || 'unknown', model: p.m || 'unknown', input: 0, output: 0, cacheRead: 0, cacheWrite: 0, total: 0, messages: 0, cacheHitRate: 0 }), p)
      addToBucket(wsMap, s.cwd || '', () => ({ path: s.cwd || '', name: workspaceName(s.cwd), input: 0, output: 0, cacheRead: 0, cacheWrite: 0, total: 0, messages: 0, cacheHitRate: 0, sessions: 0 }), p)
      if (!sTotals) sTotals = emptyTotals()
      addPoint(sTotals, p)
      if (p.t > sLast) sLast = p.t
      sModels.add((p.m || 'unknown'))
      if (p.ti >= 0) sTurns.add(p.ti)
    }
    if (sTotals) {
      finishTotals(sTotals)
      const w = wsMap.get(s.cwd || '')
      if (w) w.sessions += 1
      sessionRows.push({
        id: s.id,
        title: s.title,
        cwd: s.cwd,
        workspace: workspaceName(s.cwd),
        depth: s.depth,
        parentSession: s.parentSession,
        origin: s.meta?.origin || '',
        agentPreset: s.meta?.agentPreset || '',
        createdAt: s.createdAt,
        lastActive: sLast,
        models: [...sModels],
        turns: sTurns.size,
        ...sTotals,
      })
    }
  }
  finishTotals(totals)
  if (prevStart !== undefined) finishTotals(prevTotals)

  // 按天补齐（图表连续）
  const days = []
  if (range.days !== null) {
    for (let d = start; d <= todayStart; d = addDays(d, 1)) {
      const key = ymd(d)
      const b = dayMap.get(key)
      days.push(b ? { ...b, cacheHitRate: rate(b) } : { date: key, input: 0, output: 0, cacheRead: 0, cacheWrite: 0, total: 0, messages: 0, cacheHitRate: 0 })
    }
  } else {
    let first = todayStart
    for (const s of sessionRows) {
      if (s.createdAt && s.createdAt < first) first = startOfDay(s.createdAt)
    }
    // 最多画一年，避免异常时间戳拉出超大数组
    const earliestAllowed = addDays(todayStart, -364)
    if (first < earliestAllowed) first = earliestAllowed
    for (let d = first; d <= todayStart; d = addDays(d, 1)) {
      const key = ymd(d)
      const b = dayMap.get(key)
      if (b) days.push({ ...b, cacheHitRate: rate(b) })
    }
  }

  const models = [...modelMap.values()].map((m) => finishTotals(m)).sort((a, b) => b.total - a.total)
  const workspaces = [...wsMap.values()].map((w) => finishTotals(w)).sort((a, b) => b.total - a.total)
  sessionRows.sort((a, b) => b.total - a.total)

  const subagent = emptyTotals()
  const main = emptyTotals()
  for (const s of sessionRows) addTotals(s.depth > 0 ? subagent : main, s)
  finishTotals(subagent)
  finishTotals(main)

  return {
    key: range.key,
    days: range.days,
    start: range.days === null ? 0 : start,
    end: now,
    totals: { ...totals, sessions: sessionRows.length, turns: sessionRows.reduce((n, s) => n + s.turns, 0) },
    prevTotals: range.days === null ? null : { ...prevTotals, sessions: 0 },
    main: { ...main, sessions: sessionRows.filter((s) => !(s.depth > 0)).length },
    subagent: { ...subagent, sessions: sessionRows.filter((s) => s.depth > 0).length },
    days: days,
    models,
    workspaces,
    sessions: sessionRows,
  }
}

function rate(b) {
  const promptSide = b.input + b.cacheRead + b.cacheWrite
  return promptSide > 0 ? b.cacheRead / promptSide : 0
}