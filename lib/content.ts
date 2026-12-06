/**
 * All landing-page copy for Kadmoon, Inc.
 *
 * Kadmoon is a US consultancy that builds Power BI and Microsoft Fabric for
 * finance and operations teams: dashboards and governed semantic models, Power
 * BI migration, and the Fabric & Azure data engineering underneath, all
 * delivered in the client's own Microsoft tenant. The market is the United
 * States, in English. Prices are published (see the `pricing` export). The
 * delivery team is based in Brazil and works US business hours, through our
 * affiliate Fynx; state that honestly and never say "US-based team". Do NOT
 * invent client names, team members, or metrics. See CLAUDE.md for the full
 * positioning and content rules.
 */

import { siteConfig } from './site';

export type NavLink = { label: string; href: string; desc?: string };
export type NavGroup = { title: string; items: NavLink[] };
export type NavFeatured = {
  eyebrow: string;
  title: string;
  body: string;
  href: string;
  cta: string;
};
export type NavItem =
  | { label: string; href: string }
  | { label: string; panel: { groups: NavGroup[]; featured?: NavFeatured } };

// Mega-menu navigation (full-width panels on desktop, accordion on mobile).
// Every href points to a page that exists, so the menu never dead-ends.
export const navMenu: NavItem[] = [
  {
    label: 'Services',
    panel: {
      groups: [
        {
          title: 'Power BI',
          items: [
            { label: 'Dashboards & reports', href: '/services/power-bi', desc: 'Built on a governed model' },
            { label: 'Semantic models & governance', href: '/services/power-bi', desc: 'One definition per metric, RLS' },
            { label: 'Power BI migration', href: '/services/power-bi', desc: 'Legacy BI and spreadsheets to Power BI' },
            { label: 'Embedded analytics', href: '/services/power-bi', desc: 'Power BI inside your own apps' },
          ],
        },
        {
          title: 'Microsoft Fabric',
          items: [
            { label: 'Data engineering on Fabric', href: '/services/microsoft-fabric', desc: 'Lakehouse, pipelines, the governed model' },
            { label: 'Power BI for finance', href: '/power-bi-for-finance', desc: 'Close, budget vs actual, margin, cash' },
            { label: 'All services', href: '/services', desc: 'How we scope and deliver' },
          ],
        },
      ],
      featured: {
        eyebrow: 'Start here',
        title: 'A Power BI assessment',
        body: 'A short, fixed-scope engagement that delivers first dashboards in about two weeks, with a clear next step and a quote.',
        href: siteConfig.bookingUrl,
        cta: 'Book a 30-minute call',
      },
    },
  },
  { label: 'Pricing', href: '/pricing' },
  { label: 'For Finance', href: '/power-bi-for-finance' },
  { label: 'Cases', href: '/cases' },
  {
    label: 'Docs',
    panel: {
      groups: [
        {
          title: 'Get started',
          items: [
            { label: 'Overview', href: '/docs', desc: 'What the docs cover' },
            { label: 'Methodology', href: '/docs/methodology', desc: 'How we scope and deliver' },
            { label: 'Engagement models', href: '/docs/engagement-models', desc: 'Project, squad, or managed' },
          ],
        },
        {
          title: 'Reference',
          items: [
            { label: 'Data integration', href: '/docs/data-integration', desc: 'SQL Server, Dynamics, SAP, APIs' },
            { label: 'Security & your tenant', href: '/docs/security', desc: 'Where data lives and who can see it' },
            { label: 'Metric library', href: '/docs/kpi-library', desc: 'The measures we model in Power BI' },
            { label: 'Glossary', href: '/docs/glossary', desc: 'Power BI and data terms' },
          ],
        },
      ],
      featured: {
        eyebrow: 'Documentation',
        title: 'How we work, in the open',
        body: 'Our methodology, data integration, security model, and the measures we build, documented.',
        href: '/docs',
        cta: 'Open the docs',
      },
    },
  },
  {
    label: 'Company',
    panel: {
      groups: [
        {
          title: 'Company',
          items: [
            { label: 'About', href: '/about', desc: 'A US Microsoft data team' },
            { label: 'Process', href: '/process', desc: 'Four phases, value from week two' },
          ],
        },
        {
          title: 'Resources',
          items: [
            { label: 'Blog', href: '/blog', desc: 'Notes on Power BI and the data stack' },
            { label: 'Contact', href: '/contact', desc: 'Book a 30-minute call' },
          ],
        },
      ],
    },
  },
];

export const nav = {
  wordmark: 'Kadmoon',
  suffix: 'Business Intelligence',
  menu: navMenu,
  // No "Client sign-in" for now: there is no platform at launch, so the top bar
  // carries only the primary CTA. Existing clients use /contact.
  cta: { label: 'Book a 30-minute call', href: siteConfig.bookingUrl },
};

export const hero = {
  eyebrow: 'For CFOs and controllers at $20M to $300M companies',
  // The accent phrase is rendered in the accent color inside the H1.
  headlineBefore: '',
  headlineAccent: 'Power BI',
  headlineAfter: ' for the office of the CFO',
  subhead:
    'Board pack, budget vs actual, and the month-end close in Power BI, for finance teams on NetSuite, Business Central, or Sage Intacct. Fixed scope, fixed price, in your own Microsoft tenant, delivered in weeks.',
  // Honest delivery model, in the first screen.
  deliveryLine: 'US company · Senior team in Brazil · Your business hours',
  flagship: 'Board pack · Budget vs actual · Cash & working capital · Month-end close',
  ctas: [
    { label: 'Book a 30-minute call', href: siteConfig.bookingUrl, primary: true },
    { label: 'See pricing', href: '/pricing', primary: false },
  ],
  // What ships with a Kadmoon Power BI engagement.
  panelLabel: 'What you get',
  deliverables: [
    'A governed semantic model, one definition per metric',
    'Power BI dashboards your leaders open daily',
    'Data from your ERP, spreadsheets, and the systems you run',
    'Everything built in your own Microsoft tenant',
    'A senior team working US business hours, and a full handover',
  ],
  panelFooter: 'Built in your tenant. You own the model and the data.',
};

// The track record of the team and group behind Kadmoon, stated plainly. These
// are the group's numbers (the StatsBand frames them as such), not claims about
// the new US entity on its own.
// Real track record of the group behind Kadmoon (through our affiliate Fynx).
// Owner-confirmed figures.
export const stats = [
  { value: '2,000+', label: 'Analytics solutions implemented', sub: 'On the Microsoft stack' },
  { value: '5,000+', label: 'Reports and dashboards built', sub: 'For finance and operations teams' },
  { value: '50+', label: 'Organizations served', sub: 'Across the group, through Fynx' },
];

// Companies in the group Kadmoon belongs to. Shown as a continuous marquee in
// the hero. Names scroll (no logo files yet); confirm exact names and add logos
// to public/logos when available.
export const groupCompanies = ['Bradata', 'Fynx', 'Kadmoon', 'Cyberwalk', 'Vigiles AI'];

export const capabilities = {
  eyebrow: 'What we deliver',
  title: 'The reports the office of the CFO opens daily.',
  sub: 'The board pack, budget vs actual, cash, and the close, built on one governed Power BI model fed from your ERP, with the Microsoft Fabric data engineering underneath.',
  items: [
    {
      title: 'The board pack',
      body: 'The monthly executive view: revenue, margin, EBITDA, cash, and the operating KPIs, on a governed model so every number means one thing and drills to the record behind it.',
    },
    {
      title: 'Budget vs actual & forecast',
      body: 'Budget, actual, and a rolling forecast by entity and department, with the variances that matter surfaced instead of buried in a spreadsheet.',
    },
    {
      title: 'Cash & working capital',
      body: 'Cash position, AR and AP aging, DSO and DPO, and the working-capital view finance checks before it commits to spend.',
    },
    {
      title: 'The month-end close',
      body: 'Close status, flux and variance analysis, and the reconciliations finance works each cycle, read the same way across every entity.',
    },
    {
      title: 'The governed model underneath',
      body: 'One definition per measure, row-level security, workspaces, and lineage, with legacy BI and hand-built spreadsheets consolidated into Power BI and reconciled.',
    },
    {
      title: 'The Fabric data platform',
      body: 'Lakehouse, pipelines, and the modeling layer Power BI sits on, built on Microsoft Fabric and Azure, with Copilot-ready measures over the same governed data.',
    },
  ],
};

