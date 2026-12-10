import { siteConfig } from '@/lib/site';

// Home hero for Kadmoon as a premium US custom-software company (software on
// demand). Dark deep-violet band, confident display headline, proof pills and
// a dual CTA. No BI framing; the brand sells outcome and authority.
const proof = [
  { n: '20,000+', l: 'hours delivered' },
  { n: '$100M+', l: 'shipped' },
  { n: '70+', l: 'clients' },
];

const chips = [
  '2-month typical delivery',
  '$15k–$100k, fixed scope',
  'AI-accelerated engineering',
  'You own the code',
];

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-navy pb-16 pt-28 text-white md:pb-24 md:pt-32"
    >
      <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-60" aria-hidden />
      <div
        aria-hidden
        className="blob blob-accent"
        style={{ width: 540, height: 540, top: -160, right: -90 }}
      />

      <div className="relative mx-auto max-w-shell px-6">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="max-w-2xl">
            <div className="flex flex-wrap gap-2.5">
              {proof.map((p) => (
                <span
                  key={p.n}
                  className="inline-flex items-baseline gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono text-[11.5px] text-white/65"
                >
                  <b className="font-semibold text-[#A78BFA]">{p.n}</b>
                  {p.l}
                </span>
              ))}
            </div>

            <h1 className="mt-6 font-display text-display-xl" style={{ textWrap: 'balance' }}>
              Custom software, built to{' '}
              <span className="text-[#A78BFA]">run your business.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70 md:text-xl">
              Specialists with 10+ years in IT ship complete, production-grade
              systems in weeks. Advanced AI does the heavy lifting and senior
              engineers review every step. CRM, ERP, operations, and web, built
              around how your company works.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={siteConfig.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-4 text-base font-medium text-white transition-transform hover:-translate-y-px"
              >
                Book a 30-minute call <span aria-hidden>→</span>
              </a>
              <a
                href="#what-we-build"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-4 text-base font-medium text-white transition-colors hover:border-white/60"
              >
                See what we build
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/10 pt-6 font-mono text-[12px] text-white/55">
              {chips.map((c) => (
                <span key={c}>{c}</span>
              ))}
            </div>
          </div>

          <div className="relative hidden justify-self-center lg:block">
            {/* eslint-disable-next-line @next/next/no-img-element -- static export, next/image is not used on this site */}
            <img
              src="/images/scenes/hero-architecture.webp"
              alt="A premium 3D render of a layered software architecture in violet glass and chrome."
              width={900}
              height={1200}
              className="w-full max-w-[420px] rounded-3xl ring-1 ring-white/10 drop-shadow-[0_40px_80px_rgba(124,58,237,0.4)]"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
