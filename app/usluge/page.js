import ServicesOverviewPage from '../../src/views/services/ServicesOverviewPage';
import { JsonLd, breadcrumbLd, crumbs, pageMetadata } from '../../src/utils/seo';

export const metadata = pageMetadata({
  title: 'Usluge — web stranice, softver, AI i IT savjetovanje',
  description: 'Pregledajte sve naše usluge: izrada web stranica, razvoj softvera, AI automatizacija i integracija u poslovanje te IT savjetovanje za poduzetnike u Hrvatskoj.',
  path: '/usluge/',
});

export default function UslugePage() {
  return (
    <>
      <JsonLd nodes={breadcrumbLd([crumbs.services])} />
      <ServicesOverviewPage />
    </>
  );
}
