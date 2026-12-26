import Link from '@/components/Link';
import { nav, since } from '@/lib/content';
import { groupAnchor, groupCompanies, siteConfig } from '@/lib/site';
import { Logo } from './Logo';
import { Container } from './ui';
import { teamPages } from '@/lib/teams';

import { t } from '@/lib/i18n/server';
/** Company profiles shown in the footer. The addresses live in siteConfig.socials. */
const socialLinks = [
  {
    key: 'linkedin',
    label: 'Kadmoon on LinkedIn',
    icon: 'M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z',
  },
  {
    key: 'instagram',
    label: 'Kadmoon on Instagram',
    icon: 'M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.72 3.72 0 0 1-1.38-.9 3.72 3.72 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41 1.27-.06 1.65-.07 4.85-.07ZM12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63c-.79.3-1.46.72-2.13 1.38A5.9 5.9 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.3.79.72 1.46 1.38 2.13a5.9 5.9 0 0 0 2.13 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.9 5.9 0 0 0 2.13-1.38 5.9 5.9 0 0 0 1.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.9 5.9 0 0 0-1.38-2.13A5.9 5.9 0 0 0 19.86.63c-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0Zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm7.85-10.4a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0Z',
  },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-base pb-10 pt-16">
      <Container>
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1fr_1fr]">
          <div className="col-span-2 lg:col-span-1">
            <Logo />
            <p className="mt-5 max-w-sm text-[16px] font-light leading-relaxed text-muted">
              {t('A US custom-software company serving the United States and Canada. Senior specialists ship complete, production-grade systems in up to two months, at a fixed scope.')}
            </p>
            <p className="mt-4 max-w-sm text-[15px] text-white">{t(since)}</p>
            <a href={`mailto:${siteConfig.email}`} className="mt-5 inline-block text-[16px] text-white underline decoration-accent underline-offset-4">
              {t(siteConfig.email)}
            </a>
            <a href={`tel:${siteConfig.phone}`} data-testid="footer-phone" className="mt-2 block w-fit text-[16px] text-white underline decoration-accent underline-offset-4">
              {siteConfig.phoneDisplay}
            </a>
            <ul className="mt-6 flex gap-3" data-testid="social-links">
              {socialLinks.filter((x) => siteConfig.socials[x.key]).map((x) => (
                <li key={x.key}>
                  <a
                    href={siteConfig.socials[x.key]}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t(x.label)}
                    className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-muted transition-colors hover:border-white/40 hover:text-white"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                      <path d={x.icon} />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <FooterCol title={t('Services')} links={nav.services} />
          <FooterCol title={t('Solutions')} links={nav.solutions} />
          <FooterCol title={t('Systems')} links={nav.systems} />
          <FooterCol title={t('Industries')} links={nav.industries} />
          <FooterCol
            title={t('Company')}
            links={[{ label: 'All services', href: '/services' }, ...nav.links]}
          />
        </div>
        <div className="mt-14 border-t border-line pt-6" data-testid="footer-teams">
          <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-dim">
            <Link href="/teams" className="transition-colors hover:text-white">{t('Kadmoon Teams')}</Link>
          </p>
          <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-2.5">
            {teamPages.map((p) => (
              <li key={p.slug}>
                <Link href={`/teams/${p.slug}`} className="text-[16px] font-light text-muted transition-colors hover:text-white">
                  {t(p.name)}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/teams/pricing" className="text-[16px] font-light text-muted transition-colors hover:text-white">
                {t('Teams pricing')}
              </Link>
            </li>
          </ul>
        </div>
        <div className="mt-6 border-t border-line pt-6" data-testid="group-companies">
          <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-dim">{t('Bradata group companies')}</p>
          <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-2.5">
            {groupCompanies.map((c) => (
              <li key={c.url}>
                <a href={c.url} className="text-[16px] font-light text-muted transition-colors hover:text-white">
                  {t(groupAnchor(c))}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-line pt-6 text-[14px] font-light text-dim">
          <p>
            © {t(new Date().getFullYear())} {t(siteConfig.legalName)}{' '}{t('All rights reserved.')}
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="transition-colors hover:text-white">
              {t('Privacy Policy')}
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              {t('Terms of Use')}
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-dim">{t(title)}</p>
      <ul className="mt-4 space-y-2.5">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-[16px] font-light text-muted transition-colors hover:text-white">
              {t(l.label)}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
