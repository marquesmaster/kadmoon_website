import Link from '@/components/Link';
import { cta, faqs, nav, since } from '@/lib/content';
import { featuredSlugs } from '@/lib/hubs';
import { products } from '@/lib/products';
import { getAllPostMeta } from '@/lib/blog';
import { PostCard } from '@/components/BlogExplorer';
import { Ld } from '@/components/JsonLd';
import { Button, Card, Container, Eyebrow, Heading, Lead, Panel, Section } from '@/components/ui';
import { HeroScreens } from '@/components/HeroScreens';
import { Showcase } from '@/components/Showcase';
import { Billing, Clouds, CtaBand, Faq, MethodSteps, ServiceGrid, StatsBand, WorkedWith } from '@/components/sections';

import { t } from '@/lib/i18n/server';
const pillars = [
  {
    figure: 'In writing',
    label: 'Scope agreed before the build',
    body: 'A clear deliverable, agreed in writing before any work starts. A change outside the scope is a separate decision, made by you.',
  },
  {
    figure: '2 months',
    label: 'Maximum delivery time',
    body: 'Every build starts from one of our ready systems, roughly half of the work already done, and is tailored to how your business works. That is how a complete system ships in up to two months.',
  },
  {
    figure: 'Monthly',
    label: 'Subscription per system',
    body: 'An implementation fee paid once, then a monthly fee per system and per active user. Hosting, support and updates are part of it.',
  },
];

const microsoft = ['SharePoint', 'Power Apps', 'Power Automate', 'Microsoft 365', 'Microsoft Teams'];

