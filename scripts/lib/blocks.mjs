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

export const programsTable = (programs) =>
  `<div class="d7-tablewrap"><table class="d7-table"><thead><tr><th>Program</th><th>Sport</th><th>Age Group</th><th>Training</th><th>Monthly Fee</th></tr></thead><tbody>${programs
    .map((x) => `<tr><td data-label="Program">${esc(x.name)}</td><td data-label="Sport">${esc(x.sport)}</td><td data-label="Age Group">${esc(x.age)}</td><td data-label="Training">${esc(x.days)}</td><td data-label="Monthly Fee">${esc(x.fee)}</td></tr>`)
    .join('')}</tbody></table></div>`;

/** Contact form. Posts to the contact service (server/contact.mjs) via nginx at /api/contact. */
export const contactForm = () => `
<div id="form"></div>
<p class="d7-form__notice d7-form__notice--ok" data-d7-notice="ok" hidden>Thank you! Your message has been sent. We will get back to you soon.</p>
<p class="d7-form__notice d7-form__notice--err" data-d7-notice="error" hidden>Sorry, something went wrong. Please check your details and try again.</p>
<form class="d7-form" method="post" action="/api/contact">
  <p class="d7-form__hp" aria-hidden="true"><label>Leave empty <input type="text" name="website" tabindex="-1" autocomplete="off"></label></p>
  <p><label for="d7-name">Name <span>(required)</span></label><input id="d7-name" type="text" name="name" required maxlength="100" autocomplete="name"></p>
  <p><label for="d7-email">Email <span>(required)</span></label><input id="d7-email" type="email" name="email" required maxlength="120" autocomplete="email"></p>
  <p><label for="d7-phone">Phone</label><input id="d7-phone" type="tel" name="phone" maxlength="30" autocomplete="tel"></p>
  <p><label for="d7-message">Message</label><textarea id="d7-message" name="message" rows="6" maxlength="3000"></textarea></p>
  <p><button type="submit" class="d7-btn d7-btn--yellow">Send Message</button></p>
</form>`;

export const slugify = (t) => String(t).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** One section per program (used on /programs/). Anchors: /programs/#cricket etc. */
export const programDetails = (programs, ctaHref) =>
  programs
    .map(
      (x, i) => `<section class="d7-prog" id="${slugify(x.sport)}">
<h2>${esc(x.name)}</h2>
${i % 3 === 0 ? `<p><a class="d7-btn d7-btn--yellow d7-btn--sm" href="${esc(ctaHref)}">${icon('phone-call')}Book Free Trial</a></p>` : ''}
<p>${esc(x.about)}</p>
<p><a href="/programs/${slugify(x.sport)}/">${esc(x.sport)} coaching: full details and FAQs</a></p>
<div class="d7-tablewrap"><table class="d7-table d7-table--two"><thead><tr><th>Feature</th><th>Details</th></tr></thead><tbody>
<tr><td>Age Group</td><td>${esc(x.age)}</td></tr>
<tr><td>Training Days</td><td>${esc(x.days)}</td></tr>
<tr><td>Batch Timing</td><td>${esc(x.timing)}</td></tr>
<tr><td>Highlight</td><td>${esc(x.highlight)}</td></tr>
<tr><td>Monthly Fee</td><td>${esc(x.fee)}</td></tr>
</tbody></table></div>
</section>`
    )
    .join('\n');
