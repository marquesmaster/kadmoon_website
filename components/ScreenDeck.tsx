'use client';

import { useEffect, useRef, useState } from 'react';
import { screens } from './screens';

/**
 * Stack of system screens with one visible. Screens are laid out at
 * 1440 x 900 and scaled to the width of this element.
 */
export function ScreenDeck({ active, count = screens.length, className = '' }: { active: number; count?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => setScale(el.clientWidth / 1440);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={ref} className={`relative aspect-[1440/900] ${className}`} aria-hidden>
      {screens.slice(0, count).map(({ key, Screen }, i) => (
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
  );
}

/** Advances an index on a timer. Stops under reduced motion or while paused. */
export function useRotation(count: number, interval: number, paused = false) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => setActive((i) => (i + 1) % count), interval);
    return () => window.clearInterval(id);
  }, [count, interval, paused]);
  return [active, setActive] as const;
}
