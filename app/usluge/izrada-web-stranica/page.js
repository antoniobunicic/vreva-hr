import ServiceLandingPage from '../../../src/views/services/ServiceLandingPage';
import servicesHR from '../../../src/i18n/locales/hr/services.json';
import { JsonLd, breadcrumbLd, crumbs, pageMetadata, serviceLd } from '../../../src/utils/seo';

const path = '/usluge/izrada-web-stranica/';
const description = 'Profesionalne web stranice za poduzetnike, apartmane i male tvrtke. Moderna, responzivna sučelja, SEO optimizacija i pristupačne cijene.';

export const metadata = pageMetadata({
  title: 'Izrada web stranica — brzo i pristupačno',
  description,
  path,
});

export default function IzradaWebStranicaPage() {
  const name = servicesHR.detail.webdev.hero;
  return (
    <>
      <JsonLd
        nodes={[
          serviceLd({ name, description, path }),
          breadcrumbLd([crumbs.services, [name, path]]),
        ]}
      />
      <ServiceLandingPage serviceKey="webdev" />
    </>
  );
}
