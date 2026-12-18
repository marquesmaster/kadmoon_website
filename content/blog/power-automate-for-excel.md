---
title: "Power Automate for Excel: what works, what breaks, how to set it up"
description: "How to use Power Automate for Excel: table requirements, main actions, Office Scripts, desktop flows, common errors, and when a workbook should become a list."
category: "Microsoft"
primaryKeyword: "power automate for excel"
tags: ["power automate for excel", "power automate", "microsoft power automate", "power automate desktop"]
takeaways:
  - "Cloud flows work with Excel only when the workbook is stored in OneDrive or SharePoint and the data is formatted as a named table."
  - "Excel has no dependable trigger for a new or changed row, so flows usually start from a schedule, a button, a form or another system and then read or write the workbook."
  - "A workbook used as a shared database by flows and people at the same time is fragile, and moving the data to a SharePoint list or a database removes most of the errors."
faqs:
  - q: "Can Power Automate trigger when a row is added to Excel?"
    a: "There is no reliable automatic trigger for a new or modified row in an Excel workbook. Common alternatives are a scheduled flow that reads the table and processes rows not yet marked as done, a manual trigger for a selected row, or moving the data entry to a form or a SharePoint list that does have a trigger."
  - q: "Why does Power Automate not find my Excel data?"
    a: "The Excel actions work on tables, not on plain cell ranges. Select the data in Excel, format it as a table and give the table a clear name. The file also has to be a modern workbook stored in OneDrive or SharePoint."
  - q: "Why do Excel dates appear as numbers in a flow?"
    a: "Excel stores dates as serial numbers. The action that lists rows has an option to return dates in ISO 8601 format. Select that option, or convert the number with an expression in the flow."
  - q: "Can Power Automate work with an Excel file on my computer?"
    a: "A cloud flow cannot open a local file directly. A desktop flow built with Power Automate Desktop can open the Excel application on a computer and work with a local workbook, which requires that machine to be available when the flow runs."
---

Using Power Automate for Excel is one of the most common first automation projects, because so much business data already sits in workbooks. Power Automate for Excel works well within specific conditions and fails in predictable ways outside them. This article covers the requirements, the main actions, the options for calculations and local files, the errors that come up most often, and the point at which the workbook should be replaced.

## What the Excel connector requires

Cloud flows reach workbooks through the Excel Online (Business) connector. It has three requirements that explain most early failures.

1. **The file is stored in OneDrive for work or school, or in a SharePoint document library.** A file on a local disk or a file server is not reachable from a cloud flow.
2. **The file is a modern workbook.** Older binary formats and files with certain features are not supported. Check the connector's documentation for the current list.
3. **The data is in a table.** In Excel, select the range and format it as a table, then give the table a meaningful name. The actions list tables, not sheets or ranges.

Headers should be simple text without line breaks or special characters, because each header becomes a field name in the flow.

## The main actions

Microsoft adjusts action labels over time. By function, the connector offers:

- **List the rows in a table.** Returns the rows, with optional filter, order and row count settings. This is the starting point for any flow that reads a workbook.
- **Get a single row.** Finds one row by the value in a key column.
- **Add a row.** Appends a row with values supplied by the flow.
- **Update a row** and **delete a row.** Both locate the row by a key column and a key value.
- **Run a script.** Executes an Office Script stored in the workbook's environment, covered below.

A typical flow receives a response from a form, adds a row to a tracking table and sends a confirmation.

## Starting a flow from Excel data

People expect a trigger that fires when someone types a new row. The connector does not offer a dependable one. The practical alternatives are:

- **Scheduled polling.** The flow runs on a schedule, lists the rows where a processed column is empty, handles them and marks them as done.
- **A manual trigger for a selected row.** The user selects a row in the workbook and starts the flow from the Excel add-in. The current name and location of the add-in in the ribbon varies by version.
- **A trigger on the file.** A flow can start when a file is created or modified in a SharePoint library or OneDrive folder. It fires for the file as a whole and does not say which row changed.
- **A different entry point.** Data entry moves to Microsoft Forms, a Power Apps screen or a SharePoint list, each of which has a proper trigger, and Excel becomes an output.

## Keys, updates and duplicates

The update and delete actions find a row by a key column. That column must contain a unique value in every row, such as a request number. If two rows share the value, the action changes the first match, which is rarely the intended one.

When a flow adds rows, generate the key in the flow (for example, a GUID or a number taken from the source record) instead of relying on a formula in the sheet. Before adding, check whether a row with that key already exists if the flow could run twice for the same source record.

## Office Scripts and desktop flows

Some tasks are awkward with row actions: clearing a range, refreshing formulas, formatting, creating a sheet per month, or writing many rows at once. Office Scripts are small programs written in TypeScript that run inside the workbook. A flow can call a script, pass parameters and receive a result.

Writing rows one at a time in a loop is slow and can hit throttling on large sets. A script that accepts an array and writes it in one operation is much faster. Scripts are code and need an owner who can maintain them. Availability depends on the Microsoft 365 plan and on tenant settings.

For workbooks that cannot move to the cloud, or for tasks that need the Excel desktop application, there is [Power Automate Desktop](/blog/power-automate-desktop). A desktop flow opens Excel on a machine, reads and writes cells, runs macros and saves files. It can be started by a person or, with the right licensing and a machine set up for it, by a cloud flow.

Desktop flows depend on the state of that computer and are more fragile than connector actions.

## Common errors and their causes

Most problems with Power Automate for Excel trace back to one of the causes below.

- **The table is not listed.** The data is a range and has not been formatted as a table, or the file is in an unsupported format.
- **The file is locked.** Someone has the workbook open in the desktop application in a way that blocks writing, or another flow run is writing at the same moment. Limit the flow's concurrency and ask users to work in the browser version.
- **Only part of the data is returned.** The list rows action returns a limited number of rows by default. Turn on pagination in the action's settings and set a threshold that covers the table, within the documented maximum.
- **Dates appear as numbers.** Select the ISO 8601 date option in the action, or convert in an expression.
- **A dynamic file name does not work.** When the file is chosen at run time, the table and its columns cannot be picked in the designer. The flow has to pass the table name as text and read columns by name with expressions.
- **Filters fail on some columns.** The filter setting supports a limited set of operators. Where it falls short, list the rows and filter inside the flow with a filter array action.

## When the workbook should become a list

Excel is a calculation and analysis tool. It is weak as a shared transaction store, because it has no per-row permissions, limited concurrency and no enforced data types. Signs that the data has outgrown the workbook include several people and flows writing at once, rows that represent requests with a status, and repeated lock errors.

A SharePoint list handles these cases better: it has triggers for created and modified items, typed columns, permissions and version history. Excel can still be used for analysis by exporting or querying the list. The comparison is covered in [Microsoft Lists vs Excel](/blog/microsoft-lists-vs-excel).

## When the platform is enough and when custom code is the better choice

Flows and Excel are enough for periodic reports, simple logs, and moving data between a workbook and other Microsoft 365 services at modest volume. A list with flows covers most departmental tracking.

Custom code is the better choice when the workbook has grown into an operational system: pricing models with many dependent sheets, order tracking with hundreds of daily changes, or data that must reconcile with accounting. The article on how to [replace spreadsheets with internal tools](/blog/replace-spreadsheets-with-internal-tools) describes that move.

Kadmoon builds [Microsoft 365 solutions](/services/microsoft-solutions) in the client's tenant and custom applications where the platform reaches its limit, with fixed scope. The commercial model is explained on the [pricing](/pricing) page. Microsoft licensing is separate and depends on your plan. To look at a workbook your operation depends on, [book a 30-minute call](/contact).
