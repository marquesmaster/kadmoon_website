---
date: "2026-12-17"
title: "Landscaping software: routes, crews, contracts and the season plan"
description: "What landscaping software does for a landscaping company: routes and crews, recurring maintenance, jobs and estimates, the season plan, weather and invoicing."
category: "Internal Tools"
primaryKeyword: "landscaping software"
tags: ["landscaping software", "lawn care software", "landscaping business software", "crew scheduling software"]
takeaways:
  - "Landscaping software runs the operations of a landscaping company: it turns maintenance contracts into a season plan, the season plan into daily routes, and completed work into invoices."
  - "The most useful number in the system is time on site against the time budgeted in the contract, because a few minutes over on every visit add up to many crew hours over a season."
  - "Packaged products fit most small companies; a built system pays off when contract plans, crew structure or the mix of maintenance and installation work do not fit the product."
faqs:
  - q: "What is landscaping software?"
    a: "Landscaping software runs the operations of a landscaping or lawn care company: customers and properties, maintenance contracts, scheduling and routes for crews, estimates and one-time jobs, time on site and invoicing. It is a different category from landscape design software, which produces drawings."
  - q: "What is the difference between lawn care software and landscaping software?"
    a: "Lawn care software usually centers on recurring visits such as mowing and fertilizer rounds, with routing and recurring billing. Landscaping software also handles installation jobs, estimates, materials and larger crews. Companies that do both need one system that covers both kinds of work."
  - q: "How does landscaping software handle rain days?"
    a: "It lists the stops planned for the affected day, proposes days with free crew capacity for each one, and notifies the customers whose visits move. Stops that cannot be placed stay on a make-up list until they are scheduled."
  - q: "Can landscaping software track whether a property is profitable?"
    a: "Yes, if crews record time on site. The system compares actual time with the time the contract was priced on, visit by visit, and adds materials and equipment for one-time work. The comparison shows which properties and job types lose money."
  - q: "Do crews need a mobile app?"
    a: "In practice, yes. The crew lead checks in and out at each stop, sees notes and the service list, and adds photos. Without that record the office cannot compare time on site with the budget or prove that a visit happened."
  - q: "When should a landscaping company build its own software?"
    a: "When its contract plans, service packages or crew structure do not fit a packaged product, or when routes, estimates and invoices live in separate tools that do not share data. A small company with simple recurring service is usually well served by a packaged product."
---

Landscaping software is the system a landscaping company uses to run its operations: which crews go where each day, what each maintenance contract includes, which one-time jobs are sold and scheduled, and what gets invoiced. Owners, operations managers, crew leads and the office staff who handle customers and billing all work in it. This article covers what the software does, the modules in depth, an example of a custom build, the data model and integrations, how packaged products compare with a built system, and how to scope a first version.

It is worth separating two kinds of product that share the name. Landscape design software produces drawings, plant plans and 3D renderings for a designer. Landscaping business software, the subject here, runs the company: crews, routes, contracts, jobs and money. Some products touch both, but the buyer and the problems are different.

## Who uses it and for what

A typical landscaping company sells two kinds of work. Recurring maintenance is sold as a contract for the season: weekly mowing, fertilizer and weed control rounds, mulch, pruning, cleanups in spring and fall. One-time work is sold by estimate: a paver patio, a drainage fix, a planting, an irrigation repair. Many companies also do snow removal in winter.

Each group in the company needs something different from the system.

- **The owner** wants to know which contracts and job types make money, whether crews are fully booked, and how much work is sold but not yet done.
- **The operations manager** builds routes, moves work when it rains, balances crews and watches time on site.
- **Crew leads** need the day's stops in order, the services at each stop, notes such as gate codes or "skip the back lawn this week", and a way to record time and photos.
- **The office** handles customer calls, estimates, contract renewals and invoices.

Lawn care software is the part of this category that focuses on recurring visits. The core needs overlap, and a company that does both maintenance and installation usually wants one system for both.

## The core modules

### Customers, properties and contracts

The property, not the customer, is the unit of work. One customer can own several properties, and an HOA or property manager can have dozens. Each property carries its measurements (turf area, bed area, linear feet of edging), access notes, and the services under contract.

A maintenance contract lists services with a frequency: mowing weekly from a start week to an end week, five fertilizer rounds, one mulch application, two pruning rounds. It also carries the budgeted time per visit, which is what the price was built on, and the billing plan: twelve equal payments, a monthly invoice, per visit, or prepaid for the season.

### The season plan

The season plan expands every contract into visits by week. If 141 properties have weekly mowing for 28 weeks, that is 141 × 28 = 3,948 mowing visits for the season. Five fertilizer rounds on 96 properties are 480 visits. The plan shows, by week, how many visits each service needs and how many crew hours that represents.

