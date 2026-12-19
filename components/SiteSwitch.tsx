'use client';

import Link from '@/components/Link';
import type { ReactNode } from 'react';

import { usePath, useT } from '@/lib/i18n/client';
/** True on the Kadmoon Teams half of the site. */
export function useIsTeams() {
  const pathname = usePath();
  return pathname === '/teams' || pathname.startsWith('/teams/');
}

/** The two halves of the site, Software and Teams, as a segmented switch. */
export function SiteSwitch({ className = '' }: { className?: string }) {
  const t = useT();
  const teams = useIsTeams();
  const item = 'rounded-full px-3 py-0.5 text-[13px] transition-colors';
  const on = 'bg-white text-[#0A0E1D]';
  const off = 'text-white/70 hover:text-white';
  return (
    <nav aria-label={t('Kadmoon sites')} className={`inline-flex gap-1 rounded-full border border-white/15 p-0.5 ${className}`} data-testid="site-switch">
      <Link href="/" aria-current={teams ? undefined : 'page'} className={`${item} ${teams ? off : on}`}>
        {t('Software')}
      </Link>
      <Link href="/teams" aria-current={teams ? 'page' : undefined} className={`${item} ${teams ? on : off}`}>
        {t('Teams')}
      </Link>
    </nav>
  );
}

/** One line on what the current half of the site offers, shown next to the switch. */
export function SiteTagline() {
  const t = useT();
  return (
    <p className="hidden truncate text-[13px] font-light text-dim sm:block">
      {t(useIsTeams()
        ? 'Kadmoon Teams: senior specialists on your team, by the month.'
        : 'Kadmoon Software: custom systems, built to run your business.')}
    </p>
  );
}

/** Shows the navigation of the half of the site the visitor is on. Both are rendered on the server. */
export function NavSwitch({ software, teams }: { software: ReactNode; teams: ReactNode }) {
  return <>{useIsTeams() ? teams : software}</>;
}
