'use client';
import React from 'react';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';

function Facts({ items }) {
  return (
    <dl className="sl-facts">
      {items.map((item) => (
        <div key={item.label}>
          <dt>{item.label}</dt>
          <dd>{item.href ? <a href={item.href}>{item.value}</a> : item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

// Company details the law requires on the site (ZTD čl. 21., ZEK) — same
// hero + titled sections as the other legal page.
function CompanyDetailsPage() {
  const { t } = useTranslation(['legal', 'common']);
  const page = t('company', { returnObjects: true });

  return (
    <article className="sl sl--legal">
      <header className="sl-hero container">
        <nav aria-label="breadcrumb" className="breadcrumb">
          <ol>
            <li><Link href="/">{t('nav.home', { ns: 'common' })}</Link></li>
            <li aria-current="page">{page.hero}</li>
          </ol>
        </nav>
        <h1 className="sl-title">{page.hero}</h1>
        <p className="sl-lead sl-lead--long">{page.intro}</p>
      </header>

      <section className="sl-section container">
        <h2 className="sl-section-title">{page.title}</h2>
        <Facts items={page.facts} />
      </section>

      <section className="sl-section container">
        <h2 className="sl-section-title">{page.contactTitle}</h2>
        <Facts items={page.contact} />
      </section>
    </article>
  );
}

export default CompanyDetailsPage;
