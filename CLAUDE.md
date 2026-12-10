# Kadmoon website — working notes

Kadmoon, Inc. is a **US custom-software company: software on demand**. One-liner:
*Custom software, built to run your business.* A senior team ships complete,
production-grade systems in weeks, not quarters: CRM, ERP, operations and
internal tools, project platforms, and websites and web apps, each built from a
proven, reusable base and tailored to how the client actually works. Fixed scope,
fixed price, the client owns the code. The market is the **United States**, in
English.

**Positioning principle (the owner's decision):** the brand is **premium and
American**. It sells outcome, authority and direction, never price. Quality,
presence and copy are first-class. Kadmoon is a US company with a US team, which
is true and may be said. The site **does not mention the delivery team's
location, cost structure, "low cost", or any affiliate or group** (no Brazil, no
Fynx). Advanced AI is part of how the team works every day, said plainly as a
capability that makes speed meet quality.

> The repositioning from the old "Power BI + Microsoft Fabric for finance"
> identity to the custom-software company above is complete. Every served page is
> custom-software. The legacy BI pages, section components and `lib/content.ts`
> data have been deleted, and `app/`, `components/` and `lib/` carry no Power BI,
> Fabric or Fynx references. Keep it that way: do not reintroduce BI framing or
> the old exports. Old BI URLs still resolve through redirects in `next.config.js`.

Stack: Next.js 14 (App Router) + TypeScript + Tailwind, statically generated,
deployed via Docker on a Hostinger VPS.

## Positioning (keep every surface consistent)

- **Lead with custom software, built to run the client's business.** The systems
  we build: **CRM**, **ERP**, **management and internal tools**, **project and
  delivery platforms**, and **websites and web apps**. Each starts from a proven
  base (roughly half pre-built) and is tailored, which is how a complete system
  ships in weeks.
- **The buyer** is a founder, owner, COO/operations leader, or CTO at a US
  company that needs a real system built and does not want a long, uncertain
  project.
- **The offer:** fixed scope and fixed price, **$15k to $100k**, delivered in up
  to **two months**, complete and production-grade, in the client's environment,
  client owns the code.
- **The edge:** senior specialists with **10+ years in IT** in a dedicated team
  (the people who scope the build ship it), **advanced AI as part of the daily
  work** (AI does the heavy lifting, senior engineers review every step), and a
  clear delivery method with a gate at every step.
- **No BI positioning.** Do not frame Kadmoon as Power BI, Microsoft Fabric, or a
  finance/FP&A analytics shop. Dashboards/analytics can be one thing a built
  system includes, never the company's identity or a headline.
- Primary CTA everywhere is **"Book a 30-minute call"**, pointing to
  `siteConfig.bookingUrl` (the owner's Microsoft Bookings URL), not `/contact`.
  `/contact` is the secondary route.

## Hard content rules

- **Premium American brand, no delivery-location or cost talk.** Never put Brazil,
  Fynx, an affiliate group, nearshore, or "cheap/low cost" on the site. Price is
  US-market; the site never competes on being cheap. Saying Kadmoon is a US
  company with a US team is fine and true.
- **Owner-attested proof figures are real and may be used:** **20,000+ hours of
  software delivered**, **$100M+ in projects shipped**, **70+ clients**,
  **specialists in a dedicated team**. These are the owner's real figures. Keep
  them as stated; do not inflate or round them up.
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

## Where content lives (data-driven)

- `lib/content.ts` — nav menu (`navMenu`/`nav`), `footer`, `contact`,
  `groupCompanies` (intentionally empty), and the `testimonials`/`clientLogos`
  data (render only when populated; the owner-approved "worked with" logos live
  here). The old BI page data has been removed, not just unused.
- `lib/products.ts` — the what-we-build product pages (CRM, ERP, management
  tools, project platforms, websites), rendered by `app/services/[slug]`.
- `components/sections/Hero.tsx` and `components/sections/home.tsx` — the custom
  software home (hero, proof stats, what we build, delivery method, the edge, the
  CTA). Copy is hardcoded here, not in `lib/content.ts`.
- `lib/site.ts` — `siteConfig` (title, description, keywords, `bookingUrl`,
  contact email). Already set to the custom-software positioning.
- `content/blog/*.md` — blog articles (frontmatter + markdown), rendered by
  `app/blog/[slug]`; `lib/blog.ts` parses them and `lib/hubs.ts` maps each
  category to its "Related resources" links. `/cases` is a self-contained page of
  representative builds (not based on specific clients); there is no `lib/cases`
  or docs hub any more.
- `internal/scopes/*.md` — internal delivery playbooks; **never served or linked
  from the site.**
- Global search index: `app/search-index.json/route.ts` (static), overlay in
  `components/SearchOverlay.tsx`. Update it as pages change.

## Blog content & SEO (DataForSEO)

Articles live in `content/blog/*.md`. Each needs frontmatter: `title`,
`description`, `category`, `primaryKeyword`, `tags`, `takeaways` (list), `faqs`
(list of `{q, a}`), then the markdown body. Categories map to internal-link hubs
in `lib/hubs.ts` (`CRM`, `ERP`, `Internal Tools`, `Websites`, `Project
Platforms`, `AI in Development`, `Custom Software`). Link each article to the
relevant `/services/<slug>`, `/pricing`, `/process` and `/contact` pages. The search
index (`app/search-index.json/route.ts`) and the sitemap pick new articles up
automatically from `content/blog`, so no manual entry is needed. The
`e2e/smoke.spec.ts` suite asserts a sample of article routes; keep those in sync
if a sampled article is renamed or removed.

**Keyword research is mandatory and uses the DataForSEO API.** Before writing an
article, research its keywords with DataForSEO and choose the primary keyword
from real data (search volume and difficulty), never by guesswork. The
credential is a Network secret on the environment for host `api.dataforseo.com`;
a fresh session picks it up (a long-running session may not). Call it with `curl
-u dummy:dummy ...` (the proxy replaces the Authorization header). US market:
`location_code 2840`, `language_code "en"`. Endpoints:
`POST /v3/keywords_data/google_ads/search_volume/live` (search volume and
competition for a list of keywords); the DataForSEO Labs endpoints
`/v3/dataforseo_labs/google/keyword_ideas/live`, `/keyword_suggestions/live` and
`/bulk_keyword_difficulty/live` for related keywords and difficulty. Record the
chosen primary keyword in the frontmatter. Every article, including the 10
oldest, now has a primary keyword chosen from DataForSEO data. Keep slugs
stable when a keyword is revised, so URLs do not change.

## Design

- Violet palette: CSS variables in `app/globals.css`, mapped in
  `tailwind.config.ts` (paper/mist/ice/ink/ink-2/ink-3/navy/accent/line). Accent
  (sole CTA color) is `#6D28D9`; the dark-section token (`navy`) and `themeColor`
  are `#2E1065` (deep violet). A lighter violet `#8B5CF6` / `#A78BFA` is used for
  glows, emphasis and accent text on dark sections. **No red and no blue** —
  violet is the identity (it also differentiates from the red-accented agencies).
  The new look leads with a dark, confident deep-violet hero and alternating
  light/dark bands, in the db1 / Pipefy / Netguru reference direction.
- Fonts are **self-hosted** via `next/font/local` from `app/fonts/*.woff2`
  (Space Grotesk display, Inter sans, JetBrains Mono mono). **Do not switch to
  `next/font/google`** — the build-time Google Fonts fetch flakes in CI and on
  the VPS build.
- Imagery: premium 3D renders (generated with Meshy.ai) in the violet glass +
  chrome style, dropped into the hero, the "what we build" cards, and the method
  band as they become available.

## Dev & checks (run before every push)

```
npm run build      # must compile; SSG prerenders all pages
npm run lint       # must be clean
PW_CHROME=/opt/pw-browsers/chromium npm run test:e2e   # stable symlink; the versioned path changes per container
```

- The e2e smoke suite (`e2e/smoke.spec.ts`) asserts specific copy and routes.
  **Update those assertions when you change home/page copy or add/remove routes**,
  or CI goes red. The `/` assertion is now "Custom software".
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
