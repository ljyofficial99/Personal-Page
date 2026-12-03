# Lee Jing Yang 个人网站

线上网址：https://aboutme.leejingyang.workers.dev/

每个版本具体改了什么，见 [CHANGELOG.md](CHANGELOG.md)。

---

## 1. 网站是怎么组成的

```
src/
├── _includes/
│   └── base.njk      ← 共用模板：<head>（含 GTM）、顶部导航、页尾
├── index.njk         ← 首页内容
├── tdcx.njk          ← TDCX 页面内容
├── orix.njk          ← ORIX 页面内容
├── wkpl.njk          ← WKPL 页面内容
├── style.css         ← 全站样式
├── og-image.png      ← 分享到社交媒体时显示的图片
└── assets/
    └── journey-map.svg  ← 路线图的独立备份
eleventy.config.js    ← 网站生成工具（Eleventy）的设定
wrangler.jsonc        ← Cloudflare 部署设定
package.json          ← 工具清单和指令
```

每个页面在上线前，都会由 Eleventy 把「共用模板」加上「该页内容」拼成完整的 HTML，放进 `_site/` 文件夹，再由 Cloudflare 发布。`_site/` 是自动生成的，不要手动修改，也不放进 GitHub。

## 2. 要改什么，改哪里

| 要改的东西 | 改哪个文件 | 影响范围 |
|---|---|---|
| 首页某个区块的文字或内容 | `src/index.njk` | 只影响首页 |
| 某个职位页面的内容 | `src/tdcx.njk` / `src/orix.njk` / `src/wkpl.njk` | 只影响该页 |
| 某一页的标题、搜索描述、分享文字 | 该页文件最上方 `---` 之间的设定 | 只影响该页 |
| 顶部导航、页尾 | `src/_includes/base.njk` | **全部页面** |
| GTM 代码、字体、图标 | `src/_includes/base.njk` | **全部页面** |
| 颜色、字号、排版 | `src/style.css` | 用到该样式的所有地方 |

### 同一份内容出现在多处（改时要一起改）
- 花店案例：首页 Results 区 + `tdcx.njk` 的 `#flower`
- Improvements：首页摘要 + `tdcx.njk` / `orix.njk` 的详细版
- 各职位简介：首页 Background 卡片 + 首页 Career 卡片 + 该职位页面

### 每页最上方的设定（front matter）
```
layout: "base.njk"        使用哪个共用模板
permalink: "/tdcx.html"   生成的文件名，不要改（见第 4 节）
home: false               只有首页是 true，决定导航链接的写法
title / description / og_url / og_title / og_description   该页的标题与分享信息
```

## 3. 本地预览与上线

```bash
npm install      # 第一次使用时安装工具
npm start        # 本地预览：打开 http://localhost:8080
npm run build    # 只生成网站到 _site/，不预览
```

**上线流程：** 推送到 GitHub 的 `main` 分支 → Cloudflare 自动执行 `npx wrangler deploy` → 先跑 `npm run build` 生成 `_site/` → 发布 `_site/`。通常 1 到 2 分钟完成。

如果生成失败，Cloudflare 会保留上一个成功的版本，线上网站不会坏掉。可以在 Cloudflare 后台 **Workers & Pages → aboutme → Deployments** 看到每次部署的记录。

## 4. 数据追踪注意事项

- **GTM**：代码放在 `base.njk` 的 `<head>` 最上方，所有页面自动都有，新增页面也会自动带上。Container ID：`GTM-PWZHMC8V`。不要删除或移动这段代码。
- **网址（GA4 的 Page path）**：Cloudflare 会把 `.html` 的网址自动转到不带 `.html` 的网址，所以 GA4 记录的路径是 `/`、`/tdcx`、`/orix`、`/wkpl`。
- **不要改 `permalink`**：改了文件名，网址就会变，GA4 里新旧数据会分成两个路径，前后无法直接比较。
- **区块 ID（可用于 Element Visibility 触发器）**：
  - 首页：`#background`、`#approach`、`#stories`、`#capabilities`、`#experience`、`#education`、`#contact`
  - TDCX：`#stakeholders`、`#flower`、`#dashboard`、`#recovery`、`#pmax`、`#records`
  - ORIX：`#composite`、`#template`

  改名或删除这些 ID，GTM 里用到它们的触发器会失效，站内指向它们的链接也会失效。

## 5. 回滚

- **整站回到改版前（v2）**：GitHub 分支 `backup-v2-before-rewrite`
- **撤销某一次修改**：在 GitHub 对该次 commit 执行 revert
- **临时退回上一个线上版本**：Cloudflare 后台 **Deployments** 里选旧版本 rollback
