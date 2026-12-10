---
title: "Microsoft Lists for project management: setup and limits"
description: "How to use Microsoft Lists for project management: the lists to create, columns, views, rules and automation, and the point where a dedicated tool is needed."
category: "Microsoft"
primaryKeyword: "microsoft lists for project management"
tags: ["microsoft lists for project management", "microsoft lists", "project tracking", "sharepoint lists"]
takeaways:
  - "Microsoft Lists works for project management when projects are tracked as records with owners, dates and statuses, and when the team does not need task dependencies or resource planning."
  - "A workable setup uses separate lists for projects, tasks, and risks or issues, connected by lookup columns and presented through board, calendar and filtered views."
  - "Lists has no native dependency scheduling, critical path or capacity view, so schedule-driven projects need a dedicated tool or a built platform."
faqs:
  - q: "Does Microsoft Lists have a Gantt chart?"
    a: "Lists offers list, grid, gallery, calendar and board views. It does not provide a Gantt chart with dependencies between tasks. Check the current Microsoft documentation, since views are added over time, but dependency scheduling is not what the product is designed for."
  - q: "Should I use Microsoft Lists or Planner for a project?"
    a: "Planner is built for tasks assigned to people in a plan, with buckets and a board. Lists is built for records with custom columns. Use Planner for simple team task management and Lists when each item needs its own structured data, such as budget, client, phase and risk level."
  - q: "Where is the data in Microsoft Lists stored?"
    a: "A list created in the Lists app is a SharePoint list. It is stored either in a SharePoint site or in the personal storage of the user who created it. Project lists should be created in the team's site so they do not depend on one person's account."
  - q: "Can Microsoft Lists send reminders for due dates?"
    a: "Rules in a list can notify someone when an item changes. Reminders based on a date, such as three days before a due date, are normally built with a Power Automate flow."
---

Using Microsoft Lists for project management is a practical option for teams that already work in Microsoft 365 and want one place to track projects, tasks and issues without buying another product. Microsoft Lists for project management works well within a clear boundary: tracking and visibility, not scheduling. This article shows how to set it up, which views and automations are worth adding, and where the approach stops being adequate.

## What Lists is

Microsoft Lists is the app for creating and using lists in Microsoft 365. A list is a table of items with typed columns: text, number, date, choice, person, yes or no, and lookup to another list. Behind the app, each list is a SharePoint list, so it inherits SharePoint permissions, version history and integration with Power Apps and Power Automate. The article [what is Microsoft Lists](/blog/what-is-microsoft-lists) covers the product in general.

Lists can be opened in the browser, on a phone, and as a tab in a Microsoft Teams channel, which is where most project teams will use it.

## A three-list structure

A single list with everything in it becomes confusing quickly. Three related lists cover most needs.

**Projects.** One item per project. Suggested columns: project name, client or sponsor, project manager (person), phase (choice), health (choice: on track, at risk, off track), start date, target end date, budget (currency) and a short status note.

**Tasks or milestones.** One item per deliverable. Columns: title, project (lookup to the Projects list), owner (person), due date, status (choice: not started, in progress, blocked, done), priority and percent complete.

**Risks and issues.** One item per risk or issue. Columns: title, project (lookup), type (risk or issue), severity, owner, date raised, response and status.

Create the lists in the SharePoint site of the team, not in personal storage. Lists offers templates, including ones for issue tracking and work progress, which can be a starting point. Adjust the columns to match how the team reports, and remove the ones nobody will fill in.

Lookup columns are what connect the lists. They let a task show its project and allow views filtered by project. Their behavior and limits are described in [lookup column in SharePoint list](/blog/lookup-column-in-sharepoint-list).

## Views that make the lists useful

A list is only as useful as its views. Each view saves a combination of filter, sort, grouping and layout.

- **Board view.** Groups items into columns by a choice field, usually status. Items are dragged between columns. This gives a kanban board for tasks.
- **Calendar view.** Places items on a calendar by a date column, useful for milestones and due dates.
- **My items.** A filter on the owner column equal to the current user. Each person sees only their own work.
- **Overdue.** A filter for due date before today and status not done.
- **By project.** Tasks grouped by the project lookup, with counts.
- **Portfolio view.** The Projects list sorted by health, with conditional formatting so at-risk items stand out.

Column formatting adds visual cues without code changes to the data: colored status pills, progress bars for percent complete, and highlighted dates.

## Rules, comments and automation

Lists includes simple rules that send a notification when a column changes, when an item is created or when an item is deleted. Team members can comment on an item and mention colleagues, which keeps the discussion attached to the record.

Power Automate extends this where rules stop.

- A scheduled flow that finds tasks due within the next few days and reminds their owners.
- A weekly summary of at-risk projects posted to a Teams channel.
- An approval when a project moves from one phase to the next.
- Creation of a standard set of tasks when a new project is added.

A Power Apps form can replace the default item form when the team wants conditional fields or a guided layout.

## Where Lists stops

The product is a record tracker. Several project management functions are absent or require workarounds.

| Need | Available in Lists |
| --- | --- |
| Task tracking with owners and dates | Yes |
| Kanban board and calendar | Yes |
| Dependencies between tasks | No |
| Automatic rescheduling and critical path | No |
| Resource capacity and workload across projects | No |
| Time tracking and timesheets | Not native |
| Budget versus actual, with rollups | Limited, since totals across related lists are not native |
| Access for clients | Possible through guest sharing, with care |

Rollups deserve a specific note. A project item cannot natively total the hours or count the open tasks in the related list. Teams work around this with flows that write totals back to the project, which adds maintenance.

Large lists also need planning. Views over lists with very many items are subject to thresholds, so archive closed projects on a schedule and check the current Microsoft documentation for the limits.

## How it compares to other choices

Within Microsoft 365, Planner is the simpler tool for team tasks, and the differences are set out in [Microsoft Lists vs Planner](/blog/microsoft-lists-vs-planner). Compared with a spreadsheet, Lists adds permissions, history, views per person and automation, which is the subject of [Microsoft Lists vs Excel](/blog/microsoft-lists-vs-excel). Dedicated project management products add scheduling, dependencies and resource management, and are licensed per user in most cases.

The decision to use Microsoft Lists for project management usually depends on whether the projects are schedule-driven. An agency tracking the status of thirty client engagements needs visibility and is well served by Lists. A contractor sequencing trades on a job site needs dependencies and should not attempt it in a list.

## When the platform is enough and when custom code is better

Lists, with Power Automate and perhaps a Power Apps form, is enough for status tracking, issue logs and portfolio visibility in a team that reports weekly and plans by milestone. A packaged project management product is the right choice when the team needs standard scheduling and can adapt to the product's way of working.

A built system is the better choice when project delivery is the company's core operation and has its own structure: estimates that become budgets, time entries that become invoices, resource planning across engagements, and a client view. Kadmoon builds these as [project and delivery platforms](/services/project-platforms), and builds lighter solutions on Lists and SharePoint in the client's own tenant through its [Microsoft solutions](/services/microsoft-solutions) service. Scope and price are fixed before work starts, as shown on the [pricing](/pricing) page, and the steps are described in [how we work](/method). Microsoft licensing is separate and depends on your plan.

To decide whether Lists will hold your projects or whether something more is needed, [book a 30-minute call](/contact).