export const why = {
  eyebrow: 'Why Kadmoon',
  title: 'We build only on the Microsoft stack.',
  sub: 'We build data and analytics only on Microsoft: Power BI, Microsoft Fabric, and Azure. That focus is why what we deliver fits how your business already works.',
  items: [
    {
      title: 'Microsoft is all we do',
      body: 'Power BI, Microsoft Fabric, and Azure, every day. We are not a generalist shop learning the stack on your budget.',
    },
    {
      title: 'A senior team, US business hours',
      body: 'The people who scope your model are the ones who build and support it. A senior team working US business hours, no rotating subcontractors, no handoff to a team that has never seen your data.',
    },
    {
      title: 'Governed models, not just charts',
      body: 'We build a semantic layer with one definition per measure and row-level security, so reporting holds up as more people and data come on.',
    },
    {
      title: 'We read your real systems',
      body: 'SQL Server, Dynamics 365, SAP, Oracle, NetSuite, Salesforce, Excel, SharePoint, and APIs, connected to one model instead of exported by hand.',
    },
    {
      title: 'You own it, in your tenant',
      body: 'Your data, your model, your reports, built in your own Microsoft tenant with documentation and a full handover. No lock-in and no dependency on us.',
    },
    {
      title: 'From dashboards to a data platform',
      body: 'Power BI is the lead, and we build the foundation under it: Microsoft Fabric lakehouse and pipelines, and Copilot-ready models over the same governed data.',
    },
  ],
};

export const howToChoose = {
  eyebrow: 'Buyer\'s guide',
  title: 'How to choose a Power BI partner.',
  sub: 'Six questions worth asking before you hire anyone to build the Power BI your business runs on, us or anyone else.',
  items: [
    {
      num: '01',
      title: 'Do they build governed models?',
      body: 'Ask whether they build a semantic model with defined measures, or just wire charts to tables. Without a model you end up with three versions of revenue in one meeting.',
      answer:
        'We build a governed semantic model so every measure means one thing across every report, with row-level security and lineage from day one.',
    },
    {
      num: '02',
      title: 'Who builds it',
      body: 'Ask whether the people are full-time employees or rotating freelancers. The model that runs your reporting needs people who still understand it a year later.',
      answer:
        'A senior in-house team working US business hours. The people who scope your model build it and support it. No pass-through to third parties.',
    },
    {
      num: '03',
      title: 'Is it only Power BI, or the data under it?',
      body: 'Ask whether they can take you past dashboards to the data engineering underneath. A charts-only shop leaves the rest of the problem on your desk.',
      answer:
        'Power BI is the lead, built on the whole Microsoft stack: Microsoft Fabric and Azure data engineering, and Copilot-ready models on the same governed data.',
    },
    {
      num: '04',
      title: 'Which systems they read',
      body: 'Confirm they can read your real sources: SQL Server, Dynamics, SAP, Salesforce, Excel, and your APIs. Analytics that cannot reach your data becomes another spreadsheet.',
      answer:
        'We read from the system of record wherever it runs, SQL Server, Dynamics 365, SAP, Oracle, NetSuite, Salesforce, Excel, SharePoint, and APIs, into one governed model.',
    },
    {
      num: '05',
      title: 'Ownership and your tenant',
      body: 'Confirm everything is built in your own Microsoft tenant. If the model and reports live somewhere you cannot reach, you are locked in to the vendor.',
      answer:
        'Everything is built in your own tenant: your data, your model, your reports. You own it, with documentation and a full handover. No lock-in.',
    },
    {
      num: '06',
      title: 'Governance and support',
      body: 'Ask how they handle row-level security, workspaces, lineage, and support after go-live. Ungoverned Power BI becomes a risk as it scales.',
      answer:
        'Governance is part of the build: row-level security, workspace structure, lineage, and access that follows your identity provider, with managed support after go-live.',
    },
  ],
};

// Power BI solution lines for the Services page: what we deliver. Each links to
// the cases index for now; deep links are restored as cases are rebuilt.
export const analyticsSolutions = [
  {
    title: 'Executive dashboards',
    body: 'One governed view of the business: revenue, margin, cash, and the operating KPIs your leaders check daily, each drillable to the record behind it.',
    href: '/power-bi-for-finance',
  },
  {
    title: 'Finance & operations analytics',
    body: 'The close, cash flow, budget versus actual, and the operating P&L, modeled once from your ERP so finance and operations read the same numbers.',
    href: '/power-bi-for-finance',
  },
  {
    title: 'Sales & revenue analytics',
    body: 'Pipeline, bookings, win rate, and net revenue retention from your CRM and billing, so go-to-market decisions run on one trusted model.',
    href: '/power-bi-for-finance',
  },
  {
    title: 'Semantic models & governance',
    body: 'A governed model with one definition per measure, row-level security, workspaces, and lineage, so reporting stays trustworthy as it scales.',
    href: '/power-bi-for-finance',
  },
  {
    title: 'Power BI migration',
    body: 'Legacy BI, hand-built spreadsheets, and tool sprawl consolidated into one governed Power BI model, with the old numbers reconciled so the business trusts the move.',
    href: '/power-bi-for-finance',
  },
  {
    title: 'Data engineering on Fabric',
    body: 'Lakehouse, pipelines, and the modeling layer Power BI sits on, built on Microsoft Fabric and Azure so refreshes are reliable and fast.',
    href: '/power-bi-for-finance',
  },
];

export const process = {
  eyebrow: 'How we work',
  title: 'Four phases, dashboards from week two.',
  steps: [
    {
      num: '01',
      title: 'Discovery',
      meta: 'Week 1-2',
      body: 'We start from the decisions your leaders need to make, then map the questions behind them, the source systems, and the owner of each number. Output: a diagnosis and an architecture plan.',
    },
    {
      num: '02',
      title: 'Foundation',
      meta: 'Week 3-4',
      body: 'We land your data in your tenant and build the semantic model that gives one definition per measure, fed from SQL Server, Dynamics, SAP, Excel, and the rest. Output: the data model and first dashboards.',
    },
    {
      num: '03',
      title: 'Build',
      meta: 'Ongoing cycles',
      body: 'We deliver in short cycles, validating each report with the area that uses it: finance, sales, operations, or leadership. Output: governed dashboards in production.',
    },
    {
      num: '04',
      title: 'Sustain',
      meta: 'Ongoing',
      body: 'We train your team, keep refreshes and governance current as your data and users grow, and evolve the reporting as the business changes. Output: analytics that keeps pace with your business.',
    },
  ],
};

export const work = {
  eyebrow: 'What we build',
  title: 'Power BI that runs the business.',
  sub: 'The dashboards and models we build, drawing on your ERP, spreadsheets, and the systems you already run.',
  cases: [
    {
      tag: 'Leadership',
      title: 'Executive revenue & margin',
      body: 'Revenue, gross margin, and cash in one governed view, each number drillable to the invoice or order behind it, refreshed daily instead of rebuilt monthly.',
    },
    {
      tag: 'Finance',
      title: 'Budget vs actual, modeled once',
      body: 'The close, budget versus actual, and the operating P&L from your ERP, so finance and operations stop arguing over whose number is right.',
    },
    {
      tag: 'Revenue',
      title: 'Pipeline and net retention',
      body: 'Pipeline, win rate, and net revenue retention from CRM and billing, so go-to-market runs on one trusted model instead of exported spreadsheets.',
    },
  ],
};

