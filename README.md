# SuanSuan Tools

Official website: **https://suanss.com/**

Independent web utilities, local-first Android applications, and open-source engineering tools under `suanss.com`.

## Live Directory

### Web Utilities
- **CutImage**: https://imagetools.suanss.com/ — Browser-local image compression, resize, crop, format conversion, PNG favicons, and SVG tracing ([GitHub](https://github.com/dhs964057117/image-resize)).
- **DevTools 极客工具箱**: https://json.suanss.com/ — 12 browser-local developer utilities including JSON formatter/validator, Base64, Unix timestamps, JWT decoder, Regex, Hash, Diff, and Cron ([GitHub](https://github.com/dhs964057117/json-tools)).
- **AppPreviewed**: https://preview.suanss.com/ — Create App Store and Google Play screenshots and device mockups in the browser.

### Android & Local Sharing
- **SnapSaver Browser**: https://snapsaver.suanss.com/ — Official product site and troubleshooting documentation for the Android app ([GitHub](https://github.com/dhs964057117/snapsaver)).
- **Xshare: File Transfer**: https://xshare.suanss.com/ — Direct local-network file sharing between Android devices and browsers with QR pairing and SHA-256 verification.
- **TestFlight**: https://testflight.suanss.com/ — Peer-to-peer Android closed testing platform for Google Play's 14-day physical-device testing requirement.

### Open Source Projects
- **Titan-Downloader**: https://github.com/dhs964057117/Titan-Downloader — High-concurrency Kotlin/Android download engine supporting HTTP/HTTPS, HLS/M3U8, WorkManager, and breakpoint resumption (Apache-2.0).
- **Antigravity-mobile**: https://github.com/dhs964057117/Antigravity-mobile — Mobile companion for monitoring and controlling Antigravity AI coding sessions via MorphDOM and Cloudflare Zero-Trust Tunnel (GPL-3.0).

## Local Build, Check & Preview

Requires Node.js 18+ (zero external npm dependencies):

```sh
npm run build
node scripts/check.mjs
npm run preview
```

`npm run build` copies only the 11 public files (`index.html`, `about.html`, `privacy.html`, `404.html`, `styles.css`, `favicon.svg`, `robots.txt`, `sitemap.xml`, `ads.txt`, `_headers`, `_redirects`) into `dist/`.

## Cloudflare Pages Deployment (Git Integration)

- **Framework preset**: `None`
- **Production branch**: `main`
- **Build command**: `npm run build`
- **Build output directory**: `dist`
- **Custom domain**: `suanss.com` (`www.suanss.com` 301 redirects to `https://suanss.com/` via Cloudflare Redirect Rules)
