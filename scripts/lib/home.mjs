// Home page renderer. Everything shown on the home page comes from content/home.json
// (+ the programs table from content/programs.json). See the "_help" block at the top of home.json.
import { esc, icon, programsTable } from './blocks.mjs';
import { resolveImage, picture } from './media.mjs';
import { sportPath } from './sport.mjs';

export const SECTION_NAMES = ['hero', 'intro', 'steps', 'reviews', 'programs', 'faq'];

export function renderHome(home, programs, site, reviews = { verified: false, items: [] }) {
  const cta = site.ctaHref;
  const where = 'content/home.json';

  // Button: { label, link, icon?, style? }. Empty link falls back to the site-wide cta (site.json).
  const BTN_STYLE = { yellow: 'd7-btn--yellow', red: 'd7-btn--red', orange: 'd7-btn--orange' };
  const linkOf = (b, w) => {
    const l = (b && b.link) || cta;
    if (!/^(\/|#|https?:\/\/|mailto:|tel:)/.test(l)) throw new Error(`${where}: ${w} link "${l}" must start with /, #, https://, mailto: or tel:`);
    return l;
  };
  const btn = (b, w, { size = '' } = {}) => {
    if (!b || !b.label) throw new Error(`${where}: ${w} needs a "label"`);
    const style = BTN_STYLE[b.style || 'yellow'];
    if (!style) throw new Error(`${where}: ${w} style must be one of yellow, red, orange`);
    const l = linkOf(b, w);
    return `<a class="d7-btn ${style}${size ? ' d7-btn--' + size : ''}" href="${esc(l)}"${/^https?:/.test(l) ? ' rel="noopener"' : ''}>${b.icon ? icon(b.icon) : ''}${esc(b.label)}</a>`;
  };
  const figure = (img, w) => {
    const r = resolveImage(img, `${where} ${w}.image`);
    return r ? `<figure class="d7-figure">${picture(r)}</figure>` : '';
  };
  const bullets = (items) => `<ul class="d7-bullets">${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`;
  const table2 = (rows, head) =>
    `<div class="d7-tablewrap"><table class="d7-table d7-table--two"><thead><tr><th>${head[0]}</th><th>${head[1]}</th></tr></thead><tbody>${rows
      .map(([a, b, c]) => (c === undefined ? `<tr><td>${esc(a)}</td><td>${esc(b)}</td></tr>` : `<tr><td>${icon(a)}${esc(b)}</td><td>${esc(c)}</td></tr>`))
      .join('')}</tbody></table></div>`;

  const S = {};

  S.hero = () => {
    const h = home.hero;
    const bg = resolveImage(h.image, `${where} hero`);
    return `<section class="d7-hero">
	${bg ? picture(bg, { cls: 'd7-bg', eager: true }) : ''}
	<div class="d7-wrap">
		<span class="d7-pill">${esc(h.pill)}</span>
		<h1>${esc(h.h1)}</h1>
		${(h.buttons || []).length ? `<p class="d7-hero__btns">
			${h.buttons.map((b, i) => btn(b, `hero.buttons[${i}]`)).join('\n\t\t\t')}
		</p>` : ''}
		${(h.kpis || []).length ? `<div class="d7-kpis">${h.kpis.map((k) => `<div><strong>${esc(k.value)}</strong><span>${esc(k.label)}</span></div>`).join('')}</div>` : ''}
	</div>
</section>`;
  };

  S.intro = () => {
    const i = home.intro;
    return `<section class="d7-section d7-intro">
	<div class="d7-wrap">
		<h2 class="d7-h2-poppins">${esc(i.h2)}</h2>
		<p class="d7-center">${i.paragraphs.map(esc).join('<br>')}</p>
		${figure(i.image, 'intro')}
		${(i.offers || [])
      .map((o, n) => {
        const l = linkOf(o.button, `intro.offers[${n}].button`);
        const im = resolveImage(o.image, `${where} intro.offers[${n}].image`);
        return `<a class="d7-offer" href="${esc(l)}"${o.title ? ` title="${esc(o.title)}" aria-label="${esc(o.title)}"` : ''}${/^https?:/.test(l) ? ' rel="noopener"' : ''}>
			<div class="d7-offer__logo${im ? ' d7-offer__logo--img' : ''}">${im ? picture(im) : `<span>${icon(o.icon)}</span>`}</div>
			<div class="d7-offer__text"><small>${esc(o.label)}</small><strong>${esc(o.text)}</strong></div>
			<span class="d7-btn d7-btn--orange">${esc((o.button && o.button.label) || 'Enrol Now')}</span>
		</a>`;
      })
      .join('\n\t\t')}
		<p>${esc(i.lead)}</p>
		${bullets(i.bullets)}
	</div>
</section>`;
  };

  S.steps = () => {
    const s = home.steps;
    return `<section class="d7-section d7-steps">
	<div class="d7-wrap">
		<h2 class="d7-h2-gold">${esc(s.h2)}</h2>
		<p class="d7-center">${esc(s.lead)}</p>
		<div class="d7-cards3">${s.items
      .map((x) => `<div class="d7-step"><span class="d7-step__i">${icon(x.icon)}</span><span class="d7-tag">${esc(x.tag)}</span><strong>${esc(x.title)}</strong><p>${esc(x.text)}</p></div>`)
      .join('')}</div>
		${s.button ? `<p class="d7-center">${btn(s.button, 'steps.button', { size: 'sm' })}</p>` : ''}
	</div>
</section>`;
  };

  S.reviews = () =>
    reviews.verified && reviews.items.length
      ? `<section class="d7-section d7-reviews">
	<div class="d7-wrap">
		<h2 class="d7-h2-black">What Parents Say</h2>
		<div class="d7-cards3">${reviews.items.map((r) => `<div class="d7-step"><strong>${esc(r.name)}</strong><p>“${esc(r.text)}”</p><span class="d7-tag">${esc(String(r.rating))} / 5</span></div>`).join('')}</div>
	</div>
</section>`
      : '';

  S.programs = () => {
    const p = home.programs;
    return `<section class="d7-section d7-programs" id="programs">
	<div class="d7-wrap">
		<h2 class="d7-h2-black">${esc(p.h2)}</h2>
		<p class="d7-center">${esc(p.lead)}</p>
		${figure(p.image, 'programs')}
		${programsTable(programs, site.sportPages === false ? null : sportPath).replace('<div class="d7-tablewrap">', '<div class="d7-tablewrap" tabindex="0" role="region" aria-label="Programs overview">')}
		<p class="d7-note">${esc(p.note)}</p>
		${p.button ? `<p class="d7-center">${btn(p.button, 'programs.button', { size: 'sm' })}</p>` : ''}
		<h3 class="d7-h3">${esc(p.supportTitle)}</h3>
		<p>${esc(p.supportText)}</p>
		${table2(p.support, ['Support Type', 'How We Help'])}
		<p>${esc(p.supportAfter)}</p>
		<h3 class="d7-h3">${esc(p.safetyTitle)}</h3>
		<p>${esc(p.safetyText)}</p>
		${bullets(p.safety)}
	</div>
</section>`;
  };

  S.faq = () => {
    const f = home.faq;
    return `<section class="d7-faqhead">
	<div class="d7-wrap">
		<h2>${esc(f.h2)}</h2>
		<p>${esc(f.lead)}</p>
	</div>
</section>
<section class="d7-section d7-faqs">
	<div class="d7-wrap d7-narrow">
		${f.items.map((x) => `<div class="d7-qa"><h3>${esc(x.q)}</h3><p>${esc(x.a)}</p></div>`).join('\n\t\t')}
	</div>
</section>`;
  };

  const order = home.sections || SECTION_NAMES;
  for (const n of order) if (!S[n]) throw new Error(`${where}: unknown section "${n}" in "sections". Allowed: ${SECTION_NAMES.join(', ')}`);
  return order.map((n) => S[n]()).filter(Boolean).join('\n');
}
