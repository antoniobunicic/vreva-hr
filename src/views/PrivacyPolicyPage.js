'use client';
import React from 'react';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';

// Privacy policy — same hero + titled sections on the 1fr / 2fr grid as the
// service pages, so legal copy reads like the rest of the site.
function PrivacyPolicyPage() {
  const { t } = useTranslation(['legal', 'common']);
  const page = t('privacy', { returnObjects: true });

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
        <p className="sl-legal-updated">{page.updated}</p>
      </header>

      {page.sections.map((section) => (
        <section key={section.title} className="sl-section container">
          <h2 className="sl-section-title">{section.title}</h2>
          <div>
            {[].concat(section.body || []).map((p) => <p key={p} className="sl-body">{p}</p>)}
            {Array.isArray(section.bullets) && (
              <ul className="sl-list">
                {section.bullets.map((b) => <li key={b}>{b}</li>)}
              </ul>
            )}
            {section.note && <p className="sl-body sl-legal-note">{section.note}</p>}
          </div>
        </section>
      ))}
    </article>
  );
}

export default PrivacyPolicyPage;
