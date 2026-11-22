# SuanSuan Tools Root Portal (`https://suanss.com/`)

轻量静态根域品牌导航主页，用于解决 `suanss.com` 与 `snapsaver.suanss.com` 双域名重复问题，并为三个子站提供清晰的品牌枢纽与自然内链入口。

## 部署到 Cloudflare Pages

1. 新建 Cloudflare Pages 项目（如 `suanss-home`），Framework preset 选 `None`，构建命令留空，输出目录设为 `.`（或使用 `npx wrangler pages deploy . --project-name=suanss-home` 发布）。
2. 在原 `snapsaverbrowser` 项目的 **Custom domains** 中移除 `suanss.com` 与 `www.suanss.com`（仅保留 `snapsaver.suanss.com`）。
3. 在新项目 `suanss-home` 的 **Custom domains** 中绑定 `suanss.com`。
4. 在 Cloudflare 域名 **Rules → Redirect Rules** 中添加 `www` 永久重定向规则：
   - 匹配条件：`Hostname equals www.suanss.com`
   - 目标 URL（动态）：`concat("https://suanss.com", http.request.uri.path)`
   - 状态码：`301`（保留查询字符串）
5. 上线后检查：
   - `https://suanss.com/`、`https://suanss.com/about`、`https://suanss.com/privacy` 返回 `200`
   - `https://suanss.com/ads.txt` 返回 `200` 且包含 `pub-1351402912518551`
   - `https://suanss.com/nonexistent-check` 返回 `404` + `X-Robots-Tag: noindex`
   - `https://www.suanss.com/` 301 跳转至 `https://suanss.com/`
6. 在 Google Search Console 提交 `https://suanss.com/sitemap.xml`。
