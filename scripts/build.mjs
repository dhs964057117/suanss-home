import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GUIDES } from './guides-data.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ORIGIN = 'https://suanss.com';

const publicFiles = [
  'index.html',
  'about.html',
  'privacy.html',
  '404.html',
  'styles.css',
  'favicon.svg',
  'robots.txt',
  'ads.txt',
  'app-ads.txt',
  '_headers',
  '_redirects',
];

const escapeHtml = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const jsonLd = (obj) => JSON.stringify(obj, null, 2).replace(/</g, '\\u003c');

const headerHtml = (active = '') => `  <a class="skip-link" href="#main-content">Skip to main content</a>
  <header class="site-header">
    <div class="header-inner">
      <a class="brand" href="/">
        <span class="brand-mark" aria-hidden="true">S</span>
        <span>SuanSuan</span>
      </a>
      <nav class="nav" aria-label="Primary navigation">
        <a href="/#web-tools">Web Tools</a>
        <a href="/#mobile-apps">Android &amp; Sharing</a>
        <a href="/guides/"${active === 'guides' ? ' aria-current="page"' : ''}>Guides</a>
        <a href="/about">About</a>
        <a href="/privacy">Privacy</a>
      </nav>
      <button type="button" class="theme-toggle" id="theme-toggle" aria-label="Toggle color theme" title="Toggle light or dark theme">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>
      </button>
    </div>
  </header>`;

const footerHtml = () => `  <footer class="site-footer">
    <div class="footer-inner">
      <div class="footer-row">
        <span>© 2026 SuanSuan Tools (suanss.com). Independent web, Android &amp; open-source utilities.</span>
        <nav class="footer-links" aria-label="Footer site links">
          <a href="/guides/">Guides</a>
          <a href="/about">About</a>
          <a href="/privacy">Privacy</a>
          <a href="/sitemap.xml">Sitemap</a>
          <a href="https://github.com/dhs964057117" target="_blank" rel="noopener noreferrer">GitHub</a>
        </nav>
      </div>
      <div class="footer-row">
        <nav class="footer-links" aria-label="Products directory">
          <a href="https://imagetools.suanss.com/">CutImage</a>
          <a href="https://json.suanss.com/">DevTools</a>
          <a href="https://preview.suanss.com/">AppPreviewed</a>
          <a href="https://snapsaver.suanss.com/">SnapSaver</a>
          <a href="https://xshare.suanss.com/">Xshare</a>
          <a href="https://testflight.suanss.com/">TestFlight</a>
          <a href="https://tidyflip.suanss.com/">TidyFlip</a>
          <a href="https://github.com/dhs964057117/Titan-Downloader" target="_blank" rel="noopener noreferrer">Titan-Downloader</a>
          <a href="https://github.com/dhs964057117/Antigravity-mobile" target="_blank" rel="noopener noreferrer">Antigravity-mobile</a>
        </nav>
      </div>
    </div>
  </footer>
  <script>
    (function () {
      var root = document.documentElement;
      var toggle = document.getElementById('theme-toggle');
      try {
        var saved = localStorage.getItem('suanss-theme');
        if (saved === 'light' || saved === 'dark') root.setAttribute('data-theme', saved);
      } catch (e) {}
      if (toggle) {
        toggle.addEventListener('click', function () {
          var current = root.getAttribute('data-theme');
          var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
          var next = current === 'dark' ? 'light' : current === 'light' ? 'dark' : (prefersDark ? 'light' : 'dark');
          root.setAttribute('data-theme', next);
          try { localStorage.setItem('suanss-theme', next); } catch (e) {}
        });
      }
    })();
  </script>`;

