import ServiceLandingPage from '../../../src/views/services/ServiceLandingPage';
import servicesHR from '../../../src/i18n/locales/hr/services.json';
import { JsonLd, breadcrumbLd, crumbs, pageMetadata, serviceLd } from '../../../src/utils/seo';

const path = '/usluge/it-savjetovanje/';
const description = 'Strateško IT savjetovanje za digitalizaciju, optimizaciju poslovnih procesa i odabir pravih tehnologija za vaše poslovanje.';

export const metadata = pageMetadata({
  title: 'IT savjetovanje — digitalizacija i optimizacija poslovanja',
  description,
  path,
});

export default function ItSavjetovanjePage() {
  const name = servicesHR.detail.leadership.hero;
  return (
    <>
      <JsonLd
        nodes={[
          serviceLd({ name, description, path }),
          breadcrumbLd([crumbs.services, [name, path]]),
        ]}
      />
      <ServiceLandingPage serviceKey="leadership" />
    </>
  );
}
