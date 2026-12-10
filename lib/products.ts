// Product (what-we-build) detail content. Each product gets its own page at
// /services/<slug>, rendered by app/services/[slug]/page.tsx. Copy is
// outcome-led and follows the custom-software positioning: proven base, senior
// team, advanced AI, fixed scope and price, you own the code. No invented
// clients, numbers, or testimonials.

export type Product = {
  slug: string;
  name: string; // short label for nav, cards, cross-links
  phrase: string; // natural noun phrase for 'built around your ...' / 'build your ...'
  navDesc: string; // one line for the nav panel and footer
  title: string; // page H1
  lead: string; // hero paragraph
  overview: string; // what it is, in plain terms
  capabilities: string[]; // what it does / what can be built
  integrations: string; // what it connects to
  image: string; // meshy render
  imageAlt: string;
  metaTitle: string;
  metaDescription: string;
};

export const products: Product[] = [
  {
    slug: 'crm',
    name: 'CRM',
    phrase: 'CRM',
    navDesc: 'Sales pipelines and customer operations',
    title: 'A CRM built around how you actually sell',
    lead: 'Pipelines, accounts, and automation shaped to your sales motion, not a generic tool you bend to fit. Built from a proven base, tailored to your team, and launched in your environment.',
    overview:
      'Most teams outgrow the CRM they bought. The stages do not match how deals really move, the fields nobody fills stay empty, and half the work ends up in spreadsheets on the side. We build a CRM around your actual sales motion, so the pipeline reflects reality and your team works inside one system instead of around it.',
    capabilities: [
      'Pipelines and deal stages that match how you sell',
      'Accounts, contacts, and full activity history in one place',
      'Automation for follow-ups, reminders, and handoffs',
      'Quotes, proposals, and approvals built in',
      'Role-based access for reps, managers, and leadership',
      'Reporting and forecasts your team acts on',
    ],
    integrations:
      'Email and calendar, your website and lead forms, billing and invoicing, and the tools your team already runs.',
    image: '/images/products/crm.webp',
    imageAlt: 'A network of connected nodes, representing a CRM that links accounts, contacts, and activity.',
    metaTitle: 'Custom CRM Development | Kadmoon',
    metaDescription:
      'A custom CRM built around how you sell: pipelines, accounts, automation, and reporting, from a proven base. Fixed scope, fixed price, you own the code.',
  },
  {
    slug: 'erp',
    name: 'ERP',
    phrase: 'ERP',
    navDesc: 'Finance, inventory and operations in one',
    title: 'An ERP that runs operations in one governed system',
    lead: 'Finance, inventory, and operations in one place, with the roles, permissions, and audit trail a real business needs. Tailored to your processes, not a template you conform to.',
    overview:
      'When finance, stock, and operations live in separate tools, every number has to be reconciled by hand and nobody trusts the total. We build an ERP that holds them in one governed system, so a sale, a shipment, and an invoice are the same event seen from three sides.',
    capabilities: [
      'Finance, invoicing, and reconciliation',
      'Inventory, orders, and fulfilment',
      'Purchasing, suppliers, and costs',
      'Operations workflows end to end',
      'Roles, permissions, and a full audit trail',
      'Reporting across the whole operation',
    ],
    integrations:
      'Accounting and payments, logistics and shipping, your CRM, and the systems you already depend on.',
    image: '/images/products/erp.webp',
    imageAlt: 'A unified core of stacked glass modules, representing an ERP that holds operations in one system.',
    metaTitle: 'Custom ERP Development | Kadmoon',
    metaDescription:
      'A custom ERP that runs finance, inventory, and operations in one governed system, with roles and an audit trail. Fixed scope, fixed price, you own the code.',
  },
  {
    slug: 'management-tools',
    name: 'Management tools',
    phrase: 'internal tools',
    navDesc: 'Replace spreadsheets and manual work',
    title: 'Internal tools that replace the spreadsheet sprawl',
    lead: 'The admin panels, dashboards, and workflow tools your team runs on, built to replace the spreadsheets and manual steps that slow everything down.',
    overview:
      'Every company runs on a few spreadsheets that were never meant to be systems. They break, they get copied, and only one person really knows how they work. We turn that work into proper internal tools, so the process is reliable, shared, and faster for everyone who touches it.',
    capabilities: [
      'Custom dashboards and admin panels',
      'Approval flows and workflow automation',
      'Your data in one place, not ten tabs',
      'Back-office tools for the work your team repeats',
      'Role-based access and a clear audit trail',
      'Integrations with the systems you already run',
    ],
    integrations:
      'Your CRM and ERP, finance and HR tools, data warehouses, and the services your team works in day to day.',
    image: '/images/products/management-tools.webp',
    imageAlt: 'A glass control console with panels and controls, representing custom internal management tools.',
    metaTitle: 'Custom Internal Tools & Admin Panels | Kadmoon',
    metaDescription:
      'Custom internal tools, dashboards, and admin panels that replace spreadsheets and manual work, from a proven base. Fixed scope, fixed price, you own the code.',
  },
  {
    slug: 'project-platforms',
    name: 'Project platforms',
    phrase: 'delivery platform',
    navDesc: 'The workflows your team runs on',
    title: 'A delivery platform built around your workflow',
    lead: 'Projects, tasks, timelines, and client access in one platform, shaped to how your team actually delivers, with the gates and reporting you need to stay in control.',
    overview:
      'Generic project tools make your team adapt to their workflow. We build the platform around yours, so the stages, the handoffs, and the reporting match how delivery really happens, and your clients see exactly what they should.',
    capabilities: [
      'Projects, tasks, and dependencies',
      'Timelines, milestones, and approval gates',
      'Client and partner portal access',
      'Time, cost, and margin tracking',
      'Resourcing and workload across teams',
      'Reporting for delivery and leadership',
    ],
    integrations:
      'Your CRM, finance and billing, calendars and email, and the tools your delivery team already uses.',
    image: '/images/products/project-platforms.webp',
    imageAlt: 'A flowing path of connected nodes, representing a project and delivery platform.',
    metaTitle: 'Custom Project & Delivery Platforms | Kadmoon',
    metaDescription:
      'A custom project and delivery platform built around your workflow: tasks, timelines, gates, client portals, and reporting. Fixed scope, fixed price, you own the code.',
  },
  {
    slug: 'websites',
    name: 'Websites & web apps',
    phrase: 'website or web app',
    navDesc: 'High-end, fast, built to convert',
    title: 'Websites and web apps, fast and built to convert',
    lead: 'High-end marketing sites and web apps, built on a proven base, fast by default, and designed to turn visitors into customers.',
    overview:
      'A site is not a brochure, it is the first system a customer touches. We build marketing sites and web apps that load fast, read as premium, and are built to convert, on the same proven foundations we use for everything else.',
    capabilities: [
      'Marketing sites that load fast and convert',
      'Web apps, portals, and customer dashboards',
      'A content setup your team can run',
      'SEO-ready and accessible by default',
      'Analytics and lead capture built in',
      'Built to scale as you grow',
    ],
    integrations:
      'Your CRM and marketing tools, analytics, payment and booking services, and your internal systems.',
    image: '/images/products/websites.webp',
    imageAlt: 'A glass browser window with layered panels, representing high-end websites and web apps.',
    metaTitle: 'Custom Websites & Web Apps | Kadmoon',
    metaDescription:
      'High-end custom websites and web apps, fast by default and built to convert, on a proven base. Fixed scope, fixed price, you own the code.',
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
