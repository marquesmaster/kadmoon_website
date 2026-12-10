/**
 * Additional service pages, chosen from keyword research (DataForSEO, US):
 * kinds of engagement ("solution") and kinds of system ("system"). They render
 * at /services/<slug> with the same template as the six core lines.
 * See CLAUDE.md for content rules: no prices, no invented clients or figures.
 */
import type { Service } from './services';

export const solutions: Service[] = [
  {
    group: 'solution',
    slug: 'ai-development',
    name: 'AI development',
    short: 'AI agents, assistants and automation inside your systems',
    headline: 'AI development for',
    emphasis: 'the systems your business runs on.',
    lead: 'AI agents, assistants, and document processing built into your CRM, ERP, or internal tools, with a person approving the steps that matter.',
    problem:
      'Most companies try AI in a separate chat window, disconnected from their data and their processes, so the answers are generic and nothing gets done with them. We build AI into the system where the work happens: it reads your records, prepares the next step, and hands it to a person for approval when the step has consequences.',
    includes: [
      'AI agents that prepare a task and wait for approval',
      'Assistants that answer from your own documents and records',
      'Data extraction from invoices, contracts, and forms',
      'Drafts of emails, quotes, and reports from system data',
      'Classification and routing of requests and tickets',
      'Logs of every AI action, with the source it used',
    ],
    integrations:
      'Your CRM, ERP, and internal tools, document storage, email, and the AI model provider chosen with you during scope.',
    faqs: [
      {
        q: 'What are generative AI development services?',
        a: 'They are services that build software features on top of large language models: assistants that answer from company documents, drafting of texts, extraction of data from files, and agents that carry out steps in a system. The work includes prompts, data access, evaluation, and controls on what the AI can do.',
      },
      {
        q: 'What can AI agents do for a business?',
        a: 'An AI agent can read a request, look up the related records, prepare the next step, and submit it for approval. Typical uses are triaging support tickets, preparing quotes, chasing missing documents, and filling in data from emails and files. Steps with consequences stay with a person.',
      },
      {
        q: 'Can AI be added to a system we already have?',
        a: 'Usually yes, if the system exposes its data through an API or a database. We add the AI feature next to the existing system and connect the two, so users keep working where they already work.',
      },
    ],
    metaTitle: 'AI Development Services: Agents, Chatbots and Automation',
    metaDescription:
      'AI development for business systems: AI agents, assistants, and document processing built into your CRM, ERP, or internal tools. Fixed scope, you own the code.',
    notes: [
      'Which data is sent to an AI model, and where it is stored, is decided with you during scope and written into the deliverable.',
      'AI model usage is billed by the provider and depends on volume. During scope we estimate it with you.',
    ],
  },
  {
    group: 'solution',
    slug: 'software-modernization',
    name: 'Software modernization',
    short: 'Replace or rebuild a legacy system without stopping the business',
    headline: 'Legacy software modernization,',
    emphasis: 'planned around the data you already have.',
    lead: 'We replace or rebuild an aging system on a current stack, migrate its data, and keep the business running during the change.',
    problem:
      'A legacy system usually still works, which is why it has not been replaced. The cost shows up elsewhere: only one person can change it, it does not connect to anything, and it runs on a server or a version nobody wants to touch. We map what the system does today, rebuild it on a current stack, and move the data with a tested migration.',
    includes: [
      'An inventory of what the current system does and who uses it',
      'A rebuild on a current, supported stack',
      'Data migration with validation before the switch',
      'A cutover plan with a way back if something fails',
      'Integrations the old system could not offer',
      'Documentation and handover of the new code',
    ],
    integrations:
      'The databases and files of the old system, your accounting and CRM tools, single sign-on, and the services the old system exchanged data with.',
    faqs: [
      {
        q: 'What is legacy software?',
        a: 'Legacy software is a system that still runs an important process but is built on technology that is outdated, unsupported, or hard to change. Typical signs are a single person who knows it, no integration with other systems, and dependence on old servers or versions.',
      },
      {
        q: 'What is legacy system modernization?',
        a: 'It is the work of moving a legacy system to current technology while keeping what it does for the business. Depending on the case, that means moving it to new infrastructure, rewriting parts of it, or rebuilding it and migrating the data.',
      },
      {
        q: 'What is an example of legacy modernization?',
        a: 'A common example is a desktop database application used by one department for many years. It is rebuilt as a web application with sign-in and roles, its data is migrated and validated, and it gains integrations with accounting and email that the old version could not have.',
      },
    ],
    metaTitle: 'Legacy Software Modernization Services',
    metaDescription:
      'Legacy software modernization services: we rebuild an aging system on a current stack, migrate the data, and plan the cutover. Fixed scope, you own the code.',
  },
  {
    group: 'solution',
    slug: 'saas-mvp-development',
    name: 'SaaS and MVP development',
    short: 'A first version of your product, built to be used by customers',
    headline: 'SaaS and MVP development,',
    emphasis: 'from scope to a product customers can use.',
    lead: 'A first version of your software product with accounts, billing hooks, and an admin area, built on a proven base and handed over with the code.',
    problem:
      'An MVP is often built as a prototype and then thrown away when the first customers arrive. We build the first version as a real product: it has user accounts, roles, an admin area, and a structure that accepts new features, so the team that takes it over continues from it.',
    includes: [
      'The core workflow your product exists for',
      'Sign-up, login, roles, and account management',
      'Multi-tenant structure for separate customers',
      'An admin area for your own team',
      'Subscription and payment integration',
      'Analytics on how customers use the product',
    ],
    integrations:
      'Payment and subscription providers, email delivery, analytics, single sign-on, and the third-party APIs your product depends on.',
    faqs: [
      {
        q: 'What is the MVP of a software product?',
        a: 'MVP stands for minimum viable product: the smallest version of a product that real customers can use and pay for. It covers one core workflow well and leaves secondary features for later versions.',
      },
      {
        q: 'What is the difference between an MVP and a PoC?',
        a: 'A proof of concept tests whether something is technically possible and is not meant for customers. An MVP is a working product in the hands of real users. A PoC answers a technical question, and an MVP answers a market question.',
      },
      {
        q: 'How much does MVP development cost?',
        a: 'The cost depends on the scope: how many modules, integrations, and users the system has. We agree the scope and the number before any work starts, and the packages are listed on our pricing page.',
      },
    ],
    metaTitle: 'SaaS and MVP Software Development',
    metaDescription:
      'SaaS development services and MVP software development: a first version of your product with accounts, roles, admin, and payments. Fixed scope, you own the code.',
  },
  {
    group: 'solution',
    slug: 'workflow-automation',
    name: 'Workflow automation',
    short: 'Approvals, handoffs and repetitive steps, automated',
    headline: 'Workflow automation software,',
    emphasis: 'built for the process you actually run.',
    lead: 'Requests, approvals, handoffs, and repetitive steps moved out of email and spreadsheets into a system that routes the work and records who did what.',
    problem:
      'A process that runs on email and spreadsheets depends on people remembering the next step. Requests wait in inboxes, nobody knows the status, and there is no record of who approved what. We build the process as software: each request has a form, a route, an owner, a deadline, and a history.',
    includes: [
      'Request forms with the fields each process needs',
      'Approval routes by amount, department, or type',
      'Reminders and escalation when a step is late',
      'Automatic document generation from request data',
      'Status visible to the requester at every step',
      'A full history of each decision for audits',
    ],
    integrations:
      'Email and calendar, Microsoft 365 or Google Workspace, your ERP and accounting tools, e-signature, and chat tools such as Teams or Slack.',
    faqs: [
      {
        q: 'What are examples of workflow automation?',
        a: 'Purchase requests routed to the right approver by amount, employee onboarding checklists, contract approval and signature, expense reports, customer onboarding, and incident handling. Each one has a form, a route, deadlines, and a record of decisions.',
      },
      {
        q: 'Does Microsoft Office have a workflow tool?',
        a: 'Yes. Microsoft 365 includes Power Automate, which builds flows for approvals, notifications, and data movement between Microsoft apps and other services. We use it when the company already runs on Microsoft 365, and write custom code when a process goes beyond what it handles well.',
      },
      {
        q: 'What is the difference between workflow automation and RPA?',
        a: 'Workflow automation moves a process through defined steps and people inside a system built for that. RPA uses software robots to operate existing screens the way a person would. RPA helps when a system has no API, and workflow automation is the more durable option when you control the system.',
      },
    ],
    metaTitle: 'Workflow Automation Software, Custom Built',
    metaDescription:
      'Custom workflow automation software for business processes: request forms, approval routes, reminders, and a full history. Fixed scope, you own the code.',
  },
  {
    group: 'solution',
    slug: 'system-integration',
    name: 'System integration',
    short: 'Your systems exchanging data without retyping',
    headline: 'System integration services',
    emphasis: 'for the tools you already run.',
    lead: 'APIs and integrations that move data between your CRM, ERP, accounting, e-commerce, and internal tools, with monitoring and error handling.',
    problem:
      'When systems do not talk to each other, people become the integration: they export, copy, paste, and retype. That costs hours and introduces errors that surface weeks later. We connect the systems so a record created in one place arrives in the others, and we make failures visible when they happen.',
    includes: [
      'API integration between two or more systems',
      'Custom APIs for systems that do not offer one',
      'Scheduled and real-time data synchronization',
      'Data mapping and validation rules',
      'Retry, error queues, and alerts',
      'A dashboard that shows what was synced and when',
    ],
    integrations:
      'CRM and ERP platforms, accounting and payment tools, e-commerce, shipping carriers, databases, and file-based exchanges such as CSV and SFTP.',
    faqs: [
      {
        q: 'What are the different types of integrations?',
        a: 'The main types are API integrations, where systems call each other directly, file-based exchanges such as CSV over SFTP, database-level integrations, EDI with trading partners, and event-based integrations where one system notifies others of a change. The right type depends on what each system supports.',
      },
      {
        q: 'Is API replacing EDI?',
        a: 'APIs are used for most new integrations because they are faster to build and work in real time. EDI remains standard in retail, logistics, and healthcare, where partners require it. Many companies run both, and an integration layer translates between them.',
      },
      {
        q: 'What is an IT integration?',
        a: 'An IT integration is a connection that lets two systems exchange data automatically, so information entered in one appears in the other without retyping. It includes the mapping of fields, the rules for conflicts, and the handling of errors.',
      },
    ],
    metaTitle: 'System Integration and API Integration Services',
    metaDescription:
      'System integration services and API integration: your CRM, ERP, accounting, and internal tools exchanging data, with monitoring. Fixed scope, you own the code.',
  },
  {
    group: 'solution',
    slug: 'client-portals',
    name: 'Client portals',
    short: 'A secure place for your customers to self-serve',
    headline: 'A client portal built',
    emphasis: 'on top of your own data.',
    lead: 'A secure portal where your customers see their orders, documents, invoices, and requests, connected to the systems your team already uses.',
    problem:
      'Customers ask for the same things by email and phone: the status of an order, a copy of an invoice, a document to sign. Each answer takes someone on your team a few minutes. A client portal gives customers that information directly, from the same data your team works on.',
    includes: [
      'Secure login for each customer and their users',
      'Orders, projects, or cases with live status',
      'Documents and invoices to view and download',
      'Requests and messages tied to the right record',
      'Online approval, signature, and payment',
      'An admin area to manage access by customer',
    ],
    integrations:
      'Your CRM and ERP, accounting and billing, document storage, e-signature, payment providers, and single sign-on.',
    faqs: [
      {
        q: 'What is client portal software?',
        a: 'Client portal software gives your customers a secure website where they sign in to see information that belongs to them: orders, documents, invoices, project status, and messages. It reduces email and phone requests because customers find the answer themselves.',
      },
      {
        q: 'Can you give some examples of customer portals?',
        a: 'A law firm sharing case documents with clients, a manufacturer showing order status and invoices to distributors, an agency showing project progress and approvals, and a service company where customers book visits and see history. Each one exposes part of an internal system to the customer.',
      },
      {
        q: 'How do I set up a client portal?',
        a: 'Start by listing what customers ask for most often, then decide which of that data can be shown and to whom. The portal is then built on top of the system that holds the data, with secure login and permissions per customer. We define that list with you during scope.',
      },
    ],
    metaTitle: 'Custom Client Portal Development',
    metaDescription:
      'Custom client portal development: a secure customer portal for orders, documents, invoices, and requests, connected to your systems. Fixed scope, you own the code.',
  },
  {
    group: 'system',
    slug: 'field-service-management',
    name: 'Field service management',
    short: 'Jobs, technicians and schedules in one system',
    headline: 'Field service management software',
    emphasis: 'shaped to how your crews work.',
    lead: 'Scheduling, dispatch, job details, and invoicing for field teams, with a mobile app for technicians and a live board for the office.',
    problem:
      'Off-the-shelf field service software assumes a standard job. When your jobs have their own checklists, pricing rules, or approval steps, the team works around the tool with paper and phone calls. We build the system around your job types, so the office schedules, the technician executes, and the invoice comes from what was actually done.',
    includes: [
      'Scheduling and dispatch board by crew and region',
      'A mobile app for technicians, usable offline',
      'Job checklists, photos, and customer signature',
      'Parts and materials used on each job',
      'Quotes and invoices generated from the job',
      'Service history by customer and by equipment',
    ],
    integrations:
      'Accounting and invoicing, your CRM, maps and routing, inventory, payment providers, and SMS or email notifications to customers.',
    faqs: [
      {
        q: 'What is field service management software?',
        a: 'Field service management software, often shortened to FSM, plans and tracks work done at customer sites. It covers scheduling, dispatch, job details on a mobile app, parts used, and invoicing after the job.',
      },
      {
        q: 'What is the difference between CRM and FSM?',
        a: 'A CRM manages the relationship and the sale: contacts, deals, quotes. FSM manages the delivery of the service: who goes where, when, and what was done. Service companies often need both, connected so a sold job becomes a scheduled visit.',
      },
      {
        q: 'When does custom field service software make sense?',
        a: 'When your jobs have checklists, pricing, or approval steps that packaged tools cannot model, or when per-user licences grow faster than the business. If a packaged product already fits your job types, it is usually the faster choice.',
      },
    ],
    metaTitle: 'Custom Field Service Management Software',
    metaDescription:
      'Custom field service management software: scheduling, dispatch, a mobile app for technicians, and invoicing from the job. Fixed scope, you own the code.',
  },
  {
    group: 'system',
    slug: 'inventory-management',
    name: 'Inventory management',
    short: 'Stock, warehouses and reorder points under control',
    headline: 'Inventory management software',
    emphasis: 'that matches your warehouses.',
    lead: 'Stock by location, receiving, transfers, counts, and reorder rules in one system, connected to sales and purchasing.',
    problem:
      'Inventory in a spreadsheet is always a little wrong, and nobody knows by how much until a sale cannot ship. Generic inventory tools rarely match how your warehouses, units, and lots work. We build inventory management around your locations and your rules, so stock on screen matches stock on the shelf.',
    includes: [
      'Stock by warehouse, location, lot, and serial number',
      'Receiving, transfers, and picking with barcode scanning',
      'Reorder points and purchase suggestions',
      'Cycle counts and adjustment history',
      'Reserved stock tied to open sales orders',
      'Reports on turnover, value, and slow items',
    ],
    integrations:
      'Your ERP and accounting, e-commerce and sales channels, purchasing, shipping carriers, and barcode or label hardware.',
    faqs: [
      {
        q: 'What is FIFO, LIFO, and JIT?',
        a: 'FIFO, first in first out, sells or uses the oldest stock first. LIFO, last in first out, uses the newest first and is mainly an accounting method. JIT, just in time, keeps stock low and orders materials close to when they are needed. An inventory system should support the method your operation and your accountant use.',
      },
      {
        q: 'What are the main types of inventory?',
        a: 'Common categories are raw materials, work in progress, finished goods, maintenance and repair supplies, goods in transit, safety stock, and consignment stock. Which ones matter depends on whether the company manufactures, distributes, or sells at retail.',
      },
      {
        q: 'How much is inventory software?',
        a: 'The cost depends on the scope: how many modules, integrations, and users the system has. We agree the scope and the number before any work starts, and the packages are listed on our pricing page.',
      },
    ],
    metaTitle: 'Custom Inventory Management Software',
    metaDescription:
      'Custom inventory management software: stock by warehouse and lot, receiving, transfers, counts, and reorder rules. Fixed scope, you own the code.',
  },
  {
    group: 'system',
    slug: 'transportation-management',
    name: 'Transportation and dispatch',
    short: 'Loads, routes, drivers and delivery status',
    headline: 'Transportation management software',
    emphasis: 'for your loads, routes, and drivers.',
    lead: 'A transportation management and dispatch system for shipments, routes, drivers, and delivery status, with customer notifications and billing.',
    problem:
      'Dispatch often runs on a whiteboard, a spreadsheet, and a phone. That works until volume grows and customers start asking where each load is. We build a system where every shipment has a route, a driver, a status, and a document trail, and where the customer sees the same status your dispatcher sees.',
    includes: [
      'Shipment and load planning with a dispatch board',
      'Driver and vehicle assignment and availability',
      'Live status and a map of active shipments',
      'Proof of delivery with photo and signature',
      'Customer notifications and a tracking page',
      'Rating, invoicing, and carrier settlement',
    ],
    integrations:
      'GPS and telematics, maps and routing, accounting, your ERP or order system, EDI with partners, and SMS or email notifications.',
    faqs: [
      {
        q: 'What is transportation management software?',
        a: 'Transportation management software, or TMS, plans and tracks the movement of goods. It covers loads, routes, carriers or drivers, delivery status, documents, and freight billing.',
      },
      {
        q: 'What is the difference between a TMS and dispatch software?',
        a: 'Dispatch software focuses on assigning drivers and vehicles to jobs and following them during the day. A TMS covers a wider scope: planning loads, choosing carriers, rating, documents, and settlement. Smaller fleets often need the dispatch part first.',
      },
      {
        q: 'How much does TMS software cost?',
        a: 'The cost depends on the scope: how many modules, integrations, and users the system has. We agree the scope and the number before any work starts, and the packages are listed on our pricing page.',
      },
    ],
    metaTitle: 'Custom Transportation Management and Dispatch Software',
    metaDescription:
      'Custom transportation management software and dispatch software: loads, routes, drivers, live status, and billing in one system. Fixed scope, you own the code.',
  },
  {
    group: 'system',
    slug: 'order-management',
    name: 'Order management',
    short: 'Orders from every channel, from entry to delivery',
    headline: 'An order management system',
    emphasis: 'that follows each order to delivery.',
    lead: 'Orders from every channel in one place, with stock allocation, fulfilment, invoicing, and returns tied to the same record.',
    problem:
      'Orders arrive by e-commerce, email, phone, and sales reps, and each channel ends up with its own process. Stock is promised twice, and nobody can say where an order stands without checking three places. We build one order management system that receives every order, allocates stock, and follows it through fulfilment and invoicing.',
    includes: [
      'Order capture from e-commerce, EDI, and manual entry',
      'Stock allocation and backorder handling',
      'Pricing rules, discounts, and approvals',
      'Pick, pack, and ship workflow',
      'Invoices, credit notes, and returns',
      'Order status for customers and sales reps',
    ],
    integrations:
      'E-commerce platforms and marketplaces, your ERP and accounting, inventory, shipping carriers, payment providers, and your CRM.',
    faqs: [
      {
        q: 'What does order management system mean?',
        a: 'An order management system, or OMS, is software that receives orders from every sales channel and follows each one through stock allocation, fulfilment, shipping, invoicing, and returns.',
      },
      {
        q: 'What is the purpose of an OMS?',
        a: 'Its purpose is to give the company one view of every order and of the stock promised to it. That prevents selling the same item twice, shortens the time to ship, and lets sales and support answer status questions from one screen.',
      },
      {
        q: 'How much does an order management system cost?',
        a: 'The cost depends on the scope: how many modules, integrations, and users the system has. We agree the scope and the number before any work starts, and the packages are listed on our pricing page.',
      },
    ],
    metaTitle: 'Custom Order Management System',
    metaDescription:
      'A custom order management system: orders from every channel, stock allocation, fulfilment, invoicing, and returns in one record. Fixed scope, you own the code.',
  },
  {
    group: 'system',
    slug: 'work-order-management',
    name: 'Work order management',
    short: 'Maintenance requests, assets and preventive plans',
    headline: 'Work order management software',
    emphasis: 'for your assets and maintenance team.',
    lead: 'Maintenance requests, work orders, preventive plans, and asset history in one system, with a mobile view for the people doing the work.',
    problem:
      'Maintenance requests come by phone, in hallways, and on paper, and the work that gets done is whatever was asked last. Without a record, nobody knows what was fixed, how long it took, or which asset keeps failing. We build work order software around your assets and your team, so every request becomes an order with an owner, a priority, and a history.',
    includes: [
      'Request intake by form, email, or QR code on the asset',
      'Work orders with priority, owner, and due date',
      'Preventive maintenance plans by calendar or usage',
      'Asset register with history and documents',
      'Parts and labor recorded on each order',
      'Reports on backlog, response time, and cost by asset',
    ],
    integrations:
      'Your ERP and purchasing, inventory of spare parts, building or equipment sensors, email and chat notifications, and single sign-on.',
    faqs: [
      {
        q: 'What does a work order do?',
        a: 'A work order is the record that authorizes and describes a piece of maintenance or repair work: what has to be done, on which asset, by whom, and by when. When it is closed it also records the time, parts, and cost.',
      },
      {
        q: 'What is a CMMS?',
        a: 'CMMS stands for computerized maintenance management system. It is software that holds the asset register, work orders, preventive maintenance plans, and spare parts for a maintenance team. Work order software is the core of a CMMS.',
      },
      {
        q: 'What is the difference between preventive and corrective maintenance?',
        a: 'Corrective maintenance fixes something after it fails. Preventive maintenance is scheduled in advance by calendar or by usage to reduce failures. A work order system plans the preventive work and records the corrective work, so you can see which assets fail most.',
      },
    ],
    metaTitle: 'Custom Work Order Management Software',
    metaDescription:
      'Custom work order management software: maintenance requests, work orders, preventive plans, and asset history, with mobile access. Fixed scope, you own the code.',
  },
  {
    group: 'system',
    slug: 'estimating-and-quoting',
    name: 'Estimating and quoting',
    short: 'Estimates and quotes built from your own pricing rules',
    headline: 'Estimating and quoting software',
    emphasis: 'that follows your pricing rules.',
    lead: 'Estimates and quotes built from your own price lists, labor rates, and margins, with approvals and a document your customer can sign.',
    problem:
      'Estimates built in spreadsheets depend on the person who made the spreadsheet. Prices go out of date, formulas break, and two estimators quote the same job differently. We build estimating and quoting software on your price lists and rules, so every quote uses the same logic and the same current numbers.',
    includes: [
      'Price lists, labor rates, and assemblies in one place',
      'Estimate templates by job or product type',
      'Margin, discount, and approval rules',
      'Quote documents with your layout and terms',
      'Online acceptance and e-signature',
      'Conversion of an accepted quote into an order or job',
    ],
    integrations:
      'Your CRM, ERP and accounting, supplier price files, e-signature, and the order or project system that receives accepted quotes.',
    faqs: [
      {
        q: 'What is Configure Price Quote software?',
        a: 'Configure, price, quote software, or CPQ, helps sales teams build a quote for products with many options. It applies configuration rules, pricing, and discounts, and produces the quote document. Custom quoting software does the same with rules specific to one company.',
      },
      {
        q: 'Can AI prepare estimates and quotes?',
        a: 'AI can draft an estimate from a request, a drawing, or past jobs, and it saves time on the first version. The numbers still have to come from your current price lists and rules, and a person should review the quote before it goes to the customer.',
      },
      {
        q: 'What is the difference between an estimate and a quote?',
        a: 'An estimate is an approximate cost based on the information available, and it can change. A quote is a fixed offer for a defined scope, valid for a set period. Estimating software often produces both from the same data.',
      },
    ],
    metaTitle: 'Custom Estimating and Quoting Software',
    metaDescription:
      'Custom estimating software and quoting software built on your price lists, labor rates, and margin rules, with approvals and e-signature. Fixed scope, you own the code.',
  },
];
