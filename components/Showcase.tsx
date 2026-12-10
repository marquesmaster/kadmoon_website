'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { screens } from './screens';

const INTERVAL = 4200;

/**
 * Home showcase: one application window that switches between system types on
 * a timer, with the name and a one-line description of the system on screen.
 * Hover or focus pauses it.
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

  // Screens are laid out at 1440 x 900 and scaled to the stage width.
  const stage = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const fit = () => setScale(el.clientWidth / 1440);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const current = screens[active];

  return (
    <div
      className="mx-auto w-full max-w-site px-6 md:px-10"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div role="tablist" aria-label="System types" className="flex flex-wrap justify-center gap-2.5">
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
                className="showcase-progress absolute inset-x-0 bottom-0 h-0.5 origin-left bg-accent-soft"
                style={{ animationDuration: `${INTERVAL}ms` }}
                aria-hidden
              />
            )}
          </button>
        ))}
      </div>

      <div key={current.key} className="sc-caption mt-10 text-center">
        <p className="text-display-md font-light tracking-tight text-white">{current.label}</p>
        <p className="mx-auto mt-3 max-w-2xl text-[19px] font-light text-muted">{current.line}</p>
        <Link href={current.href} className="mt-4 inline-flex items-center gap-2 text-[16px] text-accent-soft hover:text-white">
          See how we build it <span aria-hidden>→</span>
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
          <div ref={stage} className="relative aspect-[1440/900] w-[190%] sm:w-full" aria-hidden>
            {screens.map(({ key, Screen }, i) => (
              <div
                key={key}
                className={`sc-screen absolute inset-0 overflow-hidden rounded-2xl border border-white/10 bg-surface shadow-[0_50px_140px_-30px_rgba(225,29,72,0.5)] ${
                  i === active ? 'is-active' : ''
                }`}
              >
                <div
                  className="origin-top-left"
                  style={{ width: 1440, height: 900, transform: `scale(${scale})`, visibility: scale ? 'visible' : 'hidden' }}
                >
                  <Screen />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <p className="mt-10 text-center text-[14px] font-light text-dim">
        Example screens with sample data. Every system is designed around the client&apos;s own process.
      </p>
    </div>
  );
}
