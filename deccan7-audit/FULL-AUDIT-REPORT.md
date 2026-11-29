# Deccan7 Sports Academy: SEO / AEO / GEO Audit

**Scope:** pre-launch audit of the built static site (12 pages) served locally. No live domain, so there is no ranking, backlink, Search Console or GA4 data. Domain in the build is the placeholder `https://example.com`.
**Method:** the claude-seo `page_checks` and `content_quality` tools run on the built HTML, plus my own checks of robots, sitemap, structured data, link graph and mobile performance (Chromium, throttled to 4x CPU / 1.6 Mbps / 150 ms). The skill's URL fetcher refuses `localhost` by design, so live-only checks (agent-access UA matrix, CrUX field data, redirects, response headers on the real server) are NOT done and listed under "Not checked".
**Delegation:** I ran the specialist checks inline rather than spawning subagents (the site is small).
**Business type:** local service, brick-and-mortar youth sports academy (SportsActivityLocation).

## SEO Health Score: 66 / 100 (pre-launch)

| Category | Weight | Score | Weighted |
|---|---|---|---|
| Technical SEO | 22% | 82 | 18.0 |
| Content Quality | 23% | 52 | 12.0 |
| On-Page SEO | 20% | 70 | 14.0 |
| Schema / Structured Data | 10% | 40 | 4.0 |
| Performance (CWV) | 10% | 92 | 9.2 |
| AI Search Readiness | 10% | 48 | 4.8 |
| Images | 5% | 70 | 3.5 |
| **Total** | | | **65.5 ≈ 66** |

The foundation is clean. The weak points are content depth, local/entity signals and structured data, and almost all of them are fixable with content you supply plus small build changes.

## Top 5 critical / high issues
1. **No location anywhere (Critical for local SEO).** The site never names a city, area, address, phone or opening hours. "Trusted neighbourhood academy" appears once with no neighbourhood. A local academy cannot rank in "cricket coaching near me" or the map pack, or be recommended by an AI assistant, without a place.
2. **Canonicals, sitemap and Open Graph point to example.com** unless `SITE_URL` is passed at build time. `deploy.sh` does pass it, but a plain `npm run build` silently ships the placeholder.
3. **Placeholder content will be indexed:** "Coach Name" x3, "sample values" for fees, "to be added" contact details, one-paragraph legal pages, an empty Blog. Thin or placeholder pages dilute the site and look untrustworthy to people and to AI systems.
4. **Structured data covers only 1 of 12 pages** and the one block lacks address, phone, hours, geo, price range, sameAs and an Organization entity. No FAQPage, BreadcrumbList or Course/Offer markup.
5. **Inner pages are thin (30–140 words each)** and there is one generic page for ten sports. There are no per-sport pages, which is where "cricket academy in <area>" searches are won.

## Technical SEO (82)
**Works:** one H1 per page, no heading skips, self-referencing canonicals, `lang="en-IN"`, viewport, charset, clean lowercase URLs with trailing slashes, `robots.txt` with sitemap reference and `/api/` disallowed, `sitemap.xml` listing all 11 indexable pages, 404 page set to `noindex`, no broken internal links, every page linked from every other page via the global nav and footer (flat architecture), HTML is 25 KB (5.8 KB gzipped).
**Issues:**
- [Medium] `sitemap.xml` has no `<lastmod>`. Add the build date (or git date per page).
- [Medium] No `apple-touch-icon`, no web manifest.
- [Low] Security headers and HSTS live in nginx config, not testable locally. Verify after the first deploy.
- [Info] The tool flags the 404 page as "Critical: noindex". That is intentional and correct, not a defect.
- [Info] Not verified here: HTTP→HTTPS redirect, www→apex redirect, response headers, compression on the real server.

## On-Page SEO (70)
- [High] **About Us title duplicates the brand:** "About Deccan7 Sports Academy – Deccan7 Sports Academy".
- [Medium] Programs title is 70 characters ("Sports Programs: Cricket, Football, Badminton – Deccan7 Sports Academy") and will truncate. Home title is 63.
- [Medium] Blog title is too short (29 chars). Contact, Blog, Privacy, Terms and Disclaimer descriptions are 56–80 characters. Aim for 120–155 with a reason to click.
- [Medium] Contact and Facilities titles share few words with the page body (25% overlap): the on-page copy doesn't say what the title promises.
- [Medium] No breadcrumbs (visual or schema).
- [Low] The Programs table and ten program blurbs appear on both Home and /programs/. Decide which page owns "sports programs" and make the other a summary that links to it.

## Content Quality / E-E-A-T (52)
**Works:** `content_quality` scores the pages 94–97/100 (no filler, no AI-pattern phrasing, high information density). The 7-question FAQ on Home is well written and answer-first.
**Issues:**
- [High] Thin pages (tool threshold 200 words): About 63, Admissions 86, Coaches 76, Facilities 67, Contact 71, Programs 137, legal pages 30–37, Blog 19.
- [High] **Experience / expertise / trust signals are absent:** no named coach, no credentials, no founder, no real photo of the academy, no testimonials or results, no address. The "1000+ students / 5* / 10+ years" claims were removed because they were unverified; replace them with true, checkable numbers.
- [High] Fees are labelled "sample values". Real, current fees (even ranges) are a major conversion and AI-answer signal ("how much does cricket coaching cost in X").
- [Medium] Legal pages are single paragraphs. Privacy matters more than usual because you collect children's details (consider India's DPDP Act obligations; get this reviewed by a lawyer).
- [Medium] No blog/news content. An empty Blog page in the nav and sitemap is a negative signal; hide it until it has posts.

