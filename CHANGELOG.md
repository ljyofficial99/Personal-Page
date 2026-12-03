# 更新记录

## v3.1 — 2026-12-03：共用模板（不改内容）

### 改了什么
- 网站改用 Eleventy 生成。`<head>`（含 GTM）、顶部导航、页尾只写一次，放在 `src/_includes/base.njk`，4 个页面共用。
- 每页只保留自己的内容：`src/index.njk`、`src/tdcx.njk`、`src/orix.njk`、`src/wkpl.njk`。
- 新增 `wrangler.jsonc`：Cloudflare 部署时先生成网站，再发布 `_site/`。Cloudflare 后台的设定不需要改。
- 新增 `README.md`：说明文件结构、要改什么改哪里、数据追踪注意事项和回滚方式。

### 为什么改
- 以前改导航或 GTM，要 4 个文件各改一次，容易漏改。现在改一个文件，全部页面同步更新。
- 以后新增页面，会自动带上 GTM、导航和页尾。

### 对数据追踪的影响：无
上线前把生成的 4 个页面和改版前的线上版本逐行对比过：
- **GTM 代码**：一样，仍在每页 `<head>` 最上方。
- **页面内容、按钮、区块 ID、链接**：完全一样。
- **网址**：不变（`/`、`/tdcx`、`/orix`、`/wkpl`），GA4 的 Page path 前后可以直接比较。
- **只有以下写法上的统一，不影响显示和追踪：**
  - 首页 `<head>` 的写法改成和子页面一致（`<meta charset="utf-8">`、`<!doctype html>`）。
  - 首页原本从本地文件 `css2` 载入字体，改成和子页面一样直接从 Google Fonts 载入。字体和字重完全相同，`css2` 文件已删除。
  - 搜索描述里的英文撇号（'）改用 HTML 编码（`&#39;`），浏览器显示的文字一样。

### 文件位置变动
- `index.html`、`tdcx.html`、`orix.html`、`wkpl.html` → 改为 `src/` 下的 `.njk` 文件，上线时自动生成同名的 `.html`。
- `style.css`、`og-image.png`、`assets/` → 移到 `src/` 下。

---

## v3.0 — 2026-12-03：内容改写

改版前的版本备份在 GitHub 分支 `backup-v2-before-rewrite`。

### 全站
- 用词从口语化改成精炼、专业的语气，保留第一人称。
- 所有工作经历一律按新到旧排列：TDCX → WKPL → ORIX。
- 优化方法只写到策略层级，不公开具体操作规则（保护专业 know-how）。
- 所有客户案例匿名，不出现客户名称、地址或账户数据。
- 搬迁意向改为 Kuala Lumpur 或 Singapore。

### 首页
| 区块 | 调整 |
|---|---|
| Hero | 标题保留原句；上方新增身份标签「Digital & Performance Marketing · Google Ads · Malaysia」；介绍段重写 |
| Background（原「3 Roles」） | 公司名放最大 → 核心能力清单 → 一句说明这段经历带来什么 |
| Approach | 路线图保留不变，文案重写；原「How I work」5 个步骤并入此区 |
| Results（原「Success stories」） | 花店案例改成完整案例（Context / Common approach / My analysis / Decision / Outcome），标题直接写明案例和结果，注明预算未增加 |
| Results | 新增「Average results by campaign objective」：转化约 +20%、ROAS 约 +20%、CPA 约 −15%，注明为跟进客户的平均值，三者分开、不合并 |
| Results | 「Improvements I initiated」：每项写成 Problem / Action / Result |
| Capabilities | 由平铺清单改为 6 组能力，每组连到站内证据 |
| Recognition | ORIX 一项移到 Results，避免重复；ORIX 的说法更正为「HQ 派人来学，Melaka branch 采用简化版」，不再写 HQ 采用 |
| Career | 拿掉「Finding the right audience」等叙事标签 |
| Education | 删除 Hootsuite 2021、SEO: Optimize Your Social Media Profiles 两张证书 |
| Contact | 求职方向：Digital / Performance Marketing，加 Marketing Analyst、Marketing Operations、Business Analyst |
| 导航 | Background / Approach / Results / Experience / Contact |

### TDCX 页面
- 删除季度时间细节（原「final two quarters」在 agency 团队的说法不准确）。
- 诊断方法、测试做法改为策略层级；删除内部工具名称（consultation script、ticket-routing guide 等）。
- 新增「Who I worked with」：business owners、budget owners、client staff、agencies、web developers、internal teams。
- 花店完整案例放在此页 `#flower`，首页「Read the case」可以直接跳到这里。
- 注明 TDCX 是外包项目，本人受雇于 TDCX，不是 Google。

### ORIX 页面
- Composite credit assessment 更正：所有文书和准备工作由本人完成，与 HQ Senior Vice President 合作处理；SVP 派 marketing associate 来学；Melaka branch 把简化版收进 branch document 作为 template。
- 文案统一为英式拼写，用词改为专业语气。

### WKPL 页面
- 分成「Operations I handled」（执行）和「Analysis I provided」（分析与建议）两部分，不写成本人做决策。
- 新增：记录和监控 inventory、提供季节性分析以平衡 supply 与 demand。

### 数据追踪
- 三个子页面补上 GTM 代码（原本只有首页有），使用 GTM 后台「Install manually」提供的官方代码。
- 路线图另存为 `assets/journey-map.svg` 作为备份。
