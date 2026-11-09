# Deccan7 Sports Academy: WordPress Theme

Responsive, mobile-first WordPress theme in `deccan7/`.

- Install: zip the `deccan7` folder, then WordPress > Appearance > Themes > Add New > Upload Theme.
- Set **Settings > Reading > Homepage** to "Your latest posts" or a static page; `front-page.php` renders the academy homepage either way.
- Assign menus under Appearance > Menus (`Primary`, `Footer`). Fallback menus show until then.
- All links are `#` placeholders for now.
- Logo: `deccan7/assets/img/logo.png` (override via Appearance > Customize > Site Identity).

## Pages
On activation the theme creates Home, Programs, Coaches, Facilities, Admissions, About Us, Contact Us, Privacy Policy, Terms & Conditions, Disclaimer and Blog, assigns the Primary and Footer menus, and sets Home as the front page. Edit content under Pages.

## SEO
`inc/seo.php` adds per-page titles and meta descriptions, Open Graph/Twitter tags and JSON-LD (SportsActivityLocation) and steps aside if Yoast, Rank Math, AIOSEO or Jetpack SEO is active. Edit the copy in `deccan7_seo_map()`. Keep one H1 per page and add alt text to images you upload. Submit the XML sitemap (`/wp-sitemap.xml`) to Google Search Console after launch.

## Deploy on GoDaddy (Managed WordPress or cPanel hosting)
1. **Create the site.** GoDaddy > My Products > Managed WordPress (or Web Hosting > WordPress). Pick the domain you bought. If domain and hosting are in the same GoDaddy account, DNS is connected automatically (`A` record for `@`, `CNAME` for `www`). SSL is issued automatically and can take up to an hour.
2. **Upload the theme.** wp-admin > Appearance > Themes > Add New > Upload Theme > `dist/deccan7-theme.zip` > Install > Activate.
3. **Pages are created for you.** Activation creates Home, Programs, Coaches, Facilities, Admissions, About Us, Contact Us, Privacy Policy, Terms & Conditions, Disclaimer and Blog, assigns the menus and sets Home as the front page.
4. **Settings.** Settings > General (title, tagline, timezone; the *admin email* receives contact-form messages), Settings > Permalinks > "Post name". Delete the sample page and "Hello world" post. In the GoDaddy dashboard switch off "Coming soon" to launch.
5. **Forms.** The Contact page has a built-in form (`[deccan7_contact_form]`). If mail does not arrive, install WP Mail SMTP. The footer email signup appears automatically when Jetpack is active; otherwise it shows a Contact Us button (or use MailPoet / Mailchimp).
6. **SEO.** Built in (titles, descriptions, Open Graph, JSON-LD). Installing Yoast / Rank Math / AIOSEO makes the theme step aside. Submit `/wp-sitemap.xml` to Google Search Console.
7. **Still placeholder:** phone, email, address, hours, coach profiles, fees, social links (`#`) and the "1000+ students" style statistics.

Rebuild the zip with: `zip -r dist/deccan7-theme.zip deccan7`

## Editing text and exporting it (for the content developer)
All visible text is stored in WordPress, so it can be edited in wp-admin and exported with **Tools > Export > All content** (re-import on another site with Tools > Import > WordPress).

| Text | Where to edit |
|---|---|
| Home page sections (hero, offers, steps, programs table, FAQs) | Pages > Home. Each section is a Custom HTML block, so edit the words only and leave tags like `<div class="...">` untouched. |
| Inner pages (Programs, Coaches, Facilities, Admissions, About, Contact, legal) | Pages |
| Footer text and links | **Site Text** > Footer (same Custom HTML block rules) |
| Menu items | Appearance > Menus |
| Site title and tagline | Settings > General (not included in Tools > Export; copy it by hand) |
| Per-page SEO title and description | An SEO plugin (Yoast / Rank Math) on each page, or `deccan7_seo_map()` in `inc/seo.php` if no plugin is used |

Not editable in wp-admin (they are in code): the colours and layout (`assets/css/main.css`), the contact form labels (`inc/contact.php`), and the 404 / blog list messages.
If Home or Footer content is ever emptied, the theme falls back to the built-in default text.
