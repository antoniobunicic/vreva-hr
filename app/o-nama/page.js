import About from '../../src/components/About';
import { JsonLd, breadcrumbLd, pageMetadata } from '../../src/utils/seo';

export const metadata = pageMetadata({
  title: 'O nama — digitalni tim za web i softver',
  description: 'Upoznajte Vreva tim: mali, iskusni tim iz Zagreba koji web stranice, softver i AI rješenja razvija od temelja, za klijente diljem svijeta.',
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
