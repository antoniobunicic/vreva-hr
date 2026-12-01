// SEO helpers for the route files in app/ (server side, no 'use client').
// Everything here describes the Croatian pages — the locale Google indexes.
import commonHR from '../i18n/locales/hr/common.json';
import servicesHR from '../i18n/locales/hr/services.json';

export const SITE_URL = 'https://vreva.hr';
export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

const OG_IMAGE = {
  url: `${SITE_URL}/og-image.png`,
  width: 1200,
  height: 630,
  alt: 'Vreva — izrada web stranica i softvera',
};

export const HOME_TITLE = 'Izrada web stranica Zagreb — brzo i povoljno | Vreva';
export const HOME_DESCRIPTION = 'Izrada web stranica i softvera po mjeri — mali tim iz Zagreba za poduzetnike, apartmane i male tvrtke u cijeloj Hrvatskoj. Brzo, povoljno, bez predložaka.';

export const absoluteUrl = (path) => `${SITE_URL}${path}`;

// Metadata for one page: title, description, canonical and a complete Open
// Graph block. Next.js doesn't merge openGraph with the layout's, so every
// page sets all of it. `title` is a string (the layout adds "| Vreva") or
// { absolute } for a title that already carries the brand.
export function pageMetadata({ title, description, path, type = 'website', publishedTime, robots }) {
  const url = absoluteUrl(path);
  const fullTitle = typeof title === 'string' ? `${title} | Vreva` : title.absolute;
  return {
    title,
    description,
    alternates: { canonical: url },
    ...(robots && { robots }),
    openGraph: {
      type,
      locale: 'hr_HR',
      siteName: 'Vreva',
      url,
      title: fullTitle,
      ...(description && { description }),
      images: [OG_IMAGE],
      ...(publishedTime && { publishedTime }),
    },
  };
}

// The business itself, rendered once in the root layout and referenced
// elsewhere by its @id. The address is the registered seat (Cres, as on
// /podaci-o-tvrtki/); the team works from Zagreb, which areaServed carries.
export const organizationLd = {
  '@type': 'Organization',
  '@id': ORG_ID,
  name: 'Vreva',
  legalName: 'Vreva d.o.o.',
  url: SITE_URL,
  logo: absoluteUrl('/logo.png'),
  image: OG_IMAGE.url,
  description: 'Izrada web stranica, razvoj softvera, AI integracija i IT savjetovanje za poduzetnike i tvrtke u Hrvatskoj.',
  email: 'info@vreva.hr',
  telephone: '+385991921567',
  taxID: '20392441672',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Grabar 114',
    postalCode: '51557',
    addressLocality: 'Cres',
    addressCountry: 'HR',
  },
  areaServed: [
    { '@type': 'City', name: 'Zagreb' },
    { '@type': 'Country', name: 'Hrvatska' },
  ],
  sameAs: ['https://facebook.com/vreva.hr', 'https://instagram.com/vreva.labs'],
};

export const websiteLd = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: SITE_URL,
  name: 'Vreva',
  inLanguage: 'hr',
  publisher: { '@id': ORG_ID },
};

// Breadcrumb trail matching the visible one. `items` are [name, path] pairs
// after the home page; the home crumb is added here.
export function breadcrumbLd(items) {
  const trail = [[commonHR.nav.home, '/'], ...items];
  return {
    '@type': 'BreadcrumbList',
    itemListElement: trail.map(([name, path], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: absoluteUrl(path),
    })),
  };
}

export function serviceLd({ name, description, path, serviceType }) {
  return {
    '@type': 'Service',
    name,
    description,
    url: absoluteUrl(path),
    serviceType: serviceType || name,
    provider: { '@id': ORG_ID },
    areaServed: { '@type': 'Country', name: 'Hrvatska' },
  };
}

// Renders one or more schema.org nodes as a single JSON-LD graph.
export function JsonLd({ nodes }) {
  const data = { '@context': 'https://schema.org', '@graph': [].concat(nodes) };
  return (
    <script
      type="application/ld+json"
      // '<' escaped so text can never close the script tag
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}

export const crumbs = {
  services: [commonHR.nav.services, '/usluge/'],
  projects: [commonHR.nav.projects, '/projekti/'],
  news: [commonHR.nav.news, '/aktualno/'],
};

// Pages under /usluge/izrada-web-stranica/ — feature pages (section
// 'featurePages') and industry pages (section 'niches'): the service they
// describe plus the breadcrumb trail through the web development page.
export function webdevFeatureLd({ section, slug, description, path }) {
  const webdev = servicesHR.detail.webdev;
  const pages = section === 'niches' ? webdev.niches.pages : webdev.featurePages;
  const name = pages[slug].hero;
  return [
    serviceLd({ name, description, path, serviceType: webdev.hero }),
    breadcrumbLd([crumbs.services, [webdev.hero, '/usluge/izrada-web-stranica/'], [name, path]]),
  ];
}
