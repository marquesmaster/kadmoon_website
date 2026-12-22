/** The service lines. Each one renders a page at /services/<slug>. */
import { solutions } from './solutions';
import { industries } from './industries';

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
  /** Sets of systems sold together, used by the solutions hub page. Each system is a service slug. */
  combos?: { name: string; systems: string[]; body: string }[];
  /** core: the six service lines. solution: a kind of engagement. system: a kind of system. industry: a system for one industry. */
  group?: 'core' | 'solution' | 'system' | 'industry';
  /** Questions people search for, answered. Rendered with FAQ structured data. */
  faqs?: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: 'crm',
    name: 'CRM',
    short: 'Sales pipelines and customer operations',
    headline: 'A CRM built around',
    emphasis: 'how you actually sell.',
    lead: 'Pipelines, accounts, and automation shaped to your sales motion. Built from our ready CRM, tailored to your team, and hosted by Kadmoon as a monthly subscription.',
    problem:
      'Most teams outgrow the CRM they bought. The stages do not match how deals move, required fields stay empty, and part of the work ends up in spreadsheets outside the CRM. We build a CRM around your actual sales motion, so the pipeline reflects reality and your team works inside one system.',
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
    faqs: [
      {
        q: 'Can I build a CRM in Excel?',
        a: 'You can track contacts and deals in a spreadsheet, and many small teams start that way. It stops working when several people edit at once, when you need reminders and history, or when the pipeline has to feed reports and quotes. At that point a CRM, bought or custom, replaces the file.',
      },
      {
        q: 'Can ChatGPT build me a CRM?',
        a: 'An AI assistant can generate parts of the code and help design the data model. A CRM your company depends on also needs sign-in, permissions, backups, integrations, and someone accountable for how it behaves in production. We use AI for the heavy lifting, and a senior engineer reviews every step.',
      },
      {
        q: 'How much does it cost to create a CRM?',
        a: 'The price has two parts: an implementation fee paid once, and a monthly subscription for the system, made of a base amount plus an amount per active user. The amounts depend on the scope and the number of users, and you receive them in a written proposal before any work starts.',
      },
    ],
    metaTitle: 'Custom CRM Systems and CRM Development Services',
    metaDescription:
      'Custom CRM development: a CRM system built around how you sell, with pipelines, accounts, automation, and reporting. Fixed scope, monthly subscription.',
  },
  {
    slug: 'erp',
    name: 'ERP',
    short: 'Finance, inventory and operations in one',
    headline: 'An ERP that runs operations',
    emphasis: 'in one governed system.',
    lead: 'Finance, inventory, and operations in one place, with the roles, permissions, and audit trail a business needs. Tailored to your processes.',
    problem:
      'When finance, stock, and operations live in separate tools, every number has to be reconciled by hand and the totals often do not match. We build an ERP that holds them in one governed system, so a sale, its shipment, and its invoice are linked records in the same database.',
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
    faqs: [
      {
        q: 'What is a custom ERP system?',
        a: 'A custom ERP is a system built for one company that holds finance, inventory, purchasing, and operations in the same database. It follows your processes and terms. A packaged ERP offers standard processes that the company configures and adapts to.',
      },
      {
        q: 'Can you build your own ERP?',
        a: 'Yes. Companies build their own ERP when packaged products do not fit how they operate. The practical path is to start with the modules that hurt most, such as orders, stock, and invoicing, and add others later on the same base.',
      },
      {
        q: 'How much does a custom ERP cost?',
        a: 'The price has two parts: an implementation fee paid once, and a monthly subscription for the system, made of a base amount plus an amount per active user. The amounts depend on the scope and the number of users, and you receive them in a written proposal before any work starts.',
      },
    ],
    metaTitle: 'Custom ERP Software and ERP Development',
    metaDescription:
      'Custom ERP development: an ERP system that runs finance, inventory, and operations in one place, with roles and an audit trail. Fixed scope, monthly subscription.',
  },
  {
    slug: 'internal-tools',
    name: 'Internal tools',
    short: 'Replace spreadsheets and manual work',
    headline: 'Internal tools that replace',
    emphasis: 'the spreadsheet sprawl.',
    lead: 'The admin panels, dashboards, and workflow tools your team runs on, built to replace the spreadsheets and manual steps that slow the work down.',
    problem:
      'Many companies run key processes on spreadsheets that were not designed as systems. They break when they are copied, and often only one person knows how they work. We turn that work into proper internal tools, so the process is reliable, shared, and faster for everyone who touches it.',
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
    faqs: [
      {
        q: 'What are examples of internal tools?',
        a: 'Admin panels, approval and request systems, dashboards for operations, back-office tools for support and finance, scheduling boards, and data entry apps that replace shared spreadsheets. They are used by employees, not by customers.',
      },
      {
        q: 'What is internal software?',
        a: 'Internal software is software a company builds or adapts for its own staff, to run processes that are specific to the business. It is not sold as a product. Its value comes from fitting the process exactly and connecting to the company\'s other systems.',
      },
      {
        q: 'What is business process automation?',
        a: 'Business process automation is the use of software to carry out the repeated steps of a process: routing a request, asking for an approval, creating a document, updating a record. People still decide the cases that need judgment, and the software handles the routine around them.',
      },
    ],
    metaTitle: 'Internal Tools and Business Process Automation',
    metaDescription:
      'Custom internal tools, dashboards, and admin panels that automate business processes and replace spreadsheets and manual work. Fixed scope, monthly subscription.',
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
    faqs: [
      {
        q: 'What is the purpose of project management software?',
        a: 'It gives a team one place for tasks, owners, dates, and status, so everyone sees the same plan and the same progress. For companies that deliver work to clients, it also records hours and costs and shows the client what has been done.',
      },
      {
        q: 'When does custom project management software make sense?',
        a: 'When your delivery has stages, approvals, or billing rules that generic tools cannot represent, or when the project data has to connect to your CRM, finance, and client portal. If a standard tool already matches how you work, it is usually the better choice.',
      },
    ],
    metaTitle: 'Custom Project Management Software Development',
    metaDescription:
      'Custom project management software built around your workflow: tasks, timelines, approval gates, client portals, and reporting. Fixed scope, monthly subscription.',
  },
  {
    slug: 'web-apps',
    name: 'Websites and web apps',
    short: 'Fast, high-end, built to convert',
    headline: 'Websites and web apps,',
    emphasis: 'fast and built to convert.',
    lead: 'High-end marketing sites and web apps, built on a proven base, fast by default, and designed to turn visitors into customers.',
    problem:
      'A website is often the first system a customer touches, so it has to load fast and make the next step clear. We build marketing sites and web apps on the same proven foundations we use for everything else.',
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
    faqs: [
      {
        q: 'What does a web application developer do?',
        a: 'A web application developer builds software that runs in the browser: the screens users see, the server logic behind them, the database, and the integrations. In a business system that includes sign-in, permissions, performance, and security.',
      },
      {
        q: 'What is the difference between a website and a web app?',
        a: 'A website mainly presents content to visitors. A web app lets users sign in and do work: place orders, manage records, approve requests. Many companies need both, a marketing website and an application behind a login.',
      },
      {
        q: 'How much does it cost to develop a web app?',
        a: 'The price has two parts: an implementation fee paid once, and a monthly subscription for the system, made of a base amount plus an amount per active user. The amounts depend on the scope and the number of users, and you receive them in a written proposal before any work starts.',
      },
    ],
    metaTitle: 'Web Application Development Services and Websites',
    metaDescription:
      'Web application development services: custom web apps, portals, and marketing websites, fast by default and built to convert. Fixed scope, monthly subscription.',
  },
  {
    slug: 'microsoft-solutions',
    name: 'Microsoft solutions',
    short: 'SharePoint, Power Apps, Power Automate, Microsoft 365',
    headline: 'Business software on the',
    emphasis: 'Microsoft stack you already run.',
    lead: 'SharePoint, Power Apps, Power Automate, and Microsoft 365, used to build the systems your team works in every day. Fixed scope, delivered in your own tenant.',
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
      'Everything is built in your Microsoft 365 tenant, where the apps, the flows, and the data stay.',
      'After the implementation, a monthly subscription covers support and evolution: fixes, adjustments, and new features on what was built.',
      'Microsoft licensing is separate and depends on your plan. During scoping we tell you which licenses the build needs.',
    ],
    faqs: [
      {
        q: 'What does a SharePoint consultant do?',
        a: 'A SharePoint consultant plans the structure of sites, libraries, lists, and permissions, builds forms and automations with Power Apps and Power Automate, and migrates content from file servers or older versions. The work usually ends with documentation and training for site owners.',
      },
      {
        q: 'Is SharePoint going end of life?',
        a: 'SharePoint in Microsoft 365 is an actively developed product. Older on-premises versions of SharePoint Server do have end-of-support dates, so companies on those versions should check the Microsoft lifecycle pages and plan a migration.',
      },
      {
        q: 'Does Microsoft 365 have a CRM?',
        a: 'Microsoft 365 does not include a CRM. Microsoft sells Dynamics 365 Sales as a separate product. Some companies build a light CRM on SharePoint lists and Power Apps, which works for simple pipelines and reaches its limit with complex data and reporting.',
      },
      {
        q: 'What does a Power Apps developer do?',
        a: 'A Power Apps developer builds forms and apps on the Power Platform, connects them to data in SharePoint, Dataverse, or SQL, and automates the steps around them with Power Automate. For larger apps the work includes data modeling, security roles, and deployment between environments.',
      },
    ],
    metaTitle: 'SharePoint, Power Apps and Microsoft 365 Consulting',
    metaDescription:
      'SharePoint consulting and development, Power Apps, and Power Automate: business software built in your own Microsoft 365 tenant, with custom code where needed.',
  },
];

/** Core lines, the solution and system pages from lib/solutions.ts and the industry pages from lib/industries.ts. */
export const allServices: Service[] = [...services, ...solutions, ...industries];

export function getService(slug: string) {
  return allServices.find((s) => s.slug === slug);
}
