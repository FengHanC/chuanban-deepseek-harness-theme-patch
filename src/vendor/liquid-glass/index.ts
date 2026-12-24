// 川版补丁只引入 liquid-glass 的「玻璃材质与绘制引擎」子集（GlassLayer + 材质上下文），
// 不引入依赖 @ui-sdk / Radix / Tailwind 的交互组件。
export { GlassLayer, GlassStyles, GLASS_CSS } from './glass-layer'
export { GlassSurfaceProvider, DEFAULT_SURFACE } from './glass-surface'
