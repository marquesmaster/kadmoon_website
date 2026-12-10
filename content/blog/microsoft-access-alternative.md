---
title: "Microsoft Access alternative: how to choose a replacement"
description: "How to choose a Microsoft Access alternative: when Access still fits, the replacement options on Microsoft 365 and beyond, and how to plan the migration."
category: "Microsoft"
primaryKeyword: "microsoft access alternative"
tags: ["microsoft access alternative", "alternative for microsoft access", "access microsoft alternative", "microsoft access forms"]
takeaways:
  - "Access remains a reasonable tool for a single user or a very small team on Windows, and replacing it is justified by specific problems such as concurrent use, remote access or dependence on one person."
  - "The replacement options are a database server behind the existing Access file, SharePoint lists with Power Apps, Dataverse with a model-driven app, or a custom web application."
  - "A migration starts with an inventory of tables, queries, forms, reports and VBA code, because the code and queries usually hold the business rules."
faqs:
  - q: "Is Microsoft Access being discontinued?"
    a: "Microsoft continues to include Access in Microsoft 365 desktop app plans for Windows. Check the current Microsoft lifecycle documentation for the status of your version. The reasons companies move away from it are usually practical limits, not an end-of-support date."
  - q: "Can an Access database be moved to SharePoint?"
    a: "Tables can be moved to SharePoint lists, and simple databases work well that way with a Power Apps front end. Databases with many related tables, large row counts or complex queries are a poor fit for lists and belong in Dataverse or a SQL database."
  - q: "What happens to the VBA code in a migration?"
    a: "VBA does not run in Power Apps or in a web application. Each procedure has to be read, understood and rebuilt as a formula, a flow or server-side code. This is normally the largest part of the migration effort."
  - q: "How long does it take to replace an Access database?"
    a: "It depends on the number of forms, reports and rules. A small tracking database can be rebuilt quickly. A database that runs a core process, with dozens of forms and years of code, is a full software project and should be scoped before a price is set."
---

A company looks for a Microsoft Access alternative when a database that started as one person's tool has become something the business depends on. Choosing a Microsoft Access alternative is easier once the actual problem is named, because the options differ widely in effort and in what they fix. This article covers when Access is still adequate, the signs that it is not, the replacement options, and how to plan the move.

## What Access is and why it lasts

Access is a desktop database application for Windows. One file holds tables, queries, forms, reports and VBA code. A person with business knowledge and some persistence can build a working application in it without a development team, which is why so many departments have one.

That strength is also the source of its limits. The application runs on each user's computer and opens a file, typically on a shared network drive. There is no server managing concurrent access, no web or mobile interface, and security depends mostly on who can reach the file.

Access is still a sound choice for one user or a handful of users in the same office, with modest data and a process that is not critical. Replacing a database like that produces work and no benefit.

## Signs it is time to replace it

- **Several people edit at once and records lock or the file corrupts.** This is the most common trigger.
- **Staff work remotely.** Opening an Access file over a VPN or from a synchronized cloud folder is slow and risks corruption.
- **Users need it on a phone, a tablet or a Mac.**
- **One person understands it.** The author is about to retire or has already left.
- **The data is sensitive.** There is no record-level security and little auditing. Where regulation applies, confirm the requirements with your compliance advisers.
- **Other systems need the data.** Integration with accounting, a CRM or a website is awkward from a desktop file.

## The options

Each Microsoft Access alternative below changes a different part of the application.

| Option | What changes | Suits |
| --- | --- | --- |
| Keep Access, move tables to a database server | Data moves to SQL Server or a cloud SQL database. Forms, reports and VBA stay. | Stability and concurrency problems, with users still on Windows |
| SharePoint lists with Power Apps | Tables become lists. Forms are rebuilt as a canvas app. | Simple databases with few tables and moderate volumes |
| Dataverse with a model-driven app | Tables, relationships and security move to Dataverse. Forms and views are generated. | Relational data used inside the company, with role-based security |
| Other low-code database products | Data and screens move to a hosted product, licensed per user in most cases. | Teams outside the Microsoft ecosystem |
| Custom web application | A purpose-built application on a SQL database, used in the browser. | Core processes, complex rules, external users, integrations |

**Database server behind Access.** This is the least disruptive step. Microsoft provides a migration tool for moving Access tables to SQL Server, and the Access file then links to those tables. Concurrency and reliability improve. The desktop dependency and the VBA remain.

**SharePoint lists and Power Apps.** A natural move for companies on Microsoft 365. Lists handle simple structures well. They are not a relational database, and queries that join several tables or summarize large volumes are difficult. Microsoft Access forms with subforms, such as an order with its lines, take deliberate design in a canvas app.

**Dataverse.** The closest structural match to Access tables and relationships within Microsoft's platform, with security roles and auditing. It generally requires additional licensing per user, which should be confirmed in the current Microsoft documentation. See [what is Dataverse](/blog/what-is-dataverse).

**Custom application.** The right alternative for Microsoft Access when the database runs a process the business cannot stop, when the rules in the VBA are extensive, or when customers and suppliers need access. See [custom database software](/blog/custom-database-software) for how these are built.

## Planning the migration

**1. Inventory.** List every table, query, form, report, macro and VBA module, and mark which are used. Old databases carry many abandoned objects. Usage can be confirmed by asking the users to walk through their week.

**2. Extract the rules.** Business rules sit in validation rules, in queries and above all in VBA behind forms. Each one has to be written down in plain language before it can be rebuilt. This step is where estimates most often go wrong.

**3. Clean the data model.** Access permits tables without primary keys, text fields that hold dates, and relationships that exist only in someone's head. Fix the structure during the move, and do not carry it over unchanged.

**4. Decide on reports.** Access reports are precise printed layouts. Identify which are still needed, and whether each becomes an on-screen view, an export or a generated document.

**5. Migrate and reconcile.** Load the data into the new structure and compare record counts and totals against the old database.

**6. Run in parallel briefly, then make Access read-only.** Keeping both systems writable leads to two sets of data.

The article on [data migration](/blog/data-migration) describes the reconciliation step in more detail.

## Common mistakes

- Copying every table to a SharePoint list without checking relationships and volumes.
- Treating the migration as a data move and forgetting that the forms and code are the application.
- Rebuilding every screen as it was, including the ones nobody uses.
- Ignoring licensing until the new app is ready for all users.
- Leaving the old file writable after go-live.

## When the platform is enough and when custom code is better

For a small database of a few related tables used by an internal team, SharePoint lists or Dataverse with Power Apps are enough, and they keep the solution within Microsoft 365. For a database with many tables, heavy VBA logic, large volumes, document-style reports or outside users, custom code on a SQL database is the better choice.

Kadmoon handles both. Through its [Microsoft solutions](/services/microsoft-solutions) service it rebuilds Access databases on SharePoint, Power Apps and Power Automate in the client's own tenant, and builds [internal tools](/services/internal-tools) as custom applications where the platform reaches its limit. The scope and price are fixed after the inventory, within the range on the [pricing](/pricing) page, with delivery in up to two months following the steps in [how we work](/method). The client owns the code, and Microsoft licensing is separate.

If an Access database is carrying part of your operation, [book a 30-minute call](/contact) and we will review it and recommend an option.
