# Cloudflare Pages 部署清单 (Click Ops)

目标: 将本仓库部署到 Cloudflare Pages 并绑定自定义域名 `kuoo.kuoo.uk`.

## 0. 前置
- 你已在 GitHub 上有一个仓库(例如 `duoglas/kuoo-navsite`).
- 你已在 Cloudflare 登录并能访问 `kuoo.uk` zone.

## 1. 创建 Pages 项目
1) Cloudflare Dashboard -> Workers & Pages -> Create application -> Pages
2) Connect to Git
3) 选择仓库 `duoglas/kuoo-navsite`
4) Framework preset: None
5) Build command: 留空
6) Build output directory: `.` (点)
7) 保存并部署

部署完成后会得到一个 `*.pages.dev` 域名.

## 2. 绑定自定义域名 kuoo.kuoo.uk
1) 进入该 Pages 项目 -> Custom domains
2) Add custom domain: `kuoo.kuoo.uk`
3) 按 Cloudflare 提示完成 DNS

通常 Cloudflare 会自动在同一账户下管理 DNS. 若需要手动:
- 增加 CNAME 记录: `kuoo` -> `<your-project>.pages.dev`

## 3. HTTPS 验证
- 等待证书签发完成(一般几分钟)
- 打开 `https://kuoo.kuoo.uk`

## 4. 验收
- 首页加载正常
- 搜索框可过滤卡片
- 点击链接新标签打开
