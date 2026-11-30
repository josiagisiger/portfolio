// Checks every internal link, anchor and icon reference in the built site.
// Usage: node scripts/check-links.mjs <dist-dir> <base-path>
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, posix, relative, sep } from 'node:path';

const [dist = 'dist', base = '/'] = process.argv.slice(2);

const htmlFiles = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return htmlFiles(path);
    return name.endsWith('.html') ? [path] : [];
  });

// Maps a site URL path to the file that serves it.
function fileFor(urlPath) {
  if (!urlPath.startsWith(base)) return null;
  let path = join(dist, decodeURIComponent(urlPath.slice(base.length)));
  if (urlPath.endsWith('/')) path = join(path, 'index.html');
  return existsSync(path) ? path : null;
}

const idCache = new Map();
const idsIn = (file) => {
  if (!idCache.has(file)) idCache.set(file, new Set([...readFileSync(file, 'utf8').matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  return idCache.get(file);
};

const problems = [];
let checked = 0;
for (const file of htmlFiles(dist)) {
  const html = readFileSync(file, 'utf8');
  const pagePath = base + relative(dist, file).split(sep).join('/').replace(/index\.html$/, '');
  for (const [, url] of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|data:|#$)/.test(url)) continue;
    checked++;
    const [path, hash] = url.split('#');
    const resolved = path ? posix.resolve(posix.dirname(pagePath + 'x'), path.split('?')[0]) + (path.endsWith('/') ? '/' : '') : pagePath;
    const target = path ? fileFor(resolved) : file;
    if (!target) problems.push(`${relative(dist, file)}: missing ${url}`);
    else if (hash && !idsIn(target).has(hash)) problems.push(`${relative(dist, file)}: no #${hash} in ${relative(dist, target)}`);
  }
}

if (problems.length) {
  console.error(problems.join('\n'));
  console.error(`\n${problems.length} broken of ${checked} internal links`);
  process.exit(1);
}
console.log(`All ${checked} internal links work`);
