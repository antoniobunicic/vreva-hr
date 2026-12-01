import WebdevFeaturePage from '../../../../src/views/services/WebdevFeaturePage';
import { JsonLd, pageMetadata, webdevFeatureLd } from '../../../../src/utils/seo';

const path = '/usluge/izrada-web-stranica/brza-izrada/';
const description = 'Izrađujemo web stranice brzo i bez nepotrebnog čekanja. Landing stranica za tjedan dana, prezentacijska stranica za 1–2 tjedna. Transparentni rokovi.';

export const metadata = pageMetadata({
  title: 'Brza izrada web stranice — od ideje do objave',
  description,
  path,
});

export default function Page() {
  return (
    <>
      <JsonLd nodes={webdevFeatureLd({ section: 'featurePages', slug: 'brza-izrada', description, path })} />
      <WebdevFeaturePage featureSlug="brza-izrada" />
    </>
  );
}
