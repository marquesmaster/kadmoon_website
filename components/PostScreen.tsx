'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { ScaledScreen } from './ScaledScreen';

/**
 * An example system screen inside a blog article. It fits the text column
 * and opens at full width when clicked, since the screens are drawn at
 * 1440 x 900 and are hard to read when scaled down.
 */
export function PostScreen({ caption, children }: { caption: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <figure className="my-10" data-testid="post-screen">
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Enlarge example screen: ${caption}`}
        className="group block w-full cursor-zoom-in text-left"
      >
        <ScaledScreen className="!shadow-[0_30px_90px_-30px_rgba(225,29,72,0.45)] transition-colors group-hover:border-accent/60">
          {children}
        </ScaledScreen>
      </button>
      <figcaption className="mt-3 text-[14px] font-light leading-relaxed text-dim">
        {caption} Example screen with fictional sample data. Select it to enlarge.
      </figcaption>
      {open ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={caption}
          className="fixed inset-0 z-[100] flex cursor-zoom-out items-center justify-center bg-base/95 p-3 pt-16 md:p-8 md:pt-16"
          onClick={() => setOpen(false)}
        >
          <div className="w-full max-w-[1440px] overflow-x-auto">
            <div className="min-w-[900px]">
              <ScaledScreen>{children}</ScaledScreen>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="absolute right-4 top-4 rounded-full border border-white/20 bg-surface px-4 py-2 text-[14px] text-white hover:border-accent"
          >
            Close
          </button>
        </div>
      ) : null}
    </figure>
  );
}
