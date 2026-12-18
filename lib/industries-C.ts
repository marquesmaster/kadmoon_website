/**
 * Industry service pages, set C: manufacturing ERP, quality management and
 * EHS. Search terms from DataForSEO (US). Rendered at /services/<slug> with
 * the same template as the other service pages. No prices, no client claims.
 */
import type { Service } from './services';

export const industriesC: Service[] = [
  {
    group: 'industry',
    slug: 'manufacturing-erp',
    name: 'Manufacturing ERP',
    short: 'Production orders, bills of materials, planning and costing',
    headline: 'Manufacturing ERP software',
    emphasis: 'built around how your plant makes things.',
    lead: 'Production orders, bills of materials, routings, material planning, shop floor reporting and production cost in one system, matched to your production mode.',
    problem:
      'Many plants run production on a general business system that knows about sales orders and invoices but not about routings, scrap or what a work center can carry this week. The gap is filled with spreadsheets, paper travelers and a planner who knows which order is really late. Material shortages show up when the operator walks to the rack, and the cost of a job is known weeks after it ships. We build manufacturing ERP software around your products, your work centers and your production mode, so planning, the shop floor and accounting work from the same records.',
    includes: [
      'Items, multi-level bills of materials and routings with revisions',
      'Production orders linked to sales orders, with travelers and lot numbers',
      'Shop floor reporting by operation: good quantity, scrap, time and reason codes',
      'Material requirements planning with suggested purchase and production orders',
      'Work center load and a schedule view for supervisors',
      'Material issue, backflush and outside processing at subcontractors',
      'Standard and actual cost by order: material, labor, overhead and outside process',
      'Lot traceability from raw material to the customer shipment',
    ],
    integrations:
      'Your accounting system, CAD or PLM for bills of materials, barcode scanners and shop floor tablets, machine data collection, EDI with large customers, shipping carriers, and single sign-on.',
    notes: [
      'Planning and costing are only as good as the bills of materials, routings and stock counts loaded at the start. Cleaning that data is part of the scope we agree with you.',
      'Many manufacturers keep their accounting package. The build can post inventory, work in process and cost of goods sold to it instead of replacing it.',
    ],
    faqs: [
      {
        q: 'What is manufacturing ERP software?',
        a: 'Manufacturing ERP software is an ERP that plans and records production as well as finance, sales and purchasing. It holds bills of materials and routings, creates production orders, calculates what to buy and make, collects shop floor reporting, and works out what each order cost.',
      },
      {
        q: 'What is the difference between MRP and ERP?',
        a: 'MRP, material requirements planning, is the calculation that compares demand with stock and open orders and suggests what to buy and make, and when. ERP is the wider system that includes MRP along with production, inventory, purchasing, sales and accounting.',
      },
      {
        q: 'What is a bill of materials and a routing?',
        a: 'The bill of materials lists the components and quantities that make up a product. The routing lists the operations, the work center for each one and the standard setup and run times. Together they drive planning, scheduling and the standard cost.',
      },
      {
        q: 'Which ERP is best for a manufacturing company?',
        a: 'The one that fits your production mode. A make to stock plant needs strong forecasting and replenishment, a job shop needs flexible routings and scheduling by work center, and a process plant needs formulas and lot tracking. Test any candidate with your own products before deciding.',
      },
      {
        q: 'Can operators report production from the shop floor?',
        a: 'Yes. Operators report good quantity, scrap and time against each operation from a tablet or a scanner at the work center. The order progress, the work center load and the actual cost update as soon as they report.',
      },
    ],
    metaTitle: 'Custom Manufacturing ERP Software',
    metaDescription:
      'Custom manufacturing ERP software: production orders, bills of materials, routings, MRP, shop floor reporting and costing. Fixed scope, monthly subscription.',
  },
  {
    group: 'industry',
    slug: 'quality-management-software',
    name: 'Quality management',
    short: 'Nonconformances, CAPA, inspections, documents and audits',
    headline: 'Quality management software',
    emphasis: 'for nonconformances, CAPA and audits.',
    lead: 'Nonconformances, corrective and preventive actions, inspections, controlled documents, audits and supplier quality in one system, linked record to record.',
    problem:
      'Quality records often live in a spreadsheet of nonconformances, a folder of corrective action forms and a shared drive of procedures with uncertain revisions. Each one is kept, but nothing connects a defect to its corrective action, the procedure that changed or the supplier that caused it. When an auditor or a customer asks for the history, someone spends days assembling it. We build quality management software around your processes and your forms, so every problem has an owner, a record and a trail to how it was closed.',
    includes: [
      'Nonconformance reports with disposition, quantity, lot and quarantine status',
      'CAPA records with containment, root cause analysis, actions and effectiveness checks',
      'Receiving, in-process and final inspections with sampling and results',
      'Document control with revisions, approval routing and periodic review',
      'Internal, supplier and customer audit program with findings and follow-up',
      'Supplier scorecards from rejects, delivery and audit results',
      'Customer complaints linked to nonconformances and CAPA',
      'Training records and gauge calibration due dates',
    ],
    integrations:
      'Your ERP for parts, lots, suppliers and orders, inspection equipment and gauges, email and chat notifications, e-signature, and single sign-on.',
    notes: [
      'The system supports a quality management system such as one built on ISO 9001, but software does not make a company certified. Certification comes from an audit by an accredited registrar.',
      'If your industry has specific rules for electronic records and signatures, those requirements are scoped with you and your quality and regulatory advisers before the build.',
    ],
    faqs: [
      {
        q: 'What is quality management software?',
        a: 'Quality management software records and manages the work of a quality system: nonconformances, corrective and preventive actions, inspections, controlled documents, audits, complaints and supplier quality. It links those records so a problem can be traced from where it was found to how it was resolved.',
      },
      {
        q: 'What is CAPA in quality management?',
        a: 'CAPA stands for corrective and preventive action. A corrective action removes the cause of a problem that has happened so it does not recur. A preventive action removes the cause of a problem that could happen. A CAPA record holds the problem, the containment, the root cause, the actions and the check that they worked.',
      },
      {
        q: 'What is a nonconformance report?',
        a: 'A nonconformance report, or NCR, records a product or process that does not meet its requirement: what was found, where, how many units, and the disposition, such as rework, scrap, return to supplier or use as is with approval.',
      },
      {
        q: 'Does quality management software make us ISO 9001 certified?',
        a: 'No. ISO 9001 certification is granted by an accredited certification body after an audit of how the company actually works. Software helps by keeping the records, documents and follow-up the standard asks for in an orderly way.',
      },
      {
        q: 'What is document control?',
        a: 'Document control makes sure people use the current, approved version of procedures, work instructions, forms and drawings. The software keeps each revision, routes changes for approval, records who approved them and schedules periodic reviews.',
      },
    ],
    metaTitle: 'Custom Quality Management Software',
    metaDescription:
      'Custom quality management software: nonconformances, CAPA, inspections, document control, audits and supplier quality. Fixed scope, monthly subscription.',
  },
  {
    group: 'industry',
    slug: 'ehs-software',
    name: 'EHS',
    short: 'Incidents, near misses, investigations, inspections and training',
    headline: 'EHS software',
    emphasis: 'for incidents, inspections and training records.',
    lead: 'Incident and near-miss reporting, investigations, corrective actions, inspections, training records and safety data sheets in one system, with a mobile form for the floor.',
    problem:
      'Safety reports are written on paper or sent by email, investigations sit in a folder, and corrective actions are tracked in a spreadsheet that only the safety manager opens. Near misses go unreported because reporting takes too long. When a training certificate expires or an action is overdue, nobody is told until it matters. We build EHS software around your sites, your forms and your review steps, so a report takes a minute from a phone and every action has an owner and a due date.',
    includes: [
      'Incident, near-miss and hazard reporting from a phone, with photos',
      'Investigations with sequence of events, witness statements and root cause',
      'Corrective actions with owners, due dates and reminders',
      'Inspection checklists by area with findings that become actions',
      'Training matrix by job role with expiry alerts',
      'Safety data sheet library by site and location',
      'Injury case records with restricted access to medical details',
      'Reports by site, type and severity, including injury rates',
    ],
    integrations:
      'Your HR system for employees and job roles, payroll or timekeeping for hours worked, learning platforms, maintenance and work order systems, email and chat notifications, and single sign-on.',
    notes: [
      'The system records and organizes safety information. It does not give legal or safety advice, and decisions on how a case is classified stay with your safety team.',
      'Regulatory recordkeeping, such as the OSHA injury and illness log, and who may see medical details are scoped with you and your counsel before the build.',
    ],
    faqs: [
      {
        q: 'What is EHS software?',
        a: 'EHS software manages the records of an environment, health and safety program: incidents and near misses, investigations, corrective actions, inspections, training, safety data sheets and injury logs. It replaces paper forms and spreadsheets with one system that sends reminders and reports.',
      },
      {
        q: 'What does EHS stand for?',
        a: 'EHS stands for environment, health and safety. It covers the work a company does to prevent injuries and illness, protect the environment and meet the regulations that apply to its sites. Some companies use HSE or EHS&S for the same function.',
      },
      {
        q: 'What is incident management software?',
        a: 'Incident management software records events such as injuries, near misses, spills and property damage, routes them for investigation, and tracks the corrective actions until they are closed. In safety, it is usually the core module of an EHS system.',
      },
      {
        q: 'Can EHS software keep the OSHA 300 log?',
        a: 'It can hold the injury case records and produce the log and summary from them. Whether a case is recordable is a decision your safety team makes under the OSHA rules, and the exact recordkeeping requirements are confirmed with you and your counsel during scope.',
      },
      {
        q: 'Why should near misses be reported?',
        a: 'A near miss shows a hazard before it injures someone. Reporting them, and acting on what they show, is one of the main ways a safety program prevents incidents. A short mobile form makes reporting easier, which matters because people skip forms that take too long.',
      },
    ],
    metaTitle: 'Custom EHS Software for Incidents and Safety',
    metaDescription:
      'Custom EHS software: incident and near-miss reporting, investigations, corrective actions, inspections and training records. Fixed scope, monthly subscription.',
  },
];
