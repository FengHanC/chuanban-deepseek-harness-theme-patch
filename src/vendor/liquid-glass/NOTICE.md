Liquid Glass UI (subset vendored for chuanban-dsh-theme-patch)
================================================================

Source : https://github.com/bilalgursen/liquid-glass
Author : bilalgursen
Commit : 38ed8b9b2792e80cc6878230f395318a9c1d4d61
License: MIT (see ./LICENSE)

Vendored files:
  - engine.ts          (verbatim)
  - dom-snapshot.ts    (verbatim)
  - glass-adapt.ts     (verbatim)
  - glass-surface.tsx  (verbatim)
  - glass-layer.tsx    (only GlassStyles() changed to return null; the host plugin injects GLASS_CSS
                        once so React 18 does not duplicate the style tag for every glass layer)
  - glass-gather.ts    (verbatim; page lean used by sweep)
  - glass-wave-model.ts     (verbatim; sweep wave model)
  - glass-wave-renderer.ts  (verbatim; sweep wave WebGL renderer)
  - glass-sweep.ts     (verbatim; sweepPage / sweepFrom / SWEEP / SWEEP_CSS page transition)
Added entry:
  - index.ts (re-exports GlassLayer / GlassStyles / GLASS_CSS / GlassSurfaceProvider and
              sweepPage / sweepFrom / SWEEP / SWEEP_CSS)

Only the zero-dependency WebGL2 glass engine, GlassLayer rendering subset and the standalone
page-sweep transition are used; interactive components that depend on @ui-sdk/*, Radix UI and
Tailwind CSS are not vendored.
Generated bundle: src/vendor/liquid-glass.bundle.js (built by `bun scripts/build-vendor.mjs`).