// Inner pages. Edit text here; run `npm run build` to regenerate the site.
// `body` is raw HTML placed inside the page template. Home lives in home.json.
import { readFileSync } from 'node:fs';
import { p, h2, ul, button, cards, programsTable, contactForm } from '../scripts/lib/blocks.mjs';

const programs = JSON.parse(readFileSync(new URL('./programs.json', import.meta.url)));
const site = JSON.parse(readFileSync(new URL('./site.json', import.meta.url)));
const trial = button('Book a Free Trial', site.ctaHref);
const c = site.contact;
const contactLine = (label, v) => `<strong>${label}:</strong> ${v || 'to be added'}`;

export default [
  {
    slug: 'programs',
    title: 'Programs',
    seo: { title: 'Sports Programs: Cricket, Football, Badminton', description: 'Explore Deccan7 sports programs: cricket, football, badminton and athletics coaching for ages 5+, with fees, schedules and a free trial.' },
    body:
      p('Structured coaching in popular sports, with batches grouped by age and skill level. Fees shown are sample values.') +
      programsTable(programs) + trial,
  },
  {
    slug: 'coaches',
    title: 'Coaches',
    seo: { title: 'Certified Sports Coaches', description: 'Meet the certified coaches at Deccan7 and see how we train young athletes with technique-first coaching.' },
    body:
      p('Our coaches are certified, experienced and committed to every student’s progress.') +
      cards([
        ['cricket', 'Cricket', 'Coach Name', 'Head coach with 10+ years of experience. Profile to be added.'],
        ['ball-football', 'Football', 'Coach Name', 'Head coach with youth-league experience. Profile to be added.'],
        ['feather', 'Badminton', 'Coach Name', 'Head coach and former state-level player. Profile to be added.'],
      ]) +
      h2('Our coaching approach') +
      ul(['Technique first, then speed and power', 'Age-appropriate drills and workloads', 'Regular assessments and parent feedback', 'First-aid trained support staff']),
  },
  {
    slug: 'facilities',
    title: 'Facilities',
    seo: { title: 'Sports Facilities', description: 'Cricket nets, football ground, badminton courts and a conditioning gym: see the facilities at Deccan7.' },
    body:
      p('Train in a safe, modern environment built for young athletes.') +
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
    seo: { title: 'Admissions & Free Trial', description: 'Join Deccan7 in three simple steps: connect, try a free session and enrol. See current admission offers.' },
    body:
      p('Joining Deccan7 takes three simple steps.') +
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
    seo: { title: 'About Deccan7 Sports Academy', description: 'Learn about Deccan7 Sports Academy: our mission, certified coaches and approach to developing young athletes.' },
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
    seo: { title: 'Contact Us', description: 'Contact Deccan7 Sports Academy to book a free trial or ask about admissions.' },
    body:
      p('Reach out to book a free trial or ask about admissions.') +
      ul([contactLine('Phone', c.phone), contactLine('Email', c.email), contactLine('Address', c.address), contactLine('Hours', c.hours)]) +
      h2('Send us a message') +
      contactForm(),
  },
  {
    slug: 'blog',
    title: 'Blog',
    seo: { title: 'Blog', description: 'News from Deccan7 Sports Academy: new batches, tournaments and admission offers.' },
    body: p('No posts yet. Check back soon for news on new batches, tournaments and admission offers.'),
  },
  {
    slug: 'privacy-policy',
    title: 'Privacy Policy',
    seo: { title: 'Privacy Policy', description: 'How Deccan7 Sports Academy handles personal information.' },
    body: p('We collect only the information needed to process admissions and communicate with parents and students. We do not sell personal data. Contact us to request access to, or deletion of, your information.'),
  },
  {
    slug: 'terms-conditions',
    title: 'Terms & Conditions',
    seo: { title: 'Terms & Conditions', description: 'Terms and conditions for enrolling at Deccan7 Sports Academy.' },
    body: p('By enrolling at Deccan7 you agree to follow academy rules, safety instructions and fee schedules shared at admission. Fees are non-transferable unless stated otherwise.'),
  },
  {
    slug: 'disclaimer',
    title: 'Disclaimer',
    seo: { title: 'Disclaimer', description: 'Disclaimer for Deccan7 Sports Academy programs and activities.' },
    body: p('Sports activity carries an inherent risk of injury. Parents and guardians should ensure students are medically fit to participate. Program details and fees are subject to change.'),
  },
];
