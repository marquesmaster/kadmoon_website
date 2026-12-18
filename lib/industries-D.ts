/**
 * Industry service pages, set D: legal case management, home health and home
 * care, and landscaping business operations. Rendered at /services/<slug> with
 * the shared template. Search terms come from DataForSEO (US). See CLAUDE.md:
 * no prices, no invented clients or figures, no compliance claims.
 */
import type { Service } from './services';

export const industriesD: Service[] = [
  {
    group: 'industry',
    slug: 'legal-case-management-software',
    name: 'Legal case management',
    short: 'Matters, deadlines, documents, time and billing for a law firm',
    headline: 'Legal case management software',
    emphasis: 'built around how your firm runs its matters.',
    lead: 'Matters, court and internal deadlines, documents, time entries and billing in one system, with the stages, templates and fee arrangements of your practice areas.',
    problem:
      'Most firms run on a practice management product plus a set of side spreadsheets: one for deadlines a paralegal double-checks, one for costs advanced on contingency matters, one for the stages the product cannot show. When a matter changes hands, the new attorney has to ask around to learn where it stands. Billing depends on time that was entered late or not at all. We build legal case management software on your matter types, deadline rules and fee arrangements, so the matter record, the calendar and the bill come from the same data.',
    includes: [
      'Matter register by practice area, stage and responsible attorney',
      'Court and internal deadlines with an owner, a backup and reminders',
      'Task templates that run when a matter reaches a stage',
      'Parties, opposing counsel, courts and experts linked to each matter',
      'Documents and filed emails organized by matter, with versions',
      'Conflict checks across clients, parties and related contacts',
      'Time entries, pre-bills and invoices for hourly and flat fee matters, and time and costs tracked on contingency matters',
      'Trust ledger by client and matter, with the controls your firm and its bar rules require',
    ],
    integrations:
      'Email and calendar, document storage, accounting, payment processing, e-signature, and the e-filing or court data services your firm already uses.',
    notes: [
      'Trust accounting rules are set by each state bar and differ from state to state. The ledger, approvals and reports are designed to the rules your firm and its advisers specify. Kadmoon does not give legal or accounting advice.',
      'Deadline rules can calculate dates from a triggering event. The responsible attorney still verifies each date against the current rules of the court.',
      'Confidentiality, access by matter and ethical walls are defined with the firm during scope.',
    ],
    faqs: [
      {
        q: 'What is legal case management software?',
        a: 'It is software that holds the working record of each legal matter: the client and parties, deadlines and court dates, tasks, notes, documents and stage. Many products also cover time, billing and trust accounting, which is often called practice management.',
      },
      {
        q: 'What is the difference between case management and practice management software for law firms?',
        a: 'Case management covers the matter itself: facts, parties, deadlines, tasks and documents. Practice management adds the business of the firm: time recording, billing, trust accounting and reporting. A custom system can cover both, or connect a case system to the billing tool the firm keeps.',
      },
      {
        q: 'What does legal billing software do?',
        a: 'Legal billing software turns time entries and costs into invoices. It handles hourly, flat fee and contingency arrangements, prepares pre-bills for attorney review, applies write-downs, records payments and tracks receivables by age. Some firms also need billing codes or electronic invoice formats required by corporate clients.',
      },
      {
        q: 'Can law firm software calculate court deadlines?',
        a: 'Yes. Rules can create dependent dates from a triggering event such as service of a complaint or a scheduling order. The attorney remains responsible for every deadline, so the system should show where each date came from and who owns it.',
      },
      {
        q: 'When should a law firm build its own case management software?',
        a: 'When it handles a high volume of similar matters, or when staff keep side spreadsheets for stages, documents or figures the packaged product cannot represent. For a general practice with varied matters and moderate volume, a packaged product is usually the better choice.',
      },
    ],
    metaTitle: 'Custom Legal Case Management Software for Law Firms',
    metaDescription:
      'Custom legal case management software: matters, deadlines, documents, time entries and billing for every fee arrangement. Fixed scope, monthly subscription.',
  },
  {
    group: 'industry',
    slug: 'home-health-software',
    name: 'Home health and home care',
    short: 'Clients, visits, caregivers, authorizations and billing for an agency',
    headline: 'Home health software',
    emphasis: 'for the way your agency schedules and bills visits.',
    lead: 'Client records, visit scheduling with caregiver matching, visit verification, care plans, authorizations and billing in one system, shaped to your services and payers.',
    problem:
      'A home care or home health agency has to know at every hour who is in which home, whether the visit matched the care plan, and whether it can be billed. Coordinators match caregivers from memory, call-outs are covered by phone, and an authorization is noticed as exhausted only after the visits were delivered. Visits with a missing check-out or an unsigned note pile up at the end of the billing period. We build home health software around your services, payers and matching rules, so the schedule, the visit record and the bill stay consistent.',
    includes: [
      'Client records with care plan, preferences, family contacts and payer',
      'Visit board by caregiver, with open shifts and call-out coverage',
      'Caregiver matching on skills, credentials, continuity, distance and hours',
      'A mobile app for check-in, check-out, care plan tasks and visit notes',
      'Visit verification exceptions routed to a coordinator for review',
      'Authorizations with hours or visits used against approved, and alerts before the limit',
      'Billing batches from verified, documented and authorized visits',
      'Payroll export of verified time, travel and mileage',
    ],
    integrations:
      'Your clinical record or EHR where one is in place, the visit verification system your state program uses, payer billing and clearinghouse files, payroll, accounting, and SMS or email to caregivers and families.',
    notes: [
      'Privacy and security requirements, including how health information is stored, accessed and logged, are scoped with the agency and its compliance counsel. Kadmoon builds to those requirements and does not claim any compliance certification.',
      'Electronic visit verification is required for certain Medicaid-funded home services, and each state implements it differently. Which system and data format apply to your agency is confirmed with your state program during scope.',
      'Many agencies keep an established product for the clinical record and payer claims, and build the scheduling, matching and authorization tools around it.',
    ],
    faqs: [
      {
        q: 'What is home health software?',
        a: 'Home health software manages the work of an agency that delivers care in clients\u2019 homes: intake, client and caregiver records, visit scheduling, visit verification, care plans and notes, authorizations, billing and payroll data for field staff.',
      },
      {
        q: 'What is the difference between home health and home care software?',
        a: 'Home health software supports skilled clinical services ordered by a physician, such as nursing and therapy, with clinical documentation. Home care software supports non-medical personal care, homemaking and companionship, where scheduling, caregiver matching and hourly billing are the main functions. Some agencies provide both.',
      },
      {
        q: 'What is electronic visit verification?',
        a: 'Electronic visit verification, or EVV, records that a visit happened: the type of service, the client, the caregiver, the date, the location and the start and end times. Federal law requires it for certain Medicaid-funded personal care and home health services, and states decide how it is implemented.',
      },
      {
        q: 'How does caregiver matching work in home care software?',
        a: 'The system filters caregivers who are free at the visit time and have the required skills and current credentials, then ranks them by the agency\u2019s rules: continuity with the client, distance from the previous visit, client preferences and hours already worked that week. The coordinator makes the final choice.',
      },
      {
        q: 'Can custom home care software work with our existing EHR?',
        a: 'Usually yes. A custom tool can read clients, schedules and authorizations from the EHR through an API or data export, add what the product lacks, and send verified visits back. The clinical record stays in one place.',
      },
    ],
    metaTitle: 'Custom Home Health Software for Home Care Agencies',
    metaDescription:
      'Custom home health software for agencies: visit scheduling, caregiver matching, visit verification, authorizations and billing. Fixed scope, monthly subscription.',
  },
  {
    group: 'industry',
    slug: 'landscaping-business-software',
    name: 'Landscaping',
    short: 'Routes, crews, recurring maintenance, jobs and invoicing for a landscaping company',
    headline: 'Landscaping software',
    emphasis: 'that runs your crews and your season.',
    lead: 'Daily routes by crew, recurring maintenance contracts, one-time jobs and estimates, the season plan, rain make-ups and invoicing in one system, set up the way your company works.',
    problem:
      'A landscaping company sells a season and delivers it one visit at a time. Routes live on a whiteboard, rain days are rescheduled by phone, and nobody knows which properties take longer than the contract assumed until the season is over. One-time jobs are estimated in one tool, scheduled in another and invoiced late. We build landscaping software around your services, crews and contract plans, so the season plan becomes daily routes, time on site is compared with the budget, and invoices come from the work that was done.',
    includes: [
      'Daily route board by crew and truck, with stops in order',
      'Recurring maintenance contracts with services and visit frequency',
      'A season plan by service and week, with crew capacity by month',
      'Rain and weather make-ups moved in a few steps, with customer notices',
      'Estimates for one-time jobs that become scheduled jobs when approved',
      'A crew app for check-in, time on site, photos and notes',
      'Budgeted against actual time by property and labor hours by job',
      'Recurring invoices by contract plan and invoices from completed jobs',
    ],
    integrations:
      'Accounting and invoicing, payment processing, maps and routing, weather data, payroll and time tracking, and SMS or email notices to customers.',
    notes: [
      'This is software to run a landscaping company, not landscape design software. Design drawings stay in the tool your designers use; the system can store them with the estimate.',
      'If estimating is the main need, the estimator can be built first and later feed the schedule and job costing.',
    ],
    faqs: [
      {
        q: 'What is landscaping software?',
        a: 'Landscaping software runs the operations of a landscaping or lawn care company: customers and properties, maintenance contracts, scheduling and routes for crews, estimates and one-time jobs, time on site, and invoicing. It is different from landscape design software, which produces drawings and plans.',
      },
      {
        q: 'What is the difference between lawn care software and landscaping software?',
        a: 'Lawn care software usually focuses on recurring visits such as mowing and fertilizer and weed control rounds, with routing and recurring billing. Landscaping software also covers installation jobs, estimates, materials and larger crews. Many companies do both and need one system for both kinds of work.',
      },
      {
        q: 'How does landscaping software handle rain days?',
        a: 'It lists the stops planned for the affected day, proposes moving them to days with free crew capacity, and notifies the customers whose visits move. Visits that cannot be placed stay on a make-up list until they are scheduled.',
      },
      {
        q: 'Can landscaping software track job costs?',
        a: 'Yes. Crews record time on site from a mobile app, and the system compares it with the time budgeted in the contract or estimate. Materials and equipment hours can be recorded against each job, which shows which properties and job types make money.',
      },
      {
        q: 'When should a landscaping company build its own software?',
        a: 'When its contract plans, service packages or crew structure do not fit a packaged product, or when routes, estimates and invoices live in separate tools that do not share data. A small company with simple recurring service is usually well served by a packaged product.',
      },
    ],
    metaTitle: 'Custom Landscaping Software for Landscape Companies',
    metaDescription:
      'Custom landscaping software: crew routes, recurring maintenance, season plans, rain make-ups, estimates and invoicing. Fixed scope, monthly subscription.',
  },
];
