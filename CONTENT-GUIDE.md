# Content guide: replacing the dummy content

The site is built so that **real content automatically produces correct SEO/AEO markup**. You only edit content; titles, structured data, sitemap, breadcrumbs and per-sport pages follow.

Check your work any time:
```bash
npm run build && npm run seo:check      # structure errors (must be 0) + what is still placeholder
npm run launch-check                    # same, but fails while any launch blocker remains
```

## 1. Switch-on list (do these last, at launch)
In `content/site.json`: set `url` to the real domain, `indexable` to `true` (until then every page is `noindex` and robots.txt blocks crawlers, so the dummy site can't be indexed by accident), and `pricesVerified` to `true` only when the fees are real.

## 2. Where each fact goes
**Images:** put the file in `static/img/` (resize and compress first, under 200 KB), then reference it as `{ "src": "/img/photo.jpg", "webp": "/img/photo.webp", "alt": "what the photo shows" }`. Brand images (logo, favicon, social preview, banner on inner pages) are in `site.json` → `images`. The build reads the size itself, and stops with a plain message if a file, alt text or link is wrong.

| Fact | File / field | Appears in |
|---|---|---|
| Where every "Book Free Trial" / "Enrol Now" / "Chat on WhatsApp" button goes | `site.json` → `cta` (`url` for your own link, or `whatsappNumber` like `919876543210` + `message`) | all buttons and the whole offer cards on Home |
| Phone, email, address, city, state, postcode, map link, opening hours (`"Mo-Sa 06:00-20:00"`), coordinates, price range (`"₹₹"`), area served | `site.json` → `contact` | footer on every page, business structured data, `llms.txt`, sport-page titles ("Cricket Coaching in *City*") |
| Social profile URLs | `site.json` → `social` | footer, `sameAs` in structured data |
| Sports: name, ages, days, timing, fee, description, highlight | `programs.json` | Home table, Programs page, one landing page per sport at `/programs/<sport>/`, FAQs, schema |
| Extra sport FAQs, custom title/description | `programs.json` → `faq`, `seoTitle`, `seoDescription` | that sport's page |
| Coaches (name, sport, bio, credentials) | `coaches.json` (set `"verified": true` once real) | Coaches page; `Person` markup only when verified |
| Parent reviews (real ones only) | `reviews.json` (set `"verified": true`) | Home "What Parents Say" + rating markup |
| **Everything on the Home page:** text, buttons (label + link + icon), hero and section images, section order, show/hide a section, SEO title/description. Read the `_help` block at the top of the file. | `home.json` | Home (visible Q&A; FAQ markup is also emitted but Google no longer shows FAQ rich results, so the value is the visible text) |
| Other pages and their title/description | `pages.mjs` | each page |

## 3. Writing rules that make pages rank and get quoted by AI answers
- **Answer first.** The first sentence of every page states the answer in plain words (who, what, where, for whom). AI assistants quote opening sentences.
- **Name the place.** Mention the city/area naturally in headings and the first paragraph of Home, About and each sport page.
- **Titles 30-60 characters, descriptions 120-155.** One topic per page; the title says what the page is, the description says why to click. The checker flags anything outside range.
- **Questions as headings, short answers under them** (1-3 sentences). Real questions parents ask: cost, age, timings, kit, safety, trial class.
- **Be specific and true.** Real coach names and credentials, real years, real fees, real photos. Never invent reviews, ratings or student numbers: it harms trust and can breach search-engine policies.
- **Photos:** real ones, descriptive file names, `alt` text describing what is shown, saved as WebP/AVIF under 150 KB.
- **Keep one page per topic.** Don't copy the same paragraph onto several pages.

## 4. After launch
1. Create and verify a Google Business Profile with the **same** name, address and phone as the site.
2. Submit `https://yourdomain/sitemap.xml` in Google Search Console and Bing Webmaster Tools.
3. Re-run the claude-seo audit on the live domain: `/seo audit https://yourdomain`.
