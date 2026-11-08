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
