'use client';

import Link from '@/components/Link';
import { useState } from 'react';
import { ScreenDeck, useRotation } from './ScreenDeck';
import { screens } from './screens';

import { useT } from '@/lib/i18n/client';
const INTERVAL = 4200;

/**
 * Home showcase: one application window that switches between system types on
 * a timer, with the name and a one-line description of the system on screen.
 * Hover or focus pauses it.
 */
export function Showcase() {
  const t = useT();
  const [paused, setPaused] = useState(false);
  const [active, setActive] = useRotation(screens.length, INTERVAL, paused);

  const current = screens[active];

  return (
    <div
      className="mx-auto w-full max-w-site px-6 md:px-10"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div role="tablist" aria-label={t('System types')} className="flex flex-wrap justify-center gap-2.5">
        {screens.map((s, i) => (
          <button
            key={s.key}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-controls="showcase-stage"
            onClick={() => setActive(i)}
            className={`relative overflow-hidden rounded-full border px-4 py-2 text-[15px] transition-colors ${
              i === active
                ? 'border-accent bg-accent/15 text-white'
                : 'border-white/15 text-muted hover:border-white/40 hover:text-white'
            }`}
          >
            {t(s.label)}
            {i === active && !paused && (
              <span
                className="showcase-progress absolute inset-x-0 bottom-0 h-0.5 origin-left bg-accent-soft"
                style={{ animationDuration: `${INTERVAL}ms` }}
                aria-hidden
              />
            )}
          </button>
        ))}
      </div>

      <div key={current.key} className="sc-caption mt-10 text-center">
        <p className="text-display-md font-light tracking-tight text-white">{t(current.label)}</p>
        <p className="mx-auto mt-3 max-w-2xl text-[19px] font-light text-muted">{t(current.line)}</p>
        <Link href={current.href} className="mt-4 inline-flex items-center gap-2 text-[16px] text-accent-soft hover:text-white">
          {t('See how we build it')}{' '}<span aria-hidden>→</span>
        </Link>
      </div>

      <div
        id="showcase-stage"
        role="tabpanel"
        data-testid="showcase-stage"
        data-active={current.key}
        className="relative mt-12 [perspective:1800px]"
      >
        <div className="glow-top pointer-events-none absolute -inset-x-10 -top-16 bottom-0" aria-hidden />
        <div className="relative overflow-hidden rounded-2xl sm:overflow-visible">
          <ScreenDeck active={active} className="w-[190%] sm:w-full" />
        </div>
      </div>

      <p className="mt-10 text-center text-[14px] font-light text-dim">
        {t('Every system is designed around the client\'s own process.')}
      </p>
    </div>
  );
}
