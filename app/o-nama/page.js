import About from '../../src/components/About';
import { JsonLd, breadcrumbLd, pageMetadata } from '../../src/utils/seo';

export const metadata = pageMetadata({
  title: 'O nama — kreativni studio za digitalne proizvode',
  description: 'Upoznajte Vrevu, kreativni studio za digitalne proizvode iz Zagreba. Web stranice, softver i AI rješenja razvijamo od temelja, bez predložaka.',
  path: '/o-nama/',
});

export default function ONamaPage() {
  return (
    <>
      <JsonLd nodes={breadcrumbLd([['O nama', '/o-nama/']])} />
      <About />
    </>
  );
}
