import type { Service } from './services';

/**
 * Industry service pages, set B: construction accounting, construction
 * scheduling and equipment rental. Screens for each are in
 * components/screens-ind-B.tsx.
 */
export const industriesB: Service[] = [
  {
    group: 'industry',
    slug: 'construction-accounting-software',
    name: 'Construction accounting',
    short: 'Job cost, progress billing, retainage and WIP',
    headline: 'Construction accounting software',
    emphasis: 'built on your cost codes and billing rules.',
    lead: 'Job cost by cost code, commitments and change orders, progress billing with retainage, and a work in progress report that comes straight from the jobs.',
    problem:
      'General accounting packages record what was spent, while a contractor needs to know what each job will cost when it is finished. Committed subcontracts sit in a separate log, change orders live in email, and the work in progress report is rebuilt in a spreadsheet every month. Pay applications are typed from the schedule of values by hand, and retainage is tracked on the side. We build construction accounting software around your cost codes, contracts and billing rules, so job cost, billing and the month-end review all come from the same records.',
    includes: [
      'Job budgets by cost code and cost type, from the winning estimate',
      'Subcontracts and purchase orders tracked as committed cost',
      'Change orders from request to approval, with their effect on contract and budget',
      'Cost to complete and projected margin entered by each project manager',
      'Progress billing on a schedule of values, with stored materials',
      'Retainage held and released, on both owner and subcontractor side',
      'Work in progress report with over and under billing by job',
      'Payroll costs by job, with certified payroll reports where required',
    ],
    integrations:
      'Your general ledger and accounting package, payroll, time tracking from the field, estimating, banking and the document system that holds contracts and lien waivers.',
    notes: [
      'The revenue recognition method and how the work in progress figures post to your books are set with your CPA during scope.',
      'Certified payroll and prevailing wage requirements vary by contract and state. We build the reports to the requirements you and your counsel define.',
      'If an owner requires the official AIA pay application forms, those are licensed separately. The system holds the schedule of values data in the same layout.',
    ],
    faqs: [
      {
        q: 'What is construction accounting?',
        a: 'Construction accounting is accounting organized by job. Every cost is coded to a project and a cost code, revenue is usually recognized as the work progresses, and billing follows the contract, often as monthly progress billing with retainage. The central reports are job cost and work in progress.',
      },
      {
        q: 'What is job costing in construction?',
        a: 'Job costing tracks the budget, committed cost, actual cost and projected final cost of each job, broken down by cost code such as concrete, steel or electrical. It shows which parts of a job are on budget and what margin the job is heading for.',
      },
      {
        q: 'What is a work in progress report?',
        a: 'A work in progress report lists every open job with its contract value, estimated cost, cost to date, percent complete, earned revenue and billings. The difference between billings and earned revenue shows whether each job is overbilled or underbilled.',
      },
      {
        q: 'What is retainage in construction?',
        a: 'Retainage is a portion of each progress payment, commonly 5 to 10 percent, that the owner holds until the work is substantially complete. The contractor usually holds the same kind of amount from its subcontractors, so the system has to track both sides.',
      },
      {
        q: 'Can construction accounting software replace my general ledger?',
        a: 'It can, though most contractors keep their existing general ledger and connect the construction system to it. Job cost, billing and work in progress run in the construction system, and summarized entries post to the ledger.',
      },
    ],
    metaTitle: 'Custom Construction Accounting Software',
    metaDescription:
      'Custom construction accounting software: job cost by cost code, change orders, progress billing with retainage and WIP. Fixed scope, monthly subscription.',
  },
  {
    group: 'industry',
    slug: 'construction-scheduling-software',
    name: 'Construction scheduling',
    short: 'Master schedule, look-ahead, crews and daily logs',
    headline: 'Construction scheduling software',
    emphasis: 'connected to what happens on site.',
    lead: 'A master schedule with dependencies and the critical path, a look-ahead for crews and subcontractors, and daily logs that feed progress and delays back into the plan.',
    problem:
      'The master schedule is updated once a month by one scheduler, the look-ahead is a spreadsheet the superintendent rebuilds every Friday, and the daily log is a form nobody reads until there is a claim. Progress, delays and their causes never reach the schedule in time to act on them. We build construction scheduling software that links the master schedule, the look-ahead and the daily log, so the forecast moves when the site does.',
    includes: [
      'Gantt schedule with finish to start and other dependency types',
      'Critical path and total float calculated on every update',
      'Baselines and variance by activity and milestone',
      'Three and six week look-ahead by crew and subcontractor',
      'Constraints such as submittals, RFIs, materials and inspections tied to tasks',
      'Daily logs with crews, hours, weather, deliveries and photos',
      'Delay log with cause, days and status, linked to the activity',
      'Mobile screens for superintendents and foremen',
    ],
    integrations:
      'Project management and document control, estimating, time tracking and payroll, weather data, and import and export of schedules from established scheduling tools.',
    notes: [
      'When a contract specifies a scheduling method or file format, the system is scoped to produce it, and the official schedule submission can stay in the tool the contract names.',
      'Delay records support your claims and time extension requests. How they are presented is decided with your project team and counsel.',
    ],
    faqs: [
      {
        q: 'What is construction scheduling software?',
        a: 'It is software that plans the sequence and timing of the work on a construction project. It holds activities, durations and dependencies, calculates the critical path and completion date, and tracks progress against a baseline.',
      },
      {
        q: 'What is the critical path in construction?',
        a: 'The critical path is the longest chain of dependent activities in the schedule. Activities on it have no float, so any delay to one of them delays the project finish unless the time is recovered later.',
      },
      {
        q: 'What is a look-ahead schedule?',
        a: 'A look-ahead is a short-term plan, usually three to six weeks, that breaks master schedule activities into daily tasks by crew and area. Superintendents use it to coordinate trades and to clear constraints such as material deliveries and inspections before the work starts.',
      },
      {
        q: 'What should a construction daily log include?',
        a: 'A daily log records the date, weather, crews and headcount on site, hours worked, work performed, deliveries, inspections, visitors, safety events and any delays with their cause. It is the main contemporaneous record of what happened on a project.',
      },
      {
        q: 'What is float in a construction schedule?',
        a: 'Total float is the number of days an activity can slip without delaying the project finish. Free float is the number of days it can slip without delaying the next activity. Activities with zero total float are on the critical path.',
      },
    ],
    metaTitle: 'Custom Construction Scheduling Software',
    metaDescription:
      'Custom construction scheduling software: Gantt with critical path, look-ahead by crew, daily logs and delay tracking. Fixed scope, monthly subscription.',
  },
  {
    group: 'industry',
    slug: 'equipment-rental-software',
    name: 'Equipment rental',
    short: 'Availability, contracts, inspections and utilization',
    headline: 'Equipment rental software',
    emphasis: 'for your fleet, counter and shop.',
    lead: 'Fleet availability, reservations and rental contracts, check-out and check-in inspections, billing by day, week or month, and the service work between rentals.',
    problem:
      'The counter books from a whiteboard, the shop does not know what is due out tomorrow, and a unit sits on the ready line while another customer is told it is not available. Rates are applied by memory, damage found at check-in is hard to prove without check-out photos, and nobody can say which classes earn their keep. We build equipment rental software around your fleet, rate book and yards, so every unit has one status and every contract bills by your rules.',
    includes: [
      'Availability calendar by unit and class, across yards',
      'Reservations with deposits and conversion to a contract',
      'Rental contracts with day, week and four-week rates and best rate logic',
      'Check-out and check-in inspections with hour meter, fuel and photos',
      'Billing cycles in arrears, with damage waiver, delivery and tax',
      'Shop queue for cleaning, inspection and repair between rentals',
      'Service due by hour meter and calendar',
      'Utilization and revenue by class and by unit',
    ],
    integrations:
      'Your accounting package, payment processing, telematics and GPS on the fleet, e-signature, delivery dispatch and the maintenance system if one is already in place.',
    notes: [
      'Sales tax rules on rentals vary by state and locality. The tax logic is configured to the rules you and your tax advisor confirm.',
      'Damage waiver terms and rental agreement wording come from your existing contract and counsel.',
    ],
    faqs: [
      {
        q: 'What does equipment rental software do?',
        a: 'It tracks which units are available, reserved, on rent or in the shop, writes rental contracts with the right rates, records check-out and check-in inspections, bills customers by cycle, and reports on utilization and revenue by unit and class.',
      },
      {
        q: 'How is equipment rental billed?',
        a: 'Most rental companies publish a day, week and four-week rate for each class, and bill in cycles, often every 28 days. The system applies the lowest combination of rates for the time on rent and adds charges such as damage waiver, delivery, fuel and tax.',
      },
      {
        q: 'What is time utilization in equipment rental?',
        a: 'Time utilization is the share of available days that a unit or class spent on rent. A class with 10 units over 30 days has 300 unit-days available, and 210 days on rent gives 70 percent time utilization.',
      },
      {
        q: 'Why are check-out and check-in inspections important?',
        a: 'They record the condition, hour meter and fuel level of a unit when it leaves and when it returns. With photos and a customer signature, they are the basis for charging damage, fuel and overtime hours fairly.',
      },
      {
        q: 'Can rental software schedule maintenance?',
        a: 'Yes. Service can be triggered by hour meter readings or by calendar, and a unit returned from rent goes through a shop queue for cleaning, inspection and repair before it returns to the ready line.',
      },
    ],
    metaTitle: 'Custom Equipment Rental Software',
    metaDescription:
      'Custom equipment rental software: availability, reservations, contracts, check-out inspections and billing by cycle. Fixed scope, monthly subscription.',
  },
];
