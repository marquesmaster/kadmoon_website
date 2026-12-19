'use client';

import { useEffect, useState } from 'react';

import { useHref, useT } from '@/lib/i18n/client';
const KEY = 'kadmoon-consent';

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

function gtag(...args: unknown[]) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(args);
}

/**
 * Cookie banner wired to Google Consent Mode. GTM loads with consent denied by
 * default (set in the layout); accepting here updates consent to granted so
 * analytics/marketing tags may fire. The choice is remembered in localStorage.
 */
export function CookieConsent() {
  const t = useT();
  const href = useHref();
  const [show, setShow] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved === 'granted') {
        update(true);
      } else if (saved !== 'denied') {
        setShow(true);
      }
    } catch {
      setShow(true);
    }
  }, []);

  function update(granted: boolean) {
    const v = granted ? 'granted' : 'denied';
    gtag('consent', 'update', {
      ad_storage: v,
      ad_user_data: v,
      ad_personalization: v,
      analytics_storage: v,
    });
  }

  function choose(granted: boolean) {
    try {
      localStorage.setItem(KEY, granted ? 'granted' : 'denied');
    } catch {
      /* ignore */
    }
    update(granted);
    setShow(false);
  }

  if (!show) return null;

  return (
    <div
      role="dialog"
      aria-label={t('Cookie consent')}
      className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-xl rounded-3xl border border-line bg-raised p-6 shadow-2xl md:inset-x-auto md:bottom-6 md:left-6"
    >
      <p className="text-[15px] font-light leading-relaxed text-muted">
        {t('We use cookies to understand traffic and improve the site. You can accept analytics cookies or continue with only what is essential. See our')}{' '}
        <a href={href('/privacy')} className="text-accent-soft underline underline-offset-4">
          {t('Privacy Policy')}
        </a>
        .
      </p>
      <div className="mt-4 flex flex-wrap gap-2.5">
        <button
          type="button"
          onClick={() => choose(true)}
          className="rounded-full bg-accent px-5 py-2.5 text-[15px] font-medium text-white transition-colors hover:bg-accent-hover"
        >
          {t('Accept')}
        </button>
        <button
          type="button"
          onClick={() => choose(false)}
          className="rounded-full border border-white/20 px-5 py-2.5 text-[15px] font-medium text-white transition-colors hover:border-white/50"
        >
          {t('Essential only')}
        </button>
      </div>
    </div>
  );
}
