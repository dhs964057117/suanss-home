import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GUIDES } from './guides-data.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');

const htmlFiles = [
  'index.html',
  'about.html',
  'privacy.html',
  '404.html',
  'guides/index.html',
  ...GUIDES.map((g) => `guides/${g.slug}.html`),
];

for (const file of htmlFiles) {
  const html = fs.readFileSync(path.join(dist, file), 'utf8');
  assert.equal((html.match(/<h1\b/g) || []).length, 1, `${file}: expected 1 h1`);
  assert.ok(!html.includes('adsbygoogle'), `${file}: must not inject AdSense scripts on suanss.com`);
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    JSON.parse(m[1]);
  }
}

const idx = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
for (const url of [
  'https://imagetools.suanss.com/',
  'https://json.suanss.com/',
  'https://preview.suanss.com/',
  'https://snapsaver.suanss.com/',
  'https://xshare.suanss.com/',
  'https://testflight.suanss.com/',
  'https://tidyflip.suanss.com/',
  'https://github.com/dhs964057117/Titan-Downloader',
  'https://github.com/dhs964057117/Antigravity-mobile',
  '/guides/',
]) {
  assert.ok(idx.includes(url), `Missing expected directory link: ${url}`);
}

const sitemap = fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8');
for (const g of GUIDES) {
  assert.ok(sitemap.includes(`https://suanss.com/guides/${g.slug}`), `Sitemap missing guide ${g.slug}`);
}

console.log(`PASS: suanss-home dist validated (${htmlFiles.length} HTML pages, JSON-LD, all 8 project links + ${GUIDES.length} guides).`);
