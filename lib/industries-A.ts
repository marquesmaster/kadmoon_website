/**
 * Industry service pages, set A: property management, lease management and
 * real estate transaction management. Rendered at /services/<slug> with the
 * same template as the other service pages. Search terms from DataForSEO (US).
 * See CLAUDE.md for content rules: no prices, no invented clients or figures.
 */
import type { Service } from './services';

export const industriesA: Service[] = [
  {
    group: 'industry',
    slug: 'property-management-software',
    name: 'Property management',
    short: 'Properties, units, leases, rent and maintenance in one system',
    headline: 'Property management software',
    emphasis: 'built around your portfolio and your owners.',
    lead: 'Properties and units, leases, the rent roll and receivables, maintenance requests and owner statements in one system, with portals for tenants and owners.',
    problem:
      'Many property managers run the portfolio across a property platform, a maintenance app, a spreadsheet for unit turns and an inbox full of owner questions. Each tool holds part of the picture, and the month-end owner statement is assembled by hand. The processes that make your company different, such as your turn workflow, your owner reporting or your charge rules, end up outside the system. We build property management software around your portfolio and your way of working, so units, leases, money and maintenance share one record.',
    includes: [
      'Properties, buildings and units with status, type and history',
      'Leases with terms, renewals, deposits and recurring charges',
      'Rent roll and receivables with aging and collection steps',
      'Tenant portal for payments, requests and documents',
      'Maintenance requests and work orders with vendors and approval limits',
      'Owner statements and an owner portal with portfolio views',
      'Unit turns, inspections and make-ready tracking',
      'Reports on occupancy, collections, delinquency and maintenance',
    ],
    integrations:
      'Your accounting system or general ledger, bank and payment processors, tenant screening services, listing sites, e-signature, email and text messaging, and single sign-on.',
    notes: [
      'Trust accounting, security deposit handling and notice rules vary by state. They are defined with you and your advisers during scope and built as you specify.',
      'If you keep a packaged property platform for accounting, we can build the operational parts around it and integrate both.',
    ],
    faqs: [
      {
        q: 'What is property management software?',
        a: 'Property management software is the system a landlord or property manager uses to run rental properties: it holds the properties, units and tenants, tracks leases, bills and collects rent, manages maintenance requests and produces statements for owners.',
      },
      {
        q: 'What is a rent roll?',
        a: 'A rent roll is a list of the units in a property with the tenant, lease dates, scheduled rent, amounts paid and balance for each one. Property managers use it to follow collections, and lenders and buyers use it to understand the income of a property.',
      },
      {
        q: 'What features should property management software have?',
        a: 'At a minimum: properties and units, leases, rent billing and payments, receivables and late fees, maintenance requests, owner statements and reports. Most companies also want a tenant portal for online payments and requests, and an owner portal.',
      },
      {
        q: 'Should a property manager build custom software or buy a platform?',
        a: 'A manager with a conventional residential portfolio is usually well served by a packaged platform. A custom system makes sense when the business model, owner reporting or operational workflows do not fit the platform, or when the company wants maintenance, turns and owner communication in a system it owns.',
      },
      {
        q: 'Can custom property management software include tenant and owner portals?',
        a: 'Yes. Tenants sign in to pay rent, submit maintenance requests and see their documents. Owners sign in to see statements, occupancy and the work done on their properties. Both read the same data the management team works on.',
      },
    ],
    metaTitle: 'Custom Property Management Software',
    metaDescription:
      'Custom property management software: units, leases, rent roll, maintenance, owner statements and tenant portals. Fixed scope, monthly subscription.',
  },
  {
    group: 'industry',
    slug: 'lease-management-software',
    name: 'Lease management',
    short: 'Every lease, critical date and rent payment in one register',
    headline: 'Lease management software',
    emphasis: 'that never lets a notice date slip.',
    lead: 'A lease register for companies that rent their stores, offices and warehouses: key terms, critical dates, rent schedules, clauses and documents, with reminders that reach the right people in time.',
    problem:
      'A company with dozens of leased locations usually keeps its leases in folders and a spreadsheet of dates that one person maintains. Renewal options lapse because the notice deadline passed unnoticed, escalations are paid late or at the wrong amount, and nobody can answer quickly what the company owes in rent next year. Lease accounting adds another demand for complete and accurate lease data. We build lease management software around your portfolio, so every lease is abstracted once and every date, payment and decision has an owner.',
    includes: [
      'Lease register with premises, landlord, type, area and term',
      'Lease abstracts with key terms linked to the section of the lease',
      'Critical dates: notices, options, escalations and expirations',
      'Reminders that escalate until someone acknowledges them',
      'Base rent schedules with fixed, percentage or index escalations',
      'Monthly rent runs reconciled with landlord invoices',
      'Clause library, amendments and a document archive per lease',
      'Renew or exit decisions with owners, deadlines and history',
    ],
    integrations:
      'Your accounting or ERP system for payments and lease accounting entries, accounts payable, document storage, e-signature, email and calendar reminders, and single sign-on.',
    notes: [
      'Lease accounting under ASC 842 or IFRS 16 is defined with your accountants. The system can hold the data those calculations need and send it to your accounting system, or compute schedules to the rules you specify.',
      'Abstracting existing leases is often the largest preparation task. We plan it with you during scope.',
    ],
    faqs: [
      {
        q: 'What is lease management software?',
        a: 'Lease management software keeps a company\'s leases in one register: the premises, landlord, term, rent, clauses and documents of each lease, the critical dates that require action, and the schedule of rent payments. It is used by real estate, finance and legal teams.',
      },
      {
        q: 'What is a critical date in a lease?',
        a: 'A critical date is a date on which something must happen or a right is gained or lost: a renewal or termination notice deadline, an option exercise date, a rent escalation, a lease expiration or a reconciliation due date. Missing a notice deadline can mean losing a renewal option.',
      },
      {
        q: 'What is a lease abstract?',
        a: 'A lease abstract is a structured summary of a lease: parties, premises, term, rent and escalations, options, operating expense terms, assignment rules and other key clauses, each with a reference to the section of the lease it comes from.',
      },
      {
        q: 'Does lease management software handle ASC 842 and IFRS 16?',
        a: 'Both standards require lessees to recognize most leases on the balance sheet, which depends on complete lease data. A custom system can hold that data and feed your accounting tool, or calculate the schedules to rules your accountants define. The approach is decided with them during scope.',
      },
      {
        q: 'Who uses lease management software?',
        a: 'Companies that rent many locations, such as retailers, restaurant groups, clinics, banks and logistics companies. The real estate team manages decisions and dates, finance pays rent and reports lease accounting, and legal reviews clauses and amendments.',
      },
    ],
    metaTitle: 'Custom Lease Management Software',
    metaDescription:
      'Custom lease management software: lease register, abstracts, critical dates, rent schedules, escalations and documents. Fixed scope, monthly subscription.',
  },
  {
    group: 'industry',
    slug: 'real-estate-transaction-management',
    name: 'Real estate transactions',
    short: 'Every deal from contract to close, checked and paid correctly',
    headline: 'Real estate transaction management software',
    emphasis: 'for brokerages that run on deadlines.',
    lead: 'Every transaction from accepted contract to closing: key dates, document checklists, parties, broker compliance review and commission disbursements in one system.',
    problem:
      'A brokerage tracks its deals across a CRM, a transaction tool, e-signature, email and a commission spreadsheet. Coordinators keep deadlines in their own calendars, the broker reviews documents from an inbox, and commissions are calculated by hand at closing. When a file is missing a signature the week of closing, everyone finds out at once. We build real estate transaction management software around your deal types, your checklists and your agent plans, so every file shows what is due, what is missing and what is owed.',
    includes: [
      'Transactions by side and stage, with agent, price and closing date',
      'Key dates calculated from the effective date of the contract',
      'Document checklists by deal type, with due dates and owners',
      'Parties and contacts for each file, with messages from the file',
      'Broker compliance review queue with checks and notes to agents',
      'Commission calculation by agent plan, with splits, caps and fees',
      'Disbursement approval tied to the file being cleared',
      'Reports on pipeline, closings, review time and agent production',
    ],
    integrations:
      'Your real estate CRM, MLS or listing data, e-signature, document storage, accounting, email and text messaging, and single sign-on.',
    notes: [
      'Document requirements and record retention rules are set by your state and your brokerage. They are defined with you and your counsel during scope.',
    ],
    faqs: [
      {
        q: 'What is real estate transaction management software?',
        a: 'It is software that a brokerage uses to manage each deal from accepted contract to closing: the key dates, the required documents, the parties, the broker\'s review of the file and the commission paid at the end.',
      },
      {
        q: 'What does a transaction coordinator do?',
        a: 'A transaction coordinator manages the paperwork and deadlines of a real estate deal after the contract is signed. They track dates, collect documents and signatures, keep the agents, lender, title or closing attorney and clients informed, and prepare the file for broker review.',
      },
      {
        q: 'Why do brokers review transaction files?',
        a: 'A broker is responsible for supervising the agents of the brokerage. Reviewing each file before closing confirms that required documents are present, complete and signed, and lets the brokerage keep a complete record of every transaction.',
      },
      {
        q: 'Can transaction software calculate agent commissions?',
        a: 'Yes. A custom system applies each agent\'s plan, such as splits, caps, team shares and transaction fees, to the commission on the file, and holds the disbursement until the broker approves the file.',
      },
      {
        q: 'Does transaction management software replace a real estate CRM?',
        a: 'No. A CRM manages leads, clients and relationships before and after a deal. Transaction software manages the deal itself once a contract exists. The two should be connected so that contacts and property data move from one to the other without retyping.',
      },
    ],
    metaTitle: 'Custom Real Estate Transaction Management Software',
    metaDescription:
      'Custom real estate transaction management software: deadlines, checklists, broker review and commissions. Fixed scope, monthly subscription.',
  },
];
