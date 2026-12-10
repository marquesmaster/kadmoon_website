'use client';

import { ScreenDeck, useRotation } from './ScreenDeck';
import { screens } from './screens';

const COUNT = 4;

/** Hero visual: a system window that switches between system types. */
export function HeroScreens({ className = '' }: { className?: string }) {
  const [active] = useRotation(COUNT, 3800);
  return (
    <div className={`[perspective:1800px] ${className}`} data-testid="hero-screens">
      <ScreenDeck active={active} count={COUNT} className="w-[175%] sm:w-[125%] lg:w-full" />
      <div className="mt-5 flex items-center gap-3 text-[14px] text-muted">
        <span className="flex gap-1.5" aria-hidden>
          {screens.slice(0, COUNT).map((s, i) => (
            <span key={s.key} className={`h-1.5 rounded-full transition-all duration-500 ${i === active ? 'w-6 bg-accent-soft' : 'w-1.5 bg-white/25'}`} />
          ))}
        </span>
        <span key={active} className="sc-caption">{screens[active].label} · example screen, sample data</span>
      </div>
    </div>
  );
}
