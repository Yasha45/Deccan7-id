#!/usr/bin/env node
// Launch-readiness checker for the built site (./public). Zero dependencies.
//   npm run build && npm run seo:check        structure checks; exits 1 only on STRUCTURE errors
//   npm run launch-check                       also exits 1 while any LAUNCH BLOCKER remains
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const pub = join(root, 'public');
const strict = process.argv.includes('--strict');
const readJson = (f) => JSON.parse(readFileSync(join(root, 'content', f), 'utf8'));
const site = readJson('site.json');
const reviews = readJson('reviews.json');
const coaches = readJson('coaches.json');

const errors = [], warns = [], blockers = [], infos = [];
const E = (page, msg) => errors.push(`${page}: ${msg}`);
const W = (page, msg) => warns.push(`${page}: ${msg}`);

/* ---------- collect built pages ---------- */
const walk = (d) => readdirSync(d).flatMap((n) => { const p = join(d, n); return statSync(p).isDirectory() ? walk(p) : [p]; });
const files = walk(pub).filter((f) => f.endsWith('.html'));
const urlOf = (f) => { const r = f.slice(pub.length).replace(/\\/g, '/'); return r === '/index.html' ? '/' : r.endsWith('/index.html') ? r.slice(0, -10) : r; };
const pages = files.map((f) => ({ url: urlOf(f), html: readFileSync(f, 'utf8') }));
const known = new Set(pages.map((p) => p.url));
const text = (h) => h.replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ').trim();
const attr = (h, re) => (h.match(re) || [])[1];

const titles = new Map(), descs = new Map();
const ids = new Set(), refs = new Set();
const isLegal = (u) => ['/privacy-policy/', '/terms-conditions/', '/disclaimer/', '/404.html'].includes(u);

for (const { url, html } of pages) {
  const is404 = url === '/404.html';
  const title = attr(html, /<title>([^<]*)<\/title>/);
  const desc = attr(html, /<meta name="description" content="([^"]*)"/);
  const h1s = (html.match(/<h1[\s>]/g) || []).length;

  if (!title) E(url, 'missing <title>');
  else {
    if (title.length < 25 || title.length > 60) E(url, `title is ${title.length} chars (aim 25-60): "${title}"`);
    if (titles.has(title)) E(url, `duplicate title with ${titles.get(title)}`); else titles.set(title, url);
  }
  if (!is404) {
    if (!desc) E(url, 'missing meta description');
    else {
      if (desc.length < 110 || desc.length > 160) E(url, `meta description is ${desc.length} chars (aim 110-160)`);
      if (descs.has(desc)) E(url, `duplicate description with ${descs.get(desc)}`); else descs.set(desc, url);
    }
    if (!/<link rel="canonical" href="https?:\/\/[^"]+"/.test(html)) E(url, 'missing canonical');
  }
  if (h1s !== 1) E(url, `${h1s} <h1> elements (need exactly 1)`);
  if (!/<html lang="[a-z-]+"/i.test(html)) E(url, 'missing lang attribute');
  if (!/<meta name="viewport"/.test(html)) E(url, 'missing viewport');
  if (!/property="og:image" content="https?:\/\//.test(html)) E(url, 'missing absolute og:image');

  // headings must not skip levels
  const levels = [...html.matchAll(/<h([1-6])[\s>]/g)].map((m) => +m[1]);
  for (let i = 1; i < levels.length; i++) if (levels[i] > levels[i - 1] + 1) { E(url, `heading skips from h${levels[i - 1]} to h${levels[i]}`); break; }

  // images
  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/\balt="/.test(m[0])) E(url, `image without alt: ${m[0].slice(0, 60)}`);
    if (!/\bwidth="/.test(m[0]) || !/\bheight="/.test(m[0])) W(url, 'image without width/height (layout shift)');
  }

  // internal links resolve to a built page or file
  for (const m of html.matchAll(/<a\b[^>]*\bhref="(\/[^"#?]*)/g)) {
    const h = m[1];
    if (known.has(h) || existsSync(join(pub, h)) && statSync(join(pub, h)).isFile()) continue;
    E(url, `broken internal link ${h}`);
  }

  // JSON-LD
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (!is404 && !blocks.length) E(url, 'no JSON-LD structured data');
  for (const b of blocks) {
    let j; try { j = JSON.parse(b[1]); } catch { E(url, 'JSON-LD does not parse'); continue; }
    const graph = j['@graph'] || [j];
    for (const n of graph) if (n['@id']) ids.add(n['@id']);
    (function walkRefs(o) { if (Array.isArray(o)) o.forEach(walkRefs); else if (o && typeof o === 'object') { if (Object.keys(o).length === 1 && o['@id']) refs.add(o['@id']); Object.values(o).forEach(walkRefs); } })(graph);
  }

  // thin content (legal pages and 404 are allowed to be short)
  const words = text(html).split(' ').length;
  if (!isLegal(url) && words < 150) W(url, `${words} words: thin until real content is added`);
}
for (const r of refs) if (!ids.has(r)) E('site', `JSON-LD references ${r} but no page defines it`);

