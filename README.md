# 川版 · DeepSeek Harness 主题补丁（chuanban-dsh-theme-patch）

把 [Anarcadia/chuanban-antigravity-theme-patch](https://github.com/Anarcadia/chuanban-antigravity-theme-patch)（Antigravity 的「船板」主题 / 字体 / 汉化补丁，MIT）复刻成 **DeepSeek Harness（dsh）原生插件版**。

- **8 套肤色皮肤**：莫兰迪矿灰、Absolutely!、素绢浅雾、敦煌古壁、草墨石砚、深海石青、暖纸深色、幽林深色 —— 配色种子取自原仓库 `tokens/themes/*.json`，逐令牌映射为 dsh 的 `--dsw-*` 语义变量（每套 145 个令牌，含 Shiki 语法高亮色）。
- **零侵入**：不改 `app.asar`、不改 dsh 源码；通过 `cordis.patch.yml` 追加一行 `insert`，走 dsh 官方扩展点：`ctx.theme.register()` / `ctx.theme.setTheme()`、`ctx.slots.register()`（设置页插槽）、`webserver/index-inject`。
- **设置页原生面板**：`设置 → 通用` 里多出一行「皮肤主题 Chuanban Themes」，8 枚胶囊色卡固定按 **4 × 2** 两行排列（不随面板宽度或浅/深标签变成 5:3），一点即换；可开关「跟随系统 Auto」「衬线排版 Serif」「细节打磨 Polish」「液态玻璃 Glass」，也可一键「还原原生主题」。
- **液态玻璃 Glass 开关（可选）**：默认关闭，状态随其它偏好一起持久化。开启后**不新增第 9 套皮肤**，而是让现有 8 套皮肤全部叠加上液态玻璃材质：全局氛围底色、玻璃高光与描边；设置面板的胶囊轨道、左下角配额卡片、Token 统计页的 4 张数字卡使用引入自 [bilalgursen/liquid-glass](https://github.com/bilalgursen/liquid-glass) 的 WebGL2 `GlassLayer`，并采用其 `GlassCard` 同款牛奶玻璃参数（径向弯折、磨砂、1.5× 饱和度、高光边，且关闭跟随鼠标的 `cursorLight` 以免持续重绘）；皮肤胶囊选中态、开关、分段按钮用玻璃轨道 + 高光透镜的纯 CSS 呈现，避免几十个 canvas 同时快照 DOM 造成卡顿；**原生界面控件也统一玻璃化**——主按钮 / 描边按钮 / 幽灵按钮 / 图标按钮、原生开关、设置左侧选项卡与自动化筛选选项卡、分段控件、侧栏「新会话」与当前面板行、下拉选择器、搜索框与输入框、设置外观方块、原生卡片与菜单浮层全部套用同一套玻璃轨道 / 高光边 / 牛奶玻璃渐变，8 套浅深皮肤自动切换明暗材质；其中原生下拉菜单按官方 `GlassDropdownMenu` 适配（24px 圆角面板 + 6px 内边距、40px 选项 + 16px 圆角、`currentColor 10%` 悬停高亮、15px 中等字重、15% 分隔线、选项逐个浮入）；悬停明细浮层与设置弹窗外壳为无 `backdrop-filter` 的牛奶玻璃渐变。开启时主视图 / 会话切换还会播放全屏 **sweep 液态玻璃转场**：从你点击的按钮位置以圆环折射波浪扫过整屏，四段波形色由当前皮肤的主强调色实时派生；关闭后 canvas、DOM 属性与玻璃类即时移除，8 套皮肤恢复原样，面板切换也恢复为直接切换。WebGL2 不可用时卡片自动退化为近不透明的 CSS 玻璃外观、转场自动跳过。
- **可个性化**：运行时目录里的 `custom.css` / `custom.js` 会被注入首页（对应原版的自定义 CSS/JS 模块）；`user/config.json` 作为首次运行的初始皮肤种子，并兼容原版 `preset / darkPreset / channel` 字段名。
- **左下角配额卡片**（对应原版 `08b-sidebar-quota.js`）：`sidebar.footer.action` 插槽，显示 DeepSeek 账号余额 + 本机 5h / 7d 滚动窗口 Token 消耗 + 剩余百分比；支持 进度条 / 圆环 / 极简 三种样式、5h 重置倒计时、卡片褪色、按消耗自动刷新、余额预算/预警线；悬停卡片会弹出原版 Antigravity 风格的**明细浮层**（账户余额与基线、5 小时 / 7 天 / 今日消耗、浮层内刷新与「Token 统计 →」）；点击卡片或 ↻ 可打开 / 刷新。dsh 没有订阅制 5h/7d 配额接口，所以百分比基准取「预算（手动设置）」或「本地记录的历史最高余额」。
- **Token 统计整页**（对应原版 `10-token-analytics.js`）：侧栏新增「Token 统计」入口（`sidebar.panellist` + `main` 插槽），只读扫描本机 `~/.dsh/sessions/**/session*.jsonl.zstd`，聚合出 7 天 / 30 天 / 90 天 / 全部 的总 Token、输入 / 输出、缓存命中率、每日用量、按模型 / 按工作区占比、会话明细（点一行可打开对应会话），以及主会话 / 子会话、近 5 小时 / 7 天 / 今日消耗。
- **可一键卸载**：`bun install.mjs uninstall` 移除补丁行（首次安装时自动备份原 `cordis.patch.yml` 为 `cordis.patch.yml.chuanban.bak`）。

> 适配基线：DeepSeek Harness **0.3.0-rc.4**（Desktop / Web profile 实测通过）。插件 API 仍在快速迭代，dsh 大版本升级后如遇失效请先跑 `bun install.mjs doctor` 并对照新版 `@deepseek-ai/dsh-client-ui-theme` 的令牌表。

---

## 效果预览

浅色默认皮肤「莫兰迪矿灰」：

![莫兰迪矿灰 首页](docs/screenshots/01-morandi-home.png)

深色皮肤「深海石青」+ 设置页里的「皮肤主题」面板：

![深海石青 设置页](docs/screenshots/02-settings-onyx-slate.png)

浅色皮肤「敦煌古壁」：

![敦煌古壁](docs/screenshots/03-settings-dunhuang-fresco.png)

深色皮肤「暖纸深色」：

![暖纸深色](docs/screenshots/04-settings-warm-parchment.png)

（截图 01–05 为本机 DeepSeek Harness Web profile 真实渲染，由无头 Chrome 通过 CDP 操作设置页点选皮肤后截取。）

> 隐私说明：截图中的账号昵称、头像与账户余额仅作效果演示；工作区名称、会话标题、会话 ID、模型渠道名与本地路径等均已替换为示例占位或打码处理。

桌面版（Electron，`desktop` profile）实机：深海石青首页与设置页：

![桌面版 深海石青 首页](docs/screenshots/07-desktop-home-onyx.png)

![桌面版 设置页 皮肤主题面板](docs/screenshots/06-desktop-settings-onyx.png)

桌面版实机（草墨石砚皮肤）：首页左下角的**配额卡片**（默认褪色态，悬停变清晰）：

![桌面版 首页 配额卡片](docs/screenshots/08-desktop-home-quota.png)

悬停时的配额卡片放大（进度条样式，真实账号余额 ¥52.27、剩余 100%）：

![配额卡片 放大](docs/screenshots/11-desktop-quota-card-zoom.png)

悬停配额卡片约 0.26 秒后，卡片正上方弹出原版 Antigravity 风格的**明细浮层**（318px 圆角浮层：标题 + 状态徽标 + 分组卡片 + 细条进度 + 底部刷新与「Token 统计 →」）：

![配额卡片 悬停明细浮层](docs/screenshots/13-desktop-quota-hover.png)

浮层特写（2× 放大；真实账号余额 ¥52.27、手动预算 ¥100、赠送余额 ¥3.77）：

![悬停浮层 特写](docs/screenshots/17-desktop-quota-hover-closeup.png)

深色皮肤（深海石青）下的同一浮层，以及进度条 / 极简卡片样式下的浮层：

![深色下的悬停浮层](docs/screenshots/14-desktop-quota-hover-dark.png)

![进度条样式 悬停浮层](docs/screenshots/15-desktop-quota-hover-bar.png)

![极简样式 悬停浮层](docs/screenshots/16-desktop-quota-hover-minimal.png)

**Token 统计**整页（30 天视图，本机会话日志聚合）：

![桌面版 Token 统计 30天](docs/screenshots/09-desktop-token-stats.png)

切到「全部」（工作区名 / 会话标题 / 模型渠道名等已示例化替换）：187M tokens / 1,480 条消息 / 90 轮 / 36 个会话，按模型与按工作区占比、每日用量柱状图：

![桌面版 Token 统计 全部](docs/screenshots/10-desktop-token-stats-all.png)

设置 → 通用里的「配额卡片与 Token 统计」分区（样式、倒计时、褪色、自动刷新、预算与「打开 Token 统计 →」）：

![桌面版 设置页 配额分区](docs/screenshots/12-desktop-settings-quota.png)

开启「液态玻璃 Glass」后的效果（浅色皮肤 Absolutely! / 深色皮肤 深海石青，8 枚胶囊仍为 4 × 2；胶囊轨道与统计数字卡为 WebGL2 磨砂玻璃，胶囊选中态/开关/原生按钮/选项卡/外观方块/卡片为 CSS 高光透镜，悬停明细为纯 CSS 牛奶玻璃）：

![液态玻璃 浅色设置面板](docs/screenshots/18-settings-glass-light.png)

![液态玻璃 深色设置面板](docs/screenshots/19-settings-glass-dark.png)

![液态玻璃 配额悬停明细](docs/screenshots/20-glass-quota-hover.png)

![液态玻璃 原生开关与选择器](docs/screenshots/22-glass-native-controls.png)

![液态玻璃 深色插件页卡片与开关](docs/screenshots/23-glass-native-dark.png)

开启「液态玻璃 Glass」后，切到「插件」页时全屏 sweep 波浪扫过（四段波形色取自当前皮肤的主强调色并提高饱和度：深赤陶 → 赤陶 → 浅陶 → 淡粉，圆环带磨砂折射、色散与细粒光点，约 1.6 秒扫完；打开 Glass 开关时也会先播一遍同款预览波浪）：

![液态玻璃 全屏 sweep 转场](docs/screenshots/21-glass-sweep.png)

---

## 八套皮肤

| 徽章 | 中文名 | English | 底色方案 | 排版 | id（浅/深槽位默认值见右） |
|---|---|---|---|---|---|
| MO | 莫兰迪矿灰 | Morandi Mineral | light | 衬线 editorial-serif | `chuanban-morandi-light`（默认浅色槽位） |
| ✳️ | Absolutely! | Absolutely! | light | 衬线 | `chuanban-absolutely-light` |
| PW | 素绢浅雾 | Silk Mist | light | 衬线 | `chuanban-claude-purewhite-light` |
| VD | 敦煌古壁 | Dunhuang Fresco | light | 衬线 | `chuanban-vintage-deep-light` |
| 🌱 | 草墨石砚 | Meadow Inkstone | light | 无衬线 native-sans | `chuanban-meadow-light` |
| 🌙 | 深海石青 | Deep Mineral Slate | dark | 衬线 | `chuanban-onyx-slate-dark`（默认深色槽位） |
| 📖 | 暖纸深色 | Warm Parchment Night | dark | 衬线 | `chuanban-claude-warm-dark` |
| 🌲 | 幽林深色 | Forest Night | dark | 无衬线 | `chuanban-forest-night-dark` |

每套皮肤同时覆盖：`--dsw-alias-*` 语义令牌（底色/层/边框/文字/强调/状态色/侧栏/卡片/浮层…）、`--dsw-specific-*` 专属令牌、`--shiki-token-*` 语法高亮（comment / keyword / string / constant / function / punctuation / link …），以及一枚用于柔光打磨的 `--cb-glow`。

原版 Antigravity 的功能对照：

| 原版（Antigravity，CDP 注入） | 本版（DeepSeek Harness，原生插件） |
|---|---|
| `tokens/themes/*.json` 8 套色板 | `core/theme-seeds.mjs` 移植 8 套种子 → `core/tokens.mjs` 映射为 dsh 令牌 → `ctx.theme.register()` 注册 |
| config.json `preset / darkPreset / channel` | `user/config.json` 的 `light / dark / auto`（旧字段名可直接抄） |
| 注入 CSS 覆盖主题变量 | 走 `ctx.theme` 主题服务，由 dsh 官方 presenter 写入 `body` 内联变量与暗色属性 |
| 衬线字体替换 | `body[data-chuanban-typo="serif"]`：对正文 Markdown 根节点（`[class*='_markdown']`）切 editorial serif 字体栈，代码字体不动 |
| 细节打磨（柔光/滚动条/选中/链接/引用） | `body[data-chuanban-polish="1"]`：径向柔光 `--cb-glow`、`::selection`、圆角滚动条、`accent-color`、链接下划线、引用左边线 |
| 自定义 CSS / JS 文件 | 运行时目录 `custom.css` / `custom.js`，Host 半边每次首页渲染时注入 |
| `08b-sidebar-quota.js` 左下角配额卡片（`agy usage --json` 额度；进度条/圆环/极简、5h 倒计时、褪色、自动刷新；悬停 260ms 弹出 `#ag-quota-tooltip` 明细浮层） | `sidebar.footer.action` 插槽 `.cb-quota`：DeepSeek 账号余额（`ctx.remote.account.getBalance`）+ 本机 5h/7d 滚动 Token 消耗；同样三种样式、5h 倒计时、褪色、自动刷新，另加余额预算/预警线；悬停弹窗 `.cb-qt` 复刻原版浮层（318px、分组卡片、细条进度、底栏刷新 + 进入统计） |
| `10-token-analytics.js` Token 统计整页（读本地会话 SQLite） | 侧栏「Token 统计」入口 + `main` 整页 `.cb-stats`：Host 半边只读扫描 `~/.dsh/sessions/**/session*.jsonl.zstd`，经 `GET /chuanban-api/usage` 返回聚合 JSON；含趋势、模型/工作区、主/子会话、缓存命中与会话明细 |
| 汉化 | dsh 原生已有中文界面，不再重复实现 |

---

## 安装

要求：已安装并至少启动过一次 DeepSeek Harness；本机可用 `node ≥ 18` 或 `bun`。

```powershell
cd chuanban-deepseek-harness-theme-patch
bun install.mjs install
```

安装脚本做三件事（全部可逆）：

1. 把运行时复制到 `~/.dsh/chuanban-theme-patch/`（`lib/client.js`、`lib/index.js`、`core/themes.json`、`core/usage-scan.mjs`、`custom.css`、`custom.js`、`user/config.json`、`package.json`、`LICENSE`、`README.md`）；已有 `user/config.json` 时只补缺失的 `quota*` 默认键，不覆盖你的修改；
2. 在 `~/.dsh/profiles/<profile>/cordis.patch.yml` 末尾追加（带起止标记的）补丁块：

   ```yaml
   # >>> chuanban-dsh-theme-patch >>> · 川版八套肤色主题补丁（chuanban-dsh-theme-patch）· 卸载：bun install.mjs uninstall
   - insert:
       - id: chuanban-theme-patch
         name: 'C:/Users/<你>/.dsh/chuanban-theme-patch/lib/index.js'
   # <<< chuanban-dsh-theme-patch <<<
   ```

   默认同时写入 `desktop` 与 `web` 两个 profile（存在哪个写哪个）；
3. 首次写入前把原文件备份为 `cordis.patch.yml.chuanban.bak`。

生效方式：dsh 的 profile 配置默认开着 HMR，保存后 Host 半边会热加载；**浏览器端模块需要刷新或重启**——桌面端请完全退出 DeepSeek Harness 再打开（或窗口内 `Ctrl+R`），Web 端刷新页面即可。打开 `设置 → 通用`，外观区下方即出现「皮肤主题 CHUANBAN THEMES」。

### install 可选参数

| 参数 | 说明 |
|---|---|
| `--profile desktop\|web\|all` | 只写指定 profile（默认 `all`） |
| `--light <id>` | 写入 `user/config.json` 的浅色槽位（仅首次生效，之后以设置页为准） |
| `--dark <id>` | 写入深色槽位 |
| `--no-auto` | 初始状态关闭「跟随系统」 |
| `--no-serif` | 初始关闭衬线排版 |
| `--no-polish` | 初始关闭细节打磨 |
| `--home <dir>` | 指定 `DSH_HOME`（默认 `~/.dsh`，也读取环境变量 `DSH_HOME`） |
| `--root <dir>` | 指定运行时目录（默认 `<DSH_HOME>/chuanban-theme-patch`） |

### 其他命令

```powershell
bun install.mjs status      # 查看运行时版本、初始配置、各 profile 补丁行与备份
bun install.mjs doctor      # 23 项自检：源码/构建/外壳注入（theme/slots/layout/remote.account）/8 套皮肤/关键令牌/usage-scan 与 /chuanban-api/usage/会话日志目录/补丁行唯一性/入口存在
bun install.mjs themes      # 列出 8 套皮肤（id、徽章、模式、排版、中英文名）
bun install.mjs uninstall   # 移除补丁块（可加 --profile <p>；--keep-files 保留运行时目录）
bun install.mjs --help
```

> 本机若 `node` 启动异常（本机 fnm 的 node 在 PowerShell 下会卡住），统一用 bun 执行即可，CLI 本身零依赖。

---

## 使用

打开桌面端或 Web 端 → 左下角头像 → **设置**（`Ctrl + Alt + ,`）→ **通用设置** → **皮肤主题 CHUANBAN THEMES**：

- **胶囊色卡**：浅色 5 枚 + 深色 3 枚，色卡里的小圆点是该皮肤的主强调色。点一下立即切换。
- **跟随系统 Auto**：开启时（默认）系统浅色用「浅色槽位」的皮肤、系统深色用「深色槽位」的皮肤，系统切换时自动跟随；此时点选浅色卡会改浅色槽位，点选深色卡会改深色槽位。若当前系统模式与你点的卡片不一致，则自动退出 Auto 并把该皮肤固定显示。
- **衬线排版 Serif**：`editorial-serif` 的皮肤生效时，给会话正文 Markdown 切衬线字体栈（`native-sans` 的草墨石砚、幽林深色不切）。
- **细节打磨 Polish**：柔光背景、选区色、圆角滚动条、`accent-color`、链接下划线、引用左边线。
- **液态玻璃 Glass**：开启后给当前所有 8 套皮肤叠加液态玻璃材质（氛围底色、胶囊轨道与选中透镜、开关、分段按钮、原生按钮/选项卡/选择器/搜索框/外观方块/卡片/下拉菜单、配额卡片与悬停明细、统计页数字卡、设置弹窗外壳的玻璃光泽），并在**主面板 / 会话切换**（打开 Token 统计 / 插件 / 自动化任务、点会话、新建会话等）时播放全屏 sweep 液态玻璃波浪转场（从点击位置以圆环展开，颜色随当前皮肤的主强调色变化；打开 Glass 开关的瞬间也会先播一遍预览波浪）；关闭即恢复原皮肤样式并停用转场。默认关闭，卡片折射与转场需要浏览器支持 WebGL2，转场还需要 View Transition（不支持或系统开启「减少动态效果」时自动跳过，直接切换）。
- **还原原生主题**：立即移除皮肤与排版/打磨/玻璃属性，恢复 dsh 原生外观（再次点任意皮肤即可回来）。

选择会记在 `localStorage`（key：`chuanban.dsh.theme.v1`），刷新/重开不丢。配额卡片相关的选择也记在同一个键里；历史最高余额另存于 `chuanban.dsh.quota.v1`（各币种 `peaks`，用于「剩余百分比」基准）。

### 配额卡片（左下角）

位于侧栏左下角、账号卡片上方（插槽 `sidebar.footer.action`，id `chuanban-quota`），显示：

- **主行**：`账户余额 ¥52.27` + `剩 100%`（百分比 = 当前余额 ÷ 基准；基准优先取你在设置里填的「余额预算/预警线」，为空/0 时取本机记录的历史最高余额）；
- **进度条**（或圆环 / 极简，随样式变化）与副行 `5h 0 · 7d 0`：本机最近 5 小时 / 7 天滚动窗口的 Token 消耗（按会话日志里带 usage 消息的最后时间戳滚动计算，不是 dsh 官方配额——dsh 本身没有订阅额度接口）；
- **↻ 按钮**：刷新余额与本机用量（`?refresh=1` 跳过 20 秒缓存）；鼠标悬停时卡片由褪色恢复清晰，边框加深并有一道柔光扫过；原来只是原生 `title` 文本提示，现在改为原版 Antigravity 风格的**悬停明细浮层**（见下）；
- **悬停明细浮层**（对齐原版 `#ag-quota-tooltip` 的做法，portal 到 `document.body`）：
  - **开合**：悬停 260ms 后打开，移出 180ms 后收起；指针可以从卡片移进浮层继续操作（移入即取消关闭）；按 `Esc` 或点击卡片/浮层以外的任何地方立即收起；键盘 Tab 聚焦卡片也会打开；
  - **定位**：卡片正上方左对齐、间距 8px；上方放不下则落到卡片下方；四周保留 10px 安全边距，`max-height: calc(100vh - 20px)` 可滚动；
  - **标题行**：「账户与用量」+ 状态徽标（`实时` / `读取中` / `未登录` / `余额离线` / `仅本机`）+ 右侧「本机只读聚合」；
  - **卡片一 · DeepSeek 账号（余额）**：`账户余额 ¥52.27` + 按剩余比例着色的进度条（>25% 绿、≤25% 黄、≤10% 红、未知灰）+ 副文案（如「赠送余额 ¥3.77 · 实时读取自 DeepSeek 账号」，失败时显示原因）；有余额时再加一行 `手动预算 / 历史最高余额`，右列 `剩 N%`，副文案「手动预算 ¥100.00 · 余额占基线 48%」；
  - **卡片二 · 本机 Token 消耗（只读）**：`5 小时窗口` / `7 天窗口` / `今日` 三行，各自显示 `12.3K tokens`；细条分别表示 5h 占 7 天、7 天占 30 天、今日占 7 天的比例（为 0 时显示灰条）；副文案分别为「3小时14分后重置 (20:29)」（`N天N小时` / `N小时N分` / `N分钟` / `<1分钟`，非当天带日期 `MM/DD HH:MM`）或「窗口空闲 · 近 5 小时无消耗」、「自 00:00 起 · 占近 7 天 0%」；
  - **底栏**：左侧 24px 刷新图标按钮（刷新时旋转，底栏文案变「更新中…」，完成后「刚刚更新」/「N 分钟前更新」，浮层打开期间倒计时每秒走字），右侧描边按钮「Token 统计 →」（打开统计整页并收起浮层）；
  - **配色**：浮层、内卡、边框、徽标、进度条全部取自 dsh 令牌（浅色 / 深色自动适配）；卡片本体的进度条、圆环、圆点也按 `data-level` 切换 绿 / 黄 / 红 / 灰；
- **点击卡片**：打开「Token 统计」整页（同时收起浮层）；
- **状态降级**：账号未登录 →「未登录账号」；余额接口失败 →「余额暂不可用」并保留本机 5h/7d 消耗；账号服务不可用 →「本机用量」。

设置 → 通用 →「配额卡片与 Token 统计」分区：

| 控件 | 默认 | 说明 |
|---|---|---|
| 左下角配额卡片 | 开 | 关掉后侧栏不再渲染卡片 |
| 显示 5h / 7d 消耗 | 开 | 是否在卡片上显示本机 5h / 7d token 消耗 |
| 5h 重置倒计时 | 关 | 显示「5h 重置 mm:ss」（5h 滚动窗口最早一条记录移出的时间；窗口空闲时显示「5h 窗口空闲」） |
| 卡片褪色 | 开 | 平时半透明，鼠标悬停恢复清晰（对应原版「卡片褪色」） |
| 按消耗自动刷新 | 关 | 每 60 秒重新拉取余额与用量 |
| 配额样式 | 进度条 | 进度条 / 圆环 / 极简（圆环中央显示剩余百分比，极简只留一枚圆点 + 一行文字） |
| 余额预算/预警线 ¥ | 0 | 0 = 自动按历史最高余额算百分比；填正数则按固定预算算「剩 N%」 |
| 打开 Token 统计 → | — | 切换主面板到 Token 统计并关闭设置弹窗 |

### Token 统计整页

入口：侧栏「Token 统计」（`sidebar.panellist`，id `chuanban-stats`，位于「自动化任务」下方），点开即切换到主区整页（`main` 插槽，key `chuanban-stats`）。页面内容：

- **顶栏**：本地只读说明（共 N 个会话日志、本次解压 / 缓存命中数、耗时、更新时间）、范围切换 `7 天 / 30 天 / 90 天 / 全部`、「刷新」按钮（`?refresh=1`）；
- **4 张数字卡**：总 Token（消息 / 轮次 / 会话数）、输入 Token（提示侧：未缓存 + 缓存读）、输出 Token（平均每轮）、缓存命中率（缓存读 / 提示侧）；
- **概览条**：主会话 / 子会话（`delegationDepth > 0` 且有 `parentSession`）各自的会话数与 Token，近 5 小时 / 近 7 天 / 今日消耗，工作区数、模型数；
- **每日用量**：按天堆叠柱状图（输出 / 未缓存输入 / 缓存读 / 缓存写）；
- **按模型 / 按工作区**：Token 占比条 + 明细（消息数、缓存命中率等）；
- **会话明细表**：会话标题（`session/title`）、工作区（`cwd` 目录名）、模型、最近活动、消息、轮次、未缓存输入、输出、缓存读、命中率、合计；点某一行打开对应会话。

数据口径（`core/usage-scan.mjs`）：

- 数据源：`~/.dsh/sessions/<工作区>/<会话目录>/session[.vN].jsonl.zstd`（每个会话目录取版本最高、同版本取最大的文件；兼容无版本的 `session.jsonl.zstd` 与子 agent 目录）。解压后按行解析 JSON，只读不写回。
- 取数规则：只统计 `assistant/message` 事件里的 `usage`（`inputTokens / outputTokens / totalTokens / cacheReadTokens / cacheWriteTokens`，键顺序不固定）；同一 `(turn, step)` 重试产生的多条消息以后一条覆盖前一条；「提示侧输入」= 未缓存输入 + 缓存读，`缓存命中率 = cacheRead / 提示侧`；「总 Token」含缓存读与缓存写（因此会远大于输入 + 输出）。
- 模型优先取 `message.source.model`（附带 provider，如 `deepseek-account`），缺失时退回 `model/selection` / `request/header`；工作区取 `session` 首行的 `cwd` 目录名（缺失时显示 `未分组`）。
- 主 / 子会话：首行 `delegationDepth > 0 && parentSession` 视为子会话（由主会话细分出的子 agent 会话）。
- 缓存：`user/.usage-cache.json`（`CACHE_VERSION = 3`，按文件 mtime + size 失效；20 秒内重复请求直接返回上次结果，`?refresh=1` 强制重扫）。本机几十个会话日志首次扫描约 0.2–0.5 秒，返回 JSON 约 46 KB。
- 隐私：全部在本机 Host 进程（Node）内完成，接口 `/chuanban-api/usage` 只挂在 dsh 自带 webServer 上（桌面端经 `dsh-app://app` 转发，Web 端同源），不联网、不上传。

### 初始配置 `user/config.json`

只在 `localStorage` 尚无记录时作为种子写入（Host 半边通过 `webserver/index-inject` 注入一段首屏脚本）：

```jsonc
{
  "light": "chuanban-morandi-light",   // 浅色槽位
  "dark": "chuanban-onyx-slate-dark",  // 深色槽位
  "auto": true,                        // 跟随系统
  "typography": true,                  // 衬线排版
  "polish": true,                      // 细节打磨
  "glass": false,                      // 液态玻璃 Glass 开关（默认关闭）
  "active": "chuanban-vintage-deep-light", // 可选：auto=false 时要显示的皮肤
  // 配额卡片 / Token 统计（都是可选默认值，缺省按右侧注释）
  "quotaCard": true,                   // 左下角配额卡片
  "quotaStyle": "bar",                 // bar | ring | minimal
  "quotaWindows": true,                // 显示 5h / 7d 消耗
  "quotaCountdown": false,             // 5h 重置倒计时
  "quotaDim": true,                    // 卡片褪色
  "quotaAuto": false,                  // 按消耗自动刷新（60s）
  "quotaBudget": 0                     // 余额预算/预警线；0=按历史最高余额
}
```

兼容原版字段：`preset`（浅色）、`darkPreset`（深色）、`channel: "auto" | 其他`、`serif`，取值支持旧短名 `morandi / absolutely / purewhite / claude-purewhite / vintage / meadow` 与 `onyx / claude-warm / warm / forest-night / forest`。改完刷新页面即可；想重新以 `config.json` 为种子，清掉 `localStorage` 的 `chuanban.dsh.theme.v1` 即可。

### 自定义 CSS / JS

运行时目录 `~/.dsh/chuanban-theme-patch/`：

- `custom.css`：原样注入首页 `<style>`（模板里附了变量注释，如 `var(--dsw-alias-bg-base)`、`var(--cb-glow)`）；
- `custom.js`：原样注入首页底部 `<script>`。

改完刷新页面生效，清空内容即停用。重新执行 `install` 不会覆盖你改过的这两个文件（以及 `user/config.json`）。

---

## 工作原理

dsh（0.3.0-rc.4）是 Cordis 插件化的 Electron 应用：`~/.dsh/profiles/<profile>/` 下有 `package.json`（bundles 列表）、`cordis.yml` 与用户 patch 层 `cordis.patch.yml`。插件行 `insert` 的 `name` 若为绝对路径，启动器会转成 `file://` URL；Host 侧按 ESM 导入该入口，浏览器侧由 `dsh-client-modules` 扫描该入口最近的 `package.json`，读到 `dsh.client.platform = "web"` 和 `exports["./client"]` 后把 `lib/client.js`（`window.__ModuleLoader__.load({ id, factory(require) })` 惰性 CJS 外壳）送进页面。

Host 半边 `lib/index.js`：`ctx.on('webserver/index-inject', table => …)`，向首页注入 ① 种子脚本 ② `custom.css` ③ `custom.js`；另 `inject = ['webServer']`，`ctx.webServer.register({ kind: 'prefix', path: '/chuanban-api', resource })` 提供只读接口 `GET /chuanban-api/usage`（`?refresh=1` 强制重扫）与 `/chuanban-api/ping`。扫描器 `core/usage-scan.mjs` 用 Node 24 自带的 `node:zlib.zstdDecompressSync` 解压会话日志（在 bun 下回退到 `Bun.zstdDecompressSync`），并把每文件聚合结果缓存在 `user/.usage-cache.json`。

浏览器半边 `lib/client.js`（源码 `src/plugin.js` + `src/plugin.css`，由 `build.mjs` 打包）：

1. `ctx.theme.register({ id, colorScheme, tokens })` 注册 8 套主题（每个返回 disposer，插件卸载自动注销；热重载撞名时延迟 120 ms 重试一次）；
2. `ctx.slots.inject('settings.general.item', () => ctx.slots.register({ name: 'settings.general.item', id: 'chuanban-theme', order: 12, inject: () => face }, ChuanbanPanel))` 在设置通用页加一行面板（组件用 `React.useSyncExternalStore` 订阅插件内状态）；
3. `ctx.theme.setTheme(id)` 切换当前主题，dsh 官方 presenter 会把 `snapshot.active.tokens` 以 `body` 内联 CSS 变量写入，并按 `colorScheme` 切 `body[data-ds-dark-theme]` 与 `html[data-ds-theme-source]`；
4. `theme/change` 事件里同步 `body[data-chuanban-skin]` / `data-chuanban-typo` / `data-chuanban-polish` / `data-chuanban-glass`，供 `plugin.css` 排版、打磨与液态玻璃规则使用；
5. 液态玻璃（`state.glass === true` 且当前是 8 套皮肤之一）：`body[data-chuanban-glass="1"]` 启用第 15 节全局氛围色与玻璃回退样式；仅 3 类「卡片型」宿主挂载 `GlassLayer`——设置面板的 `.cb-capsule` 轨道、配额卡片 `.cb-quota`、统计页 4 张 `.cb-stat-card`（参数常量 `GLASS_CARD_LAYER` 对齐上游 `GlassCard`，`swell:false` + `cursorLight:false` 保持静态低开销）；8 个 `.cb-chip` / 9 个 `.cb-toggle` / 3 个 `.cb-seg` 不再挂 canvas，改为玻璃轨道 + CSS 高光透镜；`.cb-qt` 悬停浮层为纯 CSS 牛奶玻璃（无 canvas，不会被外扩 canvas 挤出滚动条）；设置弹窗通过 `root.closest('[role="dialog"], dialog')` 找到最外层圆角外壳并加 `.cb-glass-modal`（近不透明渐变 + 径向高光 + 内描边，不用 `backdrop-filter` 避免悬停时整块模糊重合成）；关闭时 React 卸载 canvas 并同步移除 `data-glass-host`、`body` 属性与 `.cb-glass-modal`；`plugin.css` 第 16 节再把宿主原生控件全部纳入同一玻璃语言：按 ARIA 角色（`role=switch`、`tablist/tab`、`aria-haspopup=menu`）与 DSH CSS Modules 的语义后缀（`_button/_primary/_outline/_ghost/_iconButton/_panelRow/_newSession/_navCell/_filterTab/_themeCube/_searchField/_input/_card/_recommendation/_entry/_material/_item/_itemIcon/_separator/_footer` 等，不绑定构建 hash）统一套用玻璃渐变、内高光描边与投影，浅深皮肤分别走 light/dark 两组自定义属性；其中下拉菜单面板对齐官方 `GlassDropdownMenu`：`[role="menu"]` 面板 24px 圆角 + 6px 内边距 + `min-width:176px`，`_material` 为 `blur(22px) saturate(1.5)` 牛奶磨砂 + 高光内边，选项 40px 高 / 16px 圆角 / 15px 500 字重 / 14px 内边距 / 10px 间距，悬停与键盘聚焦为 `currentColor 10%` 底，图标 16px、快捷键 13px、分隔线与 footer 线为 `currentColor 15%`，危险项走错误色 + 12% 红色悬停底，`_itemWrap` 以 20ms 步进逐个浮入（`prefers-reduced-motion` 关闭）；`_compactList` / `_denseList` 保持宿主原有紧凑排版不套用；全部规则仅在 `body[data-chuanban-glass='1']` 下生效，关闭即恢复原生外观；
   - **sweep 页面转场**（`installGlassSweep`）：等 `ctx.layout` 就绪后包装一次 `layout.selectPanel`（宿主所有主面板 / 会话 / 新建会话切换都会经过它，不修改宿主源码；包装标记 `__chuanbanGlassSweep` 挂在 layout 上，HMR 重载时复用同一 wrapper 只替换 handler，避免重复包装）。捕获阶段监听 `pointerdown` 记录被点控件（设置弹窗 `[role="dialog"]` 内的按钮除外，改从画面中心展开），切换时调用上游 `sweepPage` / `sweepFrom`（`from:'center'`），`change` 里执行原 `selectPanel` 并等两帧 DOM 提交；四段颜色从 `body` 的 `--dsw-alias-state-business-primary`（回退 brand/link）实时派生，保持色相并提高饱和度、拉大明度差（与官方 GlassActionButton 示例的 deep → vivid → light → pale 读法一致）；`tune.wave` 把上游中心圆环默认偏柔的参数（`strength / rimStrength 0.6`、`aberration 0`）加强到 `0.96 / 0.95 / 0.55`，并把约 4.2 秒压到约 1.6 秒；打开 Glass 开关时用同一套参数从画面中心播一次不换页的预览波浪。玻璃关闭、无皮肤、无 WebGL2、不支持 `startViewTransition`、`hidden` 页面或 reduced-motion 时直接执行原切换；`sweepPage` 返回 `false` 也会兜底导航，不会卡住页面；
6. `ctx.slots.register({ name: 'sidebar.footer.action', id: 'chuanban-quota', order: 30, inject: () => quotaFace }, QuotaCard)` 在侧栏底部（账号卡片上方）渲染配额卡片；
7. `ctx.slots.register({ name: 'sidebar.panellist', id: 'chuanban-stats', order: 30, label: () => 'Token 统计' })` + `ctx.slots.register({ name: 'main', key: 'chuanban-stats', inject: () => statsFace }, ChuanbanStatsPage)` 注册侧栏入口与整页视图，切换用 `ctx.layout.selectPanel('chuanban-stats')`，点会话行用 `ctx.uiWorkspace.openSession(id)`；统计页也订阅主题 store，用于在开关液态玻璃或切肤时同步重建数字卡的玻璃层。

客户端 `exports.inject = ['theme', 'slots', 'layout', 'remote', 'remote.account']`。两个容易踩的坑：

- **`ctx.remote` 是 Cordis 子服务命名空间**：访问 `ctx.remote.account.getBalance(...)` 必须在 `inject` 里声明 `'remote.account'`，否则会抛 `cannot get property "remote.account" without inject`（连带整张配额卡片被 dsh 的 slot 错误边界吞掉）；且它返回的是 typert 的 Result 包装 `{ ok, value }`，真正的余额对象在 `value` 里（`null` 表示未登录；`{ status: 'ready', value: [{ currency, balance: '52.27' }], bonusWallets: [...] }` 或 `{ status: 'failed' }`，`balance` 是字符串）。请求元信息 `{ version, locale, timezoneOffsetSeconds }` 优先来自 `ctx.get('accountUi').clientMetadata(locale)`。
- **`main` 插槽外层是 `display: contents`**：整页根节点 `.cb-stats` 直接作为 `.mainPanel`（flex 容器）的子项，必须用 `position: relative; flex: 1 1 auto; height: 100%` 占满主区；如果写成 `position: absolute; inset: 0`，它会相对最外层 `.frame` 定位，盖住左侧栏（配额卡片和导航都点不到）。

**为什么 `theme/change` 里要「重新断言」？** dsh 的 `ui-theme` 只把内置偏好（`light / dark / system`）持久化到 Host 设置，第三方主题 id 只存在内存中；当 Host 设置回灌（启动加载完成、或改字号等触发设置更新）时，它的 `adopt()` 会把 `preference` 重置成持久化的内置值，于是皮肤会被悄悄冲回原生。本插件因此在 `theme/change` 里比对「期望皮肤 vs 当前偏好」，不一致就排队一个微任务重新 `setTheme`，既保证皮肤扛住回灌（实测刷新后仍保持所选皮肤），又不会死循环；点「还原原生主题」后停止断言并恢复进入前的内置偏好。

**为什么不用 `overrideTokens`？** 它是叠加层（`{light, dark}` 双值），不会改 `preference`，但需要同时处理深浅两套基底调色板；本项目的 8 套令牌是按各自 `colorScheme` 生成的，直接走注册主题 + `setTheme` 更贴合 dsh 的主题模型。

---

## 目录结构

```
chuanban-deepseek-harness-theme-patch/
├─ build.mjs                 # 构建：core → core/themes.json + lib/client.js（bun build.mjs）
├─ install.mjs               # 安装/卸载/状态/自检/主题列表 CLI（零依赖）
├─ package.json              # 含 dsh.client = { platform: "web", inject: [ui-theme, ui-settings] }
├─ cordis.patch.yml          # bundle 声明（给 dsh 插件管理器 / dsh plugin add 用）
├─ custom.css / custom.js    # 自定义 CSS / JS 模板
├─ user/config.json          # 初始配置（皮肤种子 + 配额卡片默认值；运行时另生成 .usage-cache.json）
├─ core/
│  ├─ theme-seeds.mjs        # 8 套皮肤种子（移植自原仓库 tokens/themes/*.json）
│  ├─ color.mjs              # 颜色工具（解析/混色/透明/亮度）
│  ├─ tokens.mjs             # 种子 → dsh 令牌映射（145 令牌/套，含自检）
│  ├─ usage-scan.mjs         # 会话日志扫描器（zstd → 按会话聚合 usage；7d/30d/90d/all + 5h/7d/today 窗口）
│  └─ themes.json            # 构建产物（约 69 KB）
├─ scripts/
│  └─ build-vendor.mjs       # 用 Bun 把 src/vendor/liquid-glass 的 TS/TSX 编成 CJS 单文件
├─ src/
│  ├─ plugin.js              # 客户端插件可读源码（ChuanbanPanel + QuotaCard + QuotaPopover + ChuanbanStatsPage + apply + face）
│  ├─ plugin.css             # 面板 / 配额卡片 / 悬停浮层 / Token 统计页 / 衬线排版 / 细节打磨 / 第 15 节液态玻璃
│  └─ vendor/
│     ├─ liquid-glass/       # 引入自 bilalgursen/liquid-glass 的材质引擎 + sweep 转场子集（engine.ts / glass-layer.tsx / glass-sweep.ts 等 + MIT LICENSE + NOTICE.md）
│     └─ liquid-glass.bundle.js  # 构建产物（CJS 单文件，仅 external react，约 216 KB）
├─ lib/
│  ├─ client.js              # 构建产物（内联皮肤 / CSS / 液态玻璃引擎与 sweep 转场，约 432 KB）
│  └─ index.js               # Host 半边（index-inject + /chuanban-api/usage、/ping，约 6.5 KB）
├─ docs/screenshots/         # 实机截图（01–21）
├─ LICENSE                   # MIT（含原项目致谢）
└─ README.md
```

运行时目录还会多出 `core/usage-scan.mjs` 与 `user/.usage-cache.json`（扫描缓存，可随时删除，会自动重建）。

开发：

```powershell
bun scripts/build-vendor.mjs   # 仅改动 src/vendor/liquid-glass/ 后需要：重新生成 liquid-glass.bundle.js
bun build.mjs        # 改 src/ 或 core/ 后重新生成 lib/client.js 与 core/themes.json
bun install.mjs install   # 同步到运行时目录并刷新补丁行（幂等）
```

---

## 实机验证记录（2026-12-21，dsh 0.3.0-rc.4）

- `bun install.mjs doctor`：23 项全过（新增源码 usage-scan、运行时同步、client.js 调用 `/chuanban-api/usage`、Host 路由、`layout`/`remote.account` 注入、会话日志目录等检查）；`status`：desktop / web 均「已写入补丁行（有备份）」。
- `--profile web --dump-config`：合成后的配置树包含 `id: chuanban-theme-patch` / `name: file:///C:/Users/<你>/.dsh/chuanban-theme-patch/lib/index.js`。
- 用同一份 `~/.dsh`（复制到临时 `DSH_HOME`）起 `dsh --profile web --port 18899`，首页已注入 `custom.css` 与种子脚本，模块图中出现 `chuanban-dsh-theme-patch/client.js`。
- 无头 Chrome（CDP）逐项操作并断言：
  - 首屏：`body[data-chuanban-skin="chuanban-morandi-light"]`、`data-chuanban-typo="serif"`、`data-chuanban-polish="1"`，`--dsw-alias-bg-base=#f4f1ea`、主色 `#c86d51`；
  - 设置 → 通用：面板渲染出 8 枚 `.cb-chip`、「当前：…」、3 个开关与「还原原生主题」；
  - 点选 敦煌古壁 / 深海石青 / 素绢浅雾 / 幽林深色 / 莫兰迪矿灰：底色、主色、暗色属性、排版属性与高亮胶囊逐项正确切换；
  - 关/开「衬线排版」「细节打磨」：对应 `body` 属性即时移除/恢复；
  - 「还原原生主题」：皮肤属性清空，`html[data-ds-theme-source="system"]`，背景回 `rgb(255,255,255)`、主色回 `#4176e6`；
  - 再选「深海石青」并整页刷新：仍为 `chuanban-onyx-slate-dark`（底色 `#15191c`、主色 `#4c7c89`、`data-ds-dark-theme`），证明扛住了 Host 设置回灌；
  - 「跟随系统」：模拟 `prefers-color-scheme: dark/light` 在浅色槽位「敦煌古壁」与深色槽位「深海石青」之间自动切换；Auto 状态下点深色卡会退出 Auto 并固定为该皮肤。
- 桌面端（`desktop` profile，Electron 实机，经 `--remote-debugging-port` 的 CDP 验证）：
  - 首屏按种子配置（`user/config.json`：浅色槽位莫兰迪矿灰、深色槽位深海石青、自动跟随系统）落盘 `chuanban.dsh.theme.v1`；系统为深色时，渲染 `body[data-chuanban-skin="chuanban-onyx-slate-dark"]`、`data-chuanban-typo="serif"`、`data-chuanban-polish="1"`，背景 `rgb(21,25,28)`（`#15191c`）、主色 `#4c7c89`、柔光 `#6E9AA61A`。
  - 账号菜单 → 通用设置：皮肤主题面板渲染 8 枚 `.cb-chip`，标题「皮肤主题 CHUANBAN THEMES」，当前显示「🌙 深海石青」，浅/深两个槽位的胶囊同时高亮，3 个开关与「还原原生主题」齐全（见截图 06）。
  - 提示：若曾在早期开发版本中留下过旧的 `localStorage` 记录（补丁只在键不存在时写入种子），在 DevTools/页面上下文执行 `localStorage.removeItem('chuanban.dsh.theme.v1')` 后刷新即可按当前 `user/config.json` 重新播种。
- 外置配额卡片与 Token 统计（桌面端实机，2026-12-21 补测）：
  - `GET dsh-app://app/chuanban-api/usage` 返回 200（桌面端由 Electron 主进程转发到 Host）；首次扫描约 40 个会话日志约 0.2–0.5 秒、返回 JSON 约 46 KB；`全部` 范围聚合出 187M tokens / 1,480 条消息 / 90 轮 / 36 个会话（主 27 / 子 9、3 个工作区、6 个模型、缓存命中率 97%）；`30 天` 6.6M（3 会话）；没有数据的窗口如实显示 0 而非伪造数据。
  - 左下角配额卡片渲染成功：真实账号余额 `¥52.27` + `剩 100%`（按历史最高余额）+ `5h 0 · 7d 0`（当前 5h/7d 窗口内确实没有消耗）；悬停明细含「赠送余额 ¥3.77」（当时为原生 `title` 文本，现已升级为原版风格浮层，见下条）。调试中修掉两个问题：① `remote.account` 未在 `inject` 声明导致 slot 崩溃；② `getBalance` 返回 `{ ok, value }` 包装需解包，否则恒显示「余额暂不可用」。
  - 8 个控件逐项点选验证：极简 `¥52.27 · 5h 0 · 7d 0`、圆环中央 `100`、开启倒计时出现「5h 窗口空闲」、关褪色 `data-dim="0"`、预算填 100 后变成 `剩 52%`、还原默认后回 `data-style="bar"` / `data-dim="1"` / `剩 100%` 且 `localStorage` 落盘正确。
  - Token 统计整页：侧栏入口「Token 统计」高亮、整页占满主区 `x=280..1280`（侧栏不被遮挡）——修掉了 `.cb-stats` 用 `position:absolute; inset:0` 盖住侧栏的问题；范围切换 7 天/30 天/90 天/全部正常；刷新按钮工作；点击会话明细行能打开对应会话（`uiWorkspace.openSession`）；设置里的「打开 Token 统计 →」会切到整页并自动关闭设置弹窗；点配额卡片同样打开整页，点「新会话」返回对话页。
  - 顺手修掉热重载时 `ctx.theme.register` 撞名（旧实例 effect 清理晚于新实例注册）导致皮肤短暂丢失并报 `theme "chuanban-meadow-light" is not registered` 的问题：撞名时延迟 120 ms 重试一次。
- 配额卡片悬停明细浮层（复刻原版 `#ag-quota-tooltip`，桌面端实机，2026-12-21 补测）：
  - 开合时序（CDP 实测）：悬停后 120ms 时浮层未出现、340ms 已出现（260ms 延迟 + 渲染）；移出后收起；指针从卡片移入浮层保持打开；按 `Esc` 立即收起；再次悬停可重新打开。
  - 几何：浮层 318×400，`portal` 到 `document.body`（`role="dialog"`），左对齐卡片（`alignLeft = 0`）、与卡片间距 7.6px；圆环 / 进度条 / 极简三种卡片样式下位置一致（修正前曾因入场 `translateY + scale(0.985)` 过渡让 `getBoundingClientRect` 量到偏小尺寸，落位后与卡片错开 6px；改用 `offsetWidth / offsetHeight` 量尺寸后稳定）。
  - 内容与交互：两张分组卡片（DeepSeek 账号 · 余额 / 本机 Token 消耗 · 只读）共 5 行明细；`账户余额 ¥52.27` 绿条 52.3%（手动预算 ¥100）、`手动预算 剩 52%`；5h / 7d / 今日均为 `0 tokens` 的灰色空条 + 空闲说明；点浮层内刷新按钮：状态徽标变「读取中」、刷新图标 `cb-qt-spin` 旋转、底栏文案「更新中…」→「刚刚更新」，结束后恢复「实时」；点「Token 统计 →」打开统计整页（`x=264, y=40, 1000×772`）并收起浮层；直接点卡片同样打开统计整页且浮层不残留。
  - 主题适配：草墨石砚浅色（浮层近白、内卡白 72% 透、绿条 `#4e9e60`）与深海石青深色（浮层背景 `#20272c`、文字 `#e4e8e9`、绿条 `#8ec0af`）均实测通过，徽标文字用 business 66% 混 label-primary 提对比；截图 13–17。卡片本体的进度条 / 圆环 / 圆点按 `data-level` 切换 绿 / 黄 / 红 / 灰（阈值为剩余 ≤10% 红、≤25% 黄）。
  - 测试注意：Electron 窗口最小化时 `document.visibilityState === 'hidden'`，渲染进程的 `setTimeout` 会被节流到约 1 秒，悬停延迟测试会“时灵时不灵”；CDP 测试前需恢复窗口并开启 `Emulation.setFocusEmulationEnabled`（或直接人工悬停验证）。
- 皮肤胶囊固定 4 × 2 布局（2026-12-21 补测）：
  - 问题：原 `.cb-capsule` 为 `flex-wrap: wrap`，面板宽度或字体渲染变化时会从 4:4 变成 5:3。
  - 修复：面板里改为两个 `.cb-theme-row`（`flex-wrap: nowrap` + `min-width: 0`），分别渲染 `THEMES.slice(0, 4)` 与 `THEMES.slice(4, 8)`；`.cb-name` 增加省略号兜底，`.cb-tag` 不收缩；类名改名为 `.cb-theme-row` 以避开 dsh 宿主已有的 `.cb-row`（配额样式行）。
  - Web profile（隔离临时 `DSH_HOME` + 无头 Chrome）在视口宽 1500 / 1264 / 1100 / 980 / 820 下分别测 Auto 关 / 开：8 个胶囊始终为 2 行 × 每行 4 个、每行单行不换行、无横向溢出、名称无截断（`scrollWidth <= clientWidth`），点击皮肤切换正常；窄屏（≤960px）自动收紧胶囊间距与色块尺寸。
- 液态玻璃 Glass 开关（2026-12-24 初版 + 同日质感/性能重构，隔离 Web profile + 无头 Chrome / SwiftShader WebGL2）：
  - 上游 `bilalgursen/liquid-glass` 是 React 19 + Tailwind v4 的组件库，整套依赖 `@ui-sdk/*`、Radix 与 Tailwind；这里只取它的 WebGL2 玻璃材质引擎子集（`engine.ts` / `dom-snapshot.ts` / `glass-adapt.ts` / `glass-layer.tsx` / `glass-surface.tsx`，上游 main `38ed8b9`），用 Bun 编成 CJS 单文件（约 216 KB，仅 external `react`）后内联进 `lib/client.js`，不引入其交互组件库与样式框架。为兼容宿主 React 18 还做了两处适配：`GlassStyles()` 改为不返回样式节点（改由插件主样式表一次性注入 `GLASS_CSS`），JSX runtime 由 `build.mjs` 垫到 `React.createElement`。
  - **初版问题定位**：初版把 8 枚胶囊、9 个开关、3 个分段按钮全部挂上 `GlassLayer` 并开 `swell:true`（共 20+ 个 canvas），且设置弹窗/浮层与 8 张卡片叠 `backdrop-filter`。上游引擎会在 `pointermove` 时唤醒绘制、默认 `cursorLight:true`，每个激活的玻璃层都会重绘并重新快照 DOM；桌面端表现为圆角胶囊边缘发糊相互叠压、悬停掉帧明显。无头 Chrome 指针扫过面板的 rAF 间隔：Glass 开约 **287 ms/帧**，关约 **77 ms/帧**（SwiftShader 软件光栅，仅用于定位相对开销）。
  - **重构方案**：① 小控件（胶囊/开关/分段）不再挂 WebGL，改成「玻璃轨道 + CSS 高光透镜」，对应官方 Tabs 选中态；② WebGL 只保留给卡片型宿主：设置胶囊轨道、配额卡片、4 张统计数字卡（打开设置时 2 个 canvas，统计页 5 个），并用上游 `GlassCard` 的 `CARD_OPTICS`（`bendMode:'radial'`、`frostMix:1`、`frostEdge:1`、`saturation:1.5`、`bendDepth:0.7`、`bendCurve:12`、`light:0`、`cursorLight:false`、`shadow:0`，深色 `#282828/62%` + 45% 白边）与 `tint:0.85, blur:3, look:{amount:0.5, adaptive:true}`；③ 去掉设置弹窗与悬停浮层的 `backdrop-filter`，改用近不透明牛奶渐变 + 径向高光 + 内描边，避免鼠标悬停时整块背景反复重合成（同时修掉半透明导致的底层文字透影）；④ 弹窗玻璃类改为命中 `root.closest('[role="dialog"], dialog')` 的最外层圆角外壳（此前误中了内部内容卡片）。
  - **重构后验证**：8 套皮肤逐一切换（Auto 关、Glass 开）：`body[data-chuanban-glass="1"]` 保持，设置面板 `[data-glass-host]` 恒为 2 个（`.cb-quota` + `.cb-capsule`）、ready 2、canvas 2，`.cb-chip/.cb-toggle/.cb-seg` 挂 canvas 数为 0；`.cb-glass-modal` 落在 826×802 的 `role="dialog"` 外壳上；设置弹窗与浮层 `backdrop-filter` 计算值为 `none`。
  - 布局宽度 1500 / 1264 / 1100 / 980 / 820（Glass 开、Auto 关）：8 枚胶囊保持 2 行 × 4 个、每行单行、名称无截断；1500~980 宽时第一组 4 枚开关 + 「还原原生主题」同一行（上下对齐差 ≤2px），820 宽时正常折成两行；`docOv=0`、弹窗无横向溢出。
  - 关闭 Glass：`body[data-chuanban-glass]` 变为 `null`，`[data-glass-host]` / canvas 归零，`.cb-glass-modal` 移除，刷新后保持关闭（默认 `glass: false`）。
  - 悬停明细浮层：改为纯 CSS 玻璃后 `scrollWidth == clientWidth`（316）、`scrollHeight == clientHeight`（352），无 canvas、无内部滚动条；统计页 4 张数字卡 + 配额卡片共 5 个 canvas 均 ready，`docOv=0`。
  - 重构后指针扫过面板的 rAF 间隔：Glass 开约 **105 ms/帧**，关约 **75 ms/帧**（同一 SwiftShader 环境；相对初版 287 ms 明显回落，且仅 2 个静态 canvas，不再随鼠标移动持续重绘）。
  - 下拉菜单对齐官方 `GlassDropdownMenu`（隔离 Web profile + 无头 Chrome，隔离环境浅色「莫兰迪矿灰」/ 深色「深海石青」）：设置页语言菜单、工作区菜单、模式菜单、账号菜单、更多菜单均为 `176px` 起 / `24px` 圆角 / `6px` 内边距；选项 40px 高（模式菜单带说明行 70px 自适应）、16px 圆角、15px/500 字重、8px 14px 内边距、10px 间距；悬停项实测背景分别为 `color(srgb 0.141 0.133 0.122 / 0.1)`（浅色）与 `color(srgb 0.894 0.910 0.914 / 0.1)`（深色），即 `currentColor 10%`；账号菜单 `Ctrl+Alt+,` 快捷键 13px、工作区菜单底部分隔线 + 「添加工作区…」对齐；模式菜单标题与描述排版正常；菜单 `overflow:hidden` 不产生横向溢出（`docOv=0`）。关闭 Glass 后原样恢复宿主菜单（`144px` 宽 / 16px 圆角 / 4px 内边距 / 34px 高选项 / 13px 字重 400 / 12px 选项圆角）。
  - 下拉菜单在 500px 矮窗口下仍固定于视口内（菜单 top=12、bottom=344，尺寸 176×332），不溢出屏幕。
  - 测试范围：隔离 Web profile 的 SwiftShader WebGL2，未改动桌面端运行实例；真实 GPU 下的帧率未单独压测，但已移除导致持续重绘的 `cursorLight` / 大面 `backdrop-filter` / 20+ canvas 因素。
- 液态玻璃全屏 sweep 转场（2026-12-24 补测，隔离 Web profile + 无头 Chrome，硬件 GPU `Intel UHD 730 / ANGLE D3D11` 与 SwiftShader 双环境）：
  - 上游 `GlassActionButton` 依赖 `@ui-sdk/*` + Radix + Tailwind，这里只取其零依赖的 sweep 转场引擎：从上游 `38ed8b9` 原样引入 `glass-gather.ts` / `glass-wave-model.ts` / `glass-wave-renderer.ts` / `glass-sweep.ts`，在 `index.ts` 增导出 `sweepPage / sweepFrom / SWEEP / SWEEP_CSS`，`NOTICE.md` 同步登记，`bun scripts/build-vendor.mjs` 重编 bundle（约 216 KB）、`bun build.mjs` 内联进 `lib/client.js`。
  - 挂载：包装一次 `ctx.layout.selectPanel`，覆盖侧栏「Token 统计 / 插件 / 自动化任务」、会话列表切换、顶栏「新建会话」与统计页会话行 `openSession`；不修改宿主文件。`pointerdown` 记录被点按钮作为圆环起点（设置弹窗内的按钮改从画面中心），`sweepFrom(el, 'center')` 生成 `at / keep / under / span / above` 几何。
  - 颜色：读取当前皮肤 `body` 上的 `--dsw-alias-state-business-primary`（实测莫兰迪矿灰 `#c86d51`、深海石青深色 `#4c7c89`），按 `deep / vivid / light / pale` 四段混色；截图 21 即莫兰迪矿灰下切到插件页时赤陶色玻璃带扫过画面中部（含轻微位移折射与粒光）。
  - 节奏：`tune.wave = { anticipation: 0.12, travel: 1.5, rimFade: 1.2, hairlineLinger: 0.45, hairlineFade: 1.2, particleLife: 1.15 }`，`duration()` 计算约 1.42 秒（上游默认 4.2 秒）；硬件 GPU 下 `html[data-sweep]` 在旧页被裁掉后即移除，波浪 canvas 约 1.4 秒后自动清掉，`html` 上无残留，控制台无新增异常。
  - 验证：浅色莫兰迪矿灰（设置弹窗开启 Glass → 关闭弹窗 → 点侧栏「Token 统计」/「插件」→ 顶栏「新建会话」返回首页）、深色深海石青（点「Token 统计」）均成功切页并播放圆环波浪；被波浪覆盖的侧栏项/页面按钮仍可正常点击（点击即导航）；关闭 Glass 后 `glass` 属性为 `null`，点击面板 1.2 秒内直接切页，全程无 `html[data-sweep]`、无 `canvas[data-sweep-band]`（`bandMax = 0`）；`prefers-reduced-motion`、无 WebGL2、无 `startViewTransition` 或页面隐藏时走原 `selectPanel` 兜底。
  - 测试注意：`Page.captureScreenshot` 在 SwiftShader 下会阻塞渲染线程 1–2 秒导致截帧时刻失真，验证时长/生命周期改用页面内 40ms 计时器记录 `data-sweep` 与 `canvas[data-sweep-band]` 出现/消失；在启用硬件 GPU 的无头 Chrome 下（`--enable-gpu --use-angle=d3d11`）效果与截图更接近真实桌面端。

---

## 卸载与恢复

```powershell
bun install.mjs uninstall            # 移除补丁行（desktop + web），保留运行时目录
bun install.mjs uninstall --keep-files   # 同上
bun install.mjs uninstall --profile web  # 只移除某个 profile
```

卸载后若要连运行时一起删除：`Remove-Item -Recurse -Force "$HOME\.dsh\chuanban-theme-patch"`（会一并删掉其中的 `user/.usage-cache.json` 扫描缓存）。若想完全回到安装前，可把 `cordis.patch.yml.chuanban.bak` 覆盖回 `cordis.patch.yml`（本插件写入的是带标记的独立块，正常无需手工恢复）。浏览器端残留的 `localStorage` 键 `chuanban.dsh.theme.v1`（皮肤 + 配额偏好）与 `chuanban.dsh.quota.v1`（历史最高余额）无害，可在开发者工具里清掉。

## 已知限制

- 适配的是 dsh **0.3.0-rc.4** 的客户端插件体系与令牌名；dsh 升版若改动 `ctx.theme` / `ctx.slots` 接口或令牌表，需要按新版调整 `core/tokens.mjs` 与 `src/plugin.js`。
- dsh 原生「外观：浅色 / 深色 / 跟随系统」一行仍然存在：皮肤生效时它不会切回原生（本插件会重新断言回皮肤），要回原生请用面板里的「还原原生主题」。
- 桌面端由 Electron 预加载脚本把 `html[data-ds-theme-source]` 同步为系统原生深浅色：皮肤固定为浅/深时原生标题栏/菜单随之变化，属于预期行为。
- 仅做配色令牌、部分字体与 CSS 打磨、外置配额卡片与 Token 统计；不含原版 Antigravity 的汉化（dsh 原生已有中文界面）。
- **配额卡片不是 dsh 官方配额**：dsh 的 DeepSeek 账号接口只提供余额（充值钱包 + 赠送钱包），没有订阅制的 5h / 7d 额度百分比。卡片主行显示的是账号余额，百分比 = 余额 ÷（预算或本地记录的历史最高余额）；「5h / 7d 消耗」是本机会话日志里滚动窗口内的 Token 用量，换机器或清掉 `~/.dsh/sessions` 后不再计入；未登录账号时只显示本机用量。
- **Token 统计依赖会话日志格式**：dsh 目前把会话写成 `~/.dsh/sessions/**/session[.vN].jsonl.zstd`，统计只认 `assistant/message` 里的 `usage` 字段；若 dsh 升版改了日志结构或换了位置，需要相应调整 `core/usage-scan.mjs`（并改 `CACHE_VERSION` 让旧缓存失效）。统计不包含 Web 端/其他设备上的会话，也不会读取历史压缩包式导出。
- 桌面端若被强制结束进程后立刻重启，偶发 Electron 首屏 `ERR_FAILED (-2) loading 'dsh-app://app/'` 竞态（与本插件无关，先杀干净所有 `DeepSeek Harness` 进程等 3–5 秒再启动即可）；重新执行 `install` 覆盖运行时文件后立刻刷新，可能遇到一次 `client.js?rev=… 404` 的模块导入失败，再刷新一次或重启即可。
- **液态玻璃依赖 WebGL2**：`GlassLayer` 的磨砂/折射高光需要 WebGL2；不支持或禁用 WebGL2 时，胶囊轨道、配额卡片与统计数字卡会退化为近不透明的 CSS 玻璃渐变（无实时模糊），开关功能仍可正常开合。为保性能，WebGL 只用于卡片型表面（设置面板 2 个 canvas、统计页 5 个），小控件与弹窗/浮层走纯 CSS；设置弹窗与悬停浮层不使用 `backdrop-filter`，因此在高对比复杂内容上呈牛奶渐变而非实时背景模糊。sweep 转场额外依赖 `document.startViewTransition`，只作用于主面板 / 会话切换（不拦截设置弹窗、下拉菜单等局部交互），系统开启「减少动态效果」或页面隐藏时自动跳过，直接切页。

## License 与致谢

- 本项目：MIT，见 [LICENSE](LICENSE)。
- 配色种子与产品思路来自 **[Anarcadia/chuanban-antigravity-theme-patch](https://github.com/Anarcadia/chuanban-antigravity-theme-patch)**（作者：忒修斯的船板 / Anarcadia，MIT License），8 套皮肤的色值均移植自其 `tokens/themes/*.json`，仅做了 DeepSeek Harness 设计令牌映射与界面适配。感谢原作者的配色与打磨。
- 液态玻璃材质引擎取自 **[bilalgursen/liquid-glass](https://github.com/bilalgursen/liquid-glass)**（MIT License，上游 main `38ed8b9b2792e80cc6878230f395318a9c1d4d61`，2026-12-23）；仅 vendor 了 `engine.ts` / `dom-snapshot.ts` / `glass-adapt.ts` / `glass-layer.tsx` / `glass-surface.tsx` 并做了 React 18 兼容适配（详见 `src/vendor/liquid-glass/NOTICE.md` 与随附的 `LICENSE`）。
- DeepSeek Harness 为其各自权利人所有；本项目与 DeepSeek 官方无关，仅为社区主题补丁。