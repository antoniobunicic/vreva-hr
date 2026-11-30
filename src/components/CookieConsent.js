'use client';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';

const ADS_ID = 'AW-17959648397';
const STORAGE_KEY = 'cookie-consent';
// Dispatched by the footer's "cookie settings" link to reopen the banner
export const OPEN_COOKIE_SETTINGS = 'vreva:cookie-settings';

const ADS_CONSENT = ['ad_storage', 'ad_user_data', 'ad_personalization', 'analytics_storage'];
const consentState = (value) => Object.fromEntries(ADS_CONSENT.map((key) => [key, value]));

// Google Ads (conversion tracking) loads only once the visitor accepts —
// nothing from Google is requested before that.
function loadGoogleAds() {
  // Already loaded on this visit (consent withdrawn, then given again)
  if (window.gtag) {
    window.gtag('consent', 'update', consentState('granted'));
    return;
  }
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  window.gtag('consent', 'default', consentState('granted'));
  window.gtag('js', new Date());
  window.gtag('config', ADS_ID);
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${ADS_ID}`;
  document.head.appendChild(script);
  pendingConversions.splice(0).forEach(sendConversion);
}

// Conversions raised before the tag is loaded (gtag waits for window load,
// or for the visitor to accept) — sent once it is, dropped if they decline
const pendingConversions = [];
const sendConversion = (params) => window.gtag('event', 'conversion', params);

export function reportConversion(params) {
  const choice = readChoice();
  if (choice === 'denied') return;
  if (choice === 'granted' && typeof window.gtag === 'function') sendConversion(params);
  else pendingConversions.push(params);
}

// Withdrawn consent: stop the tag from using cookies and drop the ones it set
function revokeGoogleAds() {
  pendingConversions.length = 0;
  if (window.gtag) window.gtag('consent', 'update', consentState('denied'));
  document.cookie.split(';').forEach((c) => {
    const name = c.split('=')[0].trim();
    if (/^(_gcl|_ga)/.test(name)) {
      document.cookie = `${name}=; Max-Age=0; path=/; domain=.${location.hostname.replace(/^www\./, '')}`;
      document.cookie = `${name}=; Max-Age=0; path=/`;
    }
  });
}

function readChoice() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function CookieConsent() {
  const { t } = useTranslation('common');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const choice = readChoice();
    if (choice === 'granted') {
      // Same timing as before the banner: after load, off the LCP path
      if (document.readyState === 'complete') loadGoogleAds();
      else window.addEventListener('load', loadGoogleAds, { once: true });
    } else if (choice !== 'denied') {
      setOpen(true);
    }

    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_COOKIE_SETTINGS, reopen);
    return () => {
      window.removeEventListener(OPEN_COOKIE_SETTINGS, reopen);
      window.removeEventListener('load', loadGoogleAds);
    };
  }, []);

  const choose = (granted) => {
    try {
      localStorage.setItem(STORAGE_KEY, granted ? 'granted' : 'denied');
    } catch {
      // storage blocked — the choice holds for this visit only
    }
    if (granted) loadGoogleAds();
    else revokeGoogleAds();
    setOpen(false);
  };

  if (!open) return null;

  return (
    <div className="cookie-consent" role="dialog" aria-live="polite" aria-label={t('cookies.title')}>
      <p className="cookie-consent-title">{t('cookies.title')}</p>
      <p className="cookie-consent-text">
        {t('cookies.text')}{' '}
        <Link href="/politika-privatnosti">{t('cookies.more')}</Link>
      </p>
      <div className="cookie-consent-actions">
        <button type="button" className="btn btn-secondary" onClick={() => choose(false)}>
          {t('cookies.reject')}
        </button>
        <button type="button" className="btn btn-primary" onClick={() => choose(true)}>
          {t('cookies.accept')}
        </button>
      </div>
    </div>
  );
}

export default CookieConsent;
