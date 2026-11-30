'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import ContactBlock from '../../components/ContactBlock';
import PricingModal from '../../components/PricingModal';
import AnchorPrice from '../../components/AnchorPrice';
import priceListFile from '../../data/cjenik.json';
import { withVat } from '../../utils/vatPricing';

// Webshop: one wide card under the three website packages.
function WebshopCard({ pkg, cta, anchorLabel, active, onActivate, onSelect }) {
  const [name, ...rest] = pkg.name.split('\n');
  return (
    <div
      className={`sp-card sp-wide${active ? ' sp-card--active' : ''}`}
      onClick={onActivate}
      onFocus={onActivate}
    >
      <div className="sp-wide-main">
        <p className="sp-name">
          {name}
          <span className="sp-name-sub">{rest.join(' ')}</span>
        </p>
        <p className="sp-price">
          {pkg.price} <span className="sp-note">{pkg.note}</span>
        </p>
        <AnchorPrice label={anchorLabel} value={pkg.anchor} note={pkg.note} />
        <p className="sp-description">{pkg.description}</p>
        <button
          type="button"
          className={`btn ${active ? 'btn-primary' : 'btn-ink'} sp-cta`}
          onClick={() => onSelect(pkg.name.replace(/\n/g, ' '))}
        >
          {cta}
        </button>
      </div>
      <ul className="sl-list sl-list--2col sp-features">
        {pkg.features.map((f) => <li key={f}>{f}</li>)}
      </ul>
    </div>
  );
}

// "+ PDV / godina", or just "/ godina" when the note is empty (consumer prices)
const perUnit = (item) => (item.note ? `${item.note} / ${item.period}` : `/ ${item.period}`);

