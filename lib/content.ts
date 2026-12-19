/**
 * Shared site data: navigation, proof figures, delivery method, subscription
 * plans, FAQ and the "worked with" list. See CLAUDE.md for content rules.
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
    body: 'We launch the system on infrastructure Kadmoon runs, walk your team through it, and support you through go-live. From then on the monthly subscription covers hosting, support and updates.',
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

/**
 * Subscription plans (owner's decision): every system is sold as a one-time
 * implementation fee plus a monthly subscription, charged as a base per system
 * and an amount per active user. Kadmoon hosts and licenses the system; the
 * client owns its data. No amount is published: values go in the proposal.
 */
export const subscriptionPlans: { name: string; summary: string; billing: string; featured?: boolean; includes: string[] }[] = [
  {
    name: 'CRM',
    summary: 'Pipeline, accounts, proposals and automation for the sales team.',
    billing: 'Monthly base for the CRM, plus each active user',
    includes: [
      'The ready CRM, tailored to how your team sells',
      'Your stages, fields, rules and reports',
      'Integrations and data migration set in the scope',
      'Hosting, support and updates in the monthly fee',
    ],
  },
  {
    name: 'ERP',
    summary: 'Finance, inventory, purchasing and invoicing in one system.',
    billing: 'Monthly base for the ERP, plus each active user',
    includes: [
      'The ready ERP, tailored to your processes',
      'Roles, approvals and an audit trail',
      'Integrations and data migration set in the scope',
      'Hosting, support and updates in the monthly fee',
    ],
  },
  {
    name: 'Solutions hub',
    featured: true,
    summary: 'Several systems connected in one place, such as CRM, ERP, operations and portals.',
    billing: 'Monthly base for each system in the hub, plus each active user',
    includes: [
      'The systems you choose, sharing one sign-in and one database',
      'Data that moves between the systems without re-entry',
      'A system added later joins the same subscription',
      'Hosting, support and updates in the monthly fee',
    ],
  },
  {
    name: 'SaaS platform',
    summary: 'A software product your company offers to its own customers.',
    billing: 'Monthly platform fee, plus the number of users',
    includes: [
      'Customer accounts, roles and an admin area',
      'Billing hooks for your own plans',
      'The platform operated by Kadmoon as your user base grows',
      'Hosting, support and updates in the monthly fee',
    ],
  },
];

/**
 * Marketing websites (owner's decision): sold in two models, with no per-user
 * amount and no published price.
 */
export const websiteModels = [
  {
    title: 'One-time project',
    body: 'The website is scoped, designed, built and launched for a single project fee. After launch you run it.',
  },
  {
    title: 'Implementation and a fixed monthly fee',
    body: 'An implementation fee, then a fixed monthly fee for hosting, support and updates by Kadmoon. There is no amount per user.',
  },
];

/** Shown only on /pricing: the three parts of the price. */
export const priceParts = [
  {
    title: 'Implementation',
    when: 'Paid once',
    body: 'Covers the scope, the design, the tailoring of the ready system to your processes, the integrations, the data migration and the launch.',
  },
  {
    title: 'Monthly base',
    when: 'Per system, every month',
    body: 'Covers the license to use the system, hosting, monitoring, backups, security updates, support and new versions.',
  },
  {
    title: 'Active users',
    when: 'Per user, every month',
    body: 'An amount for each active user. The count is reviewed every month, so the invoice follows the size of your team.',
  },
];

/** Cloud platforms Kadmoon hosts systems on (owner-confirmed list). */
export const clouds = [
  'Microsoft Azure',
  'Amazon Web Services (AWS)',
  'Google Cloud',
  'Oracle Cloud',
  'IBM Cloud',
  'DigitalOcean',
  'Cloudflare',
];

/** Shown only on /pricing: what the implementation fee covers. */
export const implementationScope = [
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
    title: 'Integrations, data and launch',
    items: [
      'Each integration listed in the scope, with its error handling',
      'Migration of the data listed in the scope, validated with you before the switch',
      'Launch on infrastructure Kadmoon runs',
      'A walkthrough for your team on how the system runs',
    ],
  },
];

/** Shown only on /pricing: what the monthly subscription covers. */
export const subscriptionScope = [
  {
    title: 'Hosting and operation',
    items: [
      'Cloud infrastructure for the system, run by Kadmoon',
      'Monitoring and response when something stops',
      'Backups and tested restores',
      'Security updates of the servers and dependencies',
    ],
  },
  {
    title: 'Support and updates',
    items: [
      'A named contact and agreed response times',
      'Fixes for anything that does not work as specified',
      'New versions of the system as we release them',
    ],
  },
  {
    title: 'License and data',
    items: [
      'The right to use the system for as long as the subscription is active',
      'Your data belongs to you',
      'An export of your data whenever you ask, including when the subscription ends',
    ],
  },
];

