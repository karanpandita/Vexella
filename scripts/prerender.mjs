// Runs after `vite build`. Writes one ready-made HTML file for every page, plus sitemap.xml
// and robots.txt, so that Google and link previews see the text without running any script.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { COMPANY, notFound, pages, render, SITE } from '../dist-ssr/entry-server.js';

const template = readFileSync('dist/index.html', 'utf8');
const esc = (s) =>
  s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

const head = (page) => {
  const url = SITE + page.path;
  if (page === notFound) {
    return `<title>${esc(page.title)}</title>\n    <meta name="robots" content="noindex" />`;
  }
  const data = { '@context': 'https://schema.org', '@graph': page.data };
  return [
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${COMPANY}" />`,
    `<meta property="og:title" content="${esc(page.title)}" />`,
    `<meta property="og:description" content="${esc(page.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${SITE}/share.png" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<script type="application/ld+json">${JSON.stringify(data).replaceAll('<', '\\u003c')}</script>`,
  ].join('\n    ');
};

for (const page of [...pages, notFound]) {
  const file = page.path === '/' ? 'dist/index.html' : `dist${page.path}.html`;
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(
    file,
    template
      .replace(/<title>.*?<\/title>/s, () => head(page))
      .replace('<div id="root"></div>', () => `<div id="root" data-path="${page.path}">${render(page)}</div>`),
  );
}

const urls = pages.map((p) => `  <url><loc>${SITE}${p.path}</loc></url>`).join('\n');
writeFileSync(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`${pages.length} pages written`);
