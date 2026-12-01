import ArticlesPage from '../../src/views/ArticlesPage';
import { JsonLd, breadcrumbLd, crumbs, pageMetadata } from '../../src/utils/seo';

export const metadata = pageMetadata({
  title: 'Aktualno — novosti iz weba, softvera i umjetne inteligencije',
  description: 'Novosti, analize i praktični savjeti o web stranicama, softveru, umjetnoj inteligenciji i digitalnom marketingu — za poduzetnike i tvrtke u Hrvatskoj.',
  path: '/aktualno/',
});

export default function AktualnoPage() {
  return (
    <>
      <JsonLd nodes={breadcrumbLd([crumbs.news])} />
      <ArticlesPage />
    </>
  );
}
