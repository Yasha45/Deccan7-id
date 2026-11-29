// Per-sport landing page, generated from content/programs.json (+ site.json for the location).
// Optional per-program overrides in programs.json: seoTitle, seoDescription, faq: [{ q, a }].
import { esc, icon, slugify } from './blocks.mjs';

const lowerFirst = (s) => s.charAt(0).toLowerCase() + s.slice(1);
const sentences = (s) => (s.match(/[^.!?]+[.!?]+(\s|$)/g) || [s]).map((x) => x.trim());

/** Join sentences while they fit in `max` chars; falls back to a word-boundary cut. */
export function fit(text, max, min = 120) {
  const parts = sentences(text);
  let out = '';
  let used = 0;
  for (const p of parts) {
    const next = out ? out + ' ' + p : p;
    if (next.length > max) break;
    out = next; used++;
  }
  if (out.length >= min || used === parts.length) return out || text.slice(0, max);
  // Too short: continue into the next sentence and cut at a word boundary.
  const rest = parts.slice(used).join(' ');
  const room = max - out.length - 2; // room for space + ellipsis
  const cut = rest.slice(0, room).replace(/\s+\S*$/, '').replace(/[,;:\s]+$/, '');
  return (out ? out + ' ' : '') + cut + '…';
}

export const sportSlug = (x) => slugify(x.sport);
export const sportPath = (x) => `/programs/${sportSlug(x)}/`;

export function sportMeta(x, site) {
  const place = site.contact?.addressDetail?.addressLocality;
  const h1 = `${x.sport} Coaching${place ? ` in ${place}` : ''}`;
  const titles = [
    `${h1} – ${site.name}`,
    `${h1} – ${site.shortName}`,
    `${h1} | ${site.shortName}`,
    h1,
  ];
  const title = x.seoTitle || titles.find((t) => t.length <= 60) || h1;
  const ageLower = lowerFirst(x.age);
  const description =
    x.seoDescription ||
    fit(`${x.name} at ${site.name} for ${ageLower}: ${x.days}, ${x.timing.toLowerCase()} batches. ${x.about}`, 155);
  return { h1, title, description };
}

export function sportFaq(x, site) {
  const s = x.sport, sl = s.toLowerCase();
  const ageLower = lowerFirst(x.age);
  return [
    { q: `What age can my child join ${sl} coaching at ${site.shortName}?`, a: `${x.name} at ${site.shortName} is open to ${ageLower}. Batches are grouped by age and skill level so every player is challenged appropriately.` },
    { q: `How often are the ${sl} sessions?`, a: `${s} training runs ${x.days}, in ${x.timing.toLowerCase()} batches.` },
    { q: `How much does ${sl} coaching cost per month?`, a: `The monthly fee for ${x.name} is ${x.fee}.` },
    { q: `Can my child try ${sl} before enrolling?`, a: `Yes. Every new student can attend one free trial session in ${sl} before enrolling, with no commitment.` },
    ...(x.faq || []),
  ];
}

export function sportBody(x, programs, site) {
  const { description } = sportMeta(x, site);
  const faq = sportFaq(x, site);
  const others = programs.filter((p) => p !== x);
  const i = programs.indexOf(x);
  const related = [1, 2, 3].map((k) => programs[(i + k) % programs.length]).filter((p) => p !== x);
  const ageLower = lowerFirst(x.age);
  const rows = [['Age Group', x.age], ['Training Days', x.days], ['Batch Timing', x.timing], ['Highlight', x.highlight], ['Monthly Fee', x.fee]];
  return `<p class="d7-lead">${esc(`${x.name} at ${site.name} trains players ${ageLower}, ${x.days}, in ${x.timing.toLowerCase()} batches. ${sentences(x.about)[0]}`)}</p>
<div class="d7-tablewrap"><table class="d7-table d7-table--two"><thead><tr><th>Feature</th><th>Details</th></tr></thead><tbody>
${rows.map(([a, b]) => `<tr><td>${esc(a)}</td><td>${esc(b)}</td></tr>`).join('\n')}
</tbody></table></div>
<h2>About the ${esc(x.name)}</h2>
<p>${esc(x.about)}</p>
<p><a class="d7-btn d7-btn--yellow" href="${esc(site.ctaHref)}">${icon('phone-call')}Book a Free ${esc(x.sport)} Trial</a></p>
<h2>${esc(x.sport)} coaching: frequently asked questions</h2>
<div class="d7-faqlist">
${faq.map((f) => `<div class="d7-qa"><h3>${esc(f.q)}</h3><p>${esc(f.a)}</p></div>`).join('\n')}
</div>
<h2>Other programs</h2>
<ul>${related.map((p) => `<li><a href="${sportPath(p)}">${esc(p.name)}</a> (${esc(p.age)})</li>`).join('')}<li><a href="/programs/">All programs and fees</a></li></ul>`;
}
