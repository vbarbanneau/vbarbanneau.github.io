// Checks the built site (dist/): internal links and anchors, files, nothing loaded from another site,
// weights. Lists the facts still to be completed; with --publish they are errors, so that no
// "À compléter par Victor" goes online. Run after `npm run build`.
import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const files = walk(dist);
const pages = files.filter((f) => f.endsWith('.html'));
const errors = [], todo = [];
let links = 0;

const resolve = (page, href) => {
  const url = new URL(href, 'https://x/' + path.relative(dist, page).replaceAll('\\', '/'));
  let file = path.join(dist, decodeURIComponent(url.pathname));
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
  return { file, hash: url.hash.slice(1) };
};
for (const page of pages) {
  const html = fs.readFileSync(page, 'utf8'), name = path.relative(dist, page);
  for (const [, attr, value] of html.matchAll(/\s(href|src|srcset|poster|data-src|data-poster|data-href-fr|data-href-en)="([^"]*)"/g)) {
    if (/^(https?:|mailto:|data:|#$)/.test(value)) continue;
    for (const one of attr === 'srcset' ? value.split(',').map((v) => v.trim().split(' ')[0]) : [value]) {
      links++;
      const { file, hash } = resolve(page, one);
      if (!fs.existsSync(file)) errors.push(`${name}: ${attr} "${one}" does not exist`);
      else if (hash && !fs.readFileSync(file, 'utf8').includes(`id="${hash}"`)) errors.push(`${name}: anchor "${one}" does not exist`);
    }
  }
  for (const [tag] of html.matchAll(/<(?:script|img|video|source|iframe|link)\b[^>]*>/g)) {
    if (/\s(?:src|srcset|href)="(?:https?:)?\/\//.test(tag) && !/rel="canonical"/.test(tag)) errors.push(`${name}: loaded from another site: ${tag}`);
  }
  for (const [, film, more] of html.matchAll(/\sdata-film="([^"]+)"([^>]*)/g)) {
    for (const end of ['.mp4', ...(/\sdata-tel\b/.test(more) ? ['-tel.mp4'] : [])]) if (!fs.existsSync(path.join(dist, 'assets/films', film + end))) errors.push(`${name}: film "${film}${end}" does not exist`);
  }
  for (const [, text] of html.matchAll(/data-todo[^>]*><span lang="fr"[^>]*>([^<]*)/g)) todo.push(`${name}: ${text}`);
}
for (const css of files.filter((f) => f.endsWith('.css'))) {
  if (/url\(["']?(?:https?:)?\/\//.test(fs.readFileSync(css, 'utf8'))) errors.push(`${path.basename(css)}: loads a file from another site`);
}
const kb = (ext) => Math.round(files.filter((f) => f.endsWith(ext)).reduce((a, f) => a + fs.statSync(f).size, 0) / 1024);
console.log(`${pages.length} pages, ${links} internal links and files checked. JS ${kb('.js')} KB, CSS ${kb('.css')} KB (uncompressed).`);
if (process.argv.includes('--publish')) errors.push(...todo.map((t) => 'to complete before publishing: ' + t));
else todo.forEach((t) => console.log('To complete: ' + t));
errors.forEach((e) => console.error('ERROR ' + e));
process.exitCode = errors.length ? 1 : 0;
