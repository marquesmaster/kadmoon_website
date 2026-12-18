---
title: "Time off tracking: policies, balances, approvals and the tools for it"
description: "How time off tracking works in practice: leave policies, accrual rules, balances, approvals, calendar visibility, payroll handoff and when to build."
category: "Project Platforms"
primaryKeyword: "time off tracking"
tags: ["time off tracking", "time tracking software", "time tracking", "leave management"]
takeaways:
  - "A time off system is a ledger of balances driven by policy rules, and most problems come from rules that were never written down precisely."
  - "For most companies the leave module of an HR or payroll product is the right tool, because the balance has to agree with payroll anyway."
  - "A built system makes sense when approved leave must change schedules, project capacity or client commitments inside the operational system the company already runs."
faqs:
  - q: "What is time off tracking?"
    a: "It is the record of how much leave each employee has earned, requested, had approved and taken, by leave type. It includes the policy rules that produce the balance, the approval history and the calendar of who is out."
  - q: "Can time off be tracked in a spreadsheet?"
    a: "Yes, for a small team with one simple policy. It becomes unreliable when there are accrual rules, carryover limits, several leave types or several approvers, because the spreadsheet has no enforced rules and no history of who changed a balance."
  - q: "Should time off tracking be part of the time tracking software?"
    a: "It helps when leave and worked hours feed the same payroll or the same capacity plan. If they are in separate tools, there should be an integration, so that an approved day off does not have to be typed again in the timesheet."
  - q: "Does Kadmoon build leave management systems?"
    a: "We build it as part of a larger operational system, such as a scheduling or project platform, where approved leave has to change who is available. For leave tracking alone, a packaged HR product is usually the better choice."
  - q: "How to track employee days off?"
    a: "Define the leave types and the rules for earning each one, then record every request with dates, type and approval. Keep one balance per employee and leave type that is updated when leave is accrued and when it is taken. A shared calendar shows who is absent, and approved leave is passed to payroll."
  - q: "How does time tracking work?"
    a: "Time tracking records the hours an employee works, usually by clocking in and out or by entering hours against projects on a timesheet. A manager approves the entries, and the totals go to payroll or client billing. Time off tracking is related but separate: it records planned and taken absences and the balances behind them."
---

Time off tracking is the record of the leave each employee has earned, requested and taken, and of who is out on which days. Done well, time off tracking answers three questions without anyone opening a spreadsheet: what a person's balance is, whether a request can be approved, and who is available next week. This article covers what the system has to hold, the rules that make it harder than it looks, the tools available, and the cases where it belongs inside a system built for the company.

## What the system has to record

Four kinds of data make up a working leave system.

- **Leave types.** Vacation, sick leave, personal days, company holidays, parental leave, jury duty, unpaid leave. Each type has its own rules and often its own balance.
- **Policies.** How leave is earned (a fixed grant per year, or an accrual per pay period or per hour worked), when it becomes available, how much carries over, and whether it is paid out when someone leaves.
- **Requests and approvals.** Who asked for which dates, who approved or declined, and when.
- **The ledger.** Every transaction that changes a balance: an accrual, a day taken, a manual adjustment, a carryover, an expiry. The balance is the sum of the ledger.

The ledger is the part spreadsheets usually lack. A cell that shows 6.5 days does not say how it got there. When an employee disputes a balance, the company needs the list of entries behind it.

## The rules that cause most of the trouble

Leave policies read simply in a handbook and become complicated when they have to be computed. The common sources of error are:

- **Accrual timing.** Whether leave accrues at the start or the end of a period, and what happens for someone hired mid-period.
- **Tenure tiers.** The accrual rate changes after a number of years of service, and the change date is different for every employee.
- **Carryover and caps.** A limit on how much unused leave moves to the next year, or a cap after which accrual stops.
- **Part-time and hourly staff.** Accrual based on hours worked needs the worked hours as an input, which connects the leave system to time tracking.
- **Partial days.** Whether the unit is days, half days or hours, and how a day is converted when shifts have different lengths.
- **Negative balances.** Whether an employee may borrow against future accrual, and up to what limit.
- **Multiple locations.** Different public holidays, and in some places different legal rules for sick leave.

