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
