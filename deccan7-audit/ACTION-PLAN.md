# Action Plan: Deccan7 (ordered by impact)

## Phase 1: Before launch (Critical / High). Needs your input
1. **Location and contact facts** (Critical). Send: city/area, full address, phone, email, opening hours, Google Maps link. I will add them to `content/site.json`, the footer, Contact page, page copy, titles and structured data.
2. **Fail the build on the placeholder domain.** `npm run build` for production should error if `SITE_URL` is `example.com`, so canonicals/sitemap/OG can never ship wrong. (I can do this now.)
3. **Replace placeholders or hide pages:** real coach names + credentials + photos, real fees, real legal text; hide the Blog (remove from nav and sitemap) until it has posts. (Hiding the Blog I can do now.)
4. **Real photography:** 6–10 photos (coaching, facility, group, coaches) with descriptive alt text; convert to AVIF/WebP.
5. **Verified claims only:** add a true student count / years / achievements if you have them.

## Phase 2: Build changes I can make now (no input needed)
6. Fix titles: About duplicate brand; Programs ≤60 chars; Blog; expand short meta descriptions to 120–155 characters.
7. Structured data: one site-wide Organization/SportsActivityLocation entity with `@id` (+ `address`, `telephone`, `openingHoursSpecification`, `priceRange`, `areaServed`, `sameAs` once supplied), `FAQPage` on Home (Info only: Google retired FAQ rich results in May 2026), `BreadcrumbList` on inner pages, `ContactPage`, `Service/Course + Offer` per program.
8. Sitemap `<lastmod>`; apple-touch-icon; web manifest.
9. Speed: preload/`<img fetchpriority="high">` for the hero image; subset Inter to drop the 85 KB latin-ext file; AVIF/WebP images.
10. Visual breadcrumbs; make Home programs a summary that links to /programs/ (remove cannibalising duplication).
11. Answer-first summary sentence at the top of Programs, Admissions, Facilities, About.

## Phase 3: Content and authority (weeks 2–6)
12. **One landing page per sport** (10 pages, 400–700 words each): age groups, batch timing, fee, coach, what a session looks like, per-sport FAQ, location in title/H1 ("Cricket Coaching in <Area>"). This is the main organic growth engine.
13. Google Business Profile (verified, full categories, photos, hours, Q&A) and 5–10 consistent local citations; add social profiles to `sameAs`.
14. Collect real parent reviews; show them on the site (then, and only then, add review markup).
15. Blog/news: tournament results, trial-day announcements, parent guides ("which sport at what age", "cricket kit checklist").
16. Submit the sitemap in Google Search Console and Bing Webmaster Tools; enable IndexNow.

## Phase 4: Monitoring
17. After launch: re-run `/seo audit` on the live domain (covers headers, redirects, AI-crawler matrix, field CWV); connect Search Console + GA4 for `seo-google`; set a drift baseline (`/seo drift baseline`) so regressions are caught on every deploy.

---
## Status update: build-side fixes completed
Done and verified (page checks, JSON-LD parse, rendered in Chromium, no console errors):
- Production build refuses the `example.com` placeholder (`npm run build:prod`, used by deploy.sh)
- Titles/descriptions rewritten (all titles 33-54 chars, descriptions 140-155); About duplicate brand removed
- Structured data: one linked entity graph (`@id`) on every page: WebSite, SportsActivityLocation (address/phone/hours/geo/price/sameAs fill in from `site.json`), WebPage/ContactPage, BreadcrumbList, FAQPage on Home, Service per program
- Visible breadcrumbs on inner pages
- Programs page now carries the ten full program write-ups (137 -> 594 words); Home keeps a summary (1173 -> 734 words), removing the duplicate content
- Sitemap `<lastmod>` (last git change), `apple-touch-icon`, web manifest, `llms.txt`
- Speed: hero served as WebP (70 KB -> 29 KB) and preloaded; the 85 KB Inter latin-ext font replaced by a 1 KB rupee-only subset
- Empty Blog hidden (not built, not in sitemap/footer)
- Answer-first summary sentences on Programs, Facilities, Admissions

Still open (need input from you): items 1, 3, 4, 5, 12-16 above (location/contact facts, real coaches/fees/photos/legal text, per-sport pages, Google Business Profile, reviews).
