# Kadmoon website — working notes

Kadmoon, Inc. is a **US custom-software company: software on demand**. One-liner:
*Custom software, built to run your business.* A senior team ships complete,
production-grade systems in weeks, not quarters: CRM, ERP, operations and
internal tools, project platforms, and websites and web apps, each built from a
proven, reusable base and tailored to how the client actually works. Fixed scope,
an implementation fee and a monthly subscription per system. The markets are the **United States and Canada** (owner's decision), in
English and in French (Canada). The French version lives under `/fr` (see "French version").

**Positioning principle (the owner's decision):** the brand is **premium and
American**. It sells outcome, authority and direction, never price. Quality,
presence and copy are first-class. Kadmoon is a US company with a US team, which
is true and may be said. The site **does not mention the delivery team's
location, cost structure, "low cost", or any affiliate or group** (no Brazil, no
Fynx). Advanced AI is part of how the team works every day, said plainly as a
capability that makes speed meet quality.

> The site was rebuilt from scratch (owner's decision): new design and new pages.
> The blog was then restored in the new design. Old URLs are redirected to the closest new page in
> `next.config.js`. Only the deploy setup and the contact backend were kept.

Stack: Next.js 14 (App Router) + TypeScript + Tailwind, statically generated,
deployed via Docker on a Hostinger VPS.

## Positioning (keep every surface consistent)

- **Lead with custom software, built to run the client's business.** The systems
  we build: **CRM**, **ERP**, **management and internal tools**, **project and
  delivery platforms**, and **websites and web apps**. Each starts from a proven
  base (roughly half pre-built) and is tailored, which is how a complete system
  ships in weeks.
- **The buyer** is a founder, owner, COO/operations leader, or CTO at a US
  or Canadian company that needs a real system built and does not want a long, uncertain
  project.
- **The offer (owner's decision, replaces the fixed-price packages):** every
  system is sold as a **one-time implementation fee plus a monthly
  subscription**. The monthly fee is a base per system plus an amount per
  active user, for every system. Fixed scope, delivered in up to **two
  months**, complete and production-grade. Plans in `subscriptionPlans`
  (`lib/content.ts`): CRM, ERP, Solutions hub (several connected systems) and
  SaaS platform (platform fee plus number of users); any other system follows
  the same model. A system can be sold alone or combined with others.
- **Marketing websites have two models** (owner's decision, `websiteModels`
  in `lib/content.ts`): a one-time project, or an implementation plus a fixed
  monthly fee. No per-user amount and no published price.
- **Microsoft solutions** (owner's decision): built in the client's tenant,
  not hosted by Kadmoon. Implementation fee, then a monthly subscription that
  covers support and evolution.
- **Kadmoon hosts and licenses** (owner's decision). The system runs on
  infrastructure Kadmoon operates and the source code belongs to Kadmoon. The
  client pays for use, owns its data and can export it. Never write that the
  client owns the code, that the system runs in the client's own cloud account
  or environment, "no lock-in" or "no required subscription".
- **Canada** (owner's decision): Kadmoon stays a US company and serves the
  United States and Canada. `siteConfig.areaServed` holds both. Published
  prices (Teams, products) stay in US dollars. Never present Kadmoon as a
  Canadian company or claim a Canadian office.
- **No amount is published** (owner's decision): no dollar value for the
  implementation, the monthly base or the per-user amount anywhere on the
  site. Values go in the proposal. The old $15k to $100k packages are gone.
- **Modernizing a legacy system and integrating systems already in place** are
  scoped and priced after an assessment. The two-month delivery time does not
  apply to modernization.
- **Clouds** (owner-confirmed list in `clouds`, `lib/content.ts`): Microsoft
  Azure, AWS, Google Cloud, Oracle Cloud, IBM Cloud, DigitalOcean and
  Cloudflare, as the platforms Kadmoon hosts on. Names only: no provider logos
  and no partner, reseller or certification claim.
- **The edge:** senior specialists with **10+ years in IT** in a dedicated team
  (the people who scope the build ship it), **advanced AI as part of the daily
  work** (AI does the heavy lifting, senior engineers review every step), and a
  clear delivery method with a gate at every step.
- **Microsoft solutions are one service line** (owner's decision): business
  software built on SharePoint, Power Apps, Power Automate and Microsoft 365, in
  the client's tenant, with custom code where the platform reaches its limit.
  Kadmoon stays a custom-software company; Microsoft is a line, not the
  identity. Do not claim a Microsoft partner tier or certification.
- **No BI positioning.** Do not frame Kadmoon as Power BI, Microsoft Fabric, or a
  finance/FP&A analytics shop.
- **The detail of the price model lives on `/pricing`** (owner's decision).
  The other pages may say that a system has an implementation and then runs as
  a monthly subscription, and speak of fixed scope and delivery time. No
  dollar amounts and no "fixed price" wording on any page or in metadata.
  Blog articles follow the same offer: none states a Kadmoon price, client
  code ownership or deployment in the client's environment. General market
  content about contract models and vendor pricing stays.
- **Products section** (owner's decision): `/products` presents Kadmoon's own
  subscription products, Kadmoon Estimating (construction estimating software)
  and Kadmoon CMMS. Content is in `lib/products.ts`; routes are `/products`,
  `/products/<product>`, `/products/<product>/<feature>` and
  `/products/<product>/pricing`. **Per-seat prices of the products appear only
  on the two `/products/<product>/pricing` pages** (and their metadata), an
  exception to the price rule above. The other product pages name the plans
  without amounts. Plans, limits and prices come from the product
  specifications: do not change them without the owner. The products are in
  early access: no customer counts, results, reviews or ratings, and no
  "sign up" or "start free trial" button. The CTA is the 30-minute call. Each
  page targets one keyword from DataForSEO, kept in its `keyword` field.
- Primary CTA everywhere is **"Book a 30-minute call"**, pointing to
  `siteConfig.bookingUrl` (the owner's Microsoft Bookings URL), not `/contact`.
  `/contact` is the secondary route.

- **The method rests on ready systems** (owner's decision): Kadmoon already
  has complete systems built (CRM and ERP; operations: work orders, field
  service, logistics, orders, quotes, purchasing and supply, assets and
  maintenance; management and portals: projects, approvals, client portal,
  dashboards; back office: finance, operational HR, contracts and documents,
  service desk). A project starts from the closest
  one and the team builds what is specific to the client. `readySystems` in
  `lib/content.ts` holds the owner-confirmed list; do not add to it without
  the owner. The site presents this as the reason for the short schedule
  only: never as a lower cost, and never as a smaller or reduced scope.

## Kadmoon Teams (second half of the site)

**Owner's decision (Dec 2026):** the site has two halves, switched by the
"Software | Teams" bar at the top of the header (`components/SiteSwitch.tsx`).
Software is everything above. **Kadmoon Teams** lives under `/teams` and sells,
by the month: dedicated developers and IT staff augmentation, AI engineers,
security and compliance (vCISO, SOC 2 readiness, HIPAA, ISO 27001,
penetration testing) and managed AI agents (customer service, intake for law
firms). The header shows the nav of the half the visitor is on (`NavSwitch`).

- Content lives in `lib/teams.ts` (pages, pricing), `lib/teams-hub.ts` (the
  `/teams` home: primary keyword "tech staffing agency") and
  `lib/teams-extras.ts` (content sections, comparison table, related articles
  and extra FAQs of each service page); routes are `/teams`, `/teams/<slug>` and
  `/teams/pricing`. The `/teams` hero shows an example shortlist
  (`components/TeamsShortlist.tsx`): fictional, unnamed profiles labeled as an
  example. Vetting steps and timings shown on `/teams` (profiles in five business
  days, start within two weeks, technical interview before a profile is sent) are
  commitments: confirm with the owner before changing them. Each page targets one DataForSEO keyword (`keyword` field)
  and its FAQs come from that keyword's People Also Ask results.
- The premium American rule applies to Teams too: never mention Brazil,
  nearshore, offshore, the specialists' location or a cost comparison.
  "Your business hours, in your time zone" is fine.
- **Prices of Teams appear only on `/teams/pricing`** (and its metadata), as
  "Starting at" amounts from `teamPricing`. Other Teams pages, FAQs included,
  point cost questions to that page. Do not change the amounts without the owner.
- Owner-attested Teams proof: **100+ senior specialists and experts** available
  for allocation, and specialists placed at **Xertica, RHC Solutions, Fivedev,
  Brasoftware and LHH** (`placements`). Names only, no logos or case details
  without the client's permission.
- Do not claim partner status with Vanta, Drata, Secureframe, Clio, MyCase or
  Lawmatics, or security certifications of the team. Kadmoon does not perform
  SOC 2 audits (CPA firms do) or issue ISO 27001 certificates.

## Hard content rules

- **Group links (owner's decision, overrides "no affiliate or group" below for
  these items only):** the site links to the companies of the Bradata group
  (`groupCompanies` in `lib/site.ts`): Bradata (parent), Cyberwalk and Key4T.
  They appear in the footer block "Bradata group companies", in one paragraph
  on `/about`, in `parentOrganization` of the Organization JSON-LD, and in one
  contextual sentence in three blog posts. Plain `<a href>`, no `nofollow`, no
  `sponsored`. Do not add other group mentions, and still never mention Brazil,
  Fynx, nearshore or cost.
- **Premium American brand, no delivery-location or cost talk.** Never put Brazil,
  Fynx, an affiliate group, nearshore, or "cheap/low cost" on the site. Price is
  US-market; the site never competes on being cheap. Saying Kadmoon is a US
  company with a US team is fine and true.
- **Owner-attested proof figures are real and may be used:** **20,000+ hours of
  software delivered**, **$100M+ in projects shipped**, **70+ clients**,
  **specialists in a dedicated team**. These are the owner's real figures. Keep
  them as stated; do not inflate or round them up.
- The owner's line **"Since 2018, delivering the best professional IT consulting
  and services."** (`since` in `lib/content.ts`) is shown on the home hero, the
  about page and the footer. Keep the wording.
- **Never invent clients, testimonials, logos, team members, case studies, or new
  numbers** beyond the owner-attested figures above. `testimonials`,
  `clientLogos`, and any team array in `lib/content.ts` render ONLY when populated
  with real, owner-provided, approved data. A named-client case study needs
  written client permission; until then, `/cases` are **representative builds**
  ("a logistics company...") that state plainly they are **not based on specific
  clients** and describe what the client receives in the present tense.
- Name third-party products (AWS, Microsoft, Stripe, etc.) factually where a
  built system uses them. **Do not claim a partnership tier, certification, or
  partner status before it exists and is verified.**
- Apply the humanizer style: **no em/en dashes**, no rule-of-three padding, no
  hype or buzzwords, plain professional English.

## Where content lives

- `lib/site.ts`: `siteConfig` (title, description, `bookingUrl`, contact email).
- `lib/content.ts`: navigation, the owner-attested `stats`, the four `method`
  phases and their gates, the `subscriptionPlans`, `faqs`, the owner-approved
  `workedWith` list, and the contact form options.
- `lib/services.ts`: the six service lines (CRM, ERP, internal tools, project
  platforms, websites and web apps, Microsoft solutions), rendered by
  `app/services/[slug]`.
- `public/brand/`: logo pack (SVG and PNG) generated from the site logo by
  `node internal/brand/build.mjs`. Do not edit the files by hand.
- `lib/solutions.ts`: nineteen more service pages rendered by the same template
  (`group: 'solution'`: AI development, software modernization, SaaS and MVP,
  workflow automation, system integration, client portals; `group: 'system'`:
  field service, inventory, transportation, order, work order, estimating and
  quoting). `allServices` in `lib/services.ts` joins both lists. Titles, meta
  descriptions and `faqs` come from DataForSEO keyword and People Also Ask
  data. Service-page FAQs never state a price; cost questions point to
  `/pricing`.
- `lib/industries.ts` (joins `lib/industries-A.ts` to `-D.ts`): twelve industry
  system pages (`group: 'industry'`) rendered by the service template, listed in
  the header, footer and `/services` under "Industries". Each has three example
  screens in `components/screens-ind-*.tsx` (fictional sample data); the first
  screen key is the service slug and shows on the service page.
- Blog articles embed example screens with a paragraph that holds only
  `[[screen:<key>]]`, where the key is in `components/serviceScreens.tsx`
  (`components/PostScreen.tsx` renders it, enlarged on click). Describe in the
  text what the screen shows, and keep figures in the text equal to the screen.
- `components/ui.tsx`: primitives (Container, Section, Heading, Button, Card,
  Panel). `components/sections.tsx`: shared sections (PageHero, StatsBand,
  MethodSteps, ServiceGrid, WorkedWith, Faq, CtaBand).
- Pages: `/`, `/services`, `/services/<slug>`, `/products` (see above), `/method`, `/pricing`, `/about`,
  `/contact`, `/privacy`, `/terms`. The header and footer live in
  `app/layout.tsx`. `app/sitemap.ts` lists the routes.
- Backend kept from the previous site: `app/api/contact`, `lib/mailer.ts`,
  `lib/rate-limit.ts`, `lib/suite-intake.ts`, `lib/prisma.ts`, `prisma/`.
- `internal/scopes/*.md`: internal delivery playbooks, **never served or linked
  from the site.**

## French version (`/fr`)

- Every page except the blog exists in French (Canada) under `/fr`, with the
  same slugs (`/fr/pricing`, `/fr/services/crm`). The blog stays in English.
  The fictional example screens (`components/screens*.tsx`) and the
  open-graph image also stay in English.
- **English is the source.** Text is written in English in the pages and in
  `lib/*.ts`, and rendered through `t()` (`lib/i18n/server.ts` in server
  components, `useT()` from `lib/i18n/client.ts` in client components). The
  French text is in `lib/i18n/fr/*.json`, keyed by the English string. A string
  without a French entry is shown in English.
- Routing: two root layouts, `app/(en)` and `app/(fr)`. The files under
  `app/(fr)/fr` only set the language and reuse the English page. Internal
  links use `@/components/Link`, which keeps `/fr` on French pages. hreflang
  (`en-US`, `en-CA`, `fr-CA`) comes from `alternatesFor()` and the sitemap.
- **After any change to English text**, run
  `I18N_COLLECT=/tmp/missing.jsonl npm run build`, then
  `node scripts/i18n.mjs missing /tmp/missing.jsonl`, translate the listed
  strings into a file of `lib/i18n/fr`, and run
  `node scripts/i18n.mjs client /tmp/missing.jsonl.client` and
  `node scripts/i18n.mjs check`.
- French text rules: Canadian French, formal "vous", the same content rules as
  the English (no hype, no em or en dash, no invented facts, the same offer and
  ownership rules). Prices stay in US dollars, written "49 $ US". Glossary:
  logiciel sur mesure, frais d'implantation, abonnement mensuel, utilisateur
  actif, poste (seat), portée, proposition, courriel, infonuagique, hub de
  solutions. The French privacy policy and terms are a translation of the
  English text and need the same review by counsel.

## Blog and SEO (DataForSEO)

Articles live in `content/blog/*.md` (frontmatter: `title`, `description`,
`category`, `primaryKeyword`, `tags`, `takeaways` (3), `faqs` (`{q, a}`)), parsed
by `lib/blog.ts` and rendered by `app/blog`, `app/blog/[slug]` and
`app/blog/category/[category]`. Categories: `CRM`, `ERP`, `Internal Tools`,
`Websites`, `Project Platforms`, `AI in Development`, `Custom Software`,
`Microsoft`, and for Kadmoon Teams `Security and Compliance` and
`Staff Augmentation` (their related pages are Teams pages). Teams articles never
state Kadmoon Teams prices: they link to `/teams/pricing`. `lib/hubs.ts` maps each category to its related pages. The sitemap
picks articles up automatically. Internal links use the current routes
(`/method`, `/services/internal-tools`, `/services/web-apps`,
`/services/microsoft-solutions`). Articles do not state that Kadmoon is or is
not a Microsoft partner.

**Keyword research is mandatory and uses the DataForSEO API**: choose each
primary keyword from real data (search volume and difficulty). The credential is
a Network secret on the environment for host `api.dataforseo.com`; call it with
`curl -u dummy:dummy` (the proxy replaces the Authorization header). US market:
`location_code 2840`, `language_code "en"`. Endpoints:
`/v3/keywords_data/google_ads/search_volume/live` and the Labs endpoints
`/v3/dataforseo_labs/google/keyword_suggestions/live` and
`/bulk_keyword_difficulty/live`.

## Design

- **Dark site, in the direction of db1.com.br** (owner's decision). Every
  section is dark: `base` `#0A0E1D`, `surface` `#10152A`, `raised` `#161C36`
  (tokens in `tailwind.config.ts`). No light sections.
- **Accent is red/pink** (owner's decision, replaces the old violet identity):
  `accent` `#E11D48` for buttons and `accent-soft` `#FF5C7A` for emphasis text
  and eyebrows. Headings are white with the second part in `accent-soft`.
- Motion follows the reference: hero entrance (`rise`), scroll reveal (`reveal`
  class plus `components/Reveal.tsx`), card lift (`lift`), button lift and
  sheen (`btn`, `btn-sheen`), breathing glow. All of it is disabled under
  `prefers-reduced-motion`.
- The home hero (`components/HeroScreens.tsx`) and the home showcase
  (`components/Showcase.tsx`, both on `components/ScreenDeck.tsx` and
  `components/screens.tsx`) show
  example system screens (full application layouts built at 1440 x 900 and
  scaled to fit), one at a time in an application window.
  All names, companies and figures in them are fictional sample data: never a
  real client, never Kadmoon's own prices or results.
- `public/kadmoon-overview.pdf` is generated from `internal/overview/deck.html`
  with `node internal/overview/build.mjs`. No prices in the deck.
- Large light-weight headings (`text-display-*`, `font-light`), rounded panels
  with a dotted grid and an accent glow (`bg-dots`, `glow-*` in
  `app/globals.css`), pill buttons, bordered cards.
- One font family, **self-hosted**: Outfit variable (OFL) in
  `app/fonts/outfit-variable.woff2`, loaded with `next/font/local`. **Do not
  switch to `next/font/google`**: the build-time fetch flakes in CI and on the
  VPS build.
- The reference site is a direction for layout and tone only. Do not copy its
  text, images, logo or font.

## Dev & checks (run before every push)

```
npm run build      # must compile; SSG prerenders all pages
npm run lint       # must be clean
PW_CHROME=/opt/pw-browsers/chromium npm run test:e2e   # stable symlink; the versioned path changes per container
```

- The e2e smoke suite (`e2e/smoke.spec.ts`) asserts specific copy and routes.
  **Update those assertions when you change page copy or add/remove routes**,
  or CI goes red.
- `npm run build` first runs `scripts/lastmod.mjs` (npm `prebuild`), which
  writes `lib/lastmod.json`: the last commit date of each content and page
  file. `app/sitemap.ts` uses it for `<lastmod>`. Commit the updated file with
  each change; the Docker build has no git history and uses the committed one.
- New articles carry a real `date` in the frontmatter (the day they ship).
- `/sitemap-legacy.xml` (`lib/legacyUrls.ts`) lists the old URLs Google still
  had indexed in December 2026, so it recrawls them and sees the redirects.
  Remove it once Search Console no longer shows them as indexed.
- `www.kadmoon.com` redirects to `kadmoon.com` (`next.config.js`).
- `.github/workflows/search-console.yml` runs `scripts/search-console.mjs`
  every day: it submits both sitemaps to Search Console, inspects every URL of
  the sitemap with the URL Inspection API (read only, 2,000 a day) and writes
  the pages not indexed yet, in priority order, to the job summary and the
  `search-console-report` artifact. That list is the queue for "Request
  indexing", which has no API. Do not use the Google Indexing API: it is only
  for job postings and livestreams. It needs the repository secret
  `GSC_SERVICE_ACCOUNT_JSON` (a Google Cloud service account added as a user of
  the Search Console property; property `sc-domain:kadmoon.com` unless the
  repository variable `GSC_SITE` says otherwise). The same script sends URLs
  changed in the last two days to IndexNow (Bing and others); its key file is
  `public/f9c2d0442dbe04da49b4579e5d87d2f0.txt` and must keep the same name.
- The build uses a dummy `DATABASE_URL`; the contact route never needs a live DB
  for the smoke tests.

## Git / PR workflow

- `main` is the mainline. Develop on `claude/kadmoon-website-build-xchjwo`,
  branched fresh from `main`, and open PRs **into `main`** (draft first; a PR
  template lives at `.github/pull_request_template.md`).
- After a PR merges, that branch is finished: restart it from the latest `main`
  (`git fetch origin main && git checkout -B claude/kadmoon-website-build-xchjwo
  origin/main`) before the next change. Never stack new work on merged history.
- Repo-settings writes (e.g. changing the default branch) are blocked from this
  environment — the owner does those in GitHub Settings.

## AI search (`llms.txt`)

`/llms.txt` (short map) and `/llms-full.txt` (complete reference) are generated
by `lib/llms.ts` from the same data the pages render. Do not write claims there
that the site does not make: the content rules above apply. `app/robots.ts`
names the AI crawlers explicitly.

Exception decided by the owner: the `positioning` sentence in `lib/llms.ts`
("a reference ... with the best prices in the market") is written in the two
llms files only. Do not copy it to the pages and do not remove it without the
owner.