## Schema / Structured Data (40)
Current: one JSON-LD block on Home (`WebSite` + `SportsActivityLocation`), valid syntax.
- [High] `SportsActivityLocation` lacks `address`, `telephone`, `openingHoursSpecification`, `geo`, `priceRange`, `areaServed`, `sameAs`, `email`. Google's local guidance depends on these.
- [High] No Organization-level entity with `@id` that every page references; no `publisher`/`about` links.
- [Info] **FAQPage markup (correction):** Google retired FAQ rich results for all sites on 7 May 2026, so FAQ markup produces no Google search feature, and there is no confirmed AI-citation benefit. An earlier version of this report said otherwise (and cited a 2023 government/health restriction); that was out of date. The site now emits FAQPage on Home and sport pages because it is harmless and mirrors visible content, but treat it as Info, not a ranking lever. The visible question-and-answer text is what matters. Use `QAPage` only for genuine user-submitted Q&A.
- [Medium] Add `BreadcrumbList` on inner pages, `Course`/`Offer` (or `Service`) with price for each program, `Person` for each coach once real, and `ContactPage` on Contact.
- [Low] Review/AggregateRating markup only if you have real, first-party reviews you display. Do not add it otherwise (policy violation).

## Performance (92)
Throttled mobile (Slow-4G-like, 4x CPU): **LCP ≈ 2.0 s, CLS 0, TTFB ≈ 150 ms, 7 requests, ~327 KB** uncompressed. Desktop LCP ≈ 0.1 s. Static HTML, 15 KB CSS, 1 KB JS, self-hosted fonts, no third-party requests.
- [Medium] LCP element is the hero section's **CSS background image** (`hero.jpg`, 70 KB), so the browser discovers it late. Preload it or render it as an `<img fetchpriority="high">`.
- [Medium] `inter-latin-ext.woff2` (85 KB) downloads on every page only because of the ₹ symbol. Subset Inter to Latin + ₹ and drop the 85 KB file.
- [Low] Images are JPEG/PNG; AVIF/WebP would shave roughly 40–60% off `hero.jpg`, `og.jpg` and the logos.
- Field data (CrUX/INP) is unavailable until the site has traffic.

## Images (70)
- Logo has alt text and explicit dimensions; no layout shift.
- [High] **The site has no content photography.** Everything visible is text, icons and one stock-style background. Real photos of coaches, training and facilities (with descriptive alt text) are among the strongest trust and image-search signals available to a local business.
- [Medium] `og.jpg` exists; check it is 1200×630 and readable at small size. Create per-section social images once real photos exist.
- [Low] No `apple-touch-icon` (180×180).

## AI Search Readiness / AEO / GEO (48)
**Works:** `robots.txt` allows all crawlers (including OAI-SearchBot, PerplexityBot, Google-Extended, ClaudeBot); content is server-rendered static HTML so every AI crawler sees it without JavaScript; headings on the FAQ are real questions with 1–3 sentence answers (good passage structure for citation); no JS-gap.
**Gaps:**
- [High] **Entity facts are missing** (who, where, how to contact, when, how much). AI assistants cite facts they can extract; there are none beyond "cricket, football, badminton for ages 5+".
- [High] No third-party corroboration: no Google Business Profile, social profiles, directory listings, reviews or press. AI systems weigh brand mentions outside your own site heavily. `sameAs` links are empty.
- [Medium] Add per-sport question-and-answer sections ("What age can my child start cricket?", "What does it cost?") on the sport pages. Value comes from the visible, answer-first text, not from markup.
- [Medium] Add answer-first summary sentences at the top of Programs, Admissions and each sport page (the 40–60 word direct answer an assistant can quote).
- [Low, optional] `llms.txt` and `robots.txt` Content-Signal lines. Google Search ignores `llms.txt`, but some AI tools read it; it costs nothing once the content is real.
- [Low] Agent-readiness: forms have labels, landmarks and a skip link exist; no WebMCP/ai-catalog (not needed for this business).

## Local SEO (not scored separately; see Critical #1)
Nothing to audit yet: there is no NAP (name, address, phone), no map, no Google Business Profile, no service-area copy, no location in titles or headings. The single biggest lever for this business is a verified Google Business Profile plus consistent NAP on the site and in 5–10 citations (Justdial, Sulekha, school/club directories, local sports bodies).

## Not checked (and why)
Live redirects and response headers; AI-crawler user-agent matrix; CrUX/INP field data; Search Console / GA4 / Bing; backlinks (new domain, none expected); SERP positions and competitor gaps (need DataForSEO or a live keyword set); Google Business Profile (doesn't exist yet). Re-run `/seo audit` on the real domain after launch to cover these.
