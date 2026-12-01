import WebdevFeaturePage from '../../../../src/views/services/WebdevFeaturePage';
import { JsonLd, pageMetadata, webdevFeatureLd } from '../../../../src/utils/seo';

const path = '/usluge/izrada-web-stranica/web-po-mjeri/';
const description = 'Izrađujemo web stranice po mjeri, bez WordPress predložaka. Svaka stranica kodirana od temelja — jedinstven dizajn, brzo učitavanje, bez ograničenja.';

export const metadata = pageMetadata({
  title: 'Web stranica po mjeri — bez predložaka i ograničenja',
  description,
  path,
});

export default function Page() {
  return (
    <>
      <JsonLd nodes={webdevFeatureLd({ section: 'featurePages', slug: 'web-po-mjeri', description, path })} />
      <WebdevFeaturePage featureSlug="web-po-mjeri" />
    </>
  );
}
