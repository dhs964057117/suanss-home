import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');

const publicFiles = [
  'index.html',
  'about.html',
  'privacy.html',
  '404.html',
  'styles.css',
  'favicon.svg',
  'robots.txt',
  'sitemap.xml',
  'ads.txt',
  '_headers',
  '_redirects',
];

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });

for (const file of publicFiles) {
  fs.copyFileSync(path.join(root, file), path.join(dist, file));
}

console.log(`Built suanss-home dist/ with ${publicFiles.length} public files.`);
