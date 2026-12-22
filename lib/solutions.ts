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
      'AI development for business systems: AI agents, assistants, and document processing built into your CRM, ERP, or internal tools. Fixed scope, monthly subscription.',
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
      'Documentation of the new system',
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
      'Legacy software modernization services: we rebuild an aging system on a current stack, migrate the data, and plan the cutover. Scoped after an assessment.',
  },
  {
    group: 'solution',
    slug: 'saas-mvp-development',
    name: 'SaaS and MVP development',
    short: 'A first version of your product, built to be used by customers',
    headline: 'SaaS and MVP development,',
    emphasis: 'from scope to a product customers can use.',
    lead: 'A first version of your software product with accounts, billing hooks, and an admin area, built on a proven base and run as a monthly platform subscription.',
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
        a: 'The price has two parts: an implementation fee paid once, and a monthly subscription for the system, made of a base amount plus an amount per active user. The amounts depend on the scope and the number of users, and you receive them in a written proposal before any work starts.',
      },
    ],
    metaTitle: 'SaaS and MVP Software Development',
    metaDescription:
      'SaaS development services and MVP software development: a first version of your product with accounts, roles, and payments. Fixed scope, monthly subscription.',
  },
  {
    group: 'solution',
    slug: 'mobile-app-development',
    name: 'Mobile app development',
    short: 'iOS and Android apps connected to your systems',
    headline: 'Mobile app development',
    emphasis: 'for iOS and Android, tied to your systems.',
    lead: 'Apps for your field teams, your customers, and your managers, working on the same data as the system behind them.',
    problem:
      'A mobile app that stands apart from the main system becomes a second place to keep data, and the two drift apart. We build the app as another way into the same system: a technician closes a job on the phone and the office sees it, a customer tracks an order that the warehouse is updating, a manager approves a purchase from anywhere. The app, the back end, and the admin area are delivered together.',
    includes: [
      'An app for iOS and Android',
      'Sign-in, roles, and permissions shared with the main system',
      'Offline use with sync when the connection returns',
      'Camera, barcode scanning, location, and signatures',
      'Push notifications for the events that matter',
      'Publication in the App Store and Google Play',
    ],
    integrations:
      'Your CRM, ERP, and internal tools, payment providers, maps and routing, push notification services, and single sign-on.',
    faqs: [
      {
        q: 'What is the difference between a native app and a cross-platform app?',
        a: 'A native app is written separately for iOS and for Android, with the tools of each platform. A cross-platform app is written once and runs on both. Cross-platform covers most business apps at a lower effort. Native is chosen when the app depends heavily on device hardware or on demanding graphics.',
      },
      {
        q: 'Do I need a mobile app or a web app?',
        a: 'A web app is enough when people use it at a desk or occasionally on a phone. A mobile app is the better choice when the work happens away from a desk, the connection is unreliable, or the app needs the camera, location, or notifications.',
      },
      {
        q: 'How long does it take to publish an app in the stores?',
        a: 'Each store reviews an app before it is listed. The review usually takes a few days, and it can ask for changes. We prepare the listing, submit the app, and handle the review as part of the delivery.',
      },
    ],
    metaTitle: 'Mobile App Development Services',
    metaDescription:
      'Mobile app development services for iOS and Android: apps for field teams, customers, and managers, tied to your systems. Fixed scope, monthly subscription.',
  },
  {
    group: 'solution',
    slug: 'solutions-hub',
    name: 'Solutions hub',
    short: 'Several systems connected under one subscription',
    headline: 'A solutions hub,',
    emphasis: 'with the systems your company runs on, connected.',
    lead: 'CRM, ERP, operations and portals in one place, with one sign-in and one database. You start with the system you need now and add the others later.',
    problem:
      'Companies usually buy one tool for sales, another for stock, another for field work and another for finance. Each one has its own login, its own customer list and its own version of the numbers, so people retype data and reports never match. A solutions hub puts the systems on the same base. A customer, an order or an asset is registered once and every system reads the same record. Each system is still sold on its own: you can subscribe to one, and when you add a second it connects to the first without an integration project.',
    includes: [
      'The systems you choose, each tailored to your process',
      'One sign-in, with access profiles across all systems',
      'One database: customers, products, orders and assets are shared',
      'Data that moves from one system to the next without re-entry',
      'Dashboards and reports that read across the systems',
      'A system added later joins the same hub and the same subscription',
    ],
    integrations:
      'Your accounting and payment tools, email and calendar, Microsoft 365 or Google Workspace, e-commerce platforms, carriers, and single sign-on.',
    combos: [
      {
        name: 'From sale to cash',
        systems: ['crm', 'estimating-and-quoting', 'order-management', 'finance-software'],
        body: 'A deal won in the CRM becomes a quote, the approved quote becomes an order, and the order becomes an invoice and a receivable, without anyone retyping it.',
      },
      {
        name: 'Field operations',
        systems: ['field-service-management', 'work-order-management', 'asset-management', 'inventory-management'],
        body: 'A work order is dispatched to a technician, the parts used leave stock, and the history stays on the asset record.',
      },
      {
        name: 'Supply and stock',
        systems: ['procurement-software', 'inventory-management', 'transportation-management', 'finance-software'],
        body: 'A purchase request is approved, the receipt updates stock, the shipment is tracked, and the vendor invoice reaches accounts payable.',
      },
      {
        name: 'Customers and service',
        systems: ['client-portals', 'service-desk', 'contract-and-document-management', 'crm'],
        body: 'Customers open requests and see orders and documents in the portal, and the team answers from the same records the sales side uses.',
      },
    ],
    notes: [
      'Each system has its own implementation and its own monthly base. The amount per active user applies to the people who use the hub.',
      'The hub is hosted and operated by Kadmoon. Your data is yours and we export it whenever you ask.',
    ],
    faqs: [
      {
        q: 'What is a solutions hub?',
        a: 'A solutions hub is a set of business systems, such as CRM, ERP, operations systems and portals, that run on the same base with one sign-in and one database. Each system does its own job and shares customers, products, orders and other records with the others.',
      },
      {
        q: 'Do we have to buy all the systems at once?',
        a: 'No. Each system is sold on its own. Most companies start with the one that solves the most pressing problem and add others later. A system added later connects to the ones already running.',
      },
      {
        q: 'How is a solutions hub different from an ERP?',
        a: 'An ERP is one system that covers finance, inventory, purchasing and invoicing. A solutions hub can include an ERP and also systems outside its scope, such as CRM, field service, a client portal or a service desk, connected to it.',
      },
      {
        q: 'Can the hub connect to systems we already use?',
        a: 'Yes. The integrations with the tools you keep, such as accounting, payments or e-commerce, are listed in the scope. Integrating systems already in place is scoped after an assessment.',
      },
    ],
    metaTitle: 'Solutions Hub: Connected Business Systems',
    metaDescription:
      'A solutions hub connects CRM, ERP, operations systems and portals with one sign-in and one database. Start with one system and add others. Monthly subscription.',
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
      'Custom workflow automation software for business processes: request forms, approval routes, reminders, and a full history. Fixed scope, monthly subscription.',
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
      'System integration services and API integration: your CRM, ERP, accounting, and internal tools exchanging data, with monitoring. Scoped after an assessment.',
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
      'Custom client portal development: a secure customer portal for orders, documents, and invoices, connected to your systems. Fixed scope, monthly subscription.',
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
        a: 'When your jobs have checklists, pricing, or approval steps that packaged tools cannot model. If a packaged product already fits your job types, it is usually the faster choice.',
      },
    ],
    metaTitle: 'Custom Field Service Management Software',
    metaDescription:
      'Custom field service management software: scheduling, dispatch, a mobile app for technicians, and invoicing from the job. Fixed scope, monthly subscription.',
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
        a: 'The price has two parts: an implementation fee paid once, and a monthly subscription for the system, made of a base amount plus an amount per active user. The amounts depend on the scope and the number of users, and you receive them in a written proposal before any work starts.',
      },
    ],
    metaTitle: 'Custom Inventory Management Software',
    metaDescription:
      'Custom inventory management software: stock by warehouse and lot, receiving, transfers, counts, and reorder rules. Fixed scope, monthly subscription.',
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
        a: 'The price has two parts: an implementation fee paid once, and a monthly subscription for the system, made of a base amount plus an amount per active user. The amounts depend on the scope and the number of users, and you receive them in a written proposal before any work starts.',
      },
    ],
    metaTitle: 'Custom Transportation Management and Dispatch Software',
    metaDescription:
      'Custom transportation management software and dispatch software: loads, routes, drivers, live status, and billing in one system. Fixed scope, monthly subscription.',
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
        a: 'The price has two parts: an implementation fee paid once, and a monthly subscription for the system, made of a base amount plus an amount per active user. The amounts depend on the scope and the number of users, and you receive them in a written proposal before any work starts.',
      },
    ],
    metaTitle: 'Custom Order Management System',
    metaDescription:
      'A custom order management system: orders from every channel, stock allocation, fulfilment, invoicing, and returns in one record. Fixed scope, monthly subscription.',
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
      'Custom work order management software: maintenance requests, work orders, preventive plans, and asset history, on mobile. Fixed scope, monthly subscription.',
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
      'Custom estimating and quoting software built on your price lists, labor rates, and margin rules, with approvals and e-signature. Fixed scope, monthly subscription.',
  },
  {
    group: 'system',
    slug: 'procurement-software',
    name: 'Procurement and purchasing',
    short: 'Requisitions, purchase orders, vendors and approvals',
    headline: 'Procurement software',
    emphasis: 'for requisitions, purchase orders and vendors.',
    lead: 'Purchase requests, approvals, purchase orders, receiving, and vendor records in one system, matched to how your company buys.',
    problem:
      'Purchases start in email and spreadsheets, approvals depend on who is in the office, and nobody can say what has been committed until the invoice arrives. We build procurement software around your approval rules and your vendors, so every purchase has a request, an approver, an order, and a receipt that finance can match.',
    includes: [
      'Purchase requisitions with approval paths by amount, department, or category',
      'Purchase orders generated from approved requests',
      'Vendor register with documents, terms, and performance history',
      'Receiving against the order, with partial deliveries',
      'Three-way match of order, receipt, and invoice',
      'Spend reports by vendor, category, and cost center',
    ],
    integrations:
      'Your ERP and accounting system, inventory, vendor portals, email and chat notifications, and single sign-on.',
    faqs: [
      {
        q: 'What is procurement software?',
        a: 'Procurement software manages how a company buys goods and services: purchase requests, approvals, purchase orders, receiving, and the vendor records behind them. It gives finance a record of what was committed before the invoice arrives.',
      },
      {
        q: 'What is the difference between procurement and purchasing?',
        a: 'Purchasing is the transaction: issuing the order, receiving the goods, and paying the invoice. Procurement is the wider process around it, including vendor selection, negotiation, contracts, and approval policy.',
      },
      {
        q: 'What is a three-way match?',
        a: 'A three-way match compares the purchase order, the receiving record, and the vendor invoice before payment is released. If quantities or prices differ, the invoice is held for review.',
      },
    ],
    metaTitle: 'Custom Procurement and Purchase Order Software',
    metaDescription:
      'Custom procurement software: requisitions, approvals, purchase orders, receiving, and vendor management in one system. Fixed scope, monthly subscription.',
  },
  {
    group: 'system',
    slug: 'service-desk',
    name: 'Service desk',
    short: 'Tickets, queues, service levels and a knowledge base',
    headline: 'Service desk and help desk software',
    emphasis: 'for IT, facilities and customer support.',
    lead: 'Requests by email, form, or portal become tickets with an owner, a priority, and a deadline, for internal teams or for your customers.',
    problem:
      'Requests arrive by email, chat, and hallway conversation, and the same question is answered many times. Without a queue, nobody sees what is open, what is late, or which problems keep coming back. We build a service desk around your teams and your service levels, so every request is recorded, routed, and measured.',
    includes: [
      'Ticket intake by email, web form, and portal',
      'Queues, categories, and routing rules by team',
      'Priorities and service level targets with escalation',
      'Knowledge base for agents and for the people asking',
      'Asset and user records linked to each ticket',
      'Reports on volume, response time, and recurring issues',
    ],
    integrations:
      'Email, Microsoft Teams and chat tools, your user directory and single sign-on, asset records, and monitoring alerts.',
    faqs: [
      {
        q: 'What is the difference between a help desk and a service desk?',
        a: 'A help desk handles incoming issues and fixes them, usually one ticket at a time. A service desk covers that and also service requests, changes, and the catalog of what a team offers. In practice many companies use the two terms for the same tool.',
      },
      {
        q: 'What is a ticketing system?',
        a: 'A ticketing system turns each request into a record with a requester, an owner, a status, and a history. It lets a team work from a shared queue instead of personal inboxes.',
      },
      {
        q: 'What is an SLA in a service desk?',
        a: 'A service level agreement sets the time allowed to respond to and resolve a request, usually by priority. The service desk tracks each ticket against those targets and escalates the ones at risk.',
      },
    ],
    metaTitle: 'Custom Service Desk and Help Desk Software',
    metaDescription:
      'Custom service desk software: ticket intake, queues, service levels, knowledge base, and reports for internal teams or customers. Fixed scope, monthly subscription.',
  },
  {
    group: 'system',
    slug: 'asset-management',
    name: 'Asset management',
    short: 'Asset register, assignments, lifecycle and audits',
    headline: 'Asset management software',
    emphasis: 'for equipment, IT and facilities.',
    lead: 'One register of what the company owns, where it is, who holds it, and what it has cost, from purchase to disposal.',
    problem:
      'Assets live in separate spreadsheets for IT, facilities, and finance, and the lists never agree. Equipment goes missing, warranties expire unnoticed, and audits take weeks. We build asset management software around your asset types and locations, so each item has one record with its assignment, documents, and history.',
    includes: [
      'Asset register with categories, locations, and custom fields',
      'Check-out, assignment, and transfer between people and sites',
      'Barcode or QR labels and mobile scanning',
      'Warranty, contract, and license dates with alerts',
      'Maintenance history and cost by asset',
      'Audit counts, depreciation data, and disposal records',
    ],
    integrations:
      'Your ERP and accounting system, purchasing, work order and maintenance tools, device management, and single sign-on.',
    faqs: [
      {
        q: 'What is asset management software?',
        a: 'Asset management software keeps one record for each physical or digital asset a company owns: what it is, where it is, who holds it, its documents, and its cost over time. It replaces separate lists kept by different departments.',
      },
      {
        q: 'What is the difference between asset management and inventory management?',
        a: 'Inventory is what a company buys to sell or consume, counted in quantities. Assets are items the company keeps and uses, such as equipment, vehicles, and computers, each tracked individually through its life.',
      },
      {
        q: 'What is enterprise asset management?',
        a: 'Enterprise asset management, or EAM, covers the full life of physical assets across sites: acquisition, operation, maintenance, and disposal. It combines the asset register with maintenance planning and cost tracking.',
      },
    ],
    metaTitle: 'Custom Asset Management Software',
    metaDescription:
      'Custom asset management software: asset register, assignments, barcode scanning, warranties, maintenance history, and audits. Fixed scope, monthly subscription.',
  },
  {
    group: 'system',
    slug: 'hr-software',
    name: 'HR and workforce',
    short: 'Employee records, time off, schedules and onboarding',
    headline: 'HR software',
    emphasis: 'for records, time off, schedules and onboarding.',
    lead: 'Employee records, time off, shift schedules, onboarding, and documents in one system, with self-service for staff and approvals for managers.',
    problem:
      'Employee data sits in spreadsheets, time-off requests arrive by message, and schedules are rebuilt by hand every week. Managers approve without seeing the calendar, and HR re-enters the same data in several places. We build HR software around your policies and your locations, so routine requests are handled in the system and the records stay consistent.',
    includes: [
      'Employee records with documents, roles, and history',
      'Time-off requests, balances, and approval by manager',
      'Shift scheduling by location, role, and availability',
      'Time and attendance records ready for payroll export',
      'Onboarding and offboarding checklists with tasks by owner',
      'Employee self-service portal and reports for HR',
    ],
    integrations:
      'Your payroll provider, accounting system, time clocks, Microsoft 365 or Google Workspace directory, and single sign-on.',
    faqs: [
      {
        q: 'What is an HRIS?',
        a: 'HRIS stands for human resources information system. It is the system that holds employee records and the routine HR processes around them, such as time off, attendance, and onboarding.',
      },
      {
        q: 'What is the difference between HRIS and payroll software?',
        a: 'An HRIS holds employee data and HR processes. Payroll software calculates pay, taxes, and deductions. Many companies run both and connect them, so approved hours and time off flow from the HRIS into payroll.',
      },
      {
        q: 'What does employee self-service mean?',
        a: 'Employee self-service lets staff view their own records, request time off, see schedules, and update personal details without going through HR. Managers approve in the same system.',
      },
    ],
    metaTitle: 'Custom HR Software for Records, Time Off and Scheduling',
    metaDescription:
      'Custom HR software: employee records, time off, shift scheduling, attendance, and onboarding, with self-service and approvals. Fixed scope, monthly subscription.',
  },
  {
    group: 'system',
    slug: 'contract-and-document-management',
    name: 'Contracts and documents',
    short: 'Repository, versions, approvals and renewal alerts',
    headline: 'Contract and document management software',
    emphasis: 'with versions, approvals and renewal dates.',
    lead: 'Contracts and controlled documents in one repository, with templates, approval flows, signatures, and alerts before each renewal or expiry.',
    problem:
      'Contracts and documents are spread across shared drives and inboxes. Nobody is sure which version is final, renewals pass unnoticed, and finding a clause means opening files one by one. We build contract and document management around your document types and approval rules, so each file has an owner, a status, and its key dates.',
    includes: [
      'Central repository with metadata, search, and access by role',
      'Version control with a full history of changes',
      'Templates and clause libraries for standard contracts',
      'Review and approval flows with electronic signature',
      'Alerts for renewals, expirations, and obligations',
      'Audit trail and retention rules by document type',
    ],
    integrations:
      'Microsoft 365 and SharePoint, e-signature services, your CRM and ERP, email, and single sign-on.',
    faqs: [
      {
        q: 'What is contract lifecycle management?',
        a: 'Contract lifecycle management, or CLM, covers a contract from request and drafting through negotiation, approval, signature, and renewal or termination. CLM software keeps each stage, version, and date in one record.',
      },
      {
        q: 'What is a document management system?',
        a: 'A document management system stores documents with metadata, versions, permissions, and an audit trail. It lets a company control who can see and change each document and find it later by its content or attributes.',
      },
      {
        q: 'What is the difference between contract management and document management?',
        a: 'Document management controls files of any kind. Contract management adds what is specific to agreements: parties, values, obligations, key dates, approval, and signature. A contract system is usually built on a document repository.',
      },
    ],
    metaTitle: 'Custom Contract and Document Management Software',
    metaDescription:
      'Custom contract and document management software: repository, versions, templates, approvals, signatures, and renewal alerts. Fixed scope, monthly subscription.',
  },
  {
    group: 'system',
    slug: 'finance-software',
    name: 'Finance and billing',
    short: 'Payables, receivables, invoicing and cash flow',
    headline: 'Finance software',
    emphasis: 'for payables, receivables and invoicing.',
    lead: 'Invoices issued and received, approvals, collections, expenses, and cash flow in one system, connected to your accounting.',
    problem:
      'Invoices are typed by hand, approvals happen over email, and the cash position is a spreadsheet that is out of date by the time it is shared. The accounting package records what happened but does not run the process. We build finance software around your billing rules and approval limits, so the team works from one queue and the numbers come from the transactions.',
    includes: [
      'Customer invoicing with recurring and milestone billing',
      'Accounts receivable with aging, reminders, and collections',
      'Accounts payable with invoice capture and approval limits',
      'Expense reports with receipts and policy checks',
      'Cash flow forecast from open receivables and payables',
      'Budgets by cost center with actual against plan',
    ],
    integrations:
      'Your accounting system and ERP, banks and payment processors, CRM, procurement, and single sign-on.',
    faqs: [
      {
        q: 'What is the difference between accounts payable and accounts receivable?',
        a: 'Accounts payable is what a company owes its vendors. Accounts receivable is what customers owe the company. Software for each side tracks the invoices, due dates, approvals, and payments.',
      },
      {
        q: 'What is AP automation?',
        a: 'AP automation captures vendor invoices, routes them for approval according to rules, matches them to purchase orders, and schedules payment. It replaces manual entry and approval by email.',
      },
      {
        q: 'Does custom finance software replace accounting software?',
        a: 'Usually not. The accounting system remains the ledger of record. Custom finance software runs the processes around it, such as billing, approvals, and collections, and posts the results to accounting.',
      },
    ],
    metaTitle: 'Custom Finance, Invoicing and Accounts Payable Software',
    metaDescription:
      'Custom finance software: invoicing, receivables, payables approvals, expenses, and cash flow, connected to your accounting. Fixed scope, monthly subscription.',
  },
];
