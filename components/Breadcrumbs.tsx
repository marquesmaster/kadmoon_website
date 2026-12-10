import { siteConfig } from '@/lib/site';

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items, onDark = false }: { items: Crumb[]; onDark?: boolean }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.label,
      ...(item.href ? { item: `${siteConfig.url}${item.href}` } : {}),
    })),
  };

  return (
    <nav
      aria-label="Breadcrumb"
      className={`flex flex-wrap items-center gap-2 font-mono text-xs ${onDark ? 'text-white/50' : 'text-ink-3'}`}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {items.map((item, i) => (
        <span key={`${item.label}-${i}`} className="flex items-center gap-2">
          {item.href ? (
            <a href={item.href} className={`transition-colors ${onDark ? 'hover:text-white' : 'hover:text-ink'}`}>
              {item.label}
            </a>
          ) : (
            <span className={onDark ? 'text-white/80' : 'text-ink-2'}>{item.label}</span>
          )}
          {i < items.length - 1 && <span aria-hidden className={onDark ? 'text-white/25' : 'text-line'}>/</span>}
        </span>
      ))}
    </nav>
  );
}
