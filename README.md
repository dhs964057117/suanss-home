# SuanSuan Tools

Official website: **https://suanss.com/**

Independent web utilities and Android software hub under `suanss.com`. This repository serves the root domain portal (`https://suanss.com/`), providing a lightweight brand directory, privacy disclosure, and direct links to each dedicated product subdomain.

## Live Products

- **Root Portal**: https://suanss.com/
- **CutImage — Online Image Tools**: https://imagetools.suanss.com/ (local browser image compression, resize, crop, convert, PNG favicons, and SVG tracing)
- **DevTools 极客工具箱**: https://json.suanss.com/ (12 browser-local developer utilities including JSON formatter/validator, Base64, Unix timestamps, JWT decoder, Regex, Hash, Diff, and Cron)
- **SnapSaver Browser for Android**: https://snapsaver.suanss.com/ (official product documentation and troubleshooting for Android 7.0+)

## Local Build & Verification

Requires Node.js 18+ (zero external npm dependencies):

```sh
npm run build
```

`npm run build` copies only the 11 public files (`index.html`, `about.html`, `privacy.html`, `404.html`, `styles.css`, `favicon.svg`, `robots.txt`, `sitemap.xml`, `ads.txt`, `_headers`, `_redirects`) into `dist/`.

## Cloudflare Pages Deployment (Git Integration)

- **Framework preset**: `None`
- **Production branch**: `main`
- **Build command**: `npm run build`
- **Build output directory**: `dist`
- **Custom domain**: `suanss.com` (`www.suanss.com` 301 redirects to `https://suanss.com/` via Cloudflare Redirect Rules)
