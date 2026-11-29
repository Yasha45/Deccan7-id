// Small HTML helpers shared by the page templates and content/pages.mjs.
import { readFileSync } from 'node:fs';
const iconDir = new URL('../../content/icons/', import.meta.url);
const iconCache = new Map();
/** Inline SVG from content/icons/<name>.svg (Tabler Icons, MIT). Decorative: hidden from screen readers. */
export const icon = (name) => {
  if (!iconCache.has(name)) {
    const raw = readFileSync(new URL(`${name}.svg`, iconDir), 'utf8');
    const inner = raw.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').replace(/<path stroke="none"[^>]*\/>/, '').trim();
    iconCache.set(name, `<svg class="d7-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${inner}</svg>`);
  }
  return iconCache.get(name);
};

export const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export const p = (text) => `<p>${text}</p>`;
export const h2 = (text) => `<h2>${text}</h2>`;
export const ul = (items) => `<ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;

export const button = (label, href, cls = 'd7-btn--yellow') =>
  `<p><a class="d7-btn ${cls}" href="${esc(href)}">${esc(label)}</a></p>`;

/** Three-up cards: [icon, tag, title, text]. */
export const cards = (items) =>
  `<div class="d7-cards3">${items
    .map(
      ([ic, tag, title, text]) =>
        `<div class="d7-step"><span class="d7-step__i">${icon(ic)}</span><span class="d7-tag">${esc(tag)}</span><strong>${esc(title)}</strong><p>${esc(text)}</p></div>`
    )
    .join('')}</div>`;

export const programsTable = (programs, linkFn) =>
  `<div class="d7-tablewrap"><table class="d7-table"><thead><tr><th>Program</th><th>Sport</th><th>Age Group</th><th>Training</th><th>Monthly Fee</th></tr></thead><tbody>${programs
    .map((x) => `<tr><td data-label="Program">${linkFn ? `<a href="${esc(linkFn(x))}">${esc(x.name)}</a>` : esc(x.name)}</td><td data-label="Sport">${esc(x.sport)}</td><td data-label="Age Group">${esc(x.age)}</td><td data-label="Training">${esc(x.days)}</td><td data-label="Monthly Fee">${esc(x.fee)}</td></tr>`)
    .join('')}</tbody></table></div>`;

export const slugify = (t) => String(t).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
