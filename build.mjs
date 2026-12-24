#!/usr/bin/env node
/**
 * 构建脚本（零依赖，bun 或 node ≥18 均可运行）：
 *   1. core/theme-seeds.mjs + core/tokens.mjs  →  core/themes.json
 *   2. src/plugin.js + core/themes.json + src/plugin.css → lib/client.js
 *      （包进 dsh 浏览器模块加载器的 window.__ModuleLoader__.load 外壳）
 *
 * 用法：bun build.mjs     （或 node build.mjs）
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { THEME_SEEDS } from './core/theme-seeds.mjs'
import { expandTheme } from './core/tokens.mjs'

const ROOT = dirname(fileURLToPath(import.meta.url))
const PKG_NAME = 'chuanban-dsh-theme-patch'

function read(rel) {
  return readFileSync(join(ROOT, rel), 'utf8')
}

// ── 1. 主题数据 ──────────────────────────────────────────────────────
const themes = THEME_SEEDS.map(expandTheme).sort((a, b) => a.order - b.order)
if (themes.length !== 8) throw new Error(`期望 8 套皮肤，实际 ${themes.length}`)
for (const t of themes) {
  const count = Object.keys(t.tokens).length
  if (count < 80) throw new Error(`皮肤 ${t.id} 令牌数量异常：${count}`)
}
writeFileSync(join(ROOT, 'core/themes.json'), JSON.stringify(themes, null, 2) + '\n')

// ── 2. 客户端插件包 ──────────────────────────────────────────────────
const source = read('src/plugin.js')
const css = read('src/plugin.css')
if (!source.includes('/*__THEMES__*/[]')) throw new Error('src/plugin.js 缺少 THEMES 占位符')
if (!source.includes("/*__STYLE_CSS__*/''")) throw new Error('src/plugin.js 缺少 STYLE_CSS 占位符')
if (!source.includes('/*__LIQUID_GLASS__*/null')) throw new Error('src/plugin.js 缺少 LIQUID_GLASS 占位符')

// liquid-glass 核心引擎子集（MIT，源码见 src/vendor/liquid-glass/，由 scripts/build-vendor.mjs 生成）
const vendorBundle = read('src/vendor/liquid-glass.bundle.js')
if (!vendorBundle.includes('GlassLayer')) throw new Error('src/vendor/liquid-glass.bundle.js 缺失，请先运行 bun scripts/build-vendor.mjs')

const vendorShim = [
  '/* Liquid Glass UI subset — MIT — https://github.com/bilalgursen/liquid-glass (see src/vendor/liquid-glass/NOTICE.md) */',
  'var __CB_LIQUID_GLASS__=(function(){',
  'var React=require("react");',
  'var createElement=React.createElement;',
  'var Fragment=React.Fragment||Symbol.for("react.fragment");',
  'function makeJsx(){return function(type,props,key){var p=props||{};var out={};var hasKey=key!==undefined;for(var k in p){if(!Object.prototype.hasOwnProperty.call(p,k))continue;if(k==="key"){hasKey=true}else{out[k]=p[k]}}if(hasKey)out.key=key;var ch=p.children;if(ch===undefined)return createElement(type,out);return Array.isArray(ch)?createElement.apply(null,[type,out].concat(ch)):createElement(type,out,ch)}}',
  'var jsx=makeJsx();',
  'var jsxRuntime={jsx:jsx,jsxs:jsx,jsxDEV:jsx,Fragment:Fragment};',
  'var module={exports:{}};',
  'function localRequire(id){if(id==="react")return React;if(id==="react/jsx-runtime"||id==="react/jsx-dev-runtime")return jsxRuntime;return require(id)}',
  '(function(module,exports,require){',
  vendorBundle,
  '})(module,module.exports,localRequire);',
  'return module.exports;',
  '})();',
  '',
].join('\n')

const body = source
  .replace('/*__THEMES__*/[]', JSON.stringify(themes))
  .replace("/*__STYLE_CSS__*/''", JSON.stringify(css))
  .replace('/*__LIQUID_GLASS__*/null', '__CB_LIQUID_GLASS__')

const bundle = [
  `window.__ModuleLoader__.load({id:${JSON.stringify(PKG_NAME).replace(/^"|"$/g, '`')},factory:require=>{`,
  'var module={exports:{}};var exports=module.exports;',
  'Object.defineProperty(exports,Symbol.toStringTag,{value:`Module`});',
  vendorShim,
  body,
  'return module.exports}})',
  '',
].join('\n')

mkdirSync(join(ROOT, 'lib'), { recursive: true })
writeFileSync(join(ROOT, 'lib/client.js'), bundle)

const totalTokens = themes.reduce((n, t) => n + Object.keys(t.tokens).length, 0)
console.log(`[chuanban] 已生成 core/themes.json（${themes.length} 套皮肤，共 ${totalTokens} 个令牌）`)
console.log(`[chuanban] 已生成 lib/client.js（${(bundle.length / 1024).toFixed(1)} KB）`)
for (const t of themes) {
  console.log(`  - ${t.id.padEnd(34)} ${t.badge.padEnd(3)} ${t.zhLabel} · ${t.enLabel} [${t.colorScheme}/${t.typography}] ${Object.keys(t.tokens).length} tokens`)
}