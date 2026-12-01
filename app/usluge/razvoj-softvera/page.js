import ServiceLandingPage from '../../../src/views/services/ServiceLandingPage';
import servicesHR from '../../../src/i18n/locales/hr/services.json';
import { JsonLd, breadcrumbLd, crumbs, pageMetadata, serviceLd } from '../../../src/utils/seo';

const path = '/usluge/razvoj-softvera/';
const description = 'Razvijamo softverska rješenja za digitalizaciju i automatizaciju poslovnih procesa. Web aplikacije, integracije sustava i interne poslovne alate.';

export const metadata = pageMetadata({
  title: 'Razvoj softvera — digitalizacija i automatizacija poslovanja',
  description,
  path,
});

export default function RazvojSoftveraPage() {
  const name = servicesHR.detail.fullstack.hero;
  return (
    <>
      <JsonLd
        nodes={[
          serviceLd({ name, description, path }),
          breadcrumbLd([crumbs.services, [name, path]]),
        ]}
      />
      <ServiceLandingPage serviceKey="fullstack" />
    </>
  );
}
