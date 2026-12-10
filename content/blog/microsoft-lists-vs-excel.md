---
title: "Microsoft Lists vs Excel: which one to use for shared data"
description: "Microsoft Lists vs Excel compared for shared data: structure, editing, permissions, history, automation and calculation, with rules for choosing."
category: "Microsoft"
primaryKeyword: "microsoft lists vs excel"
tags: ["microsoft lists vs excel", "microsoft lists", "what is microsoft lists", "microsoft lists app", "power automate for microsoft lists"]
takeaways:
  - "Excel is a calculation and analysis tool. Microsoft Lists is a record-keeping tool. The choice follows from whether the work is computing numbers or tracking items through a process."
  - "A list gives each row its own history, permissions and form, and connects directly to automation. A workbook gives formulas, pivot tables and free layout."
  - "The two work together: records are kept in a list and exported or connected to a workbook when analysis is needed."
faqs:
  - q: "Can Microsoft Lists replace Excel?"
    a: "For tracking records that several people update, such as requests, issues or assets, yes. For calculation, modeling, pivot analysis and charts, no. Lists have calculated columns and simple totals, which do not approach what a workbook can do."
  - q: "Can I convert an Excel spreadsheet into a list?"
    a: "Yes. When creating a list you can import a table from a workbook, and you choose the type of each column during the import. Clean the data first, and expect formulas to arrive as values only."
  - q: "Can I get list data back into Excel?"
    a: "Yes. A list view can be exported to a workbook, and the export can be refreshed to pull current data. This is the usual way to analyze list data with formulas and pivot tables."
  - q: "Is Microsoft Lists included in Microsoft 365?"
    a: "Lists is part of Microsoft 365 plans that include SharePoint. Confirm against your own plan. Lists created in a team's site are stored in SharePoint and follow that site's permissions."
---

The question of Microsoft Lists vs Excel usually starts with a shared workbook that has become difficult to manage: several people editing at once, rows overwritten, no record of who changed what, and a process that depends on someone remembering to check a column. Both tools show rows and columns, which hides how different they are. This article compares them on the points that matter for shared work and gives practical rules for choosing, combining or moving beyond both.

## What each tool is

Excel is a spreadsheet. Its unit is the cell. Any cell can hold a value or a formula, and the sheet can be arranged in any layout. It is built for calculation: budgets, forecasts, pricing models, analysis of exported data.

For readers asking what is Microsoft Lists: it is the Microsoft 365 app for creating and working with lists, which are stored in SharePoint. Its unit is the item, a row with typed columns. It is built for tracking things that have a status and an owner. The Microsoft Lists app in the browser, in Teams and on mobile is a view over the same lists a SharePoint site shows. More background is in [what is Microsoft Lists](/blog/what-is-microsoft-lists).

## Microsoft Lists vs Excel side by side

| Point | Microsoft Lists | Excel |
| --- | --- | --- |
| Unit of work | Item (row) with typed columns | Cell, in a free layout |
| Data types | Enforced per column: choice, person, date, number, lookup | Formatting only, any cell can hold anything unless validation is added |
| Simultaneous editing | Different users edit different items without conflict | Co-authoring on the same file, with care needed around sorting and filtering |
| History | Version history for each item | Version history for the whole file |
| Permissions | Per list, and per item where needed | Per file, with sheet protection as a deterrent |
| Data entry | A form per item, with required fields and conditional fields | Typing into the grid |
| Views | Saved views with filters, grouping, calendar and board layouts | Filters and separate sheets, shared by everyone unless sheet views are used |
| Calculation | Calculated columns within one item, simple totals | Full formula language, pivot tables, charts |
| Automation | Triggers on item creation and change, rules and flows | Scripts and flows that read or write tables, with no per-row trigger of the same kind |

## When a list is the better choice

Choose a list when the rows are records that move through a process.

- **Several people update different rows.** A maintenance request log, an applicant tracker, an equipment register.
- **Each row has a status and an owner.** A person column and a choice column make "my open items" a saved view.
- **Entries must be consistent.** Required columns, choices and validation keep out the spelling variants that make spreadsheet filters unreliable.
- **Changes need to be traceable.** Item history shows what a field was last week and who changed it.
- **Something should happen when data changes.** Power Automate for Microsoft Lists starts a flow when an item is created or modified, for example to notify an approver or create a task.
- **Some people should see only part of the data.** A separate list or item permissions provide real restriction. Hidden columns in a workbook do not.

## When Excel is the better choice

Choose a workbook when the work is computation or exploration.

- **The value is in the formulas.** Financial models, pricing calculators, scenario comparisons.
- **The analysis changes each time.** Pivot tables, ad hoc filters and charts over exported data.
- **One person, or a small group, owns the file.** The sharing problems of spreadsheets grow with the number of editors.
- **The data is a snapshot.** Figures for a period that will not be edited after they are produced.

### Signs a spreadsheet should become a list

- A status column and conditional formatting are being used to manage work.
- People email each other to say they updated a row.
- Rows are lost when someone sorts one column without the others.
- There are several copies of the file with different contents.
- A column holds names, and someone manually sends reminders based on it.

When these appear, the workbook is being used as a small application. The broader version of that problem is covered in [replace spreadsheets with internal tools](/blog/replace-spreadsheets-with-internal-tools).

## Moving from a workbook to a list

1. Decide what one row represents and remove rows that are totals, headers or notes.
2. Normalize the values in each column, especially statuses, categories and dates.
3. Format the range as a table.
4. Create the list from the workbook and set each column's type during import: choice for categories, person for names where they match directory accounts, date for dates.
5. Recreate the views people need, starting with "my items" and "open items".
6. Turn on the rules or flows that replace manual reminders.
7. Make the old file read-only and link to the list from it.

The detailed steps are in [how to create a SharePoint list](/blog/how-to-create-a-sharepoint-list).

## Using both

The common arrangement is to keep records in the list and analyze them in a workbook. A view exported from the list produces a workbook connected to the list data, which can be refreshed. The team edits in the list, and the analyst builds pivot tables on the refreshed export.

The reverse direction, treating the workbook as the source and pushing rows to a list by flow, is fragile and best avoided for anything important. If you need flows over workbook data, see [Power Automate for Excel](/blog/power-automate-for-excel) for the constraints.

## Limits of both

Neither tool is a relational database. A list has lookup columns but no real joins, transactions or server-side business rules, and large lists need indexed columns and filtered views to stay usable. A workbook has no record-level security or history and slows down as it grows.

The Microsoft Lists vs Excel decision therefore covers the simple end of the range. A process with customers, orders, line items and invoices, or with rules that must hold regardless of who edits the data, has outgrown both.

## When the platform is enough and when custom code is the better choice

The platform is enough when one list, a few views and a small number of flows cover the process, and a workbook handles the analysis. The team that uses it can maintain it.

Custom code is the better choice when the data has several related entities, when calculations must run across many records as part of the process, when access rules are detailed, when outside parties need to use it, or when the process is central enough that errors are expensive. In those cases a database with an application built for the workflow replaces both the list and the workbook, and can still export to Excel for analysis.

Kadmoon builds across that range. Through our [Microsoft solutions](/services/microsoft-solutions) service we build in the client's own tenant with lists, Power Apps and Power Automate, and add custom code where the platform reaches its limit. Each project has a fixed scope and a [fixed price](/pricing), from $15,000 to $100,000, delivered in up to two months, and the client owns the result. Microsoft licensing is separate and depends on the client's plan.

If a shared workbook is running part of your operation, [book a 30-minute call](/contact). We will look at it with you and say whether a list is enough or a system is needed.
