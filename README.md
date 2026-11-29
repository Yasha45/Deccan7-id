# Deccan7 Sports Academy website

A plain static site (no WordPress, no PHP, no database) plus a small Node service for the contact form.
Clean URLs (`/programs/`, `/admissions/` ...), per-page SEO tags, sitemap and robots.txt are generated at build time.

```
content/      All text and data  (site.json, home.json, programs.json, pages.mjs)
static/       CSS, JS, images    (copied as-is to the site)
scripts/      build.mjs (generator), preview.mjs (local server)
server/       contact.mjs        (contact form -> email)
deploy/       nginx config, systemd unit, setup + deploy scripts
public/       Build output (git-ignored). This is what nginx serves.
```

Requires Node 20+. Fonts (Roboto, Inter, SIL OFL) are self-hosted in `static/fonts/`, so the site makes no third-party requests. `npm run preview` sends the same security headers (including a strict Content-Security-Policy) as production, so anything that would be blocked shows up locally.

## Work on it locally
```bash
npm install
npm run build        # writes ./public
npm run preview      # http://localhost:8080
```

## Editing content
| What | File |
|---|---|
| Site name, nav, footer, phone/email/address/hours, social links | `content/site.json` |
| **Whole Home page** (text, buttons and links, images, section order, show/hide sections, FAQs). Start with the `_help` notes at the top. | `content/home.json` |
| Logo, favicon, social preview and inner-page banner images | `content/site.json` → `images` |
| Programs and fees (feeds the Home tables and the Programs page) | `content/programs.json` |
| Programs / Coaches / Facilities / Admissions / About / Contact / legal pages and their SEO title + description | `content/pages.mjs` |
| Colours, layout | `static/css/main.css` |
| Icons | `content/icons/*.svg` ([Tabler Icons](https://tabler.io/icons), MIT). Use the file name (e.g. `cricket`) as the `icon` value in the content files. |

Contact details left empty in `site.json` show "to be added" on the Contact page, and social icons with an empty `url` are hidden.
Edit, run `npm run build`, and redeploy.

**Local-SEO and structured data.** Fill in `contact.addressDetail`, `contact.geo`, `contact.openingHours` (e.g. `"Mo-Sa 06:00-20:00"`), `contact.priceRange`, `contact.areaServed`, `contact.mapUrl` and the `social` URLs in `content/site.json`. Anything filled in appears automatically in the JSON-LD (business address, phone, hours, map, social profiles) and in `llms.txt`; empty fields are left out.
**Hidden pages.** A page with `draft: true` in `content/pages.mjs` is not built or listed in the sitemap (the Blog is hidden this way until it has posts).
**Production builds.** `npm run build:prod` (used by `deploy.sh`) refuses to run while the domain is still `example.com`.

## Deploy to your VPS (Ubuntu/Debian, nginx)
**One time, on the server** (as a sudo user):
```bash
git clone <this repo> && cd Deccan7-id
sudo bash deploy/setup-server.sh yourdomain.com
```
This installs nginx + Node 20 + certbot, creates the directories, the nginx site and the `deccan7-contact` systemd service.
Then point your domain's DNS (`A` record for `@` and `www`) at the server and run:
```bash
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

**Every deploy, from your computer:**
```bash
./deploy/deploy.sh user@your-server https://yourdomain.com
```
It builds the site with your real domain (canonical URLs, sitemap, Open Graph), uploads it to a new timestamped release folder, switches the `current` symlink atomically and restarts the contact service. The last 5 releases are kept; rollback = point `current` at an older folder. The deploy user needs passwordless `sudo systemctl restart deccan7-contact` (or deploy as root).

**Contact form email.** Edit `/etc/deccan7/contact.env` on the server (SMTP host, user, password, `MAIL_TO`) and `sudo systemctl restart deccan7-contact`. Use a real SMTP account (Google Workspace, Zoho, Brevo, SES...) so mail is not marked as spam. Every enquiry is also appended to `/var/lib/deccan7/enquiries.jsonl`, so nothing is lost if email fails.

**Security headers.** `deploy/security-headers.conf` is installed by `setup-server.sh`. After HTTPS works, uncomment the `Strict-Transport-Security` line in `/etc/nginx/snippets/deccan7-security.conf` and reload nginx. If you add an external script, font or embed later, allow its host in the CSP line.

## Launch checklist
`npm run launch-check` lists everything still to do (it exits with an error while any placeholder or launch switch remains). Full guidance for replacing the dummy content is in [CONTENT-GUIDE.md](CONTENT-GUIDE.md).

1. In `content/site.json` set the real domain (`url`), phone, email, address, hours and social links.
2. Replace the placeholders: coach names (`content/pages.mjs`), fees (`content/programs.json`), and the stats row (`hero.kpis` in `content/home.json`, hidden until you have real numbers).
3. Write the Privacy, Terms and Disclaimer pages properly (`content/pages.mjs`). They are one-paragraph stubs and you collect children's details.
4. Deploy to the server's IP or a test subdomain first. Check every page, `/api/health`, a test enquiry email, and the site on a real phone.
5. Switch DNS, run certbot, then enable the HSTS line (see Security headers).
6. Submit `https://yourdomain/sitemap.xml` in Google Search Console.