// Signature-practice highlight on the homepage: the governed semantic model.
// The panel is product UI with representative figures, not a real client.
export const migrationHighlight = {
  eyebrow: 'Our specialty',
  title: 'One governed model your whole team trusts',
  body: 'Most teams rebuild the same numbers by hand in rival spreadsheets, so every meeting opens with an argument over whose figure is right. We model each measure once in Power BI, fed from the systems you already run, so revenue, margin, and cash mean one thing everywhere.',
  points: [
    'One definition per measure, governed and documented',
    'Row-level security, so people see only their numbers',
    'Sourced from SQL Server, Dynamics, SAP, and Excel',
  ],
  ctas: [
    { label: 'Book a 30-minute call', href: siteConfig.bookingUrl, primary: true },
    { label: 'Talk to us', href: '#contact', primary: false },
  ],
  panel: {
    label: 'Revenue & margin',
    caption: 'this month',
    rows: [
      { label: 'Revenue', value: '$2,480,000', status: 'mapped' },
      { label: 'Cost of goods sold', value: '$1,512,000', status: 'mapped' },
      { label: 'Gross margin', value: '39.0%', status: 'mapped' },
      { label: 'Operating expenses', value: '$610,000', status: 'mapped' },
      { label: 'EBITDA', value: '$358,000', status: 'mapped' },
      { label: 'vs budget', value: '+2.1%', status: 'review' },
    ],
  },
};

// ---------------------------------------------------------------------------
// Case studies live in lib/cases/studies.ts (30+ analytics cases plus a few
// software builds). Re-exported here so existing imports keep working.
// ---------------------------------------------------------------------------
export type { CaseStudy, CaseMetric } from './cases/studies';
export { caseStudies } from './cases/studies';

export const industries = {
  eyebrow: 'Who we serve',
  title: 'Power BI for the teams that run on data.',
  sub: 'Every team measures itself differently. We build the governed model and the dashboards tuned to how each one operates.',
  items: [
    {
      name: 'Finance & operations',
      flagship: true,
      body: 'The close, cash flow, budget versus actual, and the operating P&L, modeled once from your ERP so every leader reads the same numbers.',
      count: 'Finance',
    },
    {
      name: 'Retail & e-commerce',
      body: 'Sales, margin, and inventory across channels and stores, with basket, cohort, and sell-through measured on one model.',
      count: 'Retail',
    },
    {
      name: 'Healthcare',
      body: 'Access, utilization, length of stay, and cost of care, with row-level security so each team sees only what it should.',
      count: 'Care',
    },
    {
      name: 'Manufacturing',
      body: 'Throughput, yield, OEE, and product P&L across lines and sites, fed from the ERP and the systems on the floor.',
      count: 'Operations',
    },
    {
      name: 'Professional services',
      body: 'Utilization, realization, and project margin from your PSA and finance systems, so staffing and pricing run on evidence.',
      count: 'Services',
    },
    {
      name: 'SaaS & technology',
      body: 'ARR, net revenue retention, pipeline, and product usage from CRM, billing, and the product, modeled in one place.',
      count: 'SaaS',
    },
    {
      name: 'Nonprofit & education',
      body: 'Programs, grants, enrollment, and outcomes, with the reporting funders and boards expect built on governed data.',
      count: 'Programs',
    },
  ],
};

// FAQ answers written for this build in a plain, specific voice.
export const faq = {
  eyebrow: 'FAQ',
  title: 'Questions a serious buyer asks.',
  items: [
    {
      q: 'Where is your team?',
      a: 'Kadmoon, Inc. is a US company. Our delivery team is based in Brazil and works US business hours. It is the same team that has built Power BI for six years through our affiliate Fynx. Sao Paulo is one to two hours ahead of US Eastern Time, so your business day is covered.',
    },
    {
      q: 'Do we need to be on Microsoft?',
      a: 'Power BI runs in a Microsoft 365 or Azure tenant. If you do not have one, we set it up in your company name. The data can come from any source: ERP, CRM, SQL databases, Excel files, and APIs.',
    },
    {
      q: 'Which systems do you connect?',
      a: 'QuickBooks, NetSuite, Dynamics 365 Business Central, Sage Intacct, Salesforce, HubSpot, SQL Server, Excel, and SharePoint, among others. We read from the system of record wherever it runs and model it once.',
    },
    {
      q: 'How does a project start?',
      a: 'With the Power BI Assessment: two weeks, $5,000 fixed. You get the first dashboards on your own data, a delivery plan, and a fixed quote for the full build. You leave with working reports, not a slide deck.',
    },
    {
      q: 'Who owns the work?',
      a: 'You do. Everything lives in your own Microsoft tenant: the semantic model, the reports, and the data, with documentation and a full handover. There are no licenses or lock-in from us.',
    },
    {
      q: 'Who pays for Power BI licenses?',
      a: 'You pay Microsoft directly. We size the licensing with you during the assessment, so there are no surprises.',
    },
    {
      q: 'Can we start with one area?',
      a: 'Yes. Most clients start with finance and operations and expand from there once the first dashboards are trusted.',
    },
  ],
};

export const contact = {
  eyebrow: 'Book a 30-minute call',
  title: 'Tell us what you need to see. Get a quote.',
  sub: 'Share how your team works and where the reporting hurts today. Within one business day you get a response with a clear path forward and a quote, no obligation.',
  needOptions: [
    'Power BI dashboards & reports',
    'Finance & operations analytics',
    'Semantic model & governance',
    'Power BI migration',
    'Data engineering (Microsoft Fabric)',
    'Managed Power BI',
    'Other',
  ],
  sizeOptions: [
    '1-50 employees',
    '51-200 employees',
    '201-1,000 employees',
    '1,000+ employees',
  ],
};

