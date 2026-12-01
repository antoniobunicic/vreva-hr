import { notFound } from 'next/navigation';
import ArticleDetailPage from '../../../src/views/ArticleDetailPage';
import { articles, getArticleBySlug } from '../../../src/data/articles';
import { JsonLd, ORG_ID, absoluteUrl, breadcrumbLd, crumbs, pageMetadata } from '../../../src/utils/seo';

// SEO title/description per article (Croatian — the default rendered locale).
const articleMetadata = {
  baznaCijena: {
    title: 'Dodavanje bazne (sidrene) cijene na web stranicu',
    description: 'Od 17. 11. 2026. uz svaku cijenu ide bazna cijena, a cjenik mora biti na webu u CSV ili XML formatu. Što to znači za vašu stranicu i kako je uskladiti.',
  },
  airbnbProvizija: {
    title: 'Airbnb provizija 15,5 % — što se mijenja za iznajmljivače',
    description: 'Airbnb ukida podijeljenu naknadu: iznajmljivači plaćaju punih 15,5 %, gost ništa. U Hrvatskoj obavezno od 13. listopada 2026. Izračun i kako preračunati cijene.',
  },
};

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};
  const meta = articleMetadata[article.key];
  return pageMetadata({
    title: meta.title,
    description: meta.description,
    path: `/aktualno/${slug}/`,
    type: 'article',
    publishedTime: article.date,
  });
}

export default async function ClanakPage({ params }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    notFound();
  }

  const meta = articleMetadata[article.key];
  const path = `/aktualno/${slug}/`;

  return (
    <>
      <JsonLd
        nodes={[
          {
            '@type': 'NewsArticle',
            headline: meta.title,
            description: meta.description,
            datePublished: article.date,
            dateModified: article.updated || article.date,
            inLanguage: 'hr',
            image: absoluteUrl('/og-image.png'),
            mainEntityOfPage: absoluteUrl(path),
            author: { '@id': ORG_ID },
            publisher: { '@id': ORG_ID },
          },
          breadcrumbLd([crumbs.news, [meta.title, path]]),
        ]}
      />
      <ArticleDetailPage articleKey={article.key} />
    </>
  );
}
