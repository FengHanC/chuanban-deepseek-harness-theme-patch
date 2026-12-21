/** 轻量颜色工具：解析 hex/rgba、混色、转 CSS 字符串。无第三方依赖。 */

export function parseColor(input) {
  const s = String(input).trim();
  let m = /^#([0-9a-f]{3})$/i.exec(s);
  if (m) {
    const [r, g, b] = m[1].split('').map((c) => parseInt(c + c, 16));
    return { r, g, b, a: 1 };
  }
  m = /^#([0-9a-f]{6})([0-9a-f]{2})?$/i.exec(s);
  if (m) {
    const n = parseInt(m[1], 16);
    return {
      r: (n >> 16) & 255,
      g: (n >> 8) & 255,
      b: n & 255,
      a: m[2] ? parseInt(m[2], 16) / 255 : 1,
    };
  }
  m = /^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,\s/]+([\d.]+%?))?\s*\)$/i.exec(s);
  if (m) {
    const alpha = m[4] === undefined ? 1 : (m[4].endsWith('%') ? parseFloat(m[4]) / 100 : parseFloat(m[4]));
    return { r: Number(m[1]), g: Number(m[2]), b: Number(m[3]), a: alpha };
  }
  if (s === 'transparent') return { r: 0, g: 0, b: 0, a: 0 };
  throw new Error(`无法解析颜色: ${input}`);
}

/** 把带透明度的颜色叠到不透明底色上，返回不透明结果。 */
export function flatten(color, background) {
  const c = typeof color === 'string' ? parseColor(color) : color;
  const bg = typeof background === 'string' ? parseColor(background) : background;
  const a = c.a;
  return {
    r: Math.round(c.r * a + bg.r * (1 - a)),
    g: Math.round(c.g * a + bg.g * (1 - a)),
    b: Math.round(c.b * a + bg.b * (1 - a)),
    a: 1,
  };
}

/** 线性混色：weight 为 a 的占比（0 = 全 b，1 = 全 a）。 */
export function mix(a, b, weight) {
  const ca = typeof a === 'string' ? parseColor(a) : a;
  const cb = typeof b === 'string' ? parseColor(b) : b;
  const t = Math.max(0, Math.min(1, weight));
  return {
    r: Math.round(ca.r * t + cb.r * (1 - t)),
    g: Math.round(ca.g * t + cb.g * (1 - t)),
    b: Math.round(ca.b * t + cb.b * (1 - t)),
    a: 1,
  };
}

const hex2 = (n) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0');

export function css(color) {
  const c = typeof color === 'string' ? parseColor(color) : color;
  if (c.a >= 0.999) return `#${hex2(c.r)}${hex2(c.g)}${hex2(c.b)}`;
  return `rgba(${Math.round(c.r)}, ${Math.round(c.g)}, ${Math.round(c.b)}, ${Number(c.a.toFixed(3))})`;
}

export function alpha(color, a) {
  const c = typeof color === 'string' ? parseColor(color) : color;
  return css({ r: c.r, g: c.g, b: c.b, a });
}

/** WCAG 相对亮度，用来决定在 swatch 上放深字还是浅字。 */
export function luminance(color) {
  const c = typeof color === 'string' ? parseColor(color) : color;
  const lin = (v) => {
    const x = v / 255;
    return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * lin(c.r) + 0.7152 * lin(c.g) + 0.0722 * lin(c.b);
}