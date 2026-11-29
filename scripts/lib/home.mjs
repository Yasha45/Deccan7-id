// Home page sections (port of the theme's inc/home.php).
import { esc, icon, programsTable } from './blocks.mjs';

export function renderHome(home, programs, site, reviews = { verified: false, items: [] }) {
  const cta = esc(site.ctaHref);
  const book = (cls = '') => `<a class="d7-btn d7-btn--yellow${cls}" href="${cta}">${icon('phone-call')}Book Free Trial</a>`;
  const table2 = (rows, head) =>
    `<div class="d7-tablewrap"><table class="d7-table d7-table--two"><thead><tr><th>${head[0]}</th><th>${head[1]}</th></tr></thead><tbody>${rows
      .map(([a, b, c]) => (c === undefined ? `<tr><td>${esc(a)}</td><td>${esc(b)}</td></tr>` : `<tr><td>${icon(a)}${esc(b)}</td><td>${esc(c)}</td></tr>`))
      .join('')}</tbody></table></div>`;
  const bullets = (items) => `<ul class="d7-bullets">${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`;

  const { hero, intro, steps, programs: pr, faq } = home;

  const heroHtml = `<section class="d7-hero">
	<div class="d7-wrap">
		<span class="d7-pill">${esc(hero.pill)}</span>
		<h1>${esc(hero.h1)}</h1>
		<p class="d7-hero__btns">
			${book()}
			<a class="d7-btn d7-btn--red" href="#programs">View Programs</a>
		</p>
		${hero.kpis.length ? `<div class="d7-kpis">${hero.kpis.map((k) => `<div><strong>${esc(k.value)}</strong><span>${esc(k.label)}</span></div>`).join('')}</div>` : ''}
	</div>
</section>`;

  const introHtml = `<section class="d7-section d7-intro">
	<div class="d7-wrap">
		<h2 class="d7-h2-poppins">${esc(intro.h2)}</h2>
		<p class="d7-center">${intro.paragraphs.map(esc).join('<br>')}</p>
		${intro.offers
      .map(
        (o) => `<div class="d7-offer">
			<div class="d7-offer__logo"><span>${icon(o.icon)}</span></div>
			<div class="d7-offer__text"><small>${esc(o.label)}</small><strong>${esc(o.text)}</strong></div>
			<a class="d7-btn d7-btn--orange" href="${cta}">Enrol Now</a>
		</div>`
      )
      .join('\n\t\t')}
		<p>${esc(intro.lead)}</p>
		${bullets(intro.bullets)}
	</div>
</section>`;

  const stepsHtml = `<section class="d7-section d7-steps">
	<div class="d7-wrap">
		<h2 class="d7-h2-gold">${esc(steps.h2)}</h2>
		<p class="d7-center">${esc(steps.lead)}</p>
		<div class="d7-cards3">${steps.items
      .map((s) => `<div class="d7-step"><span class="d7-step__i">${icon(s.icon)}</span><span class="d7-tag">${esc(s.tag)}</span><strong>${esc(s.title)}</strong><p>${esc(s.text)}</p></div>`)
      .join('')}</div>
		<p class="d7-center">${book(' d7-btn--sm')}</p>
	</div>
</section>`;

  const reviewsHtml = reviews.verified && reviews.items.length
    ? `<section class="d7-section d7-reviews">
	<div class="d7-wrap">
		<h2 class="d7-h2-black">What Parents Say</h2>
		<div class="d7-cards3">${reviews.items.map((r) => `<div class="d7-step"><strong>${esc(r.name)}</strong><p>“${esc(r.text)}”</p><span class="d7-tag">${esc(String(r.rating))} / 5</span></div>`).join('')}</div>
	</div>
</section>`
    : '';

  const programsHtml = `<section class="d7-section d7-programs" id="programs">
	<div class="d7-wrap">
		<h2 class="d7-h2-black">${esc(pr.h2)}</h2>
		<p class="d7-center">${esc(pr.lead)}</p>
		${programsTable(programs).replace('<div class="d7-tablewrap">', '<div class="d7-tablewrap" tabindex="0" role="region" aria-label="Programs overview">')}
		<p class="d7-note">${esc(pr.note)}</p>
		<p class="d7-center"><a class="d7-btn d7-btn--yellow d7-btn--sm" href="/programs/">See every program in detail</a></p>
		<h3 class="d7-h3">${esc(pr.supportTitle)}</h3>
		<p>${esc(pr.supportText)}</p>
		${table2(pr.support, ['Support Type', 'How We Help'])}
		<p>${esc(pr.supportAfter)}</p>
		<h3 class="d7-h3">${esc(pr.safetyTitle)}</h3>
		<p>${esc(pr.safetyText)}</p>
		${bullets(pr.safety)}
	</div>
</section>`;

  const faqHead = `<section class="d7-faqhead">
	<div class="d7-wrap">
		<h2>${esc(faq.h2)}</h2>
		<p>${esc(faq.lead)}</p>
	</div>
</section>`;

  const faqHtml = `<section class="d7-section d7-faqs">
	<div class="d7-wrap d7-narrow">
		${faq.items.map((f) => `<div class="d7-qa"><h3>${esc(f.q)}</h3><p>${esc(f.a)}</p></div>`).join('\n\t\t')}
	</div>
</section>`;

  return [heroHtml, introHtml, stepsHtml, reviewsHtml, programsHtml, faqHead, faqHtml].filter(Boolean).join('\n');
}
