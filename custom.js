/* 自定义 JS（可选）——安装后被 Host 半边注入到 DeepSeek Harness 首页（body 末尾）。
   仅在浏览器上下文运行，可访问 localStorage / document；出错的脚本会被浏览器单独隔离，
   不影响补丁本身。改完保存后刷新页面（Ctrl+R）生效。清空本文件即停用。

示例：每次切换皮肤时在控制台留一行日志（取消注释即可生效）
try {
  const root = document.body
  new MutationObserver(() => {
    const skin = root.getAttribute('data-chuanban-skin')
    if (skin) console.log('[chuanban] skin =', skin)
  }).observe(root, { attributes: true, attributeFilter: ['data-chuanban-skin'] })
} catch (error) {
  console.warn('[chuanban custom.js]', error)
}
*/