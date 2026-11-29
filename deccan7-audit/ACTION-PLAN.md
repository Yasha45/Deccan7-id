# Action Plan: Deccan7 (ordered by impact)

## Phase 1: Before launch (Critical / High). Needs your input
1. **Location and contact facts** (Critical). Send: city/area, full address, phone, email, opening hours, Google Maps link. I will add them to `content/site.json`, the footer, Contact page, page copy, titles and structured data.
2. **Fail the build on the placeholder domain.** `npm run build` for production should error if `SITE_URL` is `example.com`, so canonicals/sitemap/OG can never ship wrong. (I can do this now.)
3. **Replace placeholders or hide pages:** real coach names + credentials + photos, real fees, real legal text; hide the Blog (remove from nav and sitemap) until it has posts. (Hiding the Blog I can do now.)
4. **Real photography:** 6–10 photos (coaching, facility, group, coaches) with descriptive alt text; convert to AVIF/WebP.
5. **Verified claims only:** add a true student count / years / achievements if you have them.

## Phase 2: Build changes I can make now (no input needed)
6. Fix titles: About duplicate brand; Programs ≤60 chars; Blog; expand short meta descriptions to 120–155 characters.
7. Structured data: one site-wide Organization/SportsActivityLocation entity with `@id` (+ `address`, `telephone`, `openingHoursSpecification`, `priceRange`, `areaServed`, `sameAs` once supplied), `FAQPage` on Home, `BreadcrumbList` on inner pages, `ContactPage`, `Service/Course + Offer` per program.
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
