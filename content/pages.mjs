// Inner pages. Edit text here; run `npm run build` to regenerate the site.
// `body` is raw HTML placed inside the page template. Home lives in home.json.
import { p, h2, ul, cards } from '../scripts/lib/blocks.mjs';

export default [
  {
    slug: 'about-us',
    title: 'About Us',
    seo: { title: 'About Us – Deccan7 Sports Academy', description: 'Deccan7 Sports Academy helps young athletes play, improve and compete. Learn about our mission, certified coaches, modern facilities and safe sessions.' },
    body:
      p('Deccan7 Sports Academy helps young athletes play, improve and compete in a supportive environment.') +
      h2('Our mission') +
      p('To build confident players and good people through quality coaching, fitness and sportsmanship.') +
      cards([
        ['certificate', 'Coaches', 'Certified Coaches', 'Experienced, certified and patient with every age group.'],
        ['building-stadium', 'Facilities', 'Modern Facilities', 'Grounds, courts and a conditioning gym.'],
        ['shield-check', 'Safety', 'Safe Sessions', 'Supervised training with first-aid trained staff.'],
      ]),
  },
  {
    slug: 'blog',
    draft: true, // hidden (not built, not in sitemap) until there are posts; remove this line to publish
    title: 'Blog',
    seo: { title: 'Blog & News – Deccan7 Sports Academy', description: 'News from Deccan7 Sports Academy: new batches, tournaments, trial days and admission offers for young athletes in cricket, football and badminton.' },
    body: p('No posts yet. Check back soon for news on new batches, tournaments and admission offers.'),
  },
  {
    slug: 'privacy-policy',
    title: 'Privacy Policy',
    seo: { title: 'Privacy Policy – Deccan7 Sports Academy', description: 'How Deccan7 Sports Academy collects, uses and protects the personal information of parents and students, and how to request access or deletion.' },
    body: p('We collect only the information needed to process admissions and communicate with parents and students. We do not sell personal data. Contact us to request access to, or deletion of, your information.'),
  },
  {
    slug: 'terms-conditions',
    title: 'Terms & Conditions',
    seo: { title: 'Terms & Conditions – Deccan7 Sports Academy', description: 'Terms and conditions for enrolling at Deccan7 Sports Academy: academy rules, safety instructions, fee schedules and the fee transfer policy.' },
    body: p('By enrolling at Deccan7 you agree to follow academy rules, safety instructions and fee schedules shared at admission. Fees are non-transferable unless stated otherwise.'),
  },
  {
    slug: 'disclaimer',
    title: 'Disclaimer',
    seo: { title: 'Disclaimer – Deccan7 Sports Academy', description: 'Disclaimer for Deccan7 Sports Academy programs: sports carry an inherent risk of injury, and program details and fees are subject to change.' },
    body: p('Sports activity carries an inherent risk of injury. Parents and guardians should ensure students are medically fit to participate. Program details and fees are subject to change.'),
  },
];
