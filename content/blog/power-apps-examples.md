---
title: "Power Apps examples: ten business apps and how each is built"
description: "Ten Power Apps examples from real business processes, with the data source, screens and automation behind each one, and notes on where the platform stops."
category: "Microsoft"
primaryKeyword: "power apps examples"
tags: ["power apps examples", "power apps", "microsoft power apps", "what is power apps", "power apps studio"]
takeaways:
  - "Most useful apps follow one of a few patterns: request and approval, inspection and checklist, register and tracker, or a front end over an existing list."
  - "Each example is defined by the same decisions: where the data is stored, who uses the app on which device, and which steps are automated with Power Automate."
  - "The examples that strain the platform are those with external users, complex multi-line data, heavy calculations or large volumes."
faqs:
  - q: "What can be built with Power Apps?"
    a: "Internal business apps that capture, display and update data: request forms with approvals, inspection checklists, asset registers, help desks, onboarding trackers, inventory counts and similar tools. They run in a browser, in Teams and on phones."
  - q: "Where do these apps store their data?"
    a: "Commonly in SharePoint lists, which are covered by many Microsoft 365 plans, or in Dataverse, which offers relational tables and finer security and needs additional licensing. Apps can also connect to SQL databases and many other services through connectors."
  - q: "How long does it take to build a Power Apps app?"
    a: "It depends on the number of screens, the data model and the automation. A single form over one list is short work. An app with several roles, related tables and approval flows takes proper design and testing before it is dependable."
  - q: "Can customers or suppliers use a Power Apps app?"
    a: "Canvas and model-driven apps are meant for users inside the organization. External audiences are normally served with Power Pages or a custom web application."
  - q: "What are Power Apps similar to?"
    a: "Power Apps is a low-code application platform, so it is comparable to products such as OutSystems, Mendix and Google AppSheet, which also let teams build business applications with visual tools and limited code. The main difference is that Power Apps is built around Microsoft 365, Dataverse and the other Power Platform services."
  - q: "Are Power Apps difficult to learn?"
    a: "A simple app on a SharePoint list can be learned in days by someone comfortable with Excel formulas. Apps with many screens, relational data, delegation limits, role-based permissions and performance requirements are harder, and need someone who understands data modeling and testing. The examples in this article cover both ends."
---

Power Apps examples are the fastest way to understand what the product is for, because the list of features says little about which business problems it solves well. The Power Apps examples below are ten common internal apps, each described by its data, its screens and its automation. The article ends with the patterns they share and the cases where the platform is not the right tool. For the product basics, see [what is Power Apps](/blog/what-is-power-apps).

## How to read the examples

Each one answers three questions:

- **Data.** Where records are stored. A SharePoint list suits flat data and moderate volume. Dataverse suits related tables and role-based security.
- **Users and devices.** Office staff in a browser or Teams, or field staff on a phone.
- **Automation.** The Power Automate flows that run after the user saves.

## Requests and approvals

**1. Purchase request.** An employee fills in the supplier, items, cost center and amount. On save, a flow routes the request to the cost center manager and, above a set amount, to finance. The app shows each requester the status of their requests and gives approvers a queue. Data: two SharePoint lists, one for requests and one for line items.

**2. Time-off request.** The employee selects dates and a leave type, and the app shows the remaining balance. A flow asks the manager to approve, updates the balance and adds the absence to a shared calendar. Data: lists for requests and balances.

**3. Expense report.** A header with the trip or period, and a repeating section of expense lines with a photo of each receipt taken on the phone. A flow sends the report for approval and produces a summary for accounting. The multi-line section uses the pattern described in [Power Apps repeating table](/blog/powerapps-repeating-table).

## Inspections and field work

**4. Site safety inspection.** An inspector selects a site, works through a checklist of questions with pass, fail and not applicable answers, adds photos and notes for failures, and signs on the screen. A flow generates a PDF report and creates a corrective action for each failed item. The app is designed for a phone, with large controls and few fields per screen.

