#!/usr/bin/env node
// Static site generator for Deccan7. No dependencies.
//   node scripts/build.mjs                 -> writes ./public
//   SITE_URL=https://deccan7.in node scripts/build.mjs --production
// --production (or D7_PRODUCTION=1) refuses to build while the domain is still the example.com placeholder.
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync } from 'node:fs';
import { execSync } from 'node:child_process';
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

const production = process.argv.includes('--production') || process.env.D7_PRODUCTION === '1';
if (/^https?:\/\/(www\.)?example\.(com|org|net)$/i.test(SITE_URL)) {
  const msg = `SITE_URL is the placeholder "${SITE_URL}". Canonical URLs, the sitemap and social previews would point to it.`;
  if (production) { console.error(`ERROR: ${msg}\nSet the real domain: SITE_URL=https://yourdomain.com npm run build:prod (or "url" in content/site.json).`); process.exit(1); }
  console.warn(`WARNING: ${msg}`);
}

const livePages = pages.filter((p) => !p.draft);

// Last real content change (git), used for sitemap <lastmod>. Falls back to today.
let lastmod = new Date().toISOString().slice(0, 10);
try {
  const d = execSync('git log -1 --format=%cs -- content static scripts', { cwd: root, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(d)) lastmod = d;
} catch {}

// Reset output and copy static assets.
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
cpSync(join(root, 'static'), out, { recursive: true });

// Cache-busting hash from file contents, so a deploy always refreshes CSS/JS.
const hash = (f) => createHash('md5').update(readFileSync(join(out, f))).digest('hex').slice(0, 8);
const cssV = hash('css/main.css');
const jsV = hash('js/main.js');

/* ---------- Structured data ---------- */
const ORG_ID = abs('/#academy');
const SITE_ID = abs('/#website');
const c = site.contact;
const clean = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== '' && v != null && !(Array.isArray(v) && !v.length)));
const socialUrls = site.social.map((s) => s.url).filter(Boolean);

function academyEntity() {
  const a = clean(c.addressDetail || {});
  const hasGeo = c.geo && c.geo.latitude != null && c.geo.longitude != null;
  return clean({
    '@type': 'SportsActivityLocation',
    '@id': ORG_ID,
    name: site.name,
    url: abs('/'),
    logo: { '@type': 'ImageObject', url: abs('/img/logo-square.png'), width: 512, height: 512 },
    image: abs('/img/og.jpg'),
    description: home.seo.description,
    sport: site.sports,
    telephone: c.phone,
    email: c.email,
    address: a.streetAddress || a.addressLocality ? { '@type': 'PostalAddress', ...a } : undefined,
    geo: hasGeo ? { '@type': 'GeoCoordinates', latitude: c.geo.latitude, longitude: c.geo.longitude } : undefined,
    openingHours: c.openingHours,
    priceRange: c.priceRange,
    areaServed: c.areaServed,
    hasMap: c.mapUrl,
    sameAs: socialUrls,
  });
}
const websiteEntity = () => ({ '@type': 'WebSite', '@id': SITE_ID, name: site.name, url: abs('/'), inLanguage: site.lang, publisher: { '@id': ORG_ID } });

function pageEntity({ type = 'WebPage', path, name, description, breadcrumb }) {
  return clean({
    '@type': type,
    '@id': abs(path) + '#webpage',
    url: abs(path),
    name,
    description,
    inLanguage: site.lang,
    isPartOf: { '@id': SITE_ID },
    about: { '@id': ORG_ID },
    primaryImageOfPage: abs('/img/og.jpg'),
    breadcrumb: breadcrumb ? { '@id': abs(path) + '#breadcrumb' } : undefined,
  });
}
const breadcrumbEntity = (path, title) => ({
  '@type': 'BreadcrumbList',
  '@id': abs(path) + '#breadcrumb',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: abs('/') },
    { '@type': 'ListItem', position: 2, name: title, item: abs(path) },
  ],
});
const faqEntity = () => ({
  '@type': 'FAQPage',
  '@id': abs('/') + '#faq',
  mainEntity: home.faq.items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});
const serviceEntities = () =>
  programs.map((x) => ({
    '@type': 'Service',
    '@id': abs('/programs/') + '#' + x.sport.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    name: x.name,
    serviceType: `${x.sport} coaching`,
    description: x.about,
    provider: { '@id': ORG_ID },
    url: abs('/programs/') + '#' + x.sport.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
  }));
const ld = (graph) => ({ '@context': 'https://schema.org', '@graph': graph });

