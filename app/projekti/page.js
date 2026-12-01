import Projects from '../../src/components/Projects';
import { JsonLd, breadcrumbLd, crumbs, pageMetadata } from '../../src/utils/seo';

export const metadata = pageMetadata({
  title: 'Projekti — web stranice, softver i aplikacije',
  description: 'Pregled projekata koje smo razvili: web stranice za apartmane, ugostitelje i obrtnike, webshopovi, softver po mjeri i mobilne aplikacije.',
  path: '/projekti/',
});

export default function ProjektiPage() {
  return (
    <>
      <JsonLd nodes={breadcrumbLd([crumbs.projects])} />
      <Projects />
    </>
  );
}
