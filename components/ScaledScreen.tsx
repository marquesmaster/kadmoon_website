'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

/** Shows one 1440 x 900 system screen scaled to the width of this element. */
export function ScaledScreen({ children, className = '' }: { children: ReactNode; className?: string }) {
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
    <div
      ref={ref}
      aria-hidden
      className={`is-active relative aspect-[1440/900] overflow-hidden rounded-2xl border border-white/10 bg-surface shadow-[0_50px_140px_-30px_rgba(225,29,72,0.5)] ${className}`}
    >
      <div
        className="origin-top-left"
        style={{ width: 1440, height: 900, transform: `scale(${scale})`, visibility: scale ? 'visible' : 'hidden' }}
      >
        {children}
      </div>
    </div>
  );
}
