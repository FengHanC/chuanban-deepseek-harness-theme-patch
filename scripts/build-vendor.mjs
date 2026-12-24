import { build } from 'bun'
import { readFileSync } from 'node:fs'
const result = await build({
  entrypoints: ['src/vendor/liquid-glass/index.ts'],
  outdir: 'src/vendor',
  naming: 'liquid-glass.bundle.js',
  format: 'cjs',
  target: 'browser',
  external: ['react'],
  minify: true,
  define: { 'process.env.NODE_ENV': '"production"' },
  banner: '/*! Liquid Glass UI subset — MIT License — https://github.com/bilalgursen/liquid-glass (commit 38ed8b9b2792e80cc6878230f395318a9c1d4d61). Generated file, see src/vendor/liquid-glass/NOTICE.md. */',
})
console.log('success', result.success, result.logs)
console.log(result.outputs.map(o => o.path))
const out = readFileSync('src/vendor/liquid-glass.bundle.js', 'utf8')
const reqs = [...new Set(out.match(/require\("[^"]+"\)/g) || [])]
console.log('size', (out.length/1024).toFixed(1), 'requires', reqs)
