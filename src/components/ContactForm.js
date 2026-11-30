'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { adsConsentGranted } from './CookieConsent';

function ContactForm({ nameLabel, source, packageName }) {
  const { t } = useTranslation('contact');
  const [formStatus, setFormStatus] = useState(null);

  const reportConversion = () => {
    if (adsConsentGranted()) {
      window.gtag('event', 'conversion', {
        'send_to': 'AW-17959648397/Q_g3COenmPobEI356fNC',
        'value': 1.0,
        'currency': 'EUR',
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);

    try {
      const response = await fetch('https://formspree.io/f/xaqdawwl', {
        method: 'POST',
        body: formData,
        headers: { 'Accept': 'application/json' },
      });

      if (response.ok) {
        setFormStatus('success');
        reportConversion();
        form.reset();
      } else {
        setFormStatus('error');
      }
    } catch (error) {
      setFormStatus('error');
    }
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      {source && <input type="hidden" name="_source" value={source} />}

      {packageName && (
        <div className="form-group">
          <label htmlFor={`package-${source}`}>{t('packageField')}</label>
          <input
            type="text"
            id={`package-${source}`}
            name="package_type"
            value={packageName}
            readOnly
            className="form-input--readonly"
          />
        </div>
      )}

      <div className="form-group">
        <label htmlFor={`name-${source}`}>{nameLabel || t('form.name')}</label>
        <input type="text" id={`name-${source}`} name="name" required />
      </div>

      <div className="form-group">
        <label htmlFor={`email-${source}`}>{t('form.email')}</label>
        <input type="email" id={`email-${source}`} name="email" required />
      </div>

      <div className="form-group">
        <label htmlFor={`phone-${source}`}>{t('form.phone')}</label>
        <input type="tel" id={`phone-${source}`} name="phone" />
      </div>

      <div className="form-group">
        <label htmlFor={`message-${source}`}>{t('form.message')}</label>
        <textarea id={`message-${source}`} name="message" rows="5" required></textarea>
      </div>

      <button type="submit" className="btn btn-primary btn-large">
        {t('form.submit')}
      </button>

      <p className="contact-free-badge">
        {t('freeBadge')}
      </p>

      <p className="form-privacy-note">
        {t('privacyNote')} <Link href="/politika-privatnosti">{t('privacyLink')}</Link>.
      </p>

      {formStatus === 'success' && (
        <p className="form-success">{t('form.success')}</p>
      )}
      {formStatus === 'error' && (
        <p className="form-error">{t('form.error')}</p>
      )}
    </form>
  );
}

export default ContactForm;