function renderPage({ title, description, canonical, schema, body, active = 'guides' }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <link rel="canonical" href="${canonical}">
  <meta name="google-adsense-account" content="ca-pub-1351402912518551">
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="SuanSuan Tools">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:url" content="${canonical}">
  <meta name="twitter:card" content="summary">
  <meta name="twitter:title" content="${escapeHtml(title)}">
  <meta name="twitter:description" content="${escapeHtml(description)}">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/styles.css">
  <script type="application/ld+json">${jsonLd(schema)}</script>
</head>
<body>
${headerHtml(active)}
  <main id="main-content">
${body}
  </main>
${footerHtml()}
</body>
</html>
`;
}

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });

for (const file of publicFiles) {
  fs.copyFileSync(path.join(root, file), path.join(dist, file));
}

const guidesDir = path.join(dist, 'guides');
fs.mkdirSync(guidesDir, { recursive: true });

const guidesIndexCards = GUIDES.map(
  (g) => `        <article class="card">
          <div class="card-top">
            <span class="chip">${escapeHtml(g.category)}</span>
            <span class="card-badge">${escapeHtml(g.readTime)}</span>
          </div>
          <div>
            <h3><a href="/guides/${g.slug}">${escapeHtml(g.title)}</a></h3>
            <p class="card-domain">Updated ${escapeHtml(g.published)}</p>
          </div>
          <p>${escapeHtml(g.description)}</p>
          <div class="card-actions">
            <a class="card-cta" href="/guides/${g.slug}">
              <span>Read Guide</span>
              <span aria-hidden="true">→</span>
            </a>
            <div class="card-sublinks">
              <a href="${g.relatedUrl}">${escapeHtml(g.relatedName)}</a>
            </div>
          </div>
        </article>`
).join('\n');

const guidesIndexHtml = renderPage({
  title: 'Engineering & Mobile App Guides — SuanSuan Tools',
  description:
    'Original engineering guides covering Google Play 14-day closed testing, Android Wi-Fi Direct file transfer, HLS/M3U8 vs MP4 streaming, Store screenshot dimensions, WebP/JPEG Canvas encoding, and 64-bit JSON debugging.',
  canonical: `${ORIGIN}/guides/`,
  schema: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${ORIGIN}/` },
          { '@type': 'ListItem', position: 2, name: 'Guides', item: `${ORIGIN}/guides/` },
        ],
      },
      {
        '@type': 'CollectionPage',
        name: 'SuanSuan Engineering & Mobile App Guides',
        url: `${ORIGIN}/guides/`,
        hasPart: GUIDES.map((g) => ({
          '@type': 'Article',
          headline: g.title,
          url: `${ORIGIN}/guides/${g.slug}`,
          datePublished: g.published,
        })),
      },
    ],
  },
  body: `    <section class="hero">
      <p class="eyebrow">Technical Library · suanss.com/guides</p>
      <h1>Practical guides for Android publishing, local networking &amp; web tools.</h1>
      <p class="hero-sub">Deep engineering notes written by SuanSuan Tools—covering Google Play compliance, offline Android transfers, streaming media containers, image optimization, and client-side JSON safety.</p>
    </section>
    <section class="section" aria-labelledby="all-guides-heading">
      <div class="section-header">
        <h2 id="all-guides-heading">All Published Guides (${GUIDES.length})</h2>
        <p>Independent technical documentation paired with free web and Android utilities.</p>
      </div>
      <div class="grid grid-3">
${guidesIndexCards}
      </div>
    </section>`,
});
fs.writeFileSync(path.join(guidesDir, 'index.html'), guidesIndexHtml, 'utf8');

for (const g of GUIDES) {
  const otherGuides = GUIDES.filter((item) => item.slug !== g.slug)
    .slice(0, 3)
    .map((item) => `        <li><a href="/guides/${item.slug}">${escapeHtml(item.title)}</a></li>`)
    .join('\n');

  const articleHtml = renderPage({
    title: `${g.title} — SuanSuan Guides`,
    description: g.description,
    canonical: `${ORIGIN}/guides/${g.slug}`,
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${ORIGIN}/` },
            { '@type': 'ListItem', position: 2, name: 'Guides', item: `${ORIGIN}/guides/` },
            { '@type': 'ListItem', position: 3, name: g.title, item: `${ORIGIN}/guides/${g.slug}` },
          ],
        },
        {
          '@type': 'Article',
          headline: g.title,
          description: g.description,
          datePublished: g.published,
          dateModified: g.published,
          mainEntityOfPage: `${ORIGIN}/guides/${g.slug}`,
          author: { '@type': 'Organization', '@id': `${ORIGIN}/#organization`, name: 'SuanSuan Tools', url: `${ORIGIN}/` },
          publisher: { '@type': 'Organization', '@id': `${ORIGIN}/#organization`, name: 'SuanSuan Tools', url: `${ORIGIN}/` },
        },
      ],
    },
    body: `    <nav class="guide-breadcrumb" aria-label="Breadcrumb">
      <a href="/">Home</a>
      <span aria-hidden="true">/</span>
      <a href="/guides/">Guides</a>
      <span aria-hidden="true">/</span>
      <span>${escapeHtml(g.category)}</span>
    </nav>
    <article class="prose-card">
      <p class="eyebrow">${escapeHtml(g.category)}</p>
      <h1>${escapeHtml(g.title)}</h1>
      <div class="guide-meta">
        <span>By SuanSuan Tools</span>
        <span>Updated ${escapeHtml(g.published)}</span>
        <span>${escapeHtml(g.readTime)}</span>
      </div>
${g.bodyHtml}
      <div class="guide-callout">
        <h2>Try the Companion Tool: ${escapeHtml(g.relatedName)}</h2>
        <p>Built by SuanSuan Tools to handle this workflow locally without unnecessary cloud uploads or sign-up friction.</p>
        <a class="pill-btn pill-btn-primary" href="${g.relatedUrl}">${escapeHtml(g.relatedCta)} →</a>
      </div>
      <h2>More Engineering Guides</h2>
      <ul>
${otherGuides}
      </ul>
    </article>`,
  });
  fs.writeFileSync(path.join(guidesDir, `${g.slug}.html`), articleHtml, 'utf8');
}

const sitemapUrls = [
  { loc: `${ORIGIN}/`, lastmod: '2026-12-19' },
  { loc: `${ORIGIN}/guides/`, lastmod: '2026-12-19' },
  ...GUIDES.map((g) => ({ loc: `${ORIGIN}/guides/${g.slug}`, lastmod: g.published })),
  { loc: `${ORIGIN}/about`, lastmod: '2026-12-19' },
  { loc: `${ORIGIN}/privacy`, lastmod: '2026-12-19' },
];

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
  </url>`
  )
  .join('\n')}
</urlset>
`;

fs.writeFileSync(path.join(root, 'sitemap.xml'), sitemapXml, 'utf8');
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemapXml, 'utf8');

console.log(`Built suanss-home dist/ with ${publicFiles.length} root files, ${GUIDES.length + 1} guide pages, and ${sitemapUrls.length} sitemap URLs.`);