/* ---------- HTML shell ---------- */
function head({ title, description, path, noindex = false, schema, preload = true }) {
  const url = abs(path);
  const img = abs('/img/og.jpg');
  return `<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
${description ? `<meta name="description" content="${esc(description)}">` : ''}
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${esc(url)}">`}
<link rel="icon" type="image/png" href="/img/favicon.png">
<link rel="apple-touch-icon" href="/img/apple-touch-icon.png">
<link rel="manifest" href="/manifest.webmanifest">
<meta name="theme-color" content="${esc(site.themeColor)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(title)}">
${description ? `<meta property="og:description" content="${esc(description)}">` : ''}
<meta property="og:url" content="${esc(url)}">
<meta property="og:locale" content="${esc(site.locale)}">
<meta property="og:image" content="${esc(img)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
${description ? `<meta name="twitter:description" content="${esc(description)}">` : ''}
<meta name="twitter:image" content="${esc(img)}">
<link rel="preload" href="/fonts/roboto-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>
${preload ? '<link rel="preload" href="/img/hero.webp" as="image" type="image/webp" fetchpriority="high">' : ''}
<link rel="stylesheet" href="/css/main.css?v=${cssV}">
${schema ? `<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>` : ''}`;
}

const nav = () =>
  `<ul class="d7-menu">${site.nav.map((n) => `<li><a href="${esc(n.href)}">${esc(n.label)}</a></li>`).join('')}</ul>`;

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

const crumbs = (title) =>
  `<nav class="d7-crumbs" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li aria-current="page">${esc(title)}</li></ol></nav>`;

const innerPage = (title, html, withCrumbs = true) =>
  `<section class="d7-pagehead"><div class="d7-wrap">${withCrumbs ? crumbs(title) : ''}<h1>${esc(title)}</h1></div></section>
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
write('index.html', layout({
  seo: home.seo,
  path: '/',
  body: renderHome(home, programs, site),
  schema: ld([
    websiteEntity(),
    academyEntity(),
    pageEntity({ path: '/', name: home.seo.title, description: home.seo.description }),
    faqEntity(),
  ]),
}));
sitemap.push('/');

// Inner pages -> /<slug>/index.html (clean URLs).
for (const pg of livePages) {
  const path = `/${pg.slug}/`;
  const graph = [
    websiteEntity(),
    pageEntity({ type: pg.slug === 'contact-us' ? 'ContactPage' : 'WebPage', path, name: pg.seo.title, description: pg.seo.description, breadcrumb: true }),
    breadcrumbEntity(path, pg.title),
  ];
  if (pg.slug === 'contact-us') graph.push(academyEntity());
  if (pg.slug === 'programs') graph.push(...serviceEntities());
  write(`${pg.slug}/index.html`, layout({ seo: pg.seo, path, body: innerPage(pg.title, pg.body), schema: ld(graph) }));
  sitemap.push(path);
}

// 404 (served by nginx for unknown URLs).
write('404.html', layout({
  seo: { title: `Page not found – ${site.name}`, description: '' },
  path: '/404.html',
  noindex: true,
  body: innerPage('404', `<p>Page not found.</p><a class="d7-btn d7-btn--yellow" href="/">Back to home</a>`, false),
}));

// sitemap.xml, robots.txt, web manifest, llms.txt
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemap.map((p) => `  <url><loc>${esc(abs(p))}</loc><lastmod>${lastmod}</lastmod></url>`).join('\n')}
</urlset>
`);
write('robots.txt', `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${abs('/sitemap.xml')}\n`);
write('manifest.webmanifest', JSON.stringify({
  name: site.name,
  short_name: site.shortName,
  description: site.tagline,
  start_url: '/',
  display: 'standalone',
  lang: site.lang,
  theme_color: site.themeColor,
  background_color: '#ffffff',
  icons: [
    { src: '/img/icon-192.png', sizes: '192x192', type: 'image/png' },
    { src: '/img/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
  ],
}, null, 2) + '\n');

// llms.txt: a plain-language summary for AI tools that read it (Google Search ignores it; harmless).
const keyPages = livePages.filter((p) => !['privacy-policy', 'terms-conditions', 'disclaimer'].includes(p.slug));
const facts = [c.phone && `Phone: ${c.phone}`, c.email && `Email: ${c.email}`, c.addressDetail?.streetAddress && `Address: ${[c.addressDetail.streetAddress, c.addressDetail.addressLocality, c.addressDetail.addressRegion, c.addressDetail.postalCode].filter(Boolean).join(', ')}`, c.openingHours?.length && `Hours: ${c.openingHours.join('; ')}`].filter(Boolean);
write('llms.txt', `# ${site.name}

> ${home.seo.description}

## Pages
${keyPages.map((p) => `- [${p.title}](${abs(`/${p.slug}/`)}): ${p.seo.description}`).join('\n')}
${facts.length ? `\n## Contact\n${facts.map((f) => `- ${f}`).join('\n')}\n` : ''}`);

console.log(`Built ${sitemap.length + 1} pages -> ${out}  (SITE_URL=${SITE_URL}, lastmod=${lastmod})`);
