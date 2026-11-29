// Inner pages. Edit text here; run `npm run build` to regenerate the site.
// `body` is raw HTML placed inside the page template. Home lives in home.json.
import { readFileSync } from 'node:fs';
import { p, h2, ul, button, cards, programsTable, programDetails, contactForm, esc } from '../scripts/lib/blocks.mjs';

const programs = JSON.parse(readFileSync(new URL('./programs.json', import.meta.url)));
const coaches = JSON.parse(readFileSync(new URL('./coaches.json', import.meta.url)));
const site = JSON.parse(readFileSync(new URL('./site.json', import.meta.url)));
const trial = button('Book a Free Trial', site.ctaHref);
const c = site.contact;
const ad = c.addressDetail || {};
const addressText = [ad.streetAddress, ad.addressLocality, ad.addressRegion, ad.postalCode].filter(Boolean).join(', ') || c.address || '';
const hoursText = (c.openingHours || []).join('; ') || c.hours || '';
const TBA = 'to be added';
const contactLine = (label, html) => `<strong>${label}:</strong> ${html || TBA}`;
const phoneHtml = c.phone ? `<a href="tel:${esc(c.phone.replace(/[^+\d]/g, ''))}">${esc(c.phone)}</a>` : '';
const emailHtml = c.email ? `<a href="mailto:${esc(c.email)}">${esc(c.email)}</a>` : '';
const addressHtml = addressText ? esc(addressText) + (c.mapUrl ? ` (<a href="${esc(c.mapUrl)}" rel="noopener">view on map</a>)` : '') : '';

export default [
  {
    slug: 'programs',
    title: 'Programs',
    seo: { title: 'Sports Programs & Fees – Deccan7 Sports Academy', description: 'Explore Deccan7 sports programs: cricket, football, badminton, athletics and more for ages 5+, with age groups, batch timings, fees and a free trial.' },
    body:
      p(`Deccan7 Sports Academy offers coaching in ${programs.length} sports (${programs.map((x) => x.sport.toLowerCase()).join(', ')}) for children and young adults from age 5 upwards, in batches grouped by age and skill level. Fees shown are sample values.`) +
      programsTable(programs) +
      programDetails(programs, site.ctaHref) + trial,
  },
  {
    slug: 'coaches',
    title: 'Coaches',
    seo: { title: 'Certified Sports Coaches – Deccan7 Sports Academy', description: 'Meet the certified coaches at Deccan7 Sports Academy. Technique-first, age-appropriate coaching with regular assessments and parent feedback.' },
    body:
      p('Our coaches are certified, experienced and committed to every student’s progress.') +
      cards(coaches.map((k) => [k.icon, k.sport, k.name, k.bio])) +
      h2('Our coaching approach') +
      ul(['Technique first, then speed and power', 'Age-appropriate drills and workloads', 'Regular assessments and parent feedback', 'First-aid trained support staff']),
  },
  {
    slug: 'facilities',
    title: 'Facilities',
    seo: { title: 'Sports Facilities – Deccan7 Sports Academy', description: 'Cricket nets, a floodlit football ground, indoor badminton and basketball courts, a supervised pool and a conditioning gym at Deccan7 Sports Academy.' },
    body:
      p('Deccan7 trains players on cricket nets with bowling machines, a floodlit football ground, indoor badminton and basketball courts, a supervised pool and a conditioning gym, all built for young athletes.') +
      cards([
        ['cricket', 'Cricket', 'Turf and Matting Nets', 'Net lanes with bowling machines and match pitch.'],
        ['ball-football', 'Football', 'Floodlit Ground', 'Full-size ground for evening sessions.'],
        ['feather', 'Badminton', 'Indoor Courts', 'International-standard wooden courts.'],
        ['ball-basketball', 'Basketball', 'Indoor Court', 'Full-size court for training and games.'],
        ['swimming', 'Swimming', 'Supervised Pool', 'Lifeguard-supervised pool for all levels.'],
        ['barbell', 'Fitness', 'Conditioning Gym', 'Strength and recovery area for athletes.'],
      ]),
  },
  {
    slug: 'admissions',
    title: 'Admissions',
    seo: { title: 'Admissions & Free Trial – Deccan7 Sports Academy', description: 'Join Deccan7 in three steps: contact us, attend a free trial session, then enrol and start training. See current admission, sibling and multi-sport offers.' },
    body:
      p('To join Deccan7, contact the team, attend a free trial session with no commitment, then pick a batch and enrol. It takes three simple steps.') +
      cards([
        ['phone-call', 'Connect', 'Contact Our Team', 'Call or message us with your child’s age and favourite sport'],
        ['bolt', 'Try', 'Attend a Free Trial', 'Join a trial session and meet your coach, no commitment'],
        ['run', 'Start', 'Enrol & Start Training', 'Pick a batch, complete admission and begin training'],
      ]) +
      h2('Current offers') +
      ul(['Admission offer: 15% off + free kit on annual enrolment', 'Sibling offer: 10% off for the second child', 'Multi-sport offer: add a second sport at 30% off']) +
      trial,
  },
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
    slug: 'contact-us',
    title: 'Contact Us',
    seo: { title: 'Contact Deccan7 Sports Academy – Book a Free Trial', description: 'Contact Deccan7 Sports Academy to book a free trial or ask about admissions, batches and fees. Send us a message and we reply within one working day.' },
    body:
      p('Reach out to book a free trial or ask about admissions.') +
      ul([contactLine('Phone', phoneHtml), contactLine('Email', emailHtml), contactLine('Address', addressHtml), contactLine('Hours', esc(hoursText))]) +
      h2('Send us a message') +
      contactForm(),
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
