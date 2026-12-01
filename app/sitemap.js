import { projects } from '../src/data/projects';
import { articles } from '../src/data/articles';
import { nicheSlugs } from '../src/data/niches';
import { absoluteUrl } from '../src/utils/seo';

// Built from the same data as the routes, so new projects, articles and
// industry pages land in the sitemap on their own. Only articles carry a
// lastmod: Google ignores priority/changefreq and distrusts lastmod values
// that aren't kept accurate.
export const dynamic = 'force-static';

const WEBDEV = '/usluge/izrada-web-stranica';

const staticPaths = [
  '/',
  '/usluge/',
  `${WEBDEV}/`,
  '/usluge/razvoj-softvera/',
  '/usluge/ai-integracija/',
  '/usluge/it-savjetovanje/',
  `${WEBDEV}/cijene/`,
  `${WEBDEV}/web-po-mjeri/`,
  `${WEBDEV}/responzivan-dizajn/`,
  `${WEBDEV}/brza-izrada/`,
  `${WEBDEV}/seo-optimizacija/`,
  `${WEBDEV}/odrzavanje-i-podrska/`,
  '/projekti/',
  '/aktualno/',
  '/o-nama/',
  '/kontakt/',
  '/podaci-o-tvrtki/',
  '/politika-privatnosti/',
];

export default function sitemap() {
  return [
    ...staticPaths.map((path) => ({ url: absoluteUrl(path) })),
    ...nicheSlugs.map((slug) => ({ url: absoluteUrl(`${WEBDEV}/${slug}/`) })),
    ...projects.map((p) => ({ url: absoluteUrl(`/projekti/${p.slug}/`) })),
    ...articles.map((a) => ({
      url: absoluteUrl(`/aktualno/${a.slug}/`),
      lastModified: a.updated || a.date,
    })),
  ];
}
