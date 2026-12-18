---
title: "Construction time tracking: crews, cost codes and payroll"
description: "How construction time tracking works on real job sites: crew entry by foremen, cost codes, location checks, equipment hours, payroll rules and job cost reports."
category: "Project Platforms"
primaryKeyword: "construction time tracking"
tags: ["construction time tracking", "time tracking software", "time tracking", "job costing"]
takeaways:
  - "In construction, an hour has to be recorded against a job, a cost code and a pay classification, because the same entry feeds payroll and job costing."
  - "The capture method has to suit the site, and foreman entry for the crew is often more reliable than individual clock-ins."
  - "A built system is justified when time has to follow the contractor's own cost structure, pay rules and accounting system more closely than packaged products allow."
faqs:
  - q: "What is a cost code in construction time tracking?"
    a: "It is a code that identifies the type of work within a job, such as formwork, rough electrical or site cleanup. Recording hours by cost code lets the contractor compare labor spent with the labor estimated for that activity."
  - q: "Should workers clock in themselves or should the foreman enter time?"
    a: "Both are used. Individual clock-ins give exact start and end times. Foreman entry for the whole crew is faster on sites with poor connectivity or shared devices and puts cost coding in the hands of the person who knows what was done."
  - q: "Can time tracking software handle prevailing wage and union rules?"
    a: "Products can store classifications, rates and fringe rules and produce reports from them. The rules that apply to a specific project depend on the contract and jurisdiction and must be confirmed with the contractor's payroll, legal or labor advisers."
  - q: "How does time tracking connect to job costing?"
    a: "Approved hours are multiplied by the loaded labor rate and posted to the job and cost code in the accounting or ERP system. Reports then compare actual labor cost and hours with the budget for each code while the job is still in progress."
---

Construction time tracking is the recording of labor hours by worker, job, cost code and day, in a form that payroll and job costing can both use. A contractor's margin on a project is often decided by labor, and construction time tracking is how the company learns, during the job, whether labor is running over the estimate. This article explains what has to be recorded, the ways to capture it on site, the pay rules that complicate it, how the data reaches job cost reports, and when a contractor should have the system built.

## What an hour has to carry

An office timesheet records a person and a number of hours. A construction entry needs more dimensions.

- **Worker** and trade classification.
- **Job**, and often a phase or area within it.
- **Cost code**, the activity the hours belong to.
- **Date and hours**, split into regular, overtime and double time.
- **Pay attributes** that can change within a day: a different classification, a shift differential, a prevailing wage rate, a per diem.
- **Approval** by the foreman or superintendent.

One worker may be on two jobs in a day and on three cost codes within a job. The entry method has to make that easy, or everything ends up on a single code and the cost report loses its meaning.

## Capture methods on site

| Method | How it works | Strength | Weakness |
| --- | --- | --- | --- |
| Paper timesheet | Foreman fills a sheet, office keys it in | Familiar, no devices | Late, illegible, double entry |
| Individual mobile clock-in | Each worker punches on a phone | Exact times per person | Needs a phone and adoption by every worker |
| Foreman crew entry | Foreman records the crew's hours and codes on a tablet | Fast, coding by the person who knows | Depends on the foreman's accuracy |
| Kiosk or badge | Shared device at the gate | No personal phones needed | Fixed location, knows presence and not activity |
| Location-based | App records arrival and departure within a site boundary | Reduces disputes about presence | Battery, privacy and signal concerns |

Many contractors combine methods: a clock-in for presence and a foreman allocation for cost codes at the end of the shift. Offline operation matters. Sites in basements, rural areas and steel structures have poor signal, and an app that cannot store entries until it reconnects will be abandoned.

Workers should know when location is recorded and why, and the legal position on monitoring should be confirmed with the company's advisers. Capture methods in general are described in [automated time tracking](/blog/automated-time-tracking).

## Pay rules that complicate the record