// Web development topic pages (web po mjeri, responzivan dizajn, cijene, …).
// Same building blocks as the service pages: hero → titled sections on the
// 1fr / 2fr grid → (pricing packages) → links to the other topics → contact.
function WebdevFeaturePage({ featureSlug }) {
  const { t, i18n } = useTranslation(['services', 'common']);
  const [modalPackage, setModalPackage] = useState(null);
  // Highlighted pricing card — starts on the most popular (Standardna) and
  // follows the visitor's click; the "most popular" badge stays put.
  const [activeCard, setActiveCard] = useState(1);
  // Businesses see prices + PDV (as listed); individuals see them with PDV
  const [consumer, setConsumer] = useState(false);

  const page = t(`detail.webdev.featurePages.${featureSlug}`, { returnObjects: true });
  const labels = t('detail.webdev.labels', { returnObjects: true });
  const topics = t('detail.webdev.offer.items', { returnObjects: true });
  const listPricing = featureSlug === 'cijene' ? t('detail.webdev.pricing', { returnObjects: true }) : null;
  const pricing = listPricing && consumer ? withVat(listPricing, i18n.language) : listPricing;
  const otherTopics = topics.filter((item) => !item.href.includes(`/${featureSlug}/`));

  return (
    <>
      {modalPackage && (
        <PricingModal packageName={modalPackage} onClose={() => setModalPackage(null)} />
      )}
      <article className="sl sl--feature">
        <header className="sl-hero container">
          <nav aria-label="breadcrumb" className="breadcrumb">
            <ol>
              <li><Link href="/">{t('nav.home', { ns: 'common' })}</Link></li>
              <li><Link href="/usluge">{t('nav.services', { ns: 'common' })}</Link></li>
              <li><Link href="/usluge/izrada-web-stranica">{t('detail.webdev.hero')}</Link></li>
              <li aria-current="page">{page.hero}</li>
            </ol>
          </nav>
          <h1 className="sl-title">{page.hero}</h1>
          <p className="sl-lead sl-lead--long">{page.intro}</p>
        </header>

        {Array.isArray(page.sections) && page.sections.map((section) => (
          <section key={section.title} className="sl-section container">
            <h2 className="sl-section-title">{section.title}</h2>
            <div>
              {section.body && <p className="sl-body">{section.body}</p>}
              {Array.isArray(section.bullets) && (
                <ul className="sl-list">
                  {section.bullets.map((b) => <li key={b}>{b}</li>)}
                </ul>
              )}
            </div>
          </section>
        ))}

        {pricing && Array.isArray(pricing.packages) && (
          <section className="container sp-section" aria-label={pricing.title}>
            {pricing.vat && (
              <div className="sp-vat">
                <span className="sp-vat-label" id="sp-vat-label">{pricing.vat.label}</span>
                <div className="sp-vat-toggle" role="group" aria-labelledby="sp-vat-label">
                  <button type="button" aria-pressed={!consumer} onClick={() => setConsumer(false)}>
                    <span>{pricing.vat.business}</span>
                  </button>
                  <button type="button" aria-pressed={consumer} onClick={() => setConsumer(true)}>
                    <span>{pricing.vat.consumer}</span>
                  </button>
                </div>
                {/* Official price list file (NN 132/2026), published by `npm run cjenik` */}
                {pricing.csv && priceListFile.current && (
                  <a className="sp-download" href={`/cjenik/${priceListFile.current}`} download>
                    <span>{pricing.csv.label} <span aria-hidden="true">&darr;</span></span>
                  </a>
                )}
              </div>
            )}
            <div className="sp-grid">
              {pricing.packages.map((pkg, i) => {
                const [name, ...rest] = pkg.name.split('\n');
                const active = activeCard === i;
                return (
                  <div
                    key={pkg.name}
                    className={`sp-card${active ? ' sp-card--active' : ''}`}
                    onClick={() => setActiveCard(i)}
                    onFocus={() => setActiveCard(i)}
                  >
                    <div className="sp-head">
                      <p className="sp-name">
                        {name}
                        {rest.length > 0 && <span className="sp-name-sub">{rest.join(' ')}</span>}
                      </p>
                      {i === 1 && <span className="sp-badge">{pricing.popularBadge}</span>}
                    </div>
                    <p className="sp-price">
                      {pkg.price} <span className="sp-note">{pkg.note}</span>
                    </p>
                    <AnchorPrice label={pricing.anchorLabel} value={pkg.anchor} note={pkg.note} />
                    <p className="sp-description">{pkg.description}</p>
                    <ul className="sl-list sp-features">
                      {pkg.features.map((f) => <li key={f}>{f}</li>)}
                    </ul>
                    <button
                      type="button"
                      className={`btn ${active ? 'btn-primary' : 'btn-ink'} sp-cta`}
                      onClick={() => setModalPackage(pkg.name.replace(/\n/g, ' '))}
                    >
                      {pricing.requestQuote}
                    </button>
                  </div>
                );
              })}
            </div>
            {pricing.webshop && (
              <WebshopCard
                pkg={pricing.webshop}
                cta={pricing.requestQuote}
                anchorLabel={pricing.anchorLabel}
                active={activeCard === pricing.packages.length}
                onActivate={() => setActiveCard(pricing.packages.length)}
                onSelect={setModalPackage}
              />
            )}
            {pricing.extras && (
              <div className="sp-extras">
                <p className="sp-name">{pricing.extras.title}</p>
                <ul className="sp-extras-list">
                  {pricing.extras.items.map((item) => (
                    <li key={item.name} className="sp-extra">
                      <div>
                        <p className="sp-extra-name">
                          {item.name}
                          {item.badge && <span className="sp-badge sp-extra-badge">{item.badge}</span>}
                        </p>
                        <p className="sp-extra-desc">{item.description}</p>
                      </div>
                      <div className="sp-extra-pricing">
                        <p className="sp-extra-price">
                          {item.price} <span className="sp-note">{perUnit(item)}</span>
                        </p>
                        {item.monthly && <p className="sp-extra-monthly">{item.monthly}</p>}
                        {item.notes?.map((note) => <p key={note} className="sp-extra-monthly">{note}</p>)}
                        <AnchorPrice
                          label={pricing.anchorLabel}
                          value={item.anchor}
                          note={perUnit(item)}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        )}

        <section className="sl-section container" aria-labelledby="feature-more">
          <h2 id="feature-more" className="sl-section-title">{labels.more}</h2>
          <ul className="sl-links">
            {otherTopics.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>
                  <span>{item.title}</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <ContactBlock
          title={page.cta.title}
          description={page.cta.description}
          source={`webdev-${featureSlug}`}
        />
      </article>
    </>
  );
}

export default WebdevFeaturePage;
