import WebdevFeaturePage from '../../../../src/views/services/WebdevFeaturePage';
import { JsonLd, pageMetadata, webdevFeatureLd } from '../../../../src/utils/seo';

const path = '/usluge/izrada-web-stranica/cijene/';
const description = 'Okvirne cijene izrade web stranice: od 50 €/mj pretplate do 3.000 € za poslovnu stranicu. Transparentno, bez skrivenih troškova. Zatražite točnu ponudu.';

export const metadata = pageMetadata({
  title: 'Cijena izrade web stranice — transparentni paketi',
  description,
  path,
});

export default function Page() {
  return (
    <>
      <JsonLd nodes={webdevFeatureLd({ section: 'featurePages', slug: 'cijene', description, path })} />
      <WebdevFeaturePage featureSlug="cijene" />
    </>
  );
}
