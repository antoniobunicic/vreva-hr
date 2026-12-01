import WebdevFeaturePage from '../../../../src/views/services/WebdevFeaturePage';
import { JsonLd, pageMetadata, webdevFeatureLd } from '../../../../src/utils/seo';

const path = '/usluge/izrada-web-stranica/seo-optimizacija/';
const description = 'SEO i GEO optimizacija u svakoj web stranici: meta tagovi, strukturirani podaci, lokalni SEO i vidljivost u AI tražilicama poput ChatGPT-a.';

export const metadata = pageMetadata({
  title: 'SEO optimizacija — vidljivost na Googleu i ChatGPT-u',
  description,
  path,
});

export default function Page() {
  return (
    <>
      <JsonLd nodes={webdevFeatureLd({ section: 'featurePages', slug: 'seo-optimizacija', description, path })} />
      <WebdevFeaturePage featureSlug="seo-optimizacija" />
    </>
  );
}
