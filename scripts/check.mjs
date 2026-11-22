import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');

for (const file of ['index.html', 'about.html', 'privacy.html', '404.html']) {
  const html = fs.readFileSync(path.join(dist, file), 'utf8');
  assert.equal((html.match(/<h1\b/g) || []).length, 1, `${file}: expected 1 h1`);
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
  'https://github.com/dhs964057117/Titan-Downloader',
  'https://github.com/dhs964057117/Antigravity-mobile',
]) {
  assert.ok(idx.includes(url), `Missing expected directory link: ${url}`);
}

console.log('PASS: suanss-home dist validated (4 HTML pages, JSON-LD, all 7 project links).');
