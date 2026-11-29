// Inner pages. Edit text here; run `npm run build` to regenerate the site.
// `body` is raw HTML placed inside the page template. Home lives in home.json.
import { p } from '../scripts/lib/blocks.mjs';

export default [
  {
    slug: 'blog',
    draft: true, // hidden (not built, not in sitemap) until there are posts; remove this line to publish
    title: 'Blog',
    seo: { title: 'Blog & News – Deccan7 Sports Academy', description: 'News from Deccan7 Sports Academy: new batches, tournaments, trial days and admission offers for young athletes in cricket, football and badminton.' },
    body: p('No posts yet. Check back soon for news on new batches, tournaments and admission offers.'),
  },
];
