import WebdevFeaturePage from '../../../../src/views/services/WebdevFeaturePage';
import { JsonLd, pageMetadata, webdevFeatureLd } from '../../../../src/utils/seo';

const path = '/usluge/izrada-web-stranica/responzivan-dizajn/';
const description = 'Sve web stranice koje izrađujemo su potpuno responzivne — izvrsno izgledaju na mobitelima, tabletima i desktop računalima. Mobile-first pristup.';

export const metadata = pageMetadata({
  title: 'Responzivan dizajn — web stranica za svaki uređaj',
  description,
  path,
});

export default function Page() {
  return (
    <>
      <JsonLd nodes={webdevFeatureLd({ section: 'featurePages', slug: 'responzivan-dizajn', description, path })} />
      <WebdevFeaturePage featureSlug="responzivan-dizajn" />
    </>
  );
}