**5. Vehicle or equipment check.** Before a shift, the operator scans or selects the unit and completes a short checklist. A failed item notifies the maintenance team immediately. Data: a list of units, a list of checks and a list of defects.

**6. Stock count.** Warehouse staff scan a barcode with the phone camera, enter the counted quantity and move to the next item. The app compares counts with expected quantities and lists the differences for review. This works for periodic counts. Continuous, high-volume warehouse operations need a dedicated system.

## Registers, trackers and service desks

**7. Asset register.** Laptops, phones and other equipment with serial number, assigned employee, purchase date and warranty end. The app handles assignment and return, and a scheduled flow lists warranties that are about to expire.

**8. Contract register.** Each contract has a counterparty, owner, value, start and end dates, notice period and the signed document in a library. A scheduled flow reminds the owner ahead of the notice date. Search and filtered views answer the questions that otherwise require opening every file.

**9. Employee onboarding tracker.** When a new hire is added, a flow creates the standard tasks for IT, facilities, human resources and the manager, each with a due date. The app shows each team its open tasks and shows human resources the progress of every hire.

**10. Internal help desk.** Employees submit a ticket with a category and description. The app gives agents a queue with filters by status and priority, internal notes and reassignment. Flows send acknowledgments, notify on status changes and escalate tickets that are not answered in time. The design is covered in more detail in [Power Apps help desk](/blog/powerapps-help-desk).

## The patterns behind them

| Pattern | Examples | What defines it |
|---|---|---|
| Request and approval | 1, 2, 3 | A form, a status field and an approval flow |
| Checklist on a phone | 4, 5, 6 | Offline tolerance, camera, large controls |
| Register with reminders | 7, 8 | One main table, views and scheduled flows |
| Task orchestration | 9 | A template of tasks created by a flow |
| Queue | 10 | Roles, status, assignment and notifications |

Recognizing the pattern early shortens the design. Microsoft also publishes templates that follow several of these patterns, discussed in [Power Apps templates](/blog/power-apps-templates). A template is a starting point for learning. A production app still needs its own data model, permissions and testing.

## What makes these apps work in practice

The Power Apps examples above succeed or fail on the same points.

- **A data model designed before the screens.** Lists and columns are defined first, including which list is the parent and which holds the lines.
- **Permissions set on the data.** The app filters what users see, but access is enforced by the list or table permissions behind it.
- **Delegable queries.** Filters must be ones the data source can run itself. Otherwise the app reads only the first block of records and silently misses the others as the list grows.
- **Shared ownership.** The app and its flows have more than one owner and do not depend on a personal account.
- **Environments.** Changes are made in a development environment and moved to production deliberately, not edited live in Power Apps Studio while people are working.

## Where the platform stops

Some requirements are a poor fit for Microsoft Power Apps, and it is better to know that before building.

- **External users.** Customers, suppliers and contractors without accounts in the tenant.
- **Large or complex data.** Many related tables with heavy calculations, or lists that grow past what SharePoint handles comfortably.
- **Demanding interfaces.** Dense grids with keyboard entry, drag and drop planning boards, or a specific visual design.
- **Licensing at scale.** Premium connectors and Dataverse need per-user or per-app licensing, which changes the economics for large or occasional user groups. Check the current Microsoft licensing documentation.
- **Strict transactional logic.** Operations that must fully complete or fully roll back.

## When the platform is enough and when custom code is better

For Power Apps examples like the ten above, used by employees of one company at moderate volume, Power Apps with SharePoint or Dataverse is enough. The work stays in the company's Microsoft 365 tenant and uses the accounts and security already in place.

Custom code is the better choice when the app is the core of the operation, serves people outside the company, or needs logic and interfaces the platform handles poorly. Often the answer is a mix: Power Apps for the internal forms, and a custom service or web application for the part that exceeds it.

This is how we work in our [Microsoft solutions](/services/microsoft-solutions) line. We build in the client's own tenant, with a fixed scope, and we say at the start which parts belong on the platform and which need code. The pricing model is explained on the [pricing](/pricing) page. If one of these examples resembles a process you still run on spreadsheets and email, [book a 30-minute call](/contact).
