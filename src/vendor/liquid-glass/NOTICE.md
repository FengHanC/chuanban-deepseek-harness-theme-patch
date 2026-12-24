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
Added entry:
  - index.ts (re-exports GlassLayer / GlassStyles / GLASS_CSS / GlassSurfaceProvider)

Only the zero-dependency WebGL2 glass engine and GlassLayer rendering subset are used;
interactive components that depend on @ui-sdk/*, Radix UI and Tailwind CSS are not vendored.
Generated bundle: src/vendor/liquid-glass.bundle.js (built by `bun scripts/build-vendor.mjs`).
