'use client';
import React from 'react';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import ContactBlock from '../components/ContactBlock';
import { getArticleByKey } from '../data/articles';
import { formatArticleDate } from '../utils/formatDate';
import ArticleCover from '../components/ArticleCover';

// A paragraph can link phrases in its own text: `links` is a list of
// { text, href }, where `text` is the exact phrase to turn into a link.
function withLinks(text, links) {
  if (!Array.isArray(links) || links.length === 0) return text;
  const parts = [];
  let rest = text;
  links.forEach((link, i) => {
    const at = rest.indexOf(link.text);
    if (at === -1) return;
    parts.push(rest.slice(0, at));
    parts.push(<Link key={i} href={link.href} className="article-inline-link">{link.text}</Link>);
    rest = rest.slice(at + link.text.length);
  });
  parts.push(rest);
  return parts;
}

// Article bodies are stored as block arrays in the locale files so both
// languages stay structurally identical and the markup lives here, not in JSON.
function ArticleBlock({ block }) {
  switch (block.type) {
    case 'h2':
      return <h2 className="article-heading">{block.text}</h2>;

    case 'p':
      return <p className="article-paragraph">{withLinks(block.text, block.links)}</p>;

    case 'ul':
      return (
        <ul className="article-list">
          {block.items.map((item, i) => <li key={i}>{item}</li>)}
        </ul>
      );

    case 'table':
      return (
        <div className="article-table-wrap">
          <table className={`article-table${block.total ? ' article-table--total' : ''}`}>
            <thead>
              <tr>
                {block.head.map((cell, i) => <th key={i} scope="col">{cell}</th>)}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) => (
                    j === 0
                      ? <th key={j} scope="row">{cell}</th>
                      : <td key={j} data-label={block.head[j]}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case 'callout':
      return (
        <aside className={`article-callout${block.variant ? ` article-callout--${block.variant}` : ''}`}>
          {block.title && <p className="article-callout-title">{block.title}</p>}
          <p className="article-callout-text">{block.text}</p>
        </aside>
      );

    default:
      return null;
  }
}

function ArticleDetailPage({ articleKey }) {
  const { t, i18n } = useTranslation(['articles', 'common']);
  const article = getArticleByKey(articleKey);

  const base = `articles.${articleKey}`;
  const blocks = t(`${base}.blocks`, { returnObjects: true });
  const cta = t(`${base}.cta`, { returnObjects: true });
  const sources = t(`${base}.sources`, { returnObjects: true });
  const readTime = t(`${base}.readTime`);

  return (
    <article className="sl sl--article">
      <header className="sl-hero container ad-hero">
        <nav aria-label="breadcrumb" className="breadcrumb">
          <ol>
            <li><Link href="/">{t('nav.home', { ns: 'common' })}</Link></li>
            <li><Link href="/aktualno">{t('list.title')}</Link></li>
            <li aria-current="page">{t(`${base}.title`)}</li>
          </ol>
        </nav>
        <p className="ad-meta">
          <span>{t(`categories.${article.category}`)}</span>
          <time dateTime={article.date}>{formatArticleDate(article.date, i18n.language)}</time>
          <span>{t('meta.readTime', { count: Number(readTime) })}</span>
        </p>
        <h1 className="sl-title ad-title">{t(`${base}.title`)}</h1>
      </header>

      <div className="container ad-layout">
        <aside className="ad-aside">
          <Link href="/aktualno" className="ad-back">&larr; {t('meta.backToList')}</Link>
        </aside>

        <div className="article-body">
          <ArticleCover article={article} size="large" />
          <p className="article-lead">{t(`${base}.lead`)}</p>

          {Array.isArray(blocks) && blocks.map((block, i) => (
            <ArticleBlock key={i} block={block} />
          ))}

          <p className="article-disclaimer">{t(`${base}.disclaimer`)}</p>

          {sources && Array.isArray(sources.items) && (
            <div className="article-sources">
              <h2 className="article-sources-title">{sources.title}</h2>
              <ul>
                {sources.items.map((source, i) => (
                  <li key={i}>
                    <a href={source.url} target="_blank" rel="noopener noreferrer">
                      {source.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      <ContactBlock title={cta.title} description={cta.description} source={`aktualno-${article.slug}`}>
        {Array.isArray(cta.points) && (
          <ul className="sl-list sl-contact-points">
            {cta.points.map((point, i) => <li key={i}>{point}</li>)}
          </ul>
        )}
        {cta.secondary && cta.secondaryHref && (
          <Link href={cta.secondaryHref} className="sl-text-link">
            {cta.secondary}
          </Link>
        )}
      </ContactBlock>
    </article>
  );
}

export default ArticleDetailPage;