Construction payroll has conditions that general time tracking software does not model.

- **Overtime rules** that differ by state, with some calculated by day and others by week.
- **Prevailing wage projects**, where rates and fringe benefits are set by classification and location, and certified payroll reports are required.
- **Union agreements**, with their own classifications, rates, fringe contributions and reporting to benefit funds, sometimes for several locals in one company.
- **Multiple rates in one week** for a worker who moves between a public project and a private one.
- **Travel, show-up time and per diem**, as defined by agreement or company policy.
- **Multi-state work**, with withholding that depends on where the hours were worked.

The time record has to capture the facts that these rules need: where, on which project, in which classification. How the rules apply to a given contractor is a question for its payroll provider and its legal or labor advisers. Software applies the rules it is configured with.

## From hours to job cost

Construction time tracking is most useful when it reaches the cost report quickly. The chain is:

1. Hours are captured daily against job and cost code.
2. The foreman or superintendent approves them, ideally the same day.
3. Hours are priced at a loaded rate (wages plus burden) and posted to the job in the accounting or ERP system.
4. A report compares hours and cost with the budget for each cost code, alongside the quantity installed.

The fourth step is where decisions are made. If the estimate allowed a certain number of hours to hang drywall on a floor, and half the hours are gone with a third of the area complete, the project manager can act that week. With paper sheets keyed in after payroll closes, the same information arrives after the work is finished.

Daily capture also supports the daily log and the backup for change orders billed on time and materials, which connects it to the broader [project management software for construction](/blog/project-management-software-for-construction).

Equipment is tracked in a similar way. Hours for an excavator or a lift are charged to the job and cost code at an internal rate, on the same screen the foreman uses for the crew.

## How to evaluate products

- **Test with a foreman on a real site**, on the worst connectivity the company has.
- **Count the taps** to enter a crew of eight across three cost codes.
- **Check that cost codes come from the accounting system** by job, so foremen see only valid codes.
- **Run one payroll cycle in parallel**, including a prevailing wage job if the company has them.
- **Confirm the export or integration** to payroll and job cost, without rekeying.
- **Review approval and edit history**, since time records are evidence in wage disputes.

Common mistakes are offering long cost code lists that nobody on site uses correctly, approving time weekly instead of daily, and choosing a general tracker that has no concept of job and code.

## When a packaged product is right, and when to build

Construction-specific time tracking products, and the time modules of construction accounting and management suites, are the right choice for most contractors. They already handle crews, cost codes and the common payroll exports.

Building is reasonable in specific situations. A contractor whose accounting system has no supported integration with the available products ends up rekeying anyway. A self-performing contractor may want hours and installed quantities captured together, to compute production rates by crew against its own estimating units. A company with several union agreements and its own allocation rules may find that the products cover most cases and leave the rest to a spreadsheet each week. In these cases the time entry screen is simple, and the value is in the rules and connections behind it, as discussed in [ERP integration](/blog/erp-integration) and [management software for construction](/blog/management-software-for-construction).

## How Kadmoon builds it

We build this as part of a [project and delivery platform](/services/project-platforms) for the contractor. The build starts from a proven base, roughly half already built, with users, roles, mobile access, approvals, audit history and reporting. We add jobs and cost codes synchronized from the accounting system, the crew entry screens with offline support, the pay attributes the client's payroll needs, equipment hours, and the labor productivity reports. Pay rules are supplied and confirmed by the client and its advisers. Advanced AI does the heavy lifting and senior engineers review every step.

Scope is fixed before work starts, with delivery in up to two months. Each system has an implementation fee and then a monthly subscription, with a base per system and an amount per active user, as explained on the [pricing](/pricing) page. Kadmoon hosts the system and the client owns its data. The steps are in [how we work](/method).

If labor overruns reach you after the work is done, [book a 30-minute call](/contact). We will review how hours travel from the site to your cost report and tell you what would shorten that path.
