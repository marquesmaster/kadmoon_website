'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { ContactForm } from './ContactForm';

import { useT } from '@/lib/i18n/client';
import { stripLocale } from '@/lib/i18n/shared';
/**
 * Floating button, bottom right, that opens a short version of the contact
 * form. It posts to the same /api/contact route as the full form, so the lead
 * is stored and delivered the same way. Hidden on /contact, where the full
 * form is already on the page.
 */
export function FloatingContact() {
  const t = useT();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  if (stripLocale(pathname) === '/contact') return null;

  return (
    <>
      {open ? (
        <div
          id="quick-brief"
          role="dialog"
          aria-label={t('Send a project brief')}
          className="fixed bottom-24 right-4 z-40 max-h-[calc(100vh-8rem)] w-[min(calc(100vw-2rem),400px)] overflow-y-auto rounded-3xl border border-line bg-raised p-6 shadow-2xl md:right-6"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-xl font-normal tracking-tight text-white">{t('Send a project brief')}</h2>
              <p className="mt-1 text-[14px] font-light text-muted">{t('We reply within one business day.')}</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={t('Close')}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/20 text-white transition-colors hover:border-accent-soft"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <div className="mt-5">
            <ContactForm compact />
          </div>
        </div>
      ) : null}
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="quick-brief"
        data-testid="floating-contact"
        className="fixed bottom-6 right-4 z-40 inline-flex items-center gap-2.5 rounded-full bg-accent px-5 py-3.5 text-[16px] font-medium text-white shadow-2xl transition-colors hover:bg-accent-hover md:right-6"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M4 5h16v11H9l-5 4V5z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
        </svg>
        {t(open ? 'Close' : 'Send a brief')}
      </button>
    </>
  );
}
