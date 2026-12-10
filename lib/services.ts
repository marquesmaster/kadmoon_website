/** The service lines. Each one renders a page at /services/<slug>. */
export type Service = {
  slug: string;
  name: string;
  short: string;
  headline: string;
  emphasis: string;
  lead: string;
  problem: string;
  includes: string[];
  integrations: string;
  metaTitle: string;
  metaDescription: string;
  /** Extra blocks, used by the Microsoft line. */
  blocks?: { name: string; body: string }[];
  notes?: string[];
};

export const services: Service[] = [
  {
    slug: 'crm',
    name: 'CRM',
    short: 'Sales pipelines and customer operations',
    headline: 'A CRM built around',
    emphasis: 'how you actually sell.',
    lead: 'Pipelines, accounts, and automation shaped to your sales motion. Built from a proven base, tailored to your team, and launched in your environment.',
    problem:
      'Most teams outgrow the CRM they bought. The stages do not match how deals move, the fields nobody fills stay empty, and half the work ends up in spreadsheets on the side. We build a CRM around your actual sales motion, so the pipeline reflects reality and your team works inside one system.',
    includes: [
      'Pipelines and deal stages that match how you sell',
      'Accounts, contacts, and full activity history in one place',
      'Automation for follow-ups, reminders, and handoffs',
      'Quotes, proposals, and approvals built in',
      'Role-based access for reps, managers, and leadership',
      'Reporting and forecasts your team acts on',
    ],
    integrations:
      'Email and calendar, your website and lead forms, billing and invoicing, and the tools your team already runs.',
    metaTitle: 'Custom CRM Development',
    metaDescription:
      'A custom CRM built around how you sell: pipelines, accounts, automation, and reporting, from a proven base. Fixed scope, fixed price, you own the code.',
  },
  {
    slug: 'erp',
    name: 'ERP',
    short: 'Finance, inventory and operations in one',
    headline: 'An ERP that runs operations',
    emphasis: 'in one governed system.',
    lead: 'Finance, inventory, and operations in one place, with the roles, permissions, and audit trail a business needs. Tailored to your processes.',
    problem:
      'When finance, stock, and operations live in separate tools, every number has to be reconciled by hand and nobody trusts the total. We build an ERP that holds them in one governed system, so a sale, a shipment, and an invoice are the same event seen from three sides.',
    includes: [
      'Finance, invoicing, and reconciliation',
      'Inventory, orders, and fulfilment',
      'Purchasing, suppliers, and costs',
      'Operations workflows end to end',
      'Roles, permissions, and a full audit trail',
      'Reporting across the whole operation',
    ],
    integrations:
      'Accounting and payments, logistics and shipping, your CRM, and the systems you already depend on.',
    metaTitle: 'Custom ERP Development',
    metaDescription:
      'A custom ERP that runs finance, inventory, and operations in one governed system, with roles and an audit trail. Fixed scope, fixed price, you own the code.',
  },
  {
    slug: 'internal-tools',
    name: 'Internal tools',
    short: 'Replace spreadsheets and manual work',
    headline: 'Internal tools that replace',
    emphasis: 'the spreadsheet sprawl.',
    lead: 'The admin panels, dashboards, and workflow tools your team runs on, built to replace the spreadsheets and manual steps that slow the work down.',
    problem:
      'Every company runs on a few spreadsheets that were never meant to be systems. They break, they get copied, and only one person knows how they work. We turn that work into proper internal tools, so the process is reliable, shared, and faster for everyone who touches it.',
    includes: [
      'Custom dashboards and admin panels',
      'Approval flows and workflow automation',
      'Your data in one place, not ten tabs',
      'Back-office tools for the work your team repeats',
      'Role-based access and a clear audit trail',
      'Integrations with the systems you already run',
    ],
    integrations:
      'Your CRM and ERP, finance and HR tools, data warehouses, and the services your team works in day to day.',
    metaTitle: 'Custom Internal Tools and Admin Panels',
    metaDescription:
      'Custom internal tools, dashboards, and admin panels that replace spreadsheets and manual work, from a proven base. Fixed scope, fixed price, you own the code.',
  },
  {
    slug: 'project-platforms',
    name: 'Project platforms',
    short: 'The workflows your team delivers on',
    headline: 'A delivery platform built',
    emphasis: 'around your workflow.',
    lead: 'Projects, tasks, timelines, and client access in one platform, shaped to how your team delivers, with the gates and reporting you need to stay in control.',
    problem:
      'Generic project tools make your team adapt to their workflow. We build the platform around yours, so the stages, the handoffs, and the reporting match how delivery happens, and your clients see exactly what they should.',
    includes: [
      'Projects, tasks, and dependencies',
      'Timelines, milestones, and approval gates',
      'Client and partner portal access',
      'Time, cost, and margin tracking',
      'Resourcing and workload across teams',
      'Reporting for delivery and leadership',
    ],
    integrations:
      'Your CRM, finance and billing, calendars and email, and the tools your delivery team already uses.',
    metaTitle: 'Custom Project and Delivery Platforms',
    metaDescription:
      'A custom project and delivery platform built around your workflow: tasks, timelines, gates, client portals, and reporting. Fixed scope, fixed price, you own the code.',
  },
  {
    slug: 'web-apps',
    name: 'Websites and web apps',
    short: 'Fast, high-end, built to convert',
    headline: 'Websites and web apps,',
    emphasis: 'fast and built to convert.',
    lead: 'High-end marketing sites and web apps, built on a proven base, fast by default, and designed to turn visitors into customers.',
    problem:
      'A website is often the first system a customer touches, so it has to load fast, read as premium, and convert. We build marketing sites and web apps on the same proven foundations we use for everything else.',
    includes: [
      'Marketing sites that load fast and convert',
      'Web apps, portals, and customer dashboards',
      'A content setup your team can run',
      'SEO-ready and accessible by default',
      'Analytics and lead capture built in',
      'Built to scale as you grow',
    ],
    integrations:
      'Your CRM and marketing tools, analytics, payment and booking services, and your internal systems.',
    metaTitle: 'Custom Websites and Web Apps',
    metaDescription:
      'High-end custom websites and web apps, fast by default and built to convert, on a proven base. Fixed scope, fixed price, you own the code.',
  },
  {
    slug: 'microsoft-solutions',
    name: 'Microsoft solutions',
    short: 'SharePoint, Power Apps, Power Automate, Microsoft 365',
    headline: 'Business software on the',
    emphasis: 'Microsoft stack you already run.',
    lead: 'SharePoint, Power Apps, Power Automate, and Microsoft 365, used to build the systems your team works in every day. Fixed scope, fixed price, delivered in your own tenant.',
    problem:
      'Many companies already pay for Microsoft 365 and use a small part of it. Requests travel by email, approvals sit in inboxes, and documents are spread across personal drives. We build the process inside the tools your people already open every day, in your tenant and under the sign-in and permissions your IT team already manages. Where SharePoint and the Power Platform reach their limit, we write custom code and connect it to them.',
    includes: [
      'SharePoint intranets, document libraries, and structured lists',
      'Power Apps for requests, inspections, registrations, and field work',
      'Power Automate flows for approvals, notifications, and data sync',
      'Apps and tabs inside Microsoft Teams',
      'Sign-in and permissions through Microsoft Entra ID',
      'Custom code and APIs where the platform reaches its limit',
    ],
    integrations:
      'Outlook, Teams, Excel, and OneDrive, your ERP and CRM, SQL databases, and third-party services through connectors and APIs.',
    blocks: [
      {
        name: 'SharePoint',
        body: 'Intranets, document management with versioning and permissions, and lists that hold structured data for apps and flows.',
      },
      {
        name: 'Power Apps',
        body: 'Forms and apps for desktop and mobile that replace paper, email, and spreadsheets in day-to-day processes.',
      },
      {
        name: 'Power Automate',
        body: 'Approval chains, reminders, document generation, and data movement between Microsoft 365 and your other systems.',
      },
      {
        name: 'Microsoft 365 and Teams',
        body: 'The process shows up where the team already works: a Teams tab, an Outlook notification, an Excel export.',
      },
    ],
    notes: [
      'Everything is built in your Microsoft 365 tenant. Your company owns the apps, the flows, and the data.',
      'Microsoft licensing is separate and depends on your plan. During scoping we tell you which licenses the build needs.',
    ],
    metaTitle: 'SharePoint, Power Apps and Power Automate Development',
    metaDescription:
      'Business software built on Microsoft 365: SharePoint, Power Apps, and Power Automate, in your own tenant. Fixed scope and fixed price, with custom code where needed.',
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