/* ---------- image weight (big photos slow the site and hurt rankings) ---------- */
const imgFiles = new Set();
for (const { html } of pages) for (const m of html.matchAll(/(?:src|srcset)="(\/img\/[^"\s]+)"/g)) imgFiles.add(m[1]);
for (const u of imgFiles) {
  const p = join(pub, u);
  if (existsSync(p) && statSync(p).size > 200 * 1024) W(u, `${Math.round(statSync(p).size / 1024)} KB: compress or resize this image (keep under 200 KB)`);
}

/* ---------- site-level files ---------- */
const indexable = site.indexable !== false;
const robots = existsSync(join(pub, 'robots.txt')) ? readFileSync(join(pub, 'robots.txt'), 'utf8') : '';
if (!robots) E('robots.txt', 'missing');
if (indexable) {
  if (!/Sitemap:/i.test(robots)) E('robots.txt', 'no Sitemap line');
  if (!existsSync(join(pub, 'sitemap.xml'))) E('sitemap.xml', 'missing');
  else {
    const locs = [...readFileSync(join(pub, 'sitemap.xml'), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => { try { return new URL(m[1]).pathname; } catch { return m[1]; } });
    for (const l of locs) if (!known.has(l)) E('sitemap.xml', `lists ${l} which is not built`);
    for (const p of pages) if (p.url !== '/404.html' && !locs.includes(p.url)) E('sitemap.xml', `missing ${p.url}`);
  }
}
for (const f of ['manifest.webmanifest', 'llms.txt', 'img/apple-touch-icon.png', 'img/og.jpg']) if (!existsSync(join(pub, f))) E(f, 'missing');

/* ---------- LAUNCH BLOCKERS (placeholders that must be replaced) ---------- */
const B = (msg) => blockers.push(msg);
const domain = (process.env.SITE_URL || site.url);
if (/example\.(com|org|net)/i.test(domain)) B(`Domain is still the placeholder (${domain}). Set "url" in content/site.json (deploy.sh also passes it).`);
if (!indexable) B('"indexable" is false in content/site.json: pages are noindex and robots.txt blocks crawlers. Set it to true when you launch.');
if (!(site.cta && (site.cta.url || String(site.cta.whatsappNumber || '').replace(/\D/g, '')))) B('No WhatsApp/CTA link: every Book Free Trial / Enrol Now button points to "#". Set content/site.json -> cta.url or cta.whatsappNumber.');
const c = site.contact, a = c.addressDetail || {};
for (const [k, v] of [['phone', c.phone], ['email', c.email], ['opening hours', (c.openingHours || []).length], ['street address', a.streetAddress], ['city/locality', a.addressLocality], ['region/state', a.addressRegion], ['postal code', a.postalCode], ['map link (mapUrl)', c.mapUrl], ['areaServed', c.areaServed]]) if (!v) B(`Contact data missing: ${k} (content/site.json -> contact). Needed for local SEO and the business structured data.`);
if (!(c.geo && c.geo.latitude != null)) B('Map coordinates missing (contact.geo.latitude / longitude).');
if (!site.social.some((s) => s.url)) B('No social profile URLs (site.json -> social). They become "sameAs" links that help search and AI tools confirm who you are.');
if (!c.priceRange) B('priceRange is empty (e.g. "₹₹").');
if (!site.pricesVerified) B('"pricesVerified" is false: fees are NOT published as structured-data prices. Set true once the fees in programs.json are real.');
if (!coaches.some((k) => k.verified)) B('No coach is marked "verified": true in content/coaches.json, so no Person markup is published. Add real names/credentials.');
if (!reviews.verified) infos.push('Reviews are off (content/reviews.json "verified": false). Add real parent reviews and set it true to show them and publish rating markup. Never use invented reviews.');
const PLACEHOLDERS = ['Coach Name', 'to be added', 'Profile to be added', 'sample values'];
for (const ph of PLACEHOLDERS) {
  const where = pages.filter((p) => text(p.html).includes(ph)).map((p) => p.url);
  if (where.length) B(`Placeholder text "${ph}" still appears on: ${where.join(', ')}`);
}

/* ---------- report ---------- */
const out = (label, list, mark) => { if (list.length) { console.log(`\n${mark} ${label} (${list.length})`); list.forEach((x) => console.log('   - ' + x)); } };
console.log(`SEO check: ${pages.length} pages in public/`);
out('STRUCTURE ERRORS (fix now)', errors, '✖');
out('WARNINGS', warns, '⚠');
out('LAUNCH BLOCKERS (placeholders / switches still to change before going live)', blockers, '⛔');
out('NOTES', infos, 'ℹ');
if (!errors.length) console.log('\n✔ Structure is clean: titles, descriptions, headings, canonicals, links, sitemap and structured data all pass.');
console.log(`\nSummary: ${errors.length} errors, ${warns.length} warnings, ${blockers.length} launch blockers.`);
process.exit(errors.length || (strict && blockers.length) ? 1 : 0);
