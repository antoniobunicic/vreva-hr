// Industry landing pages under /usluge/izrada-web-stranica/<slug>/. Copy lives
// in services.json (detail.webdev.niches.pages.<slug>); this list is shared by
// the route (generateStaticParams) and the sitemap.
export const nicheSlugs = [
  'ugostiteljstvo',
  'apartmani',
  'obrtnici',
  'male-tvrtke',
  'turizam',
  'saloni',
  'poliklinike',
  'odvjetnicki-uredi',
  'kulturne-ustanove',
  'prijevoz',
  'opcine-i-turisticke-zajednice',
];

// Projects shown on each industry page — and, the other way round, the
// industry page each of those projects links to. A project listed under
// several industries links to the first one, so keep broad pages (male
// tvrtke) after the specific ones.
export const nicheProjects = {
  apartmani: ['vilaistra', 'apartmani', 'houselucy', 'otooles'],
  ugostiteljstvo: ['chicoffee'],
  prijevoz: ['patrickboy'],
  poliklinike: ['dentique'],
  obrtnici: ['perfectflow', 'slavensgarden'],
  'male-tvrtke': ['patrickboy', 'perfectflow'],
};

export function nicheForProject(projectKey) {
  return Object.keys(nicheProjects).find((niche) => nicheProjects[niche].includes(projectKey)) || null;
}
