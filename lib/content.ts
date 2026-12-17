/**
 * Shared site data: navigation, proof figures, delivery method, pricing
 * packages, FAQ and the "worked with" list. See CLAUDE.md for content rules.
 */
import { siteConfig } from './site';
import { services } from './services';
import { solutions } from './solutions';
import { industries } from './industries';
import { teamPages } from './teams';

/** Owner-provided line. Keep the wording. */
export const since = 'Since 2018, delivering the best professional IT consulting and services.';

export const cta = { label: 'Book a 30-minute call', href: siteConfig.bookingUrl };

export const nav = {
  services: services.map((s) => ({ label: s.name, href: `/services/${s.slug}`, desc: s.short })),
  solutions: solutions.filter((s) => s.group === 'solution').map((s) => ({ label: s.name, href: `/services/${s.slug}` })),
  systems: solutions.filter((s) => s.group === 'system').map((s) => ({ label: s.name, href: `/services/${s.slug}` })),
  industries: industries.map((s) => ({ label: s.name, href: `/services/${s.slug}` })),
  links: [
    { label: 'Products', href: '/products' },
    { label: 'Method', href: '/method' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Blog', href: '/blog' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ],
};

/** Owner-attested figures. Do not change, round up or add to them. */
export const stats = [
  { value: '20,000+', label: 'hours of software delivered', note: 'Delivered by the specialists on the team.' },
  { value: '$100M+', label: 'in projects shipped', note: 'Total value of the projects delivered.' },
  { value: '70+', label: 'clients served', note: 'Companies the specialists have built for.' },
  { value: '10+', label: 'years in IT per specialist', note: 'The people who scope the build ship it.' },
];

export const method = [
  {
    n: '01',
    name: 'Scope',
    body: 'We map how your operation works and match it against our ready systems. You get the scope in writing: what comes from a ready system, what is built for you, and the delivery date.',
    gate: 'You approve the scope.',
  },
  {
    n: '02',
    name: 'Design',
    body: 'We design the screens, flows and architecture around your process, on top of the ready system chosen in the scope. You see the complete design before the build starts.',
    gate: 'You approve the design.',
  },
  {
    n: '03',
    name: 'Build',
    body: 'The ready system is the starting point, so the team works on what is specific to you: your rules, integrations and data. Advanced AI does the heavy lifting and a senior engineer reviews every step. You see working software every week.',
    gate: 'You review a working version each week.',
  },
  {
    n: '04',
    name: 'Launch',
    body: 'We launch in your environment, hand over the code and the documentation, and support you through go-live. You own the system end to end.',
    gate: 'You accept the system in production.',
  },
];

/**
 * Systems Kadmoon already has built and uses as the base of a project
 * (owner-confirmed groups). Do not add a system here without the owner.
 */
export const readySystems = [
  { group: 'CRM and ERP', items: ['CRM: pipeline, accounts, proposals', 'ERP: finance, inventory, purchasing, invoicing'] },
  { group: 'Operations', items: ['Work orders and field service', 'Logistics and dispatch', 'Orders and quotes', 'Purchasing and supply', 'Assets and maintenance'] },
  { group: 'Management and portals', items: ['Projects, approvals and workflow', 'Client portal', 'Dashboards and reports'] },
  { group: 'Back office', items: ['Finance', 'Operational HR', 'Contracts and documents', 'Service desk'] },
];

/** What is done for each client on top of a ready system. */
export const builtForYou = [
  'Your processes, rules and approval paths',
  'Screens and reports in your terms',
  'Integrations with the systems you already run',
  'Migration and validation of your data',
  'Your visual identity and access profiles',
];

export const packages = [
  {
    name: 'Website',
    price: '$15,000',
    summary: 'A complete marketing website, launched.',
    includes: [
      'A complete marketing website on a proven base',
      'Custom design, fast and built to convert',
      'SEO-ready, accessible, and easy to run',
      'Launched in your environment, the code is yours',
    ],
  },
  {
    name: 'Single system',
    price: '$30,000',
    summary: 'One system, tool, or app, built and launched.',
    includes: [
      'One system or tool, built from a ready system',
      'The core screens and workflows your team uses every day',
      'User accounts and the access rules you need',
      'Launched in your environment, the code handed to you',
    ],
  },
  {
    name: 'Complete system',
    price: '$50,000',
    featured: true,
    summary: 'A complete system that runs a core part of the business.',
    includes: [
      'A full system with roles, permissions, and reporting',
      'Integrations with the tools you already run',
      'Your data migrated from the old system',
      'Custom design, launched, documented, and handed over',
    ],
  },
  {
    name: 'Connected platform',
    price: '$100,000',
    summary: 'Several connected systems, or one larger build.',
    includes: [
      'Multiple connected modules in one platform',
      'Deeper integrations and automation across your tools',
      'Fully custom design and workflows',
      'A dedicated senior team, full handover and support',
    ],
  },
];

/** Cloud platforms the team deploys to (owner-confirmed list). */
export const clouds = [
  'Microsoft Azure',
  'Amazon Web Services (AWS)',
  'Google Cloud',
  'Oracle Cloud',
  'IBM Cloud',
  'DigitalOcean',
  'Cloudflare',
  'Your own servers',
];

/** Shown only on /pricing: what the fixed price of every package covers. */
export const packageScope = [
  {
    title: 'Scope and design',
    items: [
      'The scope in writing before work starts: modules, screens, roles, integrations and data',
      'The design of the screens and flows, for your approval before the build',
      'One senior point of contact from the first call to the launch',
    ],
  },
  {
    title: 'Build',
    items: [
      'Every module, screen and workflow listed in the scope',
      'Sign-in, user roles and permissions',
      'An admin area for your own team',
      'A working version for you to review every week',
      'Testing of everything in the scope before launch',
    ],
  },
  {
    title: 'Integrations and data',
    items: [
      'Each integration listed in the scope, with its error handling',
      'Migration of the data listed in the scope, validated with you before the switch',
    ],
  },
  {
    title: 'Launch and handover',
    items: [
      'Deployment in your own environment: Azure, AWS, Google Cloud, Oracle Cloud, IBM Cloud, DigitalOcean, Cloudflare or your own servers',
      'The full source code, owned by you',
      'Documentation of the system',
      'A walkthrough for your team on how the system runs',
    ],
  },
  {
    title: 'After launch',
    items: ['A warranty period on what was delivered, with its length set in the contract'],
  },
];

/** Shown only on /pricing: what the fixed price does not cover. */
export const notIncluded = [
  'Hosting and cloud costs of your environment, paid by you to the provider, unless you choose the optional managed hosting plan',
  'Licenses and subscriptions of third-party products, such as Microsoft 365, payment providers and app store accounts',
  'Anything outside the written scope, which is described and priced as a separate change',
  'Support after the warranty period, available as an optional monthly plan',
  'Modernizing a legacy system or integrating systems already in place, which are scoped after an assessment',
];

/**
 * Shown only on /pricing: optional monthly plans after launch. Owner decision:
 * they are optional, the client can always run the system in its own account
 * with no subscription. No price is published; each plan is quoted per system.
 */
export const monthlyPlans = [
  {
    title: 'Managed hosting',
    body: 'We run the system for you, and one monthly invoice covers the cloud and the work to keep it running.',
    items: [
      'Cloud infrastructure for the system, billed by us',
      'Monitoring and response when something stops',
      'Backups and tested restores',
      'Security updates of the servers and dependencies',
      'A move to your own cloud account whenever you ask, with the same code and data',
    ],
  },
  {
    title: 'Support and evolution',
    body: 'A monthly plan for the system after the warranty period, in your environment or in ours.',
    items: [
      'A named contact and agreed response times',
      'Fixes and small adjustments',
      'A set number of hours each month for new features',
      'A monthly report of what was done',
    ],
  },
];

export const alwaysIncluded = [
  'A fixed price, agreed before we start, with no open-ended billing',
  'A complete, production-grade system, not a prototype or a demo',
  'Senior specialists and advanced AI, shipped in up to two months',
  'Launched in your environment, with the code and documentation handed over',
  'You own everything, with no lock-in and no required subscription',
];

/** General questions, shown on the home page. Price questions live in pricingFaqs. */
export const faqs = [
  {
    q: 'How fast can you deliver?',
    a: 'Complete, production-grade systems in up to two months. We start from one of our ready systems, roughly half of the work already done, and tailor it to how your business works.',
  },
  {
    q: 'Do we own the code?',
    a: 'Yes. Everything is launched in your own environment, documented, and handed over. You own the code and the system, with no lock-in and no required subscription.',
  },
  {
    q: 'Which cloud do you deploy to?',
    a: 'The one you already use. We deploy on Microsoft Azure, Amazon Web Services, Google Cloud, Oracle Cloud, IBM Cloud, DigitalOcean and Cloudflare, and on your own servers. The account is yours, so the system and its data stay under your control.',
  },
  {
    q: 'How does AI fit in without hurting quality?',
    a: 'Advanced AI does the heavy lifting on top of the ready system, and a senior specialist with 10+ years in IT reviews every step and is accountable for it.',
  },
  {
    q: 'What happens if we need something outside the agreed scope?',
    a: 'It is handled as a separate change. We describe it, you decide whether to include it, and the agreed scope continues unchanged in the meantime.',
  },
  {
    q: 'Do you build on Microsoft 365, SharePoint and the Power Platform?',
    a: 'Yes. When your company already runs on Microsoft 365, we build on SharePoint, Power Apps and Power Automate, and we write custom code where those tools reach their limit.',
  },
  {
    q: 'What if I am not sure what I need yet?',
    a: 'Book a 30-minute call and we help you shape it. Within one business day you get a scoped plan, with no obligation.',
  },
];

/** Shown only on /pricing. */
export const pricingFaqs = [
  {
    q: 'How much will my project cost?',
    a: 'We price by the size of the build, in four packages: $15,000 for a complete website, then $30,000, $50,000 and $100,000 for systems. A build larger than the largest package is quoted individually. We agree the scope and the number before any work starts.',
  },
  {
    q: 'Is the price really fixed?',
    a: 'Yes, for new systems. We agree the full scope and the price up front. If you later want something outside that scope, it is a separately priced change that you decide on.',
  },
  {
    q: 'What is not covered by the fixed price?',
    a: 'The fixed price applies to new systems, including a new system that replaces an old one and migrates its data. Modernizing a legacy system, integrating systems already in place and support after launch are not fixed price. That work is scoped and priced after an assessment, and the two-month delivery time does not apply to modernization.',
  },
  {
    q: 'What exactly is included in the fixed price?',
    a: 'The written scope, the design, the build of every module and screen in that scope, sign-in and roles, an admin area, the integrations and data migration listed in the scope, testing, deployment in your environment, the source code, the documentation, a walkthrough for your team and a warranty period. Hosting, third-party licenses and support after the warranty are not included.',
  },
  {
    q: 'What affects the price?',
    a: 'How much we build, how many systems it integrates with, whether data has to be migrated from an old tool, and how custom the design is. We walk through all of this on the call and put it in writing.',
  },
  {
    q: 'Do we own it, and is there an ongoing cost?',
    a: 'You own the code and the system. There is no required subscription: you can run it in your own cloud account and pay the provider directly. Two monthly plans are optional, managed hosting and support and evolution, each quoted for your system.',
  },
  {
    q: 'What if I am not sure what I need yet?',
    a: 'Book a 30-minute call and we help you shape it. Within one business day you get a scoped plan and a fixed quote, with no obligation.',
  },
];

/** Organizations the specialists have worked with (owner-approved list). */
export const workedWith = [
  'Santos FC', 'Sky HDTV', 'Tecnisa', 'ESPM', 'APAS', 'Ministry of Education', 'Xertica',
  'Brasoftware', 'CREA-SP', 'Finep', 'LCO Invest', 'Paraná Education', 'Philipeia', 'Boom',
  'LHH', 'Autodoc', 'Pilotís Brasília', 'Fivedev', 'RHC Solutions', '4One',
];

export const contactOptions = {
  size: ['1-50 employees', '51-200 employees', '201-1,000 employees', '1,000+ employees'],
  need: [
    'CRM',
    'ERP',
    'Internal tools',
    'Project platform',
    'Website or web app',
    'Microsoft 365, SharePoint or Power Platform',
    ...solutions.map((s) => s.name),
    ...teamPages.map((p) => p.name),
    'Not sure yet',
  ],
};

/** Maps a service slug to its option in contactOptions.need, for /contact?service=slug. */
export const needBySlug: Record<string, string> = {
  crm: 'CRM',
  erp: 'ERP',
  'internal-tools': 'Internal tools',
  'project-platforms': 'Project platform',
  'web-apps': 'Website or web app',
  'microsoft-solutions': 'Microsoft 365, SharePoint or Power Platform',
  ...Object.fromEntries(solutions.map((s) => [s.slug, s.name])),
  ...Object.fromEntries(teamPages.map((p) => [p.slug, p.name])),
};