export const footer = {
  tagline:
    'A US consultancy that builds Power BI and Microsoft Fabric for finance and operations teams. We turn the data in your ERP and spreadsheets into decisions, on the Microsoft stack and in your own tenant.',
  columns: [
    {
      heading: 'Company',
      links: [
        { label: 'Services', href: '/services' },
        { label: 'Pricing', href: '/pricing' },
        { label: 'For Finance', href: '/power-bi-for-finance' },
        { label: 'Cases', href: '/cases' },
        { label: 'Docs', href: '/docs' },
        { label: 'Blog', href: '/blog' },
        { label: 'About', href: '/about' },
        { label: 'Contact', href: '/contact' },
      ],
    },
    {
      heading: 'Services',
      links: [
        { label: 'Power BI', href: '/services/power-bi' },
        { label: 'Microsoft Fabric', href: '/services/microsoft-fabric' },
        { label: 'Power BI for finance', href: '/power-bi-for-finance' },
        { label: 'Methodology', href: '/docs/methodology' },
        { label: 'All services', href: '/services' },
      ],
    },
    {
      heading: 'Get started',
      links: [
        { label: 'Pricing', href: '/pricing' },
        { label: 'Power BI for finance', href: '/power-bi-for-finance' },
        { label: 'About', href: '/about' },
        { label: 'Start a project', href: '/contact' },
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// Additional homepage sections (richer detail)
// ---------------------------------------------------------------------------

export const techStack = {
  eyebrow: 'The stack',
  title: 'The Microsoft stack we build on.',
  sub: 'We build on the Microsoft data platform end to end and tie into the systems around it, so numbers come from the source instead of a re-keyed export.',
  groups: [
    { label: 'Power BI', items: ['Dashboards & reports', 'Semantic models', 'Row-level security', 'Embedded'] },
    { label: 'Microsoft Fabric', items: ['Lakehouse', 'Data pipelines', 'Azure Data Factory', 'Dataflows'] },
    { label: 'Governance', items: ['One definition per measure', 'Workspaces & lineage', 'Scheduled refresh', 'Copilot-ready models'] },
    { label: 'Sources', items: ['QuickBooks & NetSuite', 'Dynamics 365 & Sage', 'SQL Server', 'Salesforce & Excel'] },
  ],
  // Flattened for the marquee.
  marquee: [
    'Power BI', 'Semantic models', 'Row-level security', 'Embedded analytics', 'Microsoft Fabric', 'Lakehouse',
    'Data pipelines', 'Azure', 'Scheduled refresh', 'QuickBooks', 'NetSuite', 'Dynamics 365',
    'Sage Intacct', 'Salesforce', 'SQL Server', 'Copilot-ready models',
  ],
};

export const engagement = {
  eyebrow: 'How we engage',
  title: 'Two ways to work with us.',
  sub: 'Start with a fixed-scope Power BI assessment, then run by project or on Managed Power BI, our monthly subscription. The same senior team working US business hours, built in your own tenant and yours to own.',
  models: [
    {
      name: 'By project',
      best: 'Best when the outcome is defined',
      body: 'A fixed-scope build with defined deliverables and milestone billing: the governed semantic model, the dashboards, any migration, and the governance around them. The Power BI assessment is the short first project that scopes the rest.',
      points: ['Fixed scope and timeline', 'Acceptance criteria per deliverable', 'Milestone billing'],
    },
    {
      name: 'Managed Power BI',
      best: 'Best for ongoing work',
      body: 'Our monthly subscription: a senior team that runs and evolves your Power BI every month. Refreshes watched and governance kept current, new reports and model changes as needs change, and a named point of contact. We run it month to month instead of handing off a one-time build.',
      points: ['A set monthly scope and a named contact', 'New reports and model changes as needs change', 'Managed refreshes, governance, and support'],
    },
  ],
};

export const comparison = {
  eyebrow: 'Power BI done right vs the alternatives',
  title: 'Why a governed Power BI build wins.',
  sub: 'A generalist BI shop or a pile of spreadsheets can draw a chart, but they leave the model ungoverned and let every team walk into the meeting with a different number.',
  columns: ['Kadmoon (Microsoft-native)', 'Generalist BI', 'Spreadsheets'],
  rows: [
    { label: 'One definition per measure', values: ['yes', 'partial', 'no'] },
    { label: 'Governed semantic model & row-level security', values: ['yes', 'partial', 'no'] },
    { label: 'Reads SQL Server, Dynamics, SAP, and APIs', values: ['yes', 'partial', 'no'] },
    { label: 'Microsoft Fabric on the same stack', values: ['yes', 'no', 'no'] },
    { label: 'Lives in your own Microsoft tenant', values: ['yes', 'partial', 'yes'] },
    { label: 'First dashboards in about two weeks', values: ['yes', 'partial', 'partial'] },
  ],
};

export const credibility = {
  eyebrow: 'Why Kadmoon',
  title: 'Power BI built by a senior Microsoft team.',
  lead: 'A senior team that works only on the Microsoft stack, on US business hours. We turn the data in your ERP, spreadsheets, and line-of-business systems into Power BI reports, delivered in your own tenant.',
  points: [
    { title: 'One definition per measure', body: 'Revenue, margin, and the KPIs your leaders watch mean one thing across every report.' },
    { title: 'Built in your tenant', body: 'Your data, your model, your reports. You own it, with no lock-in.' },
    { title: 'A senior team, US business hours', body: 'The team behind Kadmoon, through our affiliate Fynx, has shipped Power BI and Microsoft analytics for years. The people who scope your model build and support it.' },
  ],
  // Full statement, kept for reference and any schema use.
  text: 'Kadmoon, Inc. is a US consultancy that builds Power BI and Microsoft Fabric for finance and operations teams, run by a senior team working US business hours. We turn the data in your ERP, spreadsheets, and line-of-business systems into decisions, delivered on Power BI and Microsoft Fabric in your own tenant.',
};

// ---------------------------------------------------------------------------
// "Built on the Microsoft cloud" band. The analytics is delivered on the
// Microsoft data stack, inside the client's own tenant. We name the stack
// factually (we build on it); this is not a partnership or certification
// claim, and no Microsoft logos are used.
// ---------------------------------------------------------------------------

export const microsoftStack = {
  eyebrow: 'Built on the Microsoft cloud',
  title: 'Power BI in your own Microsoft tenant.',
  lead:
    'The analytics runs on the Microsoft data stack you may already pay for, inside your tenant, under your own security and access controls. Your data never leaves your environment, and the model, reports, and data are yours.',
  // The three Microsoft technologies the platform is delivered on. `mark` picks
  // a brand-neutral geometric glyph we draw ourselves (see MicrosoftStack.tsx).
  stack: [
    { mark: 'fabric', name: 'Microsoft Fabric', role: 'The unified data foundation your semantic model is built on.' },
    { mark: 'powerbi', name: 'Power BI', role: 'The governed reports and dashboards your team signs in to.' },
    { mark: 'azure', name: 'Azure', role: 'The cloud your tenant runs on, with your own controls.' },
  ],
  points: [
    { title: 'Your tenant, your data', body: 'Everything stays inside your Microsoft environment, isolated under your controls, not pooled in a vendor platform.' },
    { title: 'Security and governance', body: 'One governed model, lineage to source, and the security posture of your own tenant.' },
    { title: 'No lock-in', body: 'You own the model, the reports, and the data, so you keep operating with or without us.' },
  ],
  note: 'Delivered on the Microsoft stack. If you do not run Microsoft yet, we provision and manage a dedicated tenant for you.',
};

// ---------------------------------------------------------------------------
// Dedicated pages: Solutions and Industries (deep content)
// ---------------------------------------------------------------------------

export type ServicePage = {
  slug: string;
  title: string;
  seoTitle?: string;
  tagline: string;
  intro: string;
  includes: string[];
  outcomes: string[];
  faqs?: { q: string; a: string }[];
  blogCategory: string;
};

export const services: ServicePage[] = [
  {
    slug: 'power-bi',
    title: 'Power BI',
    seoTitle: 'Power BI Consulting for Finance & Operations | Kadmoon',
    tagline: 'Power BI consulting for finance and operations: the dashboards and reports your team opens every day.',
    intro:
      'Power BI is only as good as the model under it. We build the governed semantic model, connect it to the systems you already run, and design reports people actually use, with one definition per measure and security that holds as the audience grows.',
    includes: [
      'Governed semantic model with one definition per measure',
      'Dashboards and reports designed for the people who use them',
      'Row-level security, workspaces, and lineage',
      'Migration to Power BI from legacy BI, Excel, and spreadsheets',
      'Embedded Power BI inside your own apps and portals',
      'Scheduled refresh and performance tuning',
    ],
    outcomes: [
      'Reports your leaders open daily and trust',
      'One version of each number across every team',
      'Reporting that stays governed as it scales',
    ],
    faqs: [
      {
        q: 'What does a Power BI consultant do?',
        a: 'A Power BI consultant connects your source systems, builds the governed semantic model where each measure is defined once, and designs the dashboards and reports your team uses, with row-level security, workspaces, and lineage set up so the reporting stays trustworthy as the audience grows. The work is less about building charts and more about the model underneath them, which is what makes the numbers agree across every report.',
      },
      {
        q: 'How much does Power BI consulting cost?',
        a: 'We publish fixed prices rather than quoting by the hour. A Power BI assessment is $5,000 over two weeks, a dashboard build starts at $20,000 over four to six weeks, and the Managed Power BI subscription starts at $3,500 a month. The assessment is the usual starting point, because it produces working dashboards on your own data and a fixed quote for the full build before you commit. See the pricing page for what each tier includes.',
      },
      {
        q: 'How long does a Power BI project take?',
        a: 'A Power BI assessment runs about two weeks and ends with a first governed model and a working set of dashboards on your data. A full dashboard build is typically four to six weeks, depending on how many sources and report areas are in scope. The assessment is deliberately short and fixed so you see real results quickly and can size the larger project from evidence rather than a guess.',
      },
      {
        q: 'Do we own the Power BI reports and model?',
        a: 'Yes. Everything is built in your own Microsoft tenant, on data you already own, and the semantic model and reports are yours, documented so your team can maintain them. You are not renting access to a model that lives with us; the governed model and the dashboards stay in your environment whether or not you keep working with us.',
      },
      {
        q: 'Can you take over or fix an existing Power BI setup?',
        a: 'Yes. A common starting point is a Power BI estate that grew without governance: duplicate measures, reports that disagree, no row-level security, slow refreshes. The assessment reviews what you have, and the build consolidates it onto one governed model so the numbers agree and the setup is maintainable, rather than starting over from nothing.',
      },
    ],
    blogCategory: 'Power BI',
  },
  {
    slug: 'microsoft-fabric',
    title: 'Microsoft Fabric',
    seoTitle: 'Microsoft Fabric Consulting & Data Engineering | Kadmoon',
    tagline: 'Microsoft Fabric consulting and data engineering: the governed model your reporting sits on, built on Fabric and Azure.',
    intro:
      'Reliable reporting needs reliable data underneath. We build the lakehouse, pipelines, and modeling layer on Microsoft Fabric and Azure, so your Power BI refreshes are fast, your sources stay in sync, and the model is documented and owned by you.',
    includes: [
      'Lakehouse and warehouse on Microsoft Fabric',
      'Pipelines from SQL Server, Dynamics, SAP, Salesforce, and APIs',
      'Incremental refresh and reliable scheduling',
      'A documented, governed semantic model',
      'Data quality checks and monitoring',
      'Azure infrastructure in your own tenant',
    ],
    outcomes: [
      'Refreshes that are fast and reliable',
      'Sources in sync instead of exported by hand',
      'A data foundation you own and can maintain',
    ],
    faqs: [
      {
        q: 'What does Microsoft Fabric consulting involve?',
        a: 'Microsoft Fabric consulting is building the data layer your reporting sits on: the lakehouse and warehouse, the pipelines that keep your sources in sync, and the governed semantic model, all on Fabric and Azure in your own tenant. The goal is reliable, fast-refreshing data under Power BI, owned and documented by you, rather than exports stitched together by hand.',
      },
      {
        q: 'How much does Microsoft Fabric cost to run?',
        a: 'There are two costs to separate: the Fabric platform itself, which Microsoft bills by capacity rather than per user, and the build. Fabric capacity is sized to your workload, and getting that size right is part of what we do, because the licensing threshold at F64 often matters more to the bill than the capacity rate. Our Fabric data platform builds start at $45,000. The guide on Microsoft Fabric pricing explains the capacity model in detail.',
      },
      {
        q: 'Do we actually need Microsoft Fabric, or just Power BI?',
        a: 'Often you can start with Power BI alone. Fabric earns its place when the data under the reports is the problem: many sources to combine, large volumes, history to keep, or refreshes that are slow and fragile. If your data is already clean and in one place, a governed Power BI model may be all you need. The guide on when you need Microsoft Fabric walks through the signs, and the assessment settles it on your real data.',
      },
      {
        q: 'Do we own the Fabric setup?',
        a: 'Yes. The lakehouse, pipelines, and semantic model are built in your own Microsoft tenant and documented so your team can run and extend them. You own the data foundation; it does not live with us. That ownership is the point of building on your tenant rather than on a platform you would be locked into.',
      },
    ],
    blogCategory: 'Data engineering',
  },
];

// Analytics tie-in per platform: the analytics we deliver first, which is where
// each platform grows from. `cases` are slugs in lib/cases/studies.ts; titles
// are resolved at render time so labels never drift.
export const serviceAnalytics: Record<string, { note: string; cases: string[] }> = {
  'power-bi': {
    note: 'Power BI is only as good as the model under it. We start by modeling the numbers your leaders watch, revenue, margin, and the operating KPIs, so every report is built on a foundation the business already trusts.',
    cases: ['executive-revenue-dashboard', 'finance-close-analytics', 'cash-working-capital'],
  },
  'microsoft-fabric': {
    note: 'Reliable reporting needs reliable data underneath. We build the Fabric lakehouse and pipelines that feed the governed model, so refreshes are fast and the numbers come from the source.',
    cases: ['fabric-lakehouse-platform', 'embedded-analytics-portal'],
  },
};

export type IndustryPage = {
  slug: string;
  name: string;
  flagship?: boolean;
  intro: string;
  systems: string[];
  integrations: string[];
  keyword: string;
};

export const industryPages: IndustryPage[] = [
  {
    slug: 'finance-operations',
    name: 'Finance & Operations',
    flagship: true,
    intro:
      'Finance and operations run on one P&L, but the numbers usually live in rival spreadsheets. We model the close, budget versus actual, and the operating KPIs once from your ERP, so leadership decides on current figures that tie to the ledger.',
    systems: [
      'The close, cash flow, and the operating P&L in one model',
      'Budget versus actual with variance to the cost center',
      'Working capital, receivables, and payables aging',
      'Cost to serve by customer and segment',
    ],
    integrations: ['Dynamics 365 Finance', 'SAP, Oracle, NetSuite', 'SQL Server', 'Excel budgets and SharePoint'],
    keyword: 'finance and operations analytics',
  },
  {
    slug: 'retail-ecommerce',
    name: 'Retail & E-commerce',
    intro:
      'Store, marketplace, and web sales are usually reported in three tools, so true margin after fees and returns is a guess. We bring the channels and inventory into one model for sales, margin, and sell-through.',
    systems: [
      'Sales and true margin after fees, discounts, and returns',
      'Sell-through and stock cover by channel, category, and store',
      'Basket, cohort, and customer lifetime value',
      'Inventory across stores and the warehouse',
    ],
    integrations: ['POS systems', 'E-commerce platforms', 'Inventory and OMS', 'Payment and marketplace fees'],
    keyword: 'retail and e-commerce analytics',
  },
  {
    slug: 'healthcare',
    name: 'Healthcare',
    intro:
      'Healthcare reporting has to be both accurate and tightly controlled. We model access, utilization, and cost of care on a governed model with row-level security, so each team sees only what it should.',
    systems: [
      'Access, utilization, and length of stay',
      'Cost of care by service line and site',
      'Scheduling, throughput, and no-show analysis',
      'Row-level security so each team sees only its data',
    ],
    integrations: ['EHR and practice systems', 'SQL Server and Azure', 'Finance systems', 'Scheduling platforms'],
    keyword: 'healthcare analytics',
  },
  {
    slug: 'manufacturing',
    name: 'Manufacturing',
    intro:
      'Plant data, quality data, and the ERP rarely meet in one place, so product P&L and throughput are hard to see together. We model operations and finance on one governed model across lines and sites.',
    systems: [
      'Throughput, yield, and OEE by line and site',
      'Product P&L with full cost folded in',
      'Scrap, rework, and quality by cause',
      'On-time delivery and order fulfillment',
    ],
    integrations: ['ERP (Dynamics, SAP, Infor)', 'MES and shop-floor systems', 'Quality systems', 'SQL Server'],
    keyword: 'manufacturing analytics',
  },
  {
    slug: 'professional-services',
    name: 'Professional Services',
    intro:
      'In a services business, utilization and project margin decide the quarter, and they live across a PSA, timesheets, and finance. We model them once so staffing and pricing run on evidence.',
    systems: [
      'Utilization and realization by person and team',
      'Project margin and budget to actual',
      'Pipeline, bookings, and backlog',
      'Revenue recognition and billing',
    ],
    integrations: ['PSA and time tracking', 'Dynamics 365 and finance', 'CRM', 'SQL Server and Excel'],
    keyword: 'professional services analytics',
  },
  {
    slug: 'saas-technology',
    name: 'SaaS & Technology',
    intro:
      'SaaS metrics live in the CRM, the billing system, and the product, and they never quite reconcile. We join them into one governed model for ARR, retention, and product usage.',
    systems: [
      'ARR, bookings, and net revenue retention',
      'Pipeline, win rate, and sales cycle',
      'Product usage and adoption by cohort',
      'Churn and expansion with the drivers behind them',
    ],
    integrations: ['Salesforce and HubSpot', 'Billing and subscription systems', 'Product telemetry', 'Azure and SQL'],
    keyword: 'saas and technology analytics',
  },
  {
    slug: 'nonprofit-education',
    name: 'Nonprofit & Education',
    intro:
      'Funders and boards expect clear reporting on programs and outcomes, and the data is spread across grants, enrollment, and finance systems. We build the governed model and the reports they expect.',
    systems: [
      'Programs, grants, and spend against budget',
      'Enrollment, participation, and outcomes',
      'Fundraising and donor analysis',
      'Board and funder reporting packs',
    ],
    integrations: ['CRM and grants systems', 'Finance systems', 'Student or member systems', 'SQL Server and Excel'],
    keyword: 'nonprofit and education analytics',
  },
];

// ---------------------------------------------------------------------------
// Testimonials and client logos.
// These render ONLY when populated, so nothing fabricated is ever shown.
// TODO(founder): add REAL client quotes and logo names below to activate the
// sections on the homepage. Do not invent clients.
// ---------------------------------------------------------------------------

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
};

export const testimonials: Testimonial[] = [];

// Organizations the team and group has worked with (real, owner-approved; a mix
// of clients and partners). Owner approved including the group's Brazilian
// organizations here as a deliberate exception to the no-Brazil rule; keep the
// neutral "worked with" framing, not "clients". Those with a `logo` render as
// an image (files in public/logos, from the group's sites); the rest render as
// wordmarks. `darkBg` marks a light logo that needs a dark chip to be visible.
export type ClientLogo = { name: string; logo?: string; darkBg?: boolean };
export const clientLogos: ClientLogo[] = [
  { name: 'Santos FC', logo: '/logos/santos.png' },
  { name: 'Sky HDTV', logo: '/logos/sky.png' },
  { name: 'Tecnisa', logo: '/logos/tecnisa.png', darkBg: true },
  { name: 'ESPM', logo: '/logos/espm.png' },
  { name: 'APAS', logo: '/logos/apas.png' },
  { name: 'Ministério da Educação', logo: '/logos/ministerio.png' },
  { name: 'Xertica', logo: '/logos/xertica.png' },
  { name: 'Brasoftware', logo: '/logos/brasoftware.png' },
  { name: 'CREA-SP' },
  { name: 'Finep' },
  { name: 'LCO Invest' },
  { name: 'Paraná Educação' },
  { name: 'Philipeia' },
  { name: 'Boom' },
  { name: 'LHH' },
  { name: 'Autodoc' },
  { name: 'Pilotís Brasília' },
  { name: 'Fivedev' },
  { name: 'RHC Solutions' },
  { name: '4One' },
];

// ---------------------------------------------------------------------------
// Group experience band. Framed as the track record of the TEAM/GROUP behind
// Kadmoon (years, organizations served, Microsoft solutions shipped), NOT as
// Kadmoon's own clients. Per the content rules, organization names are not
// listed here (US market, no Brazil); the numbers carry the track record.
// ---------------------------------------------------------------------------
export const groupExperience = {
  eyebrow: 'Experience behind Kadmoon',
  line: 'The team behind Kadmoon, through our affiliate Fynx, has spent six years building data, analytics, and Microsoft platforms: governed semantic models, Power BI reporting, and the Fabric and Azure pipelines underneath. Kadmoon brings that practice to US finance and operations teams, on US business hours.',
  stats: [
    { value: '2,000+', label: 'analytics solutions implemented' },
    { value: '5,000+', label: 'reports and dashboards built' },
    { value: '50+', label: 'organizations served' },
  ],
  note: 'The track record of the group behind Kadmoon, through our affiliate Fynx, across sectors.',
  // Organization names are intentionally not listed (US market, no Brazil per
  // the content rules). The numbers above carry the track record.
  orgs: [] as string[],
};

// ---------------------------------------------------------------------------
// Pricing / engagement page. Published, fixed prices (Assessment $5,000,
// Dashboard Build from $20,000, Fabric Data Platform from $45,000, Managed
// Power BI from $3,500/month). The page explains the model, what each tier
// includes, and routes to "Book a 30-minute call".
// ---------------------------------------------------------------------------
export const pricing = {
  eyebrow: 'Pricing',
  title: 'Fixed scope and fixed price on every project.',
  lead: 'You see the number before we start. Four ways to work with us, from a two-week assessment to a monthly Managed Power BI retainer, all built in your own Microsoft tenant.',
  // Published, fixed prices. Timelines and prices are set; the deliverable
  // counts are scoped to your data during the assessment.
  tiers: [
    {
      name: 'Power BI Assessment',
      slug: 'power-bi-assessment',
      price: '$5,000',
      unit: 'fixed',
      timeline: '2 weeks',
      best: 'Start here',
      includes: [
        'Two workshops with your finance and operations leads',
        'Connection to a first set of data sources in your tenant',
        'A first governed semantic model',
        'A set of working dashboards on your own data',
        'An architecture and delivery plan',
        'A fixed quote for the full build',
      ],
      cta: 'Start with an assessment',
    },
    {
      name: 'Dashboard Build',
      slug: 'dashboard-build',
      price: 'from $20,000',
      timeline: '4 to 6 weeks',
      best: 'Most chosen',
      featured: true,
      includes: [
        'Connections to your core data sources',
        'A governed semantic model with one definition per measure',
        'The report pages your team opens daily',
        'Row-level security and scheduled refresh',
        'Documentation and two training sessions',
        '30 days of post-launch support',
      ],
    },
    {
      name: 'Fabric Data Platform',
      slug: 'fabric-data-platform',
      price: 'from $45,000',
      timeline: '8 to 12 weeks',
      best: 'When the data needs a foundation',
      includes: [
        'A Fabric lakehouse or warehouse in your tenant',
        'Pipelines from your ERP, CRM, and other sources',
        'A finance and operations data model',
        'Power BI reports on top',
        'Monitoring, alerts, documentation, and handover',
      ],
    },
    {
      name: 'Managed Power BI',
      slug: 'managed-power-bi',
      price: 'from $3,500',
      unit: 'per month',
      timeline: 'Monthly',
      best: 'To run and evolve it',
      includes: [
        'Refresh monitoring and fixes',
        'A set block of hours each month for new reports and changes',
        'User support with a response within one business day',
        'A monthly review with your finance lead',
        'Month-to-month after the first three months',
      ],
    },
  ],
  licenseNote:
    'Microsoft licenses (Power BI, Fabric capacity) are billed to you by Microsoft and are not included.',
  faq: [
    {
      q: 'What changes the price?',
      a: 'The number of data sources, the condition of the data, and the number of reports. We confirm the exact scope in the assessment, then the price for the full build is fixed.',
    },
    {
      q: 'How do we pay?',
      a: 'Projects are split 50% at the start and 50% at acceptance. Managed Power BI is billed monthly in advance. We take ACH or card.',
    },
    {
      q: 'What if the scope changes?',
      a: 'We send a written change request with its own fixed price before any extra work starts, so there are no surprises on the invoice.',
    },
    {
      q: 'Project or Managed Power BI, how do we choose?',
      a: 'If the outcome is defined, a project is cleanest: fixed scope, acceptance criteria, and milestone billing. If you want us to keep building and running your Power BI month to month, Managed Power BI fits. Many start with a project and move to Managed after go-live.',
    },
  ],
  cta: {
    title: 'Not sure which fits?',
    body: 'Book a 30-minute call. We will look at how your team reports today and tell you what the first two weeks would deliver and what the full build would cost.',
  },
};

// ---------------------------------------------------------------------------
// Client-facing scope detail per pricing tier, keyed by the tier slug.
// This is what the client receives. The internal process and methods (the
// team's playbook) live in /internal/scopes and are not published.
// Rendered at /pricing/[tier].
// ---------------------------------------------------------------------------
export type PricingDetail = {
  slug: string;
  name: string;
  price: string;
  unit?: string;
  timeline: string;
  summary: string;
  forWho: string;
  receive: string[];
  included: string[];
  process: { title: string; body: string }[];
  ownership: string;
  acceptance: string[];
  notIncluded: string[];
};

export const pricingDetail: Record<string, PricingDetail> = {
  'power-bi-assessment': {
    slug: 'power-bi-assessment',
    name: 'Power BI Assessment',
    price: '$5,000',
    unit: 'fixed',
    timeline: '2 weeks',
    summary:
      'A short, fixed-price first project. In two weeks we connect a slice of your real data, build a first governed model, and ship working dashboards, then scope and quote the full build.',
    forWho:
      'Finance and operations teams that want to see real dashboards on their own data before committing to a larger build.',
    receive: [
      'Working Power BI dashboards on your own data, in your own tenant',
      'A first governed semantic model with the core measures defined',
      'A written architecture and delivery plan for the full build',
      'A fixed-price quote for the full build, grounded in your data',
      'A short readout session with your finance and operations leads',
    ],
    included: [
      'Two working sessions with your team to map the decisions and the numbers behind them',
      'Connection to a first set of data sources in your tenant',
      'The first governed model and a set of working dashboards',
      'The architecture plan and the fixed quote',
    ],
    process: [
      { title: 'Week 1: map and connect', body: 'We map the decisions your leaders make, confirm where the numbers live, and connect a first slice of your data in your tenant.' },
      { title: 'Week 2: model and ship', body: 'We build a first governed model and working dashboards, review them with your team, and write the plan and quote for the full build.' },
    ],
    ownership:
      'Everything is built in your own Microsoft tenant and is yours to keep, whether or not you continue with the full build. We work with least-privilege access and remove it at the end.',
    acceptance: [
      'The dashboards open on your own data and the core numbers tie to your source systems',
      'You receive the written plan and the fixed quote',
    ],
    notIncluded: [
      'Microsoft licenses (Power BI, Fabric capacity), billed to you by Microsoft',
      'The full build itself, which the assessment scopes and quotes',
    ],
  },
  'dashboard-build': {
    slug: 'dashboard-build',
    name: 'Dashboard Build',
    price: 'from $20,000',
    timeline: '4 to 6 weeks',
    summary:
      'The full governed Power BI build: your data connected, one governed model, the report pages your team opens daily, with security, refresh, documentation, and training.',
    forWho:
      'Teams ready to move reporting off spreadsheets and onto one governed Power BI model they can trust and run.',
    receive: [
      'A governed semantic model with one definition per measure',
      'The report pages your team opens daily, on your own data',
      'Row-level security so people see only their numbers',
      'Scheduled refresh from your source systems',
      'Documentation of the model and the measures',
      'Two training sessions for your team',
      '30 days of support after go-live',
    ],
    included: [
      'Connections to your core data sources',
      'The governed model and the report pages agreed in the scope',
      'Row-level security, workspaces, and scheduled refresh',
      'Documentation and two training sessions',
      '30 days of post-launch support',
    ],
    process: [
      { title: 'Scope', body: 'We confirm the sources, the measures, and the report pages, then fix the price for the build.' },
      { title: 'Foundation', body: 'We connect your sources in your tenant and build the governed model, one definition per measure.' },
      { title: 'Build in cycles', body: 'We deliver the report pages in short cycles, reviewing each with the team that uses it.' },
      { title: 'Handover', body: 'We set up security and refresh, document the model, train your team, and hand it over.' },
    ],
    ownership:
      'The model, the reports, and the data stay in your own Microsoft tenant, documented and handed over, so you can run and extend them with or without us.',
    acceptance: [
      'Each report page is reviewed and accepted by the team that uses it',
      'The numbers reconcile against your source systems',
      'Row-level security and scheduled refresh are in place and documented',
    ],
    notIncluded: [
      'Microsoft licenses (Power BI, Fabric capacity), billed to you by Microsoft',
      'A Fabric lakehouse or data warehouse, which is the Fabric Data Platform tier',
    ],
  },
  'fabric-data-platform': {
    slug: 'fabric-data-platform',
    name: 'Fabric Data Platform',
    price: 'from $45,000',
    timeline: '8 to 12 weeks',
    summary:
      'The data foundation under your reporting: a Microsoft Fabric lakehouse or warehouse, pipelines from your systems, a finance and operations data model, and the Power BI reports on top.',
    forWho:
      'Teams whose data is too large or too scattered for direct Power BI connections, and that need a governed foundation under the reporting.',
    receive: [
      'A Fabric lakehouse or warehouse in your own tenant',
      'Pipelines that load your ERP, CRM, and other sources on a schedule',
      'A finance and operations data model built on that foundation',
      'Power BI reports on top of the model',
      'Monitoring and alerts on the pipelines and refreshes',
      'Documentation of the platform and a full handover',
    ],
    included: [
      'The Fabric lakehouse or warehouse and the pipelines agreed in the scope',
      'The finance and operations data model',
      'The Power BI reports on top',
      'Monitoring, alerts, documentation, and handover',
    ],
    process: [
      { title: 'Scope and architecture', body: 'We confirm the sources, the data volumes, and the model, then set the architecture and fix the price.' },
      { title: 'Platform', body: 'We build the lakehouse or warehouse in your tenant and the pipelines that load your sources.' },
      { title: 'Model and reports', body: 'We build the finance and operations data model and the Power BI reports on top.' },
      { title: 'Monitoring and handover', body: 'We set up monitoring and alerts, document the platform, and hand it over.' },
    ],
    ownership:
      'The platform, the model, the pipelines, and the reports run in your own Microsoft tenant and are yours, documented and handed over.',
    acceptance: [
      'Pipelines load your sources on schedule and the data reconciles to source',
      'The reports are reviewed and accepted by the teams that use them',
      'Monitoring and alerts are in place and documented',
    ],
    notIncluded: [
      'Microsoft licenses and Fabric capacity, billed to you by Microsoft',
      'Ongoing operation of the platform, which Managed Power BI covers',
    ],
  },
  'managed-power-bi': {
    slug: 'managed-power-bi',
    name: 'Managed Power BI',
    price: 'from $3,500',
    unit: 'per month',
    timeline: 'Monthly',
    summary:
      'A monthly subscription where a senior team runs and evolves your Power BI: refreshes watched, new reports and changes delivered, users supported, and a monthly review.',
    forWho:
      'Teams that have a Power BI build in place and want it kept current and extended without hiring in-house.',
    receive: [
      'Refresh monitoring, with failures caught and fixed',
      'A set block of hours each month for new reports and model changes',
      'User support with a response within one business day',
      'A monthly review with your finance lead',
      'Governance kept current as people and data come on',
    ],
    included: [
      'Refresh monitoring and fixes',
      'A set block of hours each month for changes (the number is set in your agreement)',
      'User support within one business day',
      'A monthly review and a named point of contact',
    ],
    process: [
      { title: 'Onboarding', body: 'We review your current Power BI, document what is there, and agree the monthly scope and hours.' },
      { title: 'Each month', body: 'We watch refreshes, deliver the agreed changes, support your users, and meet for a monthly review.' },
      { title: 'As it grows', body: 'We keep governance and security current and flag when a larger project is the better path.' },
    ],
    ownership:
      'Everything stays in your own Microsoft tenant and is yours. Managed Power BI is month to month after the first three months, so you are never locked in.',
    acceptance: [
      'Refreshes are monitored and fixes are made within the agreed response time',
      'The monthly hours are delivered and reviewed with your lead',
    ],
    notIncluded: [
      'Microsoft licenses (Power BI, Fabric capacity), billed to you by Microsoft',
      'Large new builds beyond the monthly hours, which we scope as a separate project',
    ],
  },
};

// ---------------------------------------------------------------------------
// "Hard problems" band. Names the pain a buyer already feels before the fix,
// instead of leading with features. Rendered by components/sections/Problems.
// ---------------------------------------------------------------------------
export const problems = {
  eyebrow: 'Sound familiar?',
  title: 'The problems a Power BI build is meant to fix.',
  sub: 'If your team lives any of these, the issue is rarely the data itself. It is that no one has built a governed model on top of it.',
  items: [
    {
      pain: 'Three versions of revenue in one meeting',
      detail: 'Every team brings its own number, and the first ten minutes go to arguing which one is right.',
    },
    {
      pain: 'A week to answer one question',
      detail: 'A simple "how did last month close?" turns into an analyst re-keying exports by hand.',
    },
    {
      pain: 'Reports no one trusts',
      detail: 'Leaders quietly keep their own spreadsheet because the dashboard has been wrong before.',
    },
    {
      pain: 'Power BI that grew into a mess',
      detail: 'Dozens of workspaces, duplicated measures, and no row-level security. It became a risk, not an asset.',
    },
    {
      pain: 'Dashboards built, never opened',
      detail: 'A past project shipped reports that answered no real decision, so no one signs in to them.',
    },
    {
      pain: 'Data stuck in the systems',
      detail: 'It is all there in SQL Server, Dynamics, SAP, and Salesforce, but no one can see across it.',
    },
  ],
  close: 'We fix the cause: one governed semantic model, fed from the systems you already run, with the dashboards your team actually opens.',
};

// ---------------------------------------------------------------------------
// "Boutique, on purpose" band. The anti-big-firm and enablement angle: senior
// people start to finish, lean and fast, we hand you the keys, you own it.
// Rendered by components/sections/BoutiqueEdge.
// ---------------------------------------------------------------------------
export const boutiqueEdge = {
  eyebrow: 'Boutique, on purpose',
  title: 'Senior people, start to finish.',
  lead: 'Big firms staff your project with whoever is free and bill the ramp-up time. Here, the senior people who scope your Power BI are the ones who build and support it.',
  points: [
    {
      title: 'Senior people, start to finish',
      body: 'The person who scopes your model builds it and is still there a year later. No handoff to a team that has never seen your data.',
    },
    {
      title: 'Lean and fast',
      body: 'No bloated, multi-month discovery. First dashboards in about two weeks, then delivery in short cycles you can see.',
    },
    {
      title: 'We hand you the keys',
      body: 'We train your team and document everything, so you can run and extend the reporting yourselves, with or without us.',
    },
    {
      title: 'You own all of it',
      body: 'The model, the reports, and the data stay in your own Microsoft tenant. Keep going with us or without us. No lock-in.',
    },
  ],
};

// ---------------------------------------------------------------------------
// Productized paid on-ramp. A named, fixed-scope first project, not a third
// engagement model: it leads into by project or Managed Power BI. No public
// price (we quote per engagement), but the scope and deliverables are fixed.
// Rendered by components/sections/Assessment.
// ---------------------------------------------------------------------------
export const assessment = {
  eyebrow: 'The on-ramp',
  name: '2-Week Power BI Assessment',
  tagline: 'The fixed-scope first project that de-risks the rest.',
  body: 'Most engagements start here. In about two weeks we map the decisions your leaders need, connect a slice of your real data in your own tenant, and ship working Power BI dashboards, not a slide deck. You leave with a plan and a fixed quote for the full build, grounded in your own numbers.',
  timebox: 'About 2 weeks',
  price: 'Fixed price, quoted up front',
  includesLabel: 'What we do',
  includes: [
    'Map the decisions and the questions behind them',
    'Connect a slice of your real data in your tenant',
    'Build a first governed model and working dashboards',
    'Scope the full build with a fixed quote',
  ],
  deliverLabel: 'What you walk away with',
  deliverables: [
    'Working Power BI dashboards on your own data',
    'A clear architecture and delivery plan',
    'A fixed-price quote, grounded in your numbers',
  ],
  footnote: 'The assessment is a short first project, not a third model. It leads into a by-project build or Managed Power BI.',
  cta: { label: 'Start with an assessment', href: '/contact' },
};

// ---------------------------------------------------------------------------
// Power BI for Finance landing page. Replaces the /industries section with the
// one frame the business leads on: finance and operations.
// Rendered at /power-bi-for-finance.
// ---------------------------------------------------------------------------
export const powerBiForFinance = {
  eyebrow: 'Power BI · Finance & operations',
  title: 'Power BI for finance and operations teams',
  lead:
    'We connect your ERP and spreadsheets, build one governed Power BI model, and deliver the dashboards your finance and operations team opens every morning. Fixed scope, fixed price, in your own Microsoft tenant.',
  problems: {
    eyebrow: 'Sound familiar?',
    title: 'What finance teams bring us',
    items: [
      'Finance and sales report different revenue numbers.',
      'Month-end close drags because the reports get rebuilt in Excel every time.',
      'Dashboards exist, but nobody trusts them, so nobody opens them.',
      'The data sits in the ERP and only one person knows how to pull it.',
    ],
  },
  reports: {
    eyebrow: 'What we build',
    title: 'Reports finance teams open every morning',
    note: 'We build these financial reporting dashboards on your own data, with one definition per measure.',
    items: [
      { name: 'Revenue and gross margin by product line', note: 'One governed model, so every report agrees.' },
      { name: 'Budget vs actual by department', note: 'Variance to the cost center, tied to the ledger.' },
      { name: 'Cash position and AR aging', note: 'Working capital and receivables in one view.' },
      { name: 'Inventory and working capital', note: 'Stock cover and the cash tied up in it.' },
    ],
  },
  systems: {
    eyebrow: 'Your systems',
    title: 'The systems we connect',
    note: 'Your data can come from any of these. We read from the system of record and model it once.',
    items: [
      { label: 'QuickBooks', href: '/blog/power-bi-for-quickbooks' },
      { label: 'NetSuite', href: '/blog/power-bi-for-netsuite' },
      { label: 'Dynamics 365 Business Central', href: '/blog/power-bi-for-business-central' },
      { label: 'Sage Intacct', href: '/blog/power-bi-for-sage-intacct' },
      { label: 'SQL Server' },
      { label: 'Salesforce' },
      { label: 'Excel and SharePoint' },
      { label: 'APIs' },
    ] as { label: string; href?: string }[],
  },
  how: {
    eyebrow: 'How it starts',
    title: 'Start with a Power BI assessment',
    body: 'Most finance teams start with a short, fixed-price assessment. In about two weeks we map the decisions your team makes, connect a slice of your data in your own tenant, and ship the first dashboards. You leave with working reports, a delivery plan, and a fixed quote for the full build.',
  },
  guides: {
    eyebrow: 'Go deeper',
    title: 'Guides for finance teams',
    items: [
      { label: 'The board pack in Power BI', href: '/blog/the-board-pack-in-power-bi' },
      { label: 'Budget vs actual reporting in Power BI', href: '/blog/budget-vs-actual-reporting-in-power-bi' },
      { label: 'Cash flow and AR aging in Power BI', href: '/blog/cash-flow-and-ar-aging-in-power-bi' },
      { label: 'Automating month-end reporting', href: '/blog/automating-month-end-reporting-with-power-bi' },
      { label: 'FP&A dashboards in Power BI', href: '/blog/fpa-dashboards-in-power-bi' },
      { label: 'Power BI for your ERP', href: '/blog/power-bi-for-your-erp' },
    ],
  },
  faqs: {
    eyebrow: 'FAQ',
    title: 'Common questions',
    items: [
      {
        q: 'What does Power BI for finance actually include?',
        a: 'A governed Power BI model connected to the systems you already run, with the reports finance assembles by hand today built on top: the board pack, budget versus actual, cash and working capital, and the month-end close. Each number is defined once in the model, so every report agrees, and everything runs in your own Microsoft tenant. The work is less about individual charts and more about the model underneath, which is what makes the reporting reliable as it grows.',
      },
      {
        q: 'Which systems do you connect to?',
        a: 'The systems finance already runs on. Most commonly the ERP or accounting system, QuickBooks, NetSuite, Dynamics 365 Business Central, Sage Intacct, or SQL Server, plus Salesforce, Excel, SharePoint, and APIs where the numbers live. Power BI reads from these; it does not replace them. The connection method differs by system, but the destination is the same governed model, which is why the reporting is not locked to any one source and moves with you if you change ERP.',
      },
      {
        q: 'How much does it cost and how long does it take?',
        a: 'We publish fixed prices. A Power BI assessment is $5,000 over about two weeks and ends with a first governed model and working dashboards on your own data, plus a fixed quote for the full build. A dashboard build starts at $20,000 over four to six weeks. The Managed Power BI subscription starts at $3,500 a month. The assessment is the usual starting point, because it lets you see results on your data before committing to the larger project.',
      },
      {
        q: 'Do we own the reports and the data?',
        a: 'Yes. Everything is built in your own Microsoft tenant, on data you already own, and the semantic model and reports are yours, documented so your team can maintain them. You are not renting access to something that lives with us; the model and dashboards stay in your environment regardless of whether you keep working with us.',
      },
      {
        q: 'Can you work with our existing finance team and ERP without replacing them?',
        a: 'Yes, and that is the normal case. We read from the ERP and systems you already run, rather than replacing them, and we build the reporting layer your team uses on top. The accounting system stays the system of record; Power BI becomes the place the numbers are modeled once and reported consistently. Your finance team keeps working the way they do, with reporting that no longer depends on exports stitched together by hand.',
      },
    ],
  },
  cta: {
    title: 'Book a 30-minute call',
    body: 'We will look at how your team reports today and tell you what the first two weeks would deliver.',
    label: 'Book a 30-minute call',
    href: siteConfig.bookingUrl,
  },
};
