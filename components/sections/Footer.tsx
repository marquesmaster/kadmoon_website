import { footer, groupCompanies } from '@/lib/content';
import { siteConfig } from '@/lib/site';

function KMark() {
  return (
    <span
      aria-hidden
      className="inline-flex h-8 w-8 items-center justify-center rounded-lg"
      style={{ background: 'linear-gradient(150deg,#7C3AED,#4C1D95)' }}
    >
      <svg width="19" height="20" viewBox="3.5 2 42 44">
        <path d="M20.12 23 27.66 15.8 41.5 42H30.6Z" fill="#ffffff" opacity="0.72" />
        <path d="M17 15.6 27.4 6h12.2L17 27.6Z" fill="#ffffff" opacity="0.88" />
        <rect x="7.5" y="6" width="9.5" height="36" rx="2.2" fill="#ffffff" />
      </svg>
    </span>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink text-[#E7E4DE]">
      <div className="mx-auto max-w-shell px-6 py-16 md:py-20">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_repeat(3,1fr)] lg:gap-12">
          <div className="max-w-sm">
            <a href="/" aria-label="Kadmoon home" className="inline-flex items-center gap-3">
              <KMark />
              <span className="font-display text-xl font-semibold tracking-[-0.01em] text-[#F6F3EE]">
                Kadmoon
              </span>
            </a>
            <p className="mt-5 text-[15px] leading-relaxed text-[#9AA0A9]">{footer.tagline}</p>
            <div className="mt-6 inline-flex items-center gap-2.5 font-sans text-[12px] font-semibold uppercase tracking-[0.14em] text-[#9AA0A9]">
              <span
                aria-hidden
                className="h-[7px] w-[7px] rounded-full bg-accent"
                style={{ boxShadow: '0 0 0 4px rgba(139,92,246,.16)' }}
              />
              United States · Serving clients nationwide
            </div>
          </div>

          {footer.columns.map((col) => (
            <div key={col.heading}>
              <h3 className="font-sans text-[12px] font-semibold uppercase tracking-[0.16em] text-[#71767F]">
                {col.heading}
              </h3>
              <ul className="mt-5 space-y-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-[15px] text-[#C9CCD2] transition-colors hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {groupCompanies.length > 0 && (
          <div className="mt-14 border-t border-white/10 pt-7">
            <span className="font-sans text-[12px] font-semibold uppercase tracking-[0.14em] text-[#71767F]">
              Part of a group of Microsoft specialists
            </span>
            <div className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-3">
              {groupCompanies.map((name) => (
                <span
                  key={name}
                  className="font-display text-lg font-semibold tracking-[-0.01em] text-[#9AA0A9]"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[13px] text-[#71767F]">
            © 2026 {siteConfig.legalName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="font-sans text-[12px] font-semibold uppercase tracking-[0.12em] text-[#9AA0A9]">
              Custom software · United States
            </span>
            <a href="/privacy" className="text-[13px] text-[#71767F] transition-colors hover:text-white">
              Privacy
            </a>
            <a href="/terms" className="text-[13px] text-[#71767F] transition-colors hover:text-white">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
