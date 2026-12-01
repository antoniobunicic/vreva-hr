import WebdevFeaturePage from '../../../../src/views/services/WebdevFeaturePage';
import { JsonLd, pageMetadata, webdevFeatureLd } from '../../../../src/utils/seo';

const path = '/usluge/izrada-web-stranica/odrzavanje-i-podrska/';
const description = 'Redovno održavanje web stranice — ažuriranje sadržaja, sigurnosne nadogradnje, tehnička podrška i praćenje performansi. Tu smo i nakon objave.';

export const metadata = pageMetadata({
  title: 'Održavanje i podrška web stranice',
  description,
  path,
});

export default function Page() {
  return (
    <>
      <JsonLd nodes={webdevFeatureLd({ section: 'featurePages', slug: 'odrzavanje-i-podrska', description, path })} />
      <WebdevFeaturePage featureSlug="odrzavanje-i-podrska" />
    </>
  );
}
