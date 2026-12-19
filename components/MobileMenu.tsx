'use client';

import Link from '@/components/Link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { cta, nav } from '@/lib/content';
import { teamLines, teamPagesByLine } from '@/lib/teams';
import { useIsTeams } from './SiteSwitch';

import { useT } from '@/lib/i18n/client';
export function MobileMenu() {
  const t = useT();
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const teams = useIsTeams();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={t(open ? 'Close menu' : 'Open menu')}
        onClick={() => setOpen((v) => !v)}
        className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white"
      >
        <svg width="18" height="14" viewBox="0 0 18 14" fill="none" aria-hidden>
          {open ? (
            <path d="M2 1l14 12M16 1L2 13" stroke="currentColor" strokeWidth="1.5" />
          ) : (
            <path d="M0 1h18M0 7h18M0 13h18" stroke="currentColor" strokeWidth="1.5" />
          )}
        </svg>
      </button>

      {open ? (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-[108px] z-50 overflow-y-auto border-t border-line bg-base px-6 pb-10 pt-6"
        >
          {teams ? (
            <>
              {teamLines.map((l) => (
                <div key={l.key} className="mb-6">
                  <p className="text-[12px] uppercase tracking-[0.16em] text-dim">{t(l.name)}</p>
                  <ul className="mt-3">
                    {teamPagesByLine(l.key).map((p) => (
                      <li key={p.slug}>
                        <Link href={`/teams/${p.slug}`} className="block border-b border-line py-3.5 text-xl font-light text-white">
                          {t(p.name)}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <ul>
                {[
                  { label: 'Kadmoon Teams', href: '/teams' },
                  { label: 'Teams pricing', href: '/teams/pricing' },
                  { label: 'Contact', href: '/contact' },
                ].map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="block py-3 text-xl font-light text-white">
                      {t(l.label)}
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <>
              <p className="text-[12px] uppercase tracking-[0.16em] text-dim">{t('Services')}</p>
              <ul className="mt-3">
                {nav.services.map((s) => (
                  <li key={s.href}>
                    <Link href={s.href} className="block border-b border-line py-3.5 text-xl font-light text-white">
                      {t(s.label)}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/services" className="mt-4 inline-block text-[17px] text-accent-soft">
                {t('All services →')}
              </Link>
              <ul className="mt-6">
                {nav.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="block py-3 text-xl font-light text-white">
                      {t(l.label)}
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
          <a
            href={cta.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 flex items-center justify-center rounded-full bg-accent px-6 py-4 text-[17px] font-medium text-white"
          >
            {t(cta.label)}
          </a>
        </div>
      ) : null}
    </div>
  );
}
