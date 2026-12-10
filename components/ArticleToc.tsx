'use client';

import { useEffect, useState } from 'react';

type Item = { id: string; text: string };

/** "On this page" list for an article, with the section in view highlighted. */
export function ArticleToc({ items }: { items: Item[] }) {
  const [active, setActive] = useState(items[0]?.id ?? '');

  useEffect(() => {
    const heads = items.map((i) => document.getElementById(i.id)).filter((el): el is HTMLElement => el !== null);
    if (!heads.length) return;
    const onScroll = () => {
      let current = heads[0].id;
      for (const h of heads) {
        if (h.getBoundingClientRect().top <= 140) current = h.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [items]);

  return (
    <nav aria-label="On this page" data-testid="article-toc">
      <h2 className="text-[12px] font-medium uppercase tracking-[0.14em] text-dim">On this page</h2>
      <ul className="mt-4 border-l border-line">
        {items.map((i) => (
          <li key={i.id}>
            <a
              href={`#${i.id}`}
              aria-current={active === i.id ? 'true' : undefined}
              className={`-ml-px block border-l py-1.5 pl-4 text-[14px] font-light leading-snug transition-colors ${
                active === i.id ? 'border-accent text-white' : 'border-transparent text-dim hover:text-white'
              }`}
            >
              {i.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
