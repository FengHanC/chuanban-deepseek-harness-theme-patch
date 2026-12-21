#!/usr/bin/env node
/**
 * 川版 · DeepSeek Harness 主题补丁 —— 安装 / 卸载 / 状态 / 诊断 CLI
 *
 * 零依赖，node ≥18 或 bun 均可运行（本机 node 不可用时请用 bun install.mjs …）。
 *
 * 安装做的事（全部可逆、不修改应用本体）：
 *   1. 把插件运行时文件复制到  <DSH_HOME>/chuanban-theme-patch/
 *   2. 在 <DSH_HOME>/profiles/<profile>/cordis.patch.yml 末尾追加一行 insert：
 *        id:   chuanban-theme-patch
 *        name: <运行时目录>/lib/index.js
 *      （dsh 的 profile 配置默认开启 HMR，保存后热生效；没有 HMR 时重启应用即可）
 *   3. 保留原 patch 文件备份为 cordis.patch.yml.chuanban.bak（仅首次）
 *
 * 用法：
 *   bun install.mjs install   [--profile desktop|web|all] [--light <id>] [--dark <id>]
 *                             [--no-auto] [--no-serif] [--no-polish] [--home <dir>] [--root <dir>]
 *   bun install.mjs uninstall [--profile desktop|web|all] [--keep-files] [--home <dir>] [--root <dir>]
 *   bun install.mjs status    [--home <dir>] [--root <dir>]
 *   bun install.mjs doctor    [--home <dir>] [--root <dir>]
 *   bun install.mjs themes
 */