Capacity is the other half. A company with 12 people working 40 hours a week has 12 × 40 × 4 = 1,920 crew hours in a four-week month. If the plan books 1,810 of them in May, the month is at 94% (1,810 / 1,920 = 0.943), and new one-time work should go to a month with room.

### Routes and scheduling

Each day, the season plan becomes routes: a list of stops per crew, in driving order, with the services due at each stop. Routing depends on property locations, the crew's equipment and skills, and time windows (a school that must be mowed before students arrive, a medical office that wants work done on weekends).

Weather is constant work. When rain is forecast, the operations manager needs to see how many stops are planned that day, which can move to the day before or after, and which need a Saturday make-up. Visits that cannot be placed go to a make-up list, and customers whose visit moves get a notice.

### Time on site and job costing

The crew lead checks in and out at each stop from a mobile app. The system compares actual time with the time budgeted in the contract. This is the figure that shows whether maintenance pricing holds.

A worked example. A residential property is budgeted at 35 minutes on site for a three-person crew, and the crew actually takes 41 minutes. That is 6 minutes over per visit, or 6 × 3 = 18 labor minutes. Over 28 weekly visits, the overrun is 18 × 28 = 504 labor minutes, which is 8.4 labor hours on one property. Across a few dozen properties with similar overruns, the company loses weeks of crew time per season without seeing it in any single day.

For one-time jobs, costing compares labor hours, materials and equipment against the estimate. A planting job estimated at 52 labor hours that takes 58 is 6 hours (about 12%) over, and the cause is worth recording.

### Estimates and one-time jobs

An estimate is built from measured quantities, production rates, materials and margin, and the details are covered in [landscaping estimating software](/blog/landscaping-estimating-software). In the operations system, what matters is the path after the estimate: sent, followed up, approved, scheduled, in progress, completed, invoiced. An approved estimate should become a job with its labor budget and materials list, without anyone retyping it.

### Invoicing

Maintenance contracts are billed by their plan, usually on a fixed day each month. One-time jobs are billed from the job: a deposit at approval, progress invoices on larger work, and a final invoice from actual materials and approved change orders. Invoices go to the accounting system, where payments are recorded. Contractor invoicing in general is covered in [invoicing software for contractors](/blog/invoicing-software-for-contractors).

## What a custom build looks like

The example below uses sample data for a fictional company, Fennick & Yarrow Landscape Co., with four crews and 148 maintenance contracts. The system is called Crew Operations.

The first screen is the route board the operations manager opens every morning. It is Tuesday, May 12. Each of the four columns is a crew: Maintenance North led by Rafael Ortega in truck T-04, Maintenance South led by Dwayne Pickett in T-07, Enhancement led by Sofia Brandt in T-11, and Install led by Marcus Iwu with truck T-02 and a skid steer. Each card is a stop, in route order, with the property, the services, the budgeted minutes and either the actual minutes or the planned start time. The stop a crew is working on is highlighted. At the top, the indicators show 22 stops with 9 done, time on site at 102% of budget (792 actual minutes against 775 budgeted), 91% of the day's 96 paid crew hours booked, and 5 rain make-ups still open from May 7.

[[screen:landscaping-business-software]]

The right rail is where the day's decisions are made. Rain is 80% likely on Thursday, when 31 mowing stops are planned. The rain plan moves 8 stops to Wednesday and 11 to Friday after 10 AM, when the turf has dried, puts 7 on a Saturday make-up with one crew on overtime, and keeps the 5 pruning stops on Thursday because they do not involve mowing. That accounts for all 31 (8 + 11 + 7 + 5). Below it, the activity feed shows that mulch at Pellham Office Park took 171 minutes against 150 budgeted, with a note from the crew about bed access, which is the kind of overrun the owner wants to see the same day.

The second screen is the list of estimates and one-time jobs, used by the office and the estimator. Each row shows the number (E for estimates, J for jobs), the work and property, the type (install, enhancement, irrigation, contract), the crew, the value, the date, and the status: draft, sent, follow up, scheduled, in progress, ready to invoice, invoiced, or about to expire. The indicators show 17 open estimates worth $142,600, 9 won this month for $61,300, 6 jobs in progress and 4 ready to invoice for $12,700.

[[screen:landscaping-business-software-jobs]]

The rail shows job J-2291, a paver patio and seat wall at the Delacroix residence, converted from estimate E-1162. The contract value is $38,600, the deposit of $11,580 is 30% of it, materials are at $6,905 of $8,420 budgeted, and labor is at 71 of 96 hours on day 2 of 4. At the bottom, the labor hours card flags the St. Brendan School planting at 58 hours against 52 budgeted. An owner uses this view to decide which estimates to chase, which jobs to invoice today, and which job types need a better production rate.

