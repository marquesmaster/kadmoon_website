'use client';

import { useEffect, useState } from 'react';
import { screens } from './screens';

const INTERVAL = 2600;

/**
 * Home showcase: one large screen that switches between system types on a
 * timer, plus a carousel strip of all screens. Hover or focus pauses it.
 */
export function Showcase() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => setActive((i) => (i + 1) % screens.length), INTERVAL);
    return () => window.clearInterval(id);
  }, [paused]);

  const strip = [...screens, ...screens];

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="mx-auto w-full max-w-site px-6 md:px-10">
        <div role="tablist" aria-label="System types" className="flex flex-wrap gap-2.5">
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
              {s.label}
              {i === active && !paused && (
                <span
                  key={active}
                  className="showcase-progress absolute inset-x-0 bottom-0 h-0.5 origin-left bg-accent-soft"
                  style={{ animationDuration: `${INTERVAL}ms` }}
                  aria-hidden
                />
              )}
            </button>
          ))}
        </div>

        <div
          id="showcase-stage"
          role="tabpanel"
          data-testid="showcase-stage"
          data-active={screens[active].key}
          className="relative mt-8"
        >
          <div className="glow-top pointer-events-none absolute -inset-x-10 -top-10 bottom-0" aria-hidden />
          <div className="relative mx-auto aspect-[16/10] max-w-5xl">
            {screens.map(({ key, Screen }, i) => (
              <div
                key={key}
                aria-hidden={i !== active}
                className={`absolute inset-0 overflow-hidden rounded-[14px] shadow-[0_40px_120px_-30px_rgba(225,29,72,0.45)] transition-all duration-500 ease-out ${
                  i === active ? 'z-10 scale-100 opacity-100' : 'scale-[0.97] opacity-0'
                }`}
              >
                <Screen />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="fade-x mt-10 overflow-hidden" aria-hidden>
        <div className="flex w-max animate-marquee gap-5 pr-5">
          {strip.map(({ key, label, Screen }, i) => (
            <div key={`${key}-${i}`} className="w-[260px] shrink-0 sm:w-[340px]">
              <Screen />
              <p className="mt-3 text-[14px] text-dim">{label}</p>
            </div>
          ))}
        </div>
      </div>

      <p className="mx-auto mt-8 w-full max-w-site px-6 text-[14px] font-light text-dim md:px-10">
        Illustrative screens with sample data. Every system is designed around the client&apos;s own process.
      </p>
    </div>
  );
}