/** Shown only on /pricing: what neither the implementation nor the subscription covers. */
export const notIncluded = [
  'Licenses and subscriptions of third-party products, such as Microsoft 365, payment providers and app store accounts',
  'New modules, screens or integrations outside the written scope, which are described and priced as a separate change',
  'The source code, which belongs to Kadmoon and is licensed to you',
  'Modernizing a legacy system or integrating systems already in place, which are scoped after an assessment',
];

export const alwaysIncluded = [
  'The implementation fee and the monthly fee agreed before we start',
  'A complete, production-grade system, not a prototype or a demo',
  'Senior specialists and advanced AI, live in up to two months',
  'Hosting, support and updates in the monthly fee',
  'Your data stays yours and can be exported',
];

/** General questions, shown on the home page. Price questions live in pricingFaqs. */
export const faqs = [
  {
    q: 'How fast can you deliver?',
    a: 'Complete, production-grade systems in up to two months. We start from one of our ready systems, roughly half of the work already done, and tailor it to how your business works.',
  },
  {
    q: 'How is it billed?',
    a: 'An implementation fee, paid once, and a monthly subscription for each system, made of a base amount plus an amount per active user. Hosting, support and updates are part of the monthly fee.',
  },
  {
    q: 'Who owns the system and the data?',
    a: 'Kadmoon owns the software and licenses it to you for as long as the subscription is active. Your data belongs to you, and we export it whenever you ask, including when the subscription ends.',
  },
  {
    q: 'Where does the system run?',
    a: 'On cloud infrastructure that Kadmoon runs and is responsible for. We work with Microsoft Azure, Amazon Web Services, Google Cloud, Oracle Cloud, IBM Cloud, DigitalOcean and Cloudflare, and the provider and region are set in the scope.',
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
    q: 'Which countries do you serve?',
    a: 'Kadmoon is a US company and works with businesses in the United States and Canada.',
  },
  {
    q: 'What if I am not sure what I need yet?',
    a: 'Book a 30-minute call and we help you shape it. Within one business day you get a scoped plan, with no obligation.',
  },
];

/** Shown only on /pricing. */
export const pricingFaqs = [
  {
    q: 'How much will my system cost?',
    a: 'The price has three parts: an implementation fee paid once, a monthly base for each system and a monthly amount per active user. The amounts depend on the scope and the number of users, and you receive them in a written proposal before any work starts.',
  },
  {
    q: 'What does the implementation fee cover?',
    a: 'The written scope, the design, the tailoring of the ready system to your processes, sign-in and roles, an admin area, the integrations and data migration listed in the scope, testing, the launch and a walkthrough for your team.',
  },
  {
    q: 'What does the monthly fee cover?',
    a: 'The license to use the system, hosting on infrastructure Kadmoon runs, monitoring, backups, security updates, support with agreed response times, fixes and new versions. Third-party licenses and new features outside the scope are not included.',
  },
  {
    q: 'How are users counted?',
    a: 'Every system has a monthly amount per active user, on top of its base. The user count is reviewed every month, and the contract defines what counts as an active user.',
  },
  {
    q: 'Can we subscribe to one system now and add others later?',
    a: 'Yes. Each system is sold on its own and the systems share the same base, so a second system connects to the first. Each system added has its own implementation and its own monthly base.',
  },
  {
    q: 'Who owns the system and the data?',
    a: 'Kadmoon owns the software and licenses it to you for as long as the subscription is active. Your data belongs to you, and we export it whenever you ask, including when the subscription ends.',
  },
  {
    q: 'How is a marketing website priced?',
    a: 'A website is offered in two models: a one-time project, or an implementation fee followed by a fixed monthly fee for hosting, support and updates. A website has no amount per user. The amounts are set in the proposal.',
  },
  {
    q: 'How are Microsoft 365 solutions priced?',
    a: 'SharePoint, Power Apps and Power Automate solutions are built in your own Microsoft 365 tenant, so Kadmoon does not host them. There is an implementation fee, and then a monthly subscription that covers support and evolution: fixes, adjustments and new features. Microsoft licensing is separate.',
  },
  {
    q: 'Do you work with companies in Canada?',
    a: 'Yes. Kadmoon is a US company and works with businesses in the United States and Canada. Proposals and invoices are in US dollars.',
  },
  {
    q: 'What is priced separately?',
    a: 'Modernizing a legacy system and integrating systems already in place are scoped and priced after an assessment, and the two-month delivery time does not apply to modernization. A change outside the written scope is described and priced separately, and you decide whether to include it.',
  },
  {
    q: 'What if I am not sure what I need yet?',
    a: 'Book a 30-minute call and we help you shape it. Within one business day you get a scoped plan and a proposal, with no obligation.',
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