The third screen is the season plan, used by the owner and the operations manager to see the whole year. Each row is a service, with its scope (for example, weekly mowing on 141 properties, or fertilizer and weed control in 5 rounds on 96 properties), bars by week from March to November, and visits done against planned: 646 of 3,948 mowing visits, 131 of 480 fertilizer visits, all 148 spring cleanups. The red line marks week 10.

[[screen:landscaping-business-software-season]]

Below the plan, crew capacity by month shows May at 1,810 of 1,920 hours and June at 1,650, so new one-time work goes to June. The contracts card splits the 148 contracts by billing plan: 71 full service in 12 payments, 42 mowing only billed per visit, 29 commercial monthly and 6 seasonal prepaid. The rail lists the 5 visits behind plan, with the reason for each and whether a make-up is placed.

## Data model and integrations

The core records are few, and getting their relationships right matters more than the number of fields.

| Record | Key fields | Links to |
|---|---|---|
| Customer | Name, billing contact, terms | Properties, contracts, invoices |
| Property | Address, measurements, access notes, zone | Customer, contracts, visits |
| Contract | Season, services and frequency, budgeted time, billing plan | Property, visits, invoices |
| Visit | Date, crew, services, budgeted and actual time, photos, status | Contract or job, route |
| Route | Date, crew, truck, stop order | Visits |
| Estimate and job | Scope, quantities, labor budget, materials, value, status | Property, visits, invoices |
| Crew and person | Members, skills, pay rate, equipment | Routes, time records |
| Invoice | Lines, amounts, status | Customer, contract or job |

Integrations usually include accounting (invoices and payments), payment processing for card and bank payments, maps and routing for drive times, a weather data feed for the forecast, payroll and time tracking for crew hours, and SMS or email for customer notices. Each connection should have one direction of truth: invoices are created in the operations system and posted to accounting, payments come back.

## Off-the-shelf or custom

There are capable products built for this industry. Jobber and Service Autopilot are built for lawn care and service companies, and LMN and Aspire are aimed at landscape contractors, with more emphasis on estimating and job costing. General [field service management software](/blog/field-service-management-software) also covers scheduling and invoicing for many service trades.

A packaged product is the right choice when the company's work fits its model: standard recurring services, a standard billing plan, and crews that do one kind of work. It is ready on day one, the vendor maintains it, and the training material exists.

A built system makes sense in narrower cases:

- The company's contract plans or service bundles do not fit the product, and the office maintains the real season plan in a spreadsheet.
- Maintenance and installation are both large, and the product handles one well and the other poorly.
- The company runs several branches or divisions with different crews and wants one view of capacity and profitability.
- The owner wants a specific measure, such as time on site by property against budget, that the product does not report.
- Per-user licences for a large field workforce grow faster than the business.

The reasoning in [build vs buy software](/blog/build-vs-buy-software) applies here. Kadmoon builds [landscaping software](/services/landscaping-business-software) for the cases where a product does not fit, starting from its ready [field service management](/services/field-service-management) base and tailoring it to the company's contracts, crews and reports.

## How to scope a first version

A first version should cover the daily loop completely, rather than every module partially.

1. **Properties and contracts.** Import customers and properties, and enter each contract's services, frequency, budgeted time and billing plan. This is most of the data work.
2. **The season plan and routes.** Generate visits from contracts and build daily routes by crew, with rain make-ups.
3. **The crew app.** Check-in, check-out, notes and photos at each stop.
4. **Recurring invoicing.** Monthly invoices by contract plan, posted to accounting.

Estimates, job costing for installation work, and the capacity view can follow in a second step, once time-on-site data has been collected for a few weeks. If the company's main pain is estimating, it is reasonable to start there instead with an [estimating and quoting](/services/estimating-and-quoting) system that later feeds the schedule. General small business scheduling considerations are covered in [scheduling software for small business](/blog/scheduling-software-for-small-business).

Before building, collect a few real examples: one week of routes, five contracts of different types, three recent estimates, and one month of invoices. These define the fields and rules better than any list of requirements.

## Common mistakes

**Pricing contracts without measuring time on site.** If crews do not record time, the company cannot tell which properties are underpriced. The fix is a simple check-in and check-out, not a detailed timesheet.

**Treating rain as an exception.** In most climates, several days per season are lost to weather. A system that makes rescheduling a manual job of calling customers and editing routes one by one will be bypassed on the first wet week.

**Letting the property record go stale.** Measurements, gate codes and service notes change. If crews cannot add notes from the field, the office keeps its own list and the crew lead keeps another.

**Mixing up the estimate and the job.** When an approved estimate is retyped as a job, quantities and labor budgets drift, and job costing compares actuals with the wrong numbers.

**Building every module at once.** The daily loop of routes, crew app and invoicing has to work before estimating, capacity planning and reports add value.

If your routes, contracts and invoices live in separate tools, or your season plan is a spreadsheet only one person understands, [book a 30-minute call](/contact) and we will look at how your company runs its season.