Leave law varies by state and city. The system should be able to apply a different policy by location, and the policies themselves must be confirmed with the company's legal or HR advisers. Software enforces the rules it is given. It does not decide what the rules should be.

## Requests, approvals and visibility

The request flow is short: the employee selects dates and a leave type, sees the balance that would remain, and submits. The manager sees the request next to the information needed to decide, which is the team calendar for those dates and any coverage rule, such as a minimum number of people on a shift or a blackout period at month end.

Three details separate a usable flow from a frustrating one. First, the approver needs a delegate, so requests do not wait while the manager is on leave. Second, the approved leave should appear in the calendars people already use. Third, a cancellation or a change after approval has to restore the balance and leave a trace in the ledger.

## Where leave data has to go

The data produced by time off tracking is rarely useful alone. It feeds other systems:

- **Payroll.** Paid and unpaid leave affect pay, and the balance shown to the employee must agree with the one payroll uses.
- **Timesheets.** In companies that use time tracking software for billing or job costing, an approved day off should fill the timesheet automatically.
- **Scheduling.** A shift cannot be assigned to someone on approved leave. See [scheduling software for employees](/blog/scheduling-software-for-employees) for how availability enters a schedule.
- **Project capacity.** A plan that assumes a full team in a week when two people are away is wrong before it starts. This is the link to [resource planning](/blog/resource-planning).

When these connections are manual, the same absence is typed into three places and at least one of them falls out of date.

## The tools available

| Option | Fits when | Limits |
| --- | --- | --- |
| Spreadsheet and shared calendar | Small team, one policy, one approver | No ledger, no enforced rules, manual payroll handoff |
| Leave module of an HR or payroll product | Leave must agree with payroll, standard policies | Tied to that vendor, limited link to operations |
| Standalone leave tool | Simple request and approval flow, calendar sync | Another system to integrate with payroll and scheduling |
| Built into the company's operational system | Leave must change schedules, capacity or assignments | Requires a build, justified only as part of a larger system |

For most companies the second row is the right answer. Payroll products and HR systems include leave tracking that handles accruals, approvals and the handoff to pay, and they are licensed per employee at a level that is hard to justify replacing. A company whose only problem is leave balances should buy, not build.

## When it belongs in a built system

The case for building appears when leave is one input to an operation that already runs on custom rules. A field service company needs an approved day off to remove a technician from the dispatch board and to flag the jobs already assigned. A professional services firm needs it to reduce a consultant's bookable hours and to warn the project manager whose milestone depends on that person. A clinic needs it to block a provider's appointment template. In these cases the leave request is easy. The work is in what the approval has to trigger, and a separate tool cannot do that without an integration that somebody has to build and maintain.

This is the same reasoning as any [build vs buy software](/blog/build-vs-buy-software) decision: buy the standard function, build the part that is specific to how the company operates.

## How we build it

Kadmoon builds leave management as a module of a larger system, usually a [project or delivery platform](/services/project-platforms) or a scheduling system. The build starts from a proven base, roughly half already built, which includes users, roles, approvals, notifications and audit history. On top of it we configure the leave types and policy rules the client has confirmed, the request and approval flow, the calendar, and the connections to payroll and to the schedule or capacity plan. Advanced AI does the heavy lifting in the build and senior engineers review every step.

The scope is fixed in writing before work starts, and delivery takes up to two months. Kadmoon hosts the system for an implementation fee and then a monthly subscription, as explained on the [pricing](/pricing) page, and the client owns its data. The steps are described in [how we work](/method).

If leave is currently tracked in a spreadsheet that feeds a schedule by hand, [book a 30-minute call](/contact). We will tell you whether a packaged HR product solves it or whether it belongs in a system built around your operation.
