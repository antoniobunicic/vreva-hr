'use client';
import React, { useEffect } from 'react';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { reportConversion } from '../components/CookieConsent';
import { ENQUIRY_SENT } from '../components/ContactForm';

// Where every contact form lands after a successful send. Loading it is the
// Google Ads "Contact" conversion, so the forms themselves don't track anything.
function ThankYouPage() {
  const { t } = useTranslation(['contact', 'common']);

  useEffect(() => {
    // Count only arrivals straight from a form, not reloads or direct visits
    let sent = true;
    try {
      sent = sessionStorage.getItem(ENQUIRY_SENT) === '1';
      sessionStorage.removeItem(ENQUIRY_SENT);
    } catch {
      // storage blocked — can't tell, so count it
    }
    if (sent) reportConversion({ send_to: 'AW-17959648397/ktMKCInyscIdEI356fNC' });
  }, []);

  return (
    <article className="sl sl--thanks">
      <header className="sl-hero container">
        <nav aria-label="breadcrumb" className="breadcrumb">
          <ol>
            <li><Link href="/">{t('nav.home', { ns: 'common' })}</Link></li>
            <li><Link href="/kontakt">{t('page.title')}</Link></li>
            <li aria-current="page">{t('thanks.title')}</li>
          </ol>
        </nav>
        <h1 className="sl-title">{t('thanks.title')}</h1>
        <p className="sl-lead">{t('thanks.lead')}</p>
        <div className="sl-hero-actions">
          <Link href="/" className="btn btn-ink">{t('thanks.home')}</Link>
          <Link href="/projekti" className="btn btn-secondary">{t('thanks.projects')}</Link>
        </div>
      </header>
    </article>
  );
}

export default ThankYouPage;
