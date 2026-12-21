// Checks every built page against the site's rules (CLAUDE.md): WCAG 2.2 AA via axe-core, reflow at 320px,
// one h1, SEO basics, no shipped JS files, and size budgets. Runs in the dark scheme (the site's only theme) and asserts that a browser that prefers light still gets it.
// Usage: pnpm build && node scripts/check-site.mjs   (uses the locally installed Google Chrome)
import { createServer } from 'node:http';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { gzipSync } from 'node:zlib';
import { chromium } from 'playwright-core';
import { AxeBuilder } from '@axe-core/playwright';

const DIST = 'dist';
const PORT = 4391;
const BUDGET = { htmlGzip: 14 * 1024, cssGzip: 14 * 1024 };
const WIDTHS = [1280, 320];
// Standalone legacy pages kept at their old URLs (public/); they don't use the design system.
const LEGACY = ['/embedded-pages/', '/2c1-assets/'];
const SCHEMES = ['dark'];

const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const files = walk(DIST);
const pages = files
  .filter((f) => f.endsWith('.html'))
  .filter((f) => !readFileSync(f, 'utf8').includes('http-equiv="refresh"')) // redirect stubs
  .map((f) => '/' + relative(DIST, f).replace(/index\.html$/, '').replace(/\\/g, '/'))
  .filter((p) => !LEGACY.some((l) => p.startsWith(l)));

const problems = [];
const fail = (page, msg) => problems.push(`${page}: ${msg}`);

// Static checks on the files themselves.
for (const f of files.filter((f) => f.endsWith('.html') && !LEGACY.some((l) => ('/' + relative(DIST, f)).startsWith(l)))) {
  const html = readFileSync(f, 'utf8');
  const page = '/' + relative(DIST, f);
  if (gzipSync(html).length > BUDGET.htmlGzip) fail(page, `HTML is ${gzipSync(html).length} B gzipped (budget ${BUDGET.htmlGzip})`);
  if (/<script[^>]+src=/.test(html)) fail(page, 'loads an external <script src>: content pages ship no JS files');
}
for (const f of files.filter((f) => f.endsWith('.css'))) {
  const size = gzipSync(readFileSync(f)).length;
  if (size > BUDGET.cssGzip) fail(f, `CSS is ${size} B gzipped (budget ${BUDGET.cssGzip})`);
}

// Minimal static server for dist/ (directory URLs → index.html), like any static host.
const TYPES = { html: 'text/html', css: 'text/css', js: 'text/javascript', svg: 'image/svg+xml', woff2: 'font/woff2', xml: 'application/xml', txt: 'text/plain', md: 'text/markdown', avif: 'image/avif', webp: 'image/webp', jpg: 'image/jpeg', png: 'image/png', mp4: 'video/mp4' };
const server = createServer((req, res) => {
  let p = join(DIST, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  try { if (statSync(p).isDirectory()) p = join(p, 'index.html'); } catch {}
  try {
    const body = readFileSync(p);
    res.writeHead(200, { 'Content-Type': TYPES[p.split('.').pop()] ?? 'application/octet-stream' }).end(body);
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/html' }).end(readFileSync(join(DIST, '404.html')));
  }
}).listen(PORT);
const base = `http://localhost:${PORT}`;

const browser = await chromium.launch({ channel: 'chrome' });
try {
  for (const scheme of SCHEMES) {
    for (const width of WIDTHS) {
      const ctx = await browser.newContext({ viewport: { width, height: 900 }, colorScheme: scheme, reducedMotion: 'reduce' });
      const tab = await ctx.newPage();
      for (const path of pages) {
        const where = `${path} [${scheme} ${width}px]`;
        await tab.goto(base + path, { waitUntil: 'networkidle' });

        const overflow = await tab.evaluate(() => {
          const w = document.documentElement.clientWidth;
          // Content may legitimately extend past the edge only inside a scroll region or a decorative layer.
          const exempt = (e) => e.closest('[data-a11y-decorative], [aria-hidden="true"]') ||
            [...(function* (n) { while ((n = n.parentElement)) yield n; })(e)].some((a) => /auto|scroll/.test(getComputedStyle(a).overflowX));
          const el = [...document.body.querySelectorAll('*')].find((e) => {
            const r = e.getBoundingClientRect();
            return r.width > 0 && r.right > w + 1 && getComputedStyle(e).visibility !== 'hidden' && !exempt(e);
          });
          if (!el) return document.documentElement.scrollWidth > w ? 'page' : null;
          return `${el.tagName.toLowerCase()}${el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).join('.') : ''} reaches ${Math.round(el.getBoundingClientRect().right)}px of ${w}px`;
        });
        if (overflow) fail(where, `horizontal scroll (WCAG 1.4.10): ${overflow}`);

        // Page-level rules only need checking once per page.
        if (scheme === 'dark' && width === WIDTHS[0]) {
          const meta = await tab.evaluate(() => ({
            h1: document.querySelectorAll('h1').length,
            description: document.querySelector('meta[name="description"]')?.getAttribute('content') ?? '',
            canonical: !!document.querySelector('link[rel="canonical"]'),
            lang: document.documentElement.lang,
            title: document.title,
          }));
          if (meta.h1 !== 1) fail(where, `${meta.h1} h1 elements (need exactly 1)`);
          if (meta.description.length < 50) fail(where, 'meta description missing or shorter than 50 characters');
          if (!meta.canonical) fail(where, 'no canonical link');
          if (!meta.lang) fail(where, 'no <html lang>');
          if (!meta.title) fail(where, 'no <title>');
        }

        // [data-a11y-decorative]: purely decorative, aria-hidden text (WCAG 1.4.3 "incidental" exemption).
        const axe = await new AxeBuilder({ page: tab })
          .exclude('[data-a11y-decorative]').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
        for (const v of axe.violations) {
          fail(where, `axe ${v.id} (${v.impact}): ${v.help} → ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(', ')}`);
        }
      }
      await ctx.close();
    }
  }
  // One theme only: a browser that prefers light must get the same page.
  const bodyBg = async (scheme) => {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, colorScheme: scheme });
    const tab = await ctx.newPage();
    await tab.goto(base + '/');
    const c = await tab.evaluate(() => ({ bg: getComputedStyle(document.body).backgroundColor, scheme: getComputedStyle(document.documentElement).colorScheme }));
    await ctx.close();
    return c;
  };
  const [dark, light] = [await bodyBg('dark'), await bodyBg('light')];
  if (light.bg !== dark.bg || light.scheme !== 'dark') fail('/', `a browser preferring light must still get the dark theme (body ${light.bg} vs ${dark.bg}, color-scheme ${light.scheme})`);
} finally {
  await browser.close();
  server.close();
}

const unique = [...new Set(problems)];
if (unique.length) {
  console.error(`✗ ${unique.length} problem(s) across ${pages.length} pages:\n` + unique.map((p) => `  - ${p}`).join('\n'));
  process.exit(1);
}
console.log(`✓ ${pages.length} pages pass: axe WCAG 2.2 AA, reflow at 320px, one h1, SEO basics, budgets, dark theme only (also when the browser prefers light)`);
