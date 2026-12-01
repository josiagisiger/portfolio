// Checks every page of the built site for accessibility problems with pa11y-ci: axe rules, WCAG 2 AA.
// Serves dist/ with astro preview and takes the pages from the sitemap, plus the 404 page.
// Usage: node scripts/check-a11y.mjs   (after npm run build)
import { spawn } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { preview } from 'astro';

const site = 'https://josiagisiger.github.io';
const pages = [...readFileSync('dist/sitemap-0.xml', 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

const server = await preview({ logLevel: 'warn' });
const origin = `http://localhost:${server.port}`;

const config = join(mkdtempSync(join(tmpdir(), 'pa11y-')), 'config.json');
writeFileSync(
  config,
  JSON.stringify({
    defaults: {
      runners: ['axe'],
      standard: 'WCAG2AA',
      timeout: 60000,
      // No sandbox: GitHub's runners and many containers have no user namespaces for it.
      // Reduced motion: content below the fold otherwise sits mid-fade-in, and axe measures
      // its contrast against a transparent colour. The test checks the settled page.
      chromeLaunchConfig: { args: ['--no-sandbox', '--force-prefers-reduced-motion'] },
    },
    urls: [...pages, `${site}/portfolio/404.html`].map((url) => url.replace(site, origin)),
  }),
);

const code = await new Promise((resolve) => spawn('pa11y-ci', ['--config', config], { stdio: 'inherit' }).on('close', resolve));
await server.stop();
process.exit(code ?? 1);
