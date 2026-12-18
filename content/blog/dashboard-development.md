---
title: "Dashboard development: from business question to working screen"
description: "A practical guide to dashboard development: defining the decisions and metrics, preparing the data, designing the screen, and choosing a tool or a build."
category: "Internal Tools"
primaryKeyword: "dashboard development"
tags: ["dashboard development", "custom software development company", "operations dashboard", "internal tools"]
takeaways:
  - "A dashboard is defined by the decisions it supports, so the work starts with who looks at it, how often, and what they do after looking."
  - "Most of the effort is in the data: agreeing on metric definitions, joining sources and keeping the numbers current and correct."
  - "A reporting tool fits analysis of data that is already clean, and a built dashboard fits when the screen has to live inside an operational system and let people act on what they see."
faqs:
  - q: "What is a dashboard in business analytics?"
    a: "It is a screen that shows a small set of measures about a business activity, taken from the company's systems and updated on a schedule or in real time, so that a person can see the current state and decide what needs attention."
  - q: "What is the 5 second rule for dashboards?"
    a: "It is a design guideline that says a viewer should be able to find the most important information on the screen within about five seconds. In practice it means few measures, a clear order of importance, and no decoration that competes with the numbers."
  - q: "What is the best dashboard design?"
    a: "The best design is the one that fits the user's decision. Common features of good ones are a single purpose per screen, the key measure at the top left, comparisons against a target or a prior period, consistent colors with a meaning, and a path from each number to the records behind it."
  - q: "Can an AI chat assistant make dashboards?"
    a: "A general AI assistant can produce charts from a file you give it and can write code for a dashboard page. It does not solve the ongoing parts: connecting to live systems, agreed metric definitions, access control and maintenance. Those still need to be designed and built."
---

Dashboard development is the work of turning data held in a company's systems into a screen that people use to make decisions. The visible part is charts and numbers, but most dashboard development effort goes into the questions before the screen and the data behind it. This article walks through the process in order, describes good design in concrete terms, and explains when a reporting tool is enough and when a dashboard should be built as part of a system.

## What a dashboard is

A dashboard is a screen that shows a small set of measures about one activity, updated automatically from the systems where the activity is recorded. A dispatcher's board of open jobs is a dashboard. So is a finance view of unpaid invoices by age, or an operations view of orders by stage.

Three kinds are usually distinguished, and they have different requirements.

- **Operational.** Used during the day by the people doing the work. The data must be current, and the user needs to act from the screen: assign, approve, call, reschedule.
- **Analytical.** Used to investigate. The user filters, compares periods and drills into detail. Flexibility matters more than freshness.
- **Executive.** Used weekly or monthly to review a few measures against targets. Stability of definitions matters most, because the numbers are compared over time.

Building one screen to serve all three audiences is a common cause of dashboards nobody opens.

## Step 1: start from the decision

The first deliverable is a short written answer to three questions for each dashboard: who uses it, how often, and what they do differently depending on what it shows. A measure that would not change anyone's action does not belong on the screen.

A useful exercise is to write the decisions as sentences. For example: every morning the service manager decides which overdue work orders to escalate. That sentence already says which records, which filter, which order and which action the screen needs.

## Step 2: define the metrics

Each measure needs a written definition that the people responsible for it accept. The usual disagreements are simple to state and slow to settle.

- Whether revenue is counted at order, at invoice or at payment.
- Whether an order with a partial shipment is open or shipped.
- Which date defines on-time: promised, requested or revised.
- Which records are excluded, such as internal orders, test accounts or cancelled jobs.

If two departments report the same measure with different numbers, the dashboard will inherit the argument. Settling definitions first is slower at the start and avoids rebuilding later.

## Step 3: prepare the data

This is the largest part of the work. Typical tasks are:

1. **Locating the source for each measure.** The system where the record is created is the source, not a spreadsheet exported from it.
2. **Joining sources.** Customers, products and jobs often have different identifiers in each system and have to be matched.
3. **Cleaning.** Missing dates, free-text statuses and duplicated records produce wrong totals.
4. **Deciding the refresh.** Real time, hourly or nightly, based on the decision the dashboard supports. Real time costs more to build and is only needed for operational use.
5. **Storing history.** Many systems keep only the current state of a record. If the dashboard must show trends, snapshots have to be saved from the day it starts.

A dashboard built directly on messy source data will show the mess. In many projects the most valuable result of this step is fixing how data is entered in the first place.

## Step 4: design the screen

The five second guideline is a practical test: a person who opens the screen should find the most important information in about five seconds. The design choices that make this possible are consistent across good dashboards.

- One purpose per screen, with a small number of measures.
- The most important measure in the top left, where reading starts.
- Every number shown with a comparison: target, prior period or limit.
- Color used for meaning, such as late or over limit, and for nothing else.
- Simple chart types. Bars for comparison, lines for trends, tables where exact values are needed.
- A path from each number to the list of records behind it.

The last point separates dashboards people trust from those they do not. When a user can click a total and see the rows that produce it, questions about accuracy are settled quickly.

## Step 5: build, secure and maintain

Access rules are part of the build. A regional manager sees one region, a customer sees only its own account, and salary or margin data is limited to defined roles. These rules should be enforced where the data is served, not only hidden in the screen.

After launch, a dashboard needs an owner. Source systems change, new statuses are added and definitions are revised. Without someone responsible, the numbers drift from reality and people return to spreadsheets.

## Tool or build

Dashboard development does not always mean writing code. There are three ways to get a dashboard, and each has a clear place.

| Option | Fits when | Limits |
| --- | --- | --- |
| Reports inside an existing product | The data lives in one system and its built-in reports cover the need | Cannot combine other sources, limited layout |
| A reporting and analytics tool | Data is already consolidated and clean, and the need is analysis by people who explore | Per-user licensing in many products, read-only, separate from the daily workflow |
| A dashboard built into a custom system | The screen is part of how work is done, users act on what they see, or external users need access | Has to be scoped and built |

A reporting tool is the right choice for analytical use over data that is already in good shape. A built dashboard is the better choice for operational use, where the screen shows live records and the user approves, assigns or updates from the same place. It is also the usual choice when customers or suppliers need a view of their own data under the company's own login and branding.

General AI assistants can now draw charts from an uploaded file and write the code for a dashboard page. That helps with prototypes. It does not replace the data preparation, the definitions or the access rules described above.

## How Kadmoon approaches dashboards

Kadmoon is a custom software development company, and the dashboards it delivers are part of working systems, not standalone reporting projects. A [custom internal tool](/services/internal-tools) includes the screens where records are created and the dashboards that summarize them, so the numbers come from the same database the team works in. Examples of this approach are described in [dashboard for CRM](/blog/dashboard-for-crm) and in [replacing spreadsheets with internal tools](/blog/replace-spreadsheets-with-internal-tools). Reporting for specific functions is covered in [sales reporting software](/blog/sales-reporting-software).

Each build starts from a proven base and is tailored to the company's process. The scope is fixed before work starts, with delivery in up to two months. Each system has an implementation fee and then a monthly subscription, hosted by Kadmoon, as explained on the [pricing](/pricing) page. The client owns its data. The delivery steps are in [how we work](/method).

If your team assembles its numbers by hand each week, or your dashboards show data that nobody trusts, [book a 30-minute call](/contact). We will review the decisions you need to support and say whether a reporting tool or a built system is the better fit.
