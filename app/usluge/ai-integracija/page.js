import ServiceLandingPage from '../../../src/views/services/ServiceLandingPage';
import servicesHR from '../../../src/i18n/locales/hr/services.json';
import { JsonLd, breadcrumbLd, crumbs, pageMetadata, serviceLd } from '../../../src/utils/seo';

const path = '/usluge/ai-integracija/';
const description = 'AI chatbot za web stranicu, automatizacija poslovnih procesa i AI asistenti nad vašim dokumentima. Besplatna analiza za tvrtke u Hrvatskoj.';

export const metadata = pageMetadata({
  title: 'AI integracija — chatbotovi i automatizacija za tvrtke',
  description,
  path,
});

export default function AiIntegracijaPage() {
  const name = servicesHR.detail.ai.hero;
  return (
    <>
      <JsonLd
        nodes={[
          serviceLd({ name, description, path }),
          breadcrumbLd([crumbs.services, [name, path]]),
        ]}
      />
      <ServiceLandingPage serviceKey="ai" />
    </>
  );
}