import {
  cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync, copyFileSync,
} from 'node:fs'
import { homedir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const SOURCE_DIR = dirname(fileURLToPath(import.meta.url))
const ENTRY_ID = 'chuanban-theme-patch'
const PKG_NAME = 'chuanban-dsh-theme-patch'
const MARK_BEGIN = '# >>> chuanban-dsh-theme-patch >>>'
const MARK_END = '# <<< chuanban-dsh-theme-patch <<<'

// ── 参数解析 ─────────────────────────────────────────────────────────
function parseArgs(argv) {
  const args = [...argv]
  const command = args.shift() ?? 'status'
  const opts = { profile: 'all', flags: {}, errors: [] }
  while (args.length > 0) {
    const item = args.shift()
    if (!item.startsWith('--')) {
      opts.errors.push(`未知参数: ${item}`)
      continue
    }
    const [key, inline] = item.slice(2).split('=')
    const takesValue = ['profile', 'light', 'dark', 'home', 'root'].includes(key)
    if (takesValue) {
      const value = inline ?? args.shift()
      if (value === undefined) opts.errors.push(`--${key} 需要一个值`)
      else opts[key] = value
    } else {
      opts.flags[key] = inline === undefined ? true : inline !== 'false' && inline !== '0'
    }
  }
  return { command, opts }
}

const argv = process.argv.slice(2)
const { command, opts } = parseArgs(argv)

if (opts.errors.length > 0) {
  for (const e of opts.errors) console.error(`✗ ${e}`)
  process.exit(2)
}

const DSH_HOME = resolve(opts.home ?? process.env.DSH_HOME ?? join(homedir(), '.dsh'))
const RUNTIME_DIR = resolve(opts.root ?? join(DSH_HOME, 'chuanban-theme-patch'))
const PROFILES_ROOT = join(DSH_HOME, 'profiles')

const c = {
  bold: (s) => `\x1b[1m${s}\x1b[0m`,
  dim: (s) => `\x1b[2m${s}\x1b[0m`,
  green: (s) => `\x1b[32m${s}\x1b[0m`,
  yellow: (s) => `\x1b[33m${s}\x1b[0m`,
  red: (s) => `\x1b[31m${s}\x1b[0m`,
  cyan: (s) => `\x1b[36m${s}\x1b[0m`,
}

// ── 工具 ─────────────────────────────────────────────────────────────
function readThemes() {
  const candidates = [join(RUNTIME_DIR, 'core/themes.json'), join(SOURCE_DIR, 'core/themes.json')]
  for (const file of candidates) {
    if (existsSync(file)) {
      try {
        return JSON.parse(readFileSync(file, 'utf8'))
      } catch {
        /* 尝试下一个 */
      }
    }
  }
  return []
}

function listProfileDirs() {
  if (!existsSync(PROFILES_ROOT)) return []
  return readdirSync(PROFILES_ROOT, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .filter((name) => existsSync(join(PROFILES_ROOT, name, 'cordis.patch.yml')))
}

function targetProfiles(opts) {
  const all = listProfileDirs()
  if (opts.profile === 'all') return all
  const wanted = opts.profile.split(',').map((s) => s.trim()).filter(Boolean)
  return wanted.filter((p) => all.includes(p))
}

function patchFileOf(profile) {
  return join(PROFILES_ROOT, profile, 'cordis.patch.yml')
}

function toPosix(p) {
  return p.replace(/\\/g, '/')
}

function yamlSingleQuoted(s) {
  return `'${toPosix(s).replace(/'/g, "''")}'`
}

function buildBlock(entryPath) {
  return [
    '',
    `${MARK_BEGIN} · 川版八套肤色主题补丁（${PKG_NAME}）· 卸载：bun install.mjs uninstall`,
    '- insert:',
    `    - id: ${ENTRY_ID}`,
    `      name: ${yamlSingleQuoted(entryPath)}`,
    `${MARK_END}`,
    '',
  ].join('\n')
}

function removeManagedBlock(text) {
  // 1) 带标记的块（当前格式）
  const marked = new RegExp(`\\r?\\n?${escapeRe(MARK_BEGIN)}[^\\n]*\\n[\\s\\S]*?${escapeRe(MARK_END)}\\r?\\n?`, 'g')
  if (marked.test(text)) return { text: text.replace(marked, '\n').replace(/\n{3,}/g, '\n\n'), removed: 1 }
  // 2) 兼容：手工粘贴但仍是本补丁 entry id 的 insert 行
  const loose = /- insert:\n\s+- id: chuanban-theme-patch\n\s+name: [^\n]+\n?/g
  const count = (text.match(/id:\s*chuanban-theme-patch\b/g) ?? []).length
  if (count > 0) return { text: text.replace(loose, '').replace(/\n{3,}/g, '\n\n'), removed: count }
  return { text, removed: 0 }
}

function escapeRe(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function hasInstalledRow(text) {
  return new RegExp(`id:\\s*${ENTRY_ID}\\b`).test(text)
}

function readInstallState() {
  try {
    return JSON.parse(readFileSync(join(RUNTIME_DIR, 'install-state.json'), 'utf8'))
  } catch {
    return null
  }
}

function readConfigFile() {
  const file = join(RUNTIME_DIR, 'user/config.json')
  try {
    return JSON.parse(readFileSync(file, 'utf8'))
  } catch {
    return {}
  }
}

function writeConfigFile(cfg) {
  const file = join(RUNTIME_DIR, 'user/config.json')
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, JSON.stringify(cfg, null, 2) + '\n')
}

// ── 命令：install ────────────────────────────────────────────────────
function copyRuntime() {
  if (!existsSync(join(SOURCE_DIR, 'lib/client.js')) || !existsSync(join(SOURCE_DIR, 'lib/index.js'))) {
    throw new Error('源码目录缺少 lib/client.js 或 lib/index.js，请先在项目目录运行 bun build.mjs')
  }
  if (resolve(SOURCE_DIR) === resolve(RUNTIME_DIR)) return false
  mkdirSync(RUNTIME_DIR, { recursive: true })
  mkdirSync(join(RUNTIME_DIR, 'lib'), { recursive: true })
  mkdirSync(join(RUNTIME_DIR, 'core'), { recursive: true })
  mkdirSync(join(RUNTIME_DIR, 'user'), { recursive: true })

  for (const rel of ['package.json', 'README.md', 'LICENSE']) {
    if (existsSync(join(SOURCE_DIR, rel))) copyFileSync(join(SOURCE_DIR, rel), join(RUNTIME_DIR, rel))
  }
  for (const rel of ['lib/client.js', 'lib/index.js', 'core/themes.json', 'core/usage-scan.mjs', 'cordis.patch.yml']) {
    cpSync(join(SOURCE_DIR, rel), join(RUNTIME_DIR, rel))
  }
  // 用户可定制文件：运行时目录已存在则保留用户改动
  for (const rel of ['custom.css', 'custom.js']) {
    const dst = join(RUNTIME_DIR, rel)
    if (!existsSync(dst)) copyFileSync(join(SOURCE_DIR, rel), dst)
  }
  if (!existsSync(join(RUNTIME_DIR, 'user/config.json')) && existsSync(join(SOURCE_DIR, 'user/config.json'))) {
    copyFileSync(join(SOURCE_DIR, 'user/config.json'), join(RUNTIME_DIR, 'user/config.json'))
  }
  return true
}

function cmdInstall() {
  console.log(c.bold('\n川版 · DeepSeek Harness 主题补丁 — 安装'))
  console.log(`  DSH_HOME     ${DSH_HOME}`)
  console.log(`  运行时目录   ${RUNTIME_DIR}`)

  if (!existsSync(DSH_HOME)) {
    console.error(c.red(`✗ 没有找到 DeepSeek Harness 的数据目录：${DSH_HOME}`))
    console.error('  请确认已安装并至少启动过一次 DeepSeek Harness，或用 --home 指定 DSH_HOME。')
    process.exit(1)
  }

  const profiles = targetProfiles(opts)
  if (profiles.length === 0) {
    console.error(c.red(`✗ 在 ${PROFILES_ROOT} 下没有找到可用的 profile（含 cordis.patch.yml）`))
    console.error('  已启动过一次 DeepSeek Harness 桌面端或 `dsh web` 后再试。')
    process.exit(1)
  }

  copyRuntime()
  console.log(c.green(`✓ 运行时文件已就位（${RUNTIME_DIR}）`))

  // 更新初始配置（可选参数）
  const cfg = readConfigFile()
  let cfgChanged = false
  // 老版本安装过的 config.json 补齐配额卡片 / Token 统计的默认字段
  const cfgDefaults = {
    quotaCard: true,
    quotaStyle: 'bar',
    quotaWindows: true,
    quotaCountdown: false,
    quotaDim: true,
    quotaAuto: false,
    quotaBudget: 0,
  }
  for (const [k, v] of Object.entries(cfgDefaults)) {
    if (cfg[k] === undefined) { cfg[k] = v; cfgChanged = true }
  }
  if (opts.light !== undefined) { cfg.light = opts.light; cfg.preset = undefined; cfgChanged = true }
  if (opts.dark !== undefined) { cfg.dark = opts.dark; cfg.darkPreset = undefined; cfgChanged = true }
  if (opts.flags['no-auto']) { cfg.auto = false; cfgChanged = true }
  if (opts.flags['no-serif']) { cfg.typography = false; cfgChanged = true }
  if (opts.flags['no-polish']) { cfg.polish = false; cfgChanged = true }
  if (cfgChanged) {
    writeConfigFile(cfg)
    console.log(c.yellow('• 已写入 user/config.json（仅当 localStorage 尚无记录时作为初始种子生效）'))
    console.log(c.dim('  想让它立刻覆盖旧选择：在应用里按 Ctrl+Shift+I 清掉 localStorage 的 chuanban.dsh.theme.v1，或直接在设置页点选。'))
  }

  const entryPath = join(RUNTIME_DIR, 'lib', 'index.js')
  if (!existsSync(entryPath)) {
    console.error(c.red(`✗ 入口不存在：${entryPath}`))
    process.exit(1)
  }

  const state = readInstallState() ?? { version: 1, profiles: {}, installedAt: new Date().toISOString() }

  for (const profile of profiles) {
    const file = patchFileOf(profile)
    let text = readFileSync(file, 'utf8')
    const backup = `${file}.chuanban.bak`
    if (!existsSync(backup)) {
      copyFileSync(file, backup)
      console.log(c.dim(`  · 已备份 ${backup}`))
    }
    if (hasInstalledRow(text)) {
      // 幂等：替换成最新的绝对路径
      const cleaned = removeManagedBlock(text).text
      text = cleaned.replace(/\s*$/, '\n') + buildBlock(entryPath)
      writeFileSync(file, text)
      console.log(c.green(`✓ [${profile}] 已更新补丁行 → ${toPosix(entryPath)}`))
    } else {
      text = text.replace(/\s*$/, '\n') + buildBlock(entryPath)
      writeFileSync(file, text)
      console.log(c.green(`✓ [${profile}] 已写入补丁行 → ${toPosix(entryPath)}`))
    }
    state.profiles[profile] = { patchFile: file, entryPath, installedAt: new Date().toISOString() }
  }
  state.installedAt = new Date().toISOString()
  writeFileSync(join(RUNTIME_DIR, 'install-state.json'), JSON.stringify(state, null, 2) + '\n')

  console.log(c.bold('\n下一步'))
  console.log('  1. dsh 的 profile 配置默认开启 HMR：保存后桌面端 / Web 端会自动热加载本插件。')
  console.log('     若没有立刻生效，完全退出并重新打开 DeepSeek Harness。')
  console.log('  2. 打开 设置 → 通用（Settings → General），列表底部会出现「皮肤主题 Chuanban Themes」。')
  console.log(`  3. 当前初始皮肤：浅色 ${c.cyan(cfg.light ?? 'chuanban-morandi-light')} / 深色 ${c.cyan(cfg.dark ?? 'chuanban-onyx-slate-dark')}`)
  console.log(`  · 自定义 CSS/JS 模板：${join(RUNTIME_DIR, 'custom.css')} · custom.js`)
  console.log(`  · 卸载：bun install.mjs uninstall\n`)
}

// ── 命令：uninstall ──────────────────────────────────────────────────
function cmdUninstall() {
  console.log(c.bold('\n川版 · DeepSeek Harness 主题补丁 — 卸载'))
  const state = readInstallState()
  const profiles = opts.profile === 'all'
    ? [...new Set([...listProfileDirs(), ...Object.keys(state?.profiles ?? {})])]
    : opts.profile.split(',').map((s) => s.trim()).filter(Boolean)

  let removedTotal = 0
  for (const profile of profiles) {
    const file = patchFileOf(profile)
    if (!existsSync(file)) {
      console.log(c.dim(`  · [${profile}] 无 cordis.patch.yml，跳过`))
      continue
    }
    const before = readFileSync(file, 'utf8')
    const { text, removed } = removeManagedBlock(before)
    if (removed === 0) {
      console.log(c.dim(`  · [${profile}] 未发现补丁行，跳过`))
      continue
    }
    writeFileSync(file, text.replace(/\s*$/, '\n'))
    removedTotal += removed
    console.log(c.green(`✓ [${profile}] 已移除补丁行（${removed} 处）`))
  }

  if (!opts.flags['keep-files'] && existsSync(RUNTIME_DIR)) {
    if (resolve(RUNTIME_DIR) !== resolve(SOURCE_DIR)) {
      rmSync(RUNTIME_DIR, { recursive: true, force: true })
      console.log(c.green(`✓ 已删除运行时目录 ${RUNTIME_DIR}`))
    } else {
      console.log(c.dim('  · 当前就在运行时目录内运行，保留文件。'))
    }
  } else if (opts.flags['keep-files']) {
    console.log(c.dim(`  · 已保留运行时目录 ${RUNTIME_DIR}（--keep-files）`))
  }

  if (removedTotal === 0 && !existsSync(RUNTIME_DIR)) {
    console.log(c.yellow('没有发现已安装的补丁。'))
  } else {
    console.log('\n提示：dsh 的 HMR 会自动卸载插件并恢复进入前的原生主题；若界面仍停留在皮肤上，刷新或重启应用即可。\n')
  }
}

// ── 命令：status ─────────────────────────────────────────────────────
function cmdStatus() {
  console.log(c.bold('\n川版 · DeepSeek Harness 主题补丁 — 状态'))
  console.log(`  DSH_HOME     ${DSH_HOME}${existsSync(DSH_HOME) ? '' : c.red('  (不存在)')}`)
  const installedRuntime = existsSync(join(RUNTIME_DIR, 'lib/client.js'))
  console.log(`  运行时目录   ${RUNTIME_DIR} ${installedRuntime ? c.green('✓ 已安装') : c.yellow('— 未安装')}`)
  if (installedRuntime) {
    let version = '?'
    try { version = JSON.parse(readFileSync(join(RUNTIME_DIR, 'package.json'), 'utf8')).version } catch {}
    const st = statSync(join(RUNTIME_DIR, 'lib/client.js'))
    console.log(`  版本 / 构建  v${version} · client.js ${(st.size / 1024).toFixed(1)} KB · ${st.mtime.toISOString()}`)
    const cfg = readConfigFile()
    console.log(`  初始配置     light=${cfg.light ?? '(缺省)'} dark=${cfg.dark ?? '(缺省)'} auto=${cfg.auto ?? true} typography=${cfg.typography ?? true} polish=${cfg.polish ?? true}`)
  }
  const profiles = listProfileDirs()
  if (profiles.length === 0) console.log(c.yellow('  （没有任何 profile）'))
  for (const profile of profiles) {
    const file = patchFileOf(profile)
    const text = readFileSync(file, 'utf8')
    const installed = hasInstalledRow(text)
    const backup = existsSync(`${file}.chuanban.bak`)
    console.log(`  profile ${c.bold(profile.padEnd(8))} ${installed ? c.green('✓ 已写入补丁行') : c.yellow('— 未安装')}${backup ? c.dim('  (有备份)') : ''}`)
  }
  console.log('')
}

// ── 命令：doctor ─────────────────────────────────────────────────────
function cmdDoctor() {
  console.log(c.bold('\n川版 · DeepSeek Harness 主题补丁 — 自检'))
  const results = []
  const check = (ok, label, detail = '') => {
    results.push(ok)
    console.log(`  ${ok ? c.green('✓') : c.red('✗')} ${label}${detail ? c.dim('  ' + detail) : ''}`)
  }

  check(existsSync(join(SOURCE_DIR, 'core/theme-seeds.mjs')), '源码完整：core/theme-seeds.mjs')
  check(existsSync(join(SOURCE_DIR, 'core/usage-scan.mjs')), '源码完整：core/usage-scan.mjs（Token 统计扫描器）')
  check(existsSync(join(SOURCE_DIR, 'lib/client.js')), '已构建：lib/client.js')
  check(existsSync(join(SOURCE_DIR, 'lib/index.js')), 'Host 入口：lib/index.js')
  check(existsSync(join(RUNTIME_DIR, 'core/usage-scan.mjs')), '运行时已同步：core/usage-scan.mjs')
  check(existsSync(join(RUNTIME_DIR, 'lib/client.js')) && existsSync(join(RUNTIME_DIR, 'lib/index.js')), '运行时已同步：lib/client.js / lib/index.js')

  // 浏览器包基本体检
  try {
    const code = readFileSync(join(SOURCE_DIR, 'lib/client.js'), 'utf8')
    const pkgName = JSON.parse(readFileSync(join(SOURCE_DIR, 'package.json'), 'utf8')).name
    const hasEnvelope = code.startsWith('window.__ModuleLoader__.load({id:`' + pkgName + '`')
    check(hasEnvelope, 'client.js 外壳与包名一致', pkgName)
    check(code.includes('exports.apply=apply') || code.includes('exports.apply = apply'), 'client.js 导出 apply')
    check(/exports\.inject\s*=\s*\[\s*'theme'\s*,\s*'slots'/.test(code), 'client.js 注入 theme/slots（能力可用）')
    check(code.includes('remote.account') && code.includes("'layout'"), 'client.js 注入 layout 与 remote.account（Token 统计 / 配额余额）')
    check(code.includes('ctx.theme.register') || code.includes('theme.register('), 'client.js 调用 theme.register')
    check(code.includes('/chuanban-api/usage'), 'client.js 请求 /chuanban-api/usage 接口')
    check(code.includes('Token 统计') && code.includes('cb-quota'), 'client.js 含「配额卡片」与「Token 统计」界面')
    const hostCode = readFileSync(join(SOURCE_DIR, 'lib/index.js'), 'utf8')
    check(hostCode.includes('/chuanban-api/usage') && hostCode.includes('createUsageScanner'), 'Host 注册 /chuanban-api/usage 只读接口')
    const themes = readThemes()
    check(themes.length === 8, '主题数据：8 套皮肤', `实际 ${themes.length}`)
    for (const t of themes) {
      const bad = Object.entries(t.tokens).filter(([, v]) => typeof v !== 'string' || v.includes('NaN') || v.includes('undefined'))
      if (bad.length > 0) check(false, `皮肤 ${t.id} 令牌合法`, `${bad.length} 个坏值`)
    }
    const allOk = themes.every((t) => t.tokens['--dsw-alias-bg-base'] && t.tokens['--dsw-alias-label-primary'])
    check(allOk, '关键令牌齐全（bg-base / label-primary …）')
  } catch (error) {
    check(false, 'client.js 可读取', String(error))
  }

  // 安装面体检
  check(existsSync(DSH_HOME), 'DSH_HOME 存在', DSH_HOME)
  check(existsSync(join(DSH_HOME, 'sessions')), '会话日志目录存在（Token 统计数据源）', join(DSH_HOME, 'sessions'))
  const profiles = listProfileDirs()
  check(profiles.length > 0, '发现 profile', profiles.join(', ') || '无')
  for (const profile of profiles) {
    const file = patchFileOf(profile)
    const text = readFileSync(file, 'utf8')
    const count = (text.match(new RegExp(`id:\\s*${ENTRY_ID}\\b`, 'g')) ?? []).length
    if (count === 0) {
      check(true, `[${profile}] 尚未写入补丁行（未安装）`)
      continue
    }
    check(count === 1, `[${profile}] 补丁行唯一`, `${count} 处`)
    const m = new RegExp(`id:\\s*${ENTRY_ID}\\s*\\n\\s+name:\\s*'([^']+)'`).exec(text)
    if (m) {
      const entry = m[1].replace(/''/g, "'")
      check(existsSync(entry.startsWith('file:') ? fileURLToPath(entry) : entry), `[${profile}] 补丁行指向的入口存在`, entry)
    } else {
      check(false, `[${profile}] 能解析补丁行入口路径`)
    }
  }

  const failed = results.filter((x) => !x).length
  console.log(failed === 0 ? c.green('\n全部通过。\n') : c.red(`\n${failed} 项未通过，请按提示修复后重试。\n`))
  process.exit(failed === 0 ? 0 : 1)
}

// ── 命令：themes ─────────────────────────────────────────────────────
function cmdThemes() {
  const themes = readThemes()
  if (themes.length === 0) {
    console.error('未找到 core/themes.json，请先运行 bun build.mjs')
    process.exit(1)
  }
  console.log(c.bold('\n川版 × DeepSeek Harness 皮肤列表\n'))
  console.log('  id                                  徽章  模式   排版             中文名        English')
  console.log('  ' + '-'.repeat(104))
  for (const t of themes) {
    const typo = t.typography === 'editorial-serif' ? '衬线 editorial' : '无衬线 native'
    console.log(`  ${t.id.padEnd(36)} ${String(t.badge).padEnd(5)} ${t.colorScheme.padEnd(6)} ${typo.padEnd(16)} ${t.zhLabel.padEnd(12)} ${t.enLabel}`)
  }
  console.log('\n  示例：  bun install.mjs install --light chuanban-meadow-light --dark chuanban-forest-night-dark\n')
}

// ── 分发 ─────────────────────────────────────────────────────────────
try {
  switch (command) {
    case 'install': cmdInstall(); break
    case 'uninstall': cmdUninstall(); break
    case 'status': cmdStatus(); break
    case 'doctor': cmdDoctor(); break
    case 'themes': case 'list-themes': cmdThemes(); break
    case 'help': case '--help': case '-h':
      console.log(readFileSync(fileURLToPath(import.meta.url), 'utf8').split('*/')[0].replace(/^\/\*\*?/, '').split('\n').map((l) => l.replace(/^\s*\* ?/, '')).join('\n'))
      break
    default:
      console.error(`未知命令: ${command}（可用：install / uninstall / status / doctor / themes / help）`)
      process.exit(2)
  }
} catch (error) {
  console.error(c.red(`✗ 执行失败：${error?.message ?? error}`))
  process.exit(1)
}