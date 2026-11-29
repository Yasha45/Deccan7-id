#!/usr/bin/env node
// Static site generator for Deccan7. No dependencies.
//   node scripts/build.mjs            -> writes ./public
//   SITE_URL=https://deccan7.in node scripts/build.mjs
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { esc } from './lib/blocks.mjs';
import { renderHome } from './lib/home.mjs';
import pages from '../content/pages.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'public');
const readJson = (f) => JSON.parse(readFileSync(join(root, 'content', f), 'utf8'));

const site = readJson('site.json');
const programs = readJson('programs.json');
const home = readJson('home.json');
const SITE_URL = (process.env.SITE_URL || site.url).replace(/\/+$/, '');
const abs = (path) => SITE_URL + path;

// Reset output and copy static assets.
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
cpSync(join(root, 'static'), out, { recursive: true });

// Cache-busting hash from file contents, so a deploy always refreshes CSS/JS.
const hash = (f) => createHash('md5').update(readFileSync(join(out, f))).digest('hex').slice(0, 8);
const cssV = hash('css/main.css');
const jsV = hash('js/main.js');

const FONTS =
  'https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&family=Roboto:wght@400;500;700&family=Inter:wght@400;500;600;700&family=Montserrat:wght@700&family=DM+Sans:wght@400;500&display=swap';

function head({ title, description, path, noindex = false, schema }) {
  const url = abs(path);
  const img = abs('/img/og.jpg');
  return `<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
${description ? `<meta name="description" content="${esc(description)}">` : ''}
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${esc(url)}">`}
<link rel="icon" type="image/png" href="/img/favicon.png">
<meta name="theme-color" content="${esc(site.themeColor)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(title)}">
${description ? `<meta property="og:description" content="${esc(description)}">` : ''}
<meta property="og:url" content="${esc(url)}">
<meta property="og:locale" content="${esc(site.locale)}">
<meta property="og:image" content="${esc(img)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${esc(img)}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${FONTS}">
<link rel="stylesheet" href="/css/main.css?v=${cssV}">
${schema ? `<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>` : ''}`;
}

const nav = () =>
  `<ul class="d7-menu">${site.nav.map((n) => `<li><a href="${esc(n.href)}">${esc(n.label)}</a></li>`).join('')}</ul>`;

function layout({ seo, path, body, noindex, schema }) {
  return `<!doctype html>
<html lang="${esc(site.lang)}">
<head>
${head({ ...seo, path, noindex, schema })}
</head>
<body>
<a class="skip-link" href="#main">Skip to content</a>

<header class="d7-header" id="top">
	<div class="d7-wrap d7-header__in">
		<a class="d7-logo" href="/" rel="home"><img src="/img/logo.png" alt="${esc(site.name)}" width="241" height="76"></a>
		<button class="d7-burger" aria-expanded="false" aria-controls="d7-nav" aria-label="Toggle menu"><span></span><span></span><span></span></button>
		<nav class="d7-nav" id="d7-nav" aria-label="Primary">
			${nav()}
		</nav>
	</div>
</header>
<main id="main">
${body}
</main>
<footer class="d7-footer">
${footer()}
</footer>
<script src="/js/main.js?v=${jsV}" defer></script>
</body>
</html>
`;
}

function footer() {
  const f = site.footer;
  const list = (items) => `<ul class="d7-footer__list">${items.map((i) => `<li><a href="${esc(i.href)}">${esc(i.label)}</a></li>`).join('')}</ul>`;
  const social = site.social.filter((s) => s.url);
  return `<div class="d7-wrap d7-footer__grid">
	<div class="d7-footer__about"><p>${esc(f.about)}</p></div>
	<div><h3>Company</h3>${list(f.company)}</div>
	<div><h3>Legal</h3>${list(f.legal)}</div>
	<div>
		<h3>${esc(f.newsTitle)}</h3>
		<p class="d7-footer__news">${esc(f.newsText)}</p>
		<a class="d7-btn d7-btn--yellow d7-btn--sm" href="${esc(site.ctaHref)}">Contact Us</a>
	</div>
</div>
<div class="d7-wrap d7-footer__bar">
	<span>&copy; ${new Date().getFullYear()} ${esc(site.shortName)}. All rights reserved.</span>
	${social.length ? `<span class="d7-social">${social.map((s) => `<a href="${esc(s.url)}" rel="noopener" target="_blank">${esc(s.label)}</a>`).join('')}</span>` : ''}
</div>`;
}

const innerPage = (title, html) =>
  `<section class="d7-pagehead"><div class="d7-wrap"><h1>${esc(title)}</h1></div></section>
<section class="d7-section"><div class="d7-wrap d7-content">
${html}
</div></section>`;

function write(relPath, content) {
  const file = join(out, relPath);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content);
}

const sitemap = [];

// Home
const homeSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', name: site.name, url: abs('/') },
    {
      '@type': 'SportsActivityLocation',
      name: site.name,
      url: abs('/'),
      logo: abs('/img/logo-square.png'),
      image: abs('/img/og.jpg'),
      description: home.seo.description,
      sport: site.sports,
      ...(site.contact.phone && { telephone: site.contact.phone }),
      ...(site.contact.email && { email: site.contact.email }),
      ...(site.contact.address && { address: site.contact.address }),
    },
  ],
};
write('index.html', layout({ seo: home.seo, path: '/', body: renderHome(home, programs, site), schema: homeSchema }));
sitemap.push('/');

// Inner pages -> /<slug>/index.html (same URLs the WordPress site used).
for (const pg of pages) {
  const path = `/${pg.slug}/`;
  const seo = { title: `${pg.seo.title} – ${site.name}`, description: pg.seo.description };
  write(`${pg.slug}/index.html`, layout({ seo, path, body: innerPage(pg.title, pg.body) }));
  sitemap.push(path);
}

// 404 (served by nginx for unknown URLs).
write('404.html', layout({
  seo: { title: `Page not found – ${site.name}`, description: '' },
  path: '/404.html',
  noindex: true,
  body: innerPage('404', `<p>Page not found.</p><a class="d7-btn d7-btn--yellow" href="/">Back to home</a>`),
}));

// sitemap.xml + robots.txt
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemap.map((p) => `  <url><loc>${esc(abs(p))}</loc></url>`).join('\n')}
</urlset>
`);
write('robots.txt', `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${abs('/sitemap.xml')}\n`);

console.log(`Built ${sitemap.length + 1} pages -> ${out}  (SITE_URL=${SITE_URL})`);
