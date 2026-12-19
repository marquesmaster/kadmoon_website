'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import type { PostMeta } from '@/lib/blog-shared';

import { useT } from '@/lib/i18n/client';
const PAGE_SIZE = 24;

export function PostCard({ post }: { post: PostMeta }) {
  // Only the reading time is translated: the articles are in English.
  const t = useT();
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="lift group flex flex-col justify-between rounded-3xl border border-line bg-surface p-7 hover:!border-accent/60 hover:bg-raised"
    >
      <div>
        <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-accent-soft">{post.category}</p>
        <h3 className="mt-4 text-[22px] font-normal leading-snug tracking-tight text-white">{post.title}</h3>
        <p className="mt-3 line-clamp-3 text-[16px] font-light leading-relaxed text-muted">{post.description}</p>
      </div>
      <p className="mt-6 text-[14px] font-light text-dim">{t(post.readingTime)}</p>
    </Link>
  );
}

/** Article listing with text search, category filter and paging. */
export function BlogExplorer({
  posts,
  categories,
  initialCategory = '',
}: {
  posts: PostMeta[];
  categories: { name: string; count: number }[];
  initialCategory?: string;
}) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState(initialCategory);
  const [visible, setVisible] = useState(PAGE_SIZE);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      if (category && p.category !== category) return false;
      if (!q) return true;
      return `${p.title} ${p.description} ${p.primaryKeyword} ${p.tags.join(' ')}`.toLowerCase().includes(q);
    });
  }, [posts, query, category]);

  const chip = (active: boolean) =>
    `rounded-full border px-4 py-2 text-[15px] transition-colors ${
      active ? 'border-accent bg-accent text-white' : 'border-white/20 text-white/80 hover:border-white/50'
    }`;

  return (
    <div>
      <label htmlFor="blog-search" className="sr-only">
        Search articles
      </label>
      <input
        id="blog-search"
        type="search"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setVisible(PAGE_SIZE);
        }}
        placeholder="Search articles"
        className="w-full rounded-full border border-white/15 bg-white/5 px-6 py-4 text-[17px] text-white placeholder:text-white/35 outline-none focus:border-accent-soft"
      />
      <div className="mt-5 flex flex-wrap gap-2">
        <button type="button" className={chip(category === '')} onClick={() => { setCategory(''); setVisible(PAGE_SIZE); }}>
          All ({posts.length})
        </button>
        {categories.map((c) => (
          <button
            key={c.name}
            type="button"
            className={chip(category === c.name)}
            onClick={() => {
              setCategory(c.name);
              setVisible(PAGE_SIZE);
            }}
          >
            {c.name} ({c.count})
          </button>
        ))}
      </div>

      <p className="mt-8 text-[15px] font-light text-dim" role="status">
        {filtered.length} {filtered.length === 1 ? 'article' : 'articles'}
      </p>
      <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.slice(0, visible).map((p) => (
          <PostCard key={p.slug} post={p} />
        ))}
      </div>
      {filtered.length > visible ? (
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => setVisible((v) => v + PAGE_SIZE)}
            className="rounded-full border border-white/20 px-7 py-4 text-[17px] font-medium text-white transition-colors hover:border-white/50 hover:bg-white/5"
          >
            Show more articles
          </button>
        </div>
      ) : null}
    </div>
  );
}