export default function HomePage() {
  const posts = getAllPostMeta();
  const featured = featuredSlugs.slice(0, 3).flatMap((slug) => posts.filter((p) => p.slug === slug));
  return (
    <>
      <Ld
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="pointer-events-none absolute inset-0 bg-dots opacity-60" aria-hidden />
        <div className="pointer-events-none absolute inset-0 glow-hero" aria-hidden />
        <Container className="relative pb-20 pt-16 md:pb-28 md:pt-24">
          <div className="lg:w-[47%]">
          <div className="rise flex items-center gap-3">
            <span className="pulse-dot h-2 w-2 rounded-full bg-accent-soft" aria-hidden />
            <Eyebrow>{t(since)}</Eyebrow>
          </div>
          <div className="rise rise-1 mt-6 flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-3 rounded-full border border-white/20 py-1.5 pl-1.5 pr-4 text-[14px] text-white/85">
              <span className="rounded-full bg-accent px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-white">
                {t('Fixed scope')}
              </span>
              {t('Agreed in writing before we start')}
            </span>
            <Link
              href="/services/microsoft-solutions"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-1.5 text-[14px] text-white/85 transition-colors hover:border-white/50"
            >
              {t('SharePoint, Power Apps and Power Automate builds')}
              <span aria-hidden>→</span>
            </Link>
          </div>

          <Heading as="h1" size="xl" className="rise rise-1 mt-8 max-w-5xl lg:text-[clamp(2.6rem,4.3vw,4rem)]">
            {t('Custom software, built to run your business,')}
          </Heading>
          <p className="rise rise-2 mt-4 max-w-3xl text-[clamp(1.6rem,3vw,2.6rem)] font-light leading-[1.1] tracking-[-0.03em] text-accent-soft">
            {t('delivered in up to two months.')}
          </p>
          <Lead className="rise rise-3 mt-8 max-w-2xl">
            {t('A senior team ships complete CRM, ERP, internal tools and web systems. Advanced AI does the heavy lifting and a senior engineer reviews every step. One implementation, then a monthly subscription.')}
          </Lead>

          <div className="rise rise-4 mt-10 flex flex-wrap gap-4">
            <Button href={cta.href}>{t(cta.label)}</Button>
            <Button href="/services" variant="ghost">
              {t('See what we build')}
            </Button>
          </div>

          <ul className="rise rise-4 mt-10 flex flex-wrap gap-2.5">
            {['20,000+ hours of software delivered', '$100M+ in projects shipped', '70+ clients'].map((item) => (
              <li key={item} className="rounded-md border border-white/15 px-3 py-1.5 text-[14px] font-light text-white/70">
                {t(item)}
              </li>
            ))}
          </ul>
          </div>
          <div className="mt-14 lg:absolute lg:left-[52%] lg:top-1/2 lg:mt-0 lg:w-[1000px] lg:-translate-y-1/2">
            <HeroScreens className="rise rise-3" />
          </div>
        </Container>
      </section>

      <WorkedWith />

      {/* Systems showcase */}
      <section className="overflow-hidden border-b border-line py-20 md:py-28">
        <Container className="reveal text-center">
          <Eyebrow>{t('Systems we build')}</Eyebrow>
          <Heading size="lg" emphasis="each built around one business." className="mx-auto mt-5 max-w-4xl">
            {t('CRM, ERP, management, logistics,')}
          </Heading>
        </Container>
        <div className="mt-12">
          <Showcase />
        </div>
      </section>

      {/* The offer */}
      <Section>
        <Eyebrow>{t('Why Kadmoon')}</Eyebrow>
        <Heading size="lg" emphasis="agreed before the work starts." className="mt-5 max-w-4xl">
          {t('What every build includes,')}
        </Heading>

        <Panel className="mt-14 px-7 py-12 md:px-14 md:py-16">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <span className="rounded-md bg-accent/25 px-2.5 py-1 text-[12px] font-medium uppercase tracking-[0.14em] text-accent-soft">
                {t('The offer')}
              </span>
              <Heading size="md" emphasis="hosted and operated by Kadmoon." className="mt-6">
                {t('A complete, production-grade system,')}
              </Heading>
              <p className="mt-6 max-w-xl text-[18px] font-light leading-relaxed text-muted">
                {t('We agree the scope first. Then a senior team starts from one of our ready systems, shows you working software every week, and launches it on infrastructure we run. After that it is a monthly subscription.')}
              </p>
              <dl className="mt-9 grid gap-6 border-t border-line pt-7 sm:grid-cols-3">
                {[
                  ['Scope', 'agreed and fixed before the build'],
                  ['Team', 'senior specialists from scope to launch'],
                  ['Subscription', 'hosting, support and updates included'],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-[17px] text-white">{t(k)}</dt>
                    <dd className="mt-1 text-[15px] font-light leading-snug text-muted">{t(v)}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* How a build is composed: ready system plus tailoring. */}
            <div className="float-y rounded-3xl border border-line bg-base/70 p-7">
              <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-dim">
                {t('How a build is composed')}
              </p>
              <div className="mt-6 flex h-14 overflow-hidden rounded-xl text-[14px]">
                <div className="flex w-1/2 items-center bg-white/10 px-4 text-white">{t('Ready system')}</div>
                <div className="flex w-1/2 items-center bg-accent px-4 text-white">{t('Tailored to you')}</div>
              </div>
              <ul className="mt-6 space-y-4 text-[16px] font-light leading-snug text-muted">
                <li>
                  <span className="text-white">{t('Ready system, roughly half of the build.')}</span>{' '}{t('A CRM, ERP, operations or management system we have already built.')}
                </li>
                <li>
                  <span className="text-white">{t('Tailored work.')}</span>{' '}{t('Your processes, screens, integrations, data migration, and design.')}
                </li>
              </ul>
              <Link href="/method#ready-systems" className="mt-6 inline-block text-[15px] text-accent-soft hover:text-white">
                {t('See the ready systems →')}
              </Link>
            </div>
          </div>
        </Panel>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {pillars.map((p) => (
            <Card key={p.label} className="border-t-2 border-t-accent">
              <p className="text-5xl font-extralight tracking-[-0.04em] text-accent-soft">{t(p.figure)}</p>
              <h3 className="mt-5 text-xl font-normal text-white">{t(p.label)}</h3>
              <p className="mt-3 text-[16px] font-light leading-relaxed text-muted">{t(p.body)}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Clouds tone="base" />

      <Billing />

      {/* Numbers */}
      <Section tone="surface">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <Eyebrow>{t('Track record')}</Eyebrow>
            <Heading size="lg" emphasis="on the team." className="mt-5">
              {t('Track record of the specialists')}
            </Heading>
          </div>
          <Lead>
            {t('A dedicated team of senior specialists, each with 10+ years in IT. The people who scope your build are the people who ship it.')}
          </Lead>
        </div>
        <div className="mt-14">
          <StatsBand />
        </div>
      </Section>

      {/* Method */}
      <Section id="method">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <Eyebrow>{t('Delivery method')}</Eyebrow>
            <Heading size="lg" emphasis="with a gate at each one." className="mt-5">
              {t('Four phases, from first call to launch,')}
            </Heading>
          </div>
          <Lead>
            {t('AI does the heavy lifting. Senior engineers review every step. You decide what moves forward at each gate.')}
          </Lead>
        </div>
        <div className="mt-16">
          <MethodSteps />
        </div>
        <Link href="/method" className="mt-12 inline-block text-[17px] text-accent-soft underline underline-offset-4">
          {t('See the full method and the gates →')}
        </Link>
      </Section>

      {/* Services */}
      <Section tone="surface">
        <Eyebrow>{t('What we build')}</Eyebrow>
        <Heading size="lg" emphasis="for sales, operations and the web." className="mt-5 max-w-3xl">
          {t('Systems we build')}
        </Heading>
        <div className="mt-14">
          <ServiceGrid />
        </div>
        <div className="mt-10 space-y-6" data-testid="home-solutions">
          {[
            { title: 'Solutions', links: nav.solutions },
            { title: 'Systems', links: nav.systems },
            { title: 'Industries', links: nav.industries },
          ].map((g) => (
            <div key={g.title}>
              <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-dim">{t(g.title)}</p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {g.links.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    className="rounded-full border border-white/20 px-4 py-2 text-[15px] text-white transition-colors hover:border-accent-soft hover:text-accent-soft"
                  >
                    {t(l.label)}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
        <Link href="/services" className="mt-10 inline-block text-[17px] text-accent-soft underline underline-offset-4">
          {t('See every system and solution we build →')}
        </Link>
      </Section>

      {/* Products */}
      <Section>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>{t('Products')}</Eyebrow>
            <Heading size="lg" emphasis="ready to use, in early access." className="mt-5 max-w-3xl">
              {t('Kadmoon software')}
            </Heading>
          </div>
          <Link href="/products" className="text-[17px] text-accent-soft underline underline-offset-4">
            {t('All products →')}
          </Link>
        </div>
        <div className="mt-12 grid gap-4 lg:grid-cols-2" data-testid="home-products">
          {products.map((p) => (
            <Card key={p.slug}>
              <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-accent-soft">{t(p.category)}</p>
              <h3 className="mt-4 text-3xl font-light tracking-tight text-white">
                <Link href={`/products/${p.slug}`} className="hover:text-accent-soft">
                  {t(p.name)}
                </Link>
              </h3>
              <p className="mt-4 text-[17px] font-light leading-relaxed text-muted">{t(p.short)}</p>
              <ul className="mt-6 flex flex-wrap gap-2.5">
                {p.pages.map((pg) => (
                  <li key={pg.slug}>
                    <Link
                      href={`/products/${p.slug}/${pg.slug}`}
                      className="inline-block rounded-full border border-white/20 px-4 py-2 text-[15px] text-white transition-colors hover:border-accent-soft hover:text-accent-soft"
                    >
                      {t(pg.name)}
                    </Link>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </Section>

      {/* Microsoft */}
      <Section tone="surface">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <Eyebrow>{t('Microsoft solutions')}</Eyebrow>
            <Heading size="lg" emphasis="you already run." className="mt-5">
              {t('Software on the Microsoft stack')}
            </Heading>
            <Lead className="mt-7">
              {t('When your company already works in Microsoft 365, we build the process inside it: SharePoint for documents and data, Power Apps for forms and apps, Power Automate for approvals and integrations. Where those tools reach their limit, we write custom code.')}
            </Lead>
            <div className="mt-9">
              <Button href="/services/microsoft-solutions" variant="ghost">
                {t('See Microsoft solutions')}
              </Button>
            </div>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {microsoft.map((m, i) => (
              <li
                key={m}
                className={`lift flex items-center gap-4 rounded-full border border-line bg-surface py-3 pl-3 pr-6 ${i === 0 ? 'sm:col-span-2' : ''}`}
              >
                <span className="grid h-11 w-11 place-items-center rounded-full bg-raised text-[12px] font-medium text-accent-soft">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="text-xl font-light text-white">{t(m)}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>{t('From the blog')}</Eyebrow>
            <Heading size="md" emphasis="before choosing a system." className="mt-5">
              {t('Guides buyers read')}
            </Heading>
          </div>
          <Link href="/blog" className="text-[17px] text-accent-soft underline underline-offset-4">
            {t('All articles →')}
          </Link>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-testid="home-articles">
          {featured.map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section tone="surface">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Eyebrow>{t('Questions')}</Eyebrow>
            <Heading size="md" emphasis="questions." className="mt-5">
              {t('Frequently asked')}
            </Heading>
          </div>
          <Faq />
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
