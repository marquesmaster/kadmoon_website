---
title: "SharePoint list calculated column: formulas, limits and fixes"
description: "How a SharePoint list calculated column works: creating one, formula syntax with examples, what it cannot reference, date pitfalls and the alternatives."
category: "Microsoft"
primaryKeyword: "sharepoint list calculated column"
tags: ["sharepoint list calculated column", "how to delete a column in sharepoint list", "sharepoint list remove column"]
takeaways:
  - "A calculated column computes its value from other columns in the same item using Excel-style formulas, and users cannot edit the result."
  - "The value is recalculated when the item is saved, so formulas that depend on the current date do not refresh by themselves each day."
  - "Calculated columns cannot read other items or other lists, so totals and cross-list logic need a flow, column formatting or an application."
faqs:
  - q: "Can a calculated column reference a lookup or person column?"
    a: "Generally not. Calculated columns work with simple column types such as text, number, currency, date, choice and yes or no. Lookup, person and multiple-line text columns are not available in formulas. The formula editor lists the columns you can insert."
  - q: "Why does my formula with commas return a syntax error?"
    a: "The separator between function arguments follows the regional settings of the site. Sites set to some regions expect a semicolon where others expect a comma. Try the other separator or check the regional settings of the site."
  - q: "How do I delete a column in a SharePoint list?"
    a: "Open the column's settings from its header in the list, or go to the list settings page and select the column, then choose delete. Deleting a column removes its data in every item. A column used in a calculated column formula has to be removed from that formula first."
  - q: "Can a calculated column be used in Power Automate and Power Apps?"
    a: "Yes, both can read the value. They cannot write to it. Filtering on a calculated column from a flow or an app can be unreliable or unsupported, so a regular column updated by a flow is safer when the value drives queries."
---

A SharePoint list calculated column is a column whose value is computed from other columns in the same item by a formula. It is the quickest way to add a derived value, such as a total, a deadline or a status label, without building a flow. This article explains how to create one, the formula syntax with working examples, the restrictions that surprise most people, and what to use when a calculated column cannot do the job.

## How to create a SharePoint list calculated column

1. Open the list and choose the option to add a column, at the right end of the column headers. Depending on the version of the interface, calculated may appear directly in the list of types or behind an option to see all column types, which opens the classic column creation page.
2. Give the column a name and select the calculated type.
3. Enter the formula. The page shows the columns that can be inserted.
4. Choose the data type the formula returns: single line of text, number, currency, date and time, or yes or no. This choice controls sorting, filtering and formatting.
5. Save. SharePoint computes the value for existing items.

Microsoft adjusts these screens from time to time, so the path to the classic settings page may differ from what you see in older instructions. The article on [how to create a SharePoint list](/blog/how-to-create-a-sharepoint-list) covers the other column types.

## Formula syntax

Formulas begin with an equals sign and use a subset of Excel functions. Columns are referenced by display name in square brackets. The brackets are required when the name contains a space.

Examples:

- **Line total.** `=[Quantity]*[Unit Price]` with the return type set to currency.
- **Due date.** `=[Start Date]+30` adds thirty days and returns a date.
- **Label from a condition.** `=IF([Score]>=80,"Pass","Review")`
- **Combined text.** `=[First Name]&" "&[Last Name]`
- **Year and month for grouping.** `=TEXT([Created],"yyyy-mm")` returns text that sorts chronologically.
- **Days between two dates.** `=DATEDIF([Start Date],[End Date],"d")`
- **Nested conditions.** `=IF([Amount]>10000,"Director",IF([Amount]>1000,"Manager","Auto"))`
- **Guarding against blanks.** `=IF(ISBLANK([End Date]),"",[End Date]-[Start Date])`

Common functions that work include IF, AND, OR, NOT, ISBLANK, TEXT, CONCATENATE, LEFT, RIGHT, MID, LEN, ROUND, INT, YEAR, MONTH, DAY, WEEKDAY, DATE and DATEDIF. Not every Excel function is available. If SharePoint rejects a formula, test a simpler version to find the unsupported part.

## What a SharePoint list calculated column cannot do

**It reads only its own item.** There is no way to reference another row or another list. A sum of all items, a running total, or a value fetched from a related list is outside its reach.

**It cannot use every column type.** Lookup, person, and multiple-line text columns cannot be referenced. Choice columns that allow several selections are also excluded.

**It is read-only.** The column does not appear as an editable field in forms.

**It does not refresh with the calendar.** The value is computed when the item is created or modified. A formula that depends on the current date, such as days remaining until a deadline, shows the value from the last save and stays there until someone edits the item. This is the most frequent misunderstanding. Workarounds that touch every item daily exist, but they generate versions and notifications and are rarely worth it.

**It has no user context.** The formula cannot return a different result depending on who is viewing.

**Nesting and length are limited.** Formulas have a maximum length and a maximum depth of nested IF functions. Check the current Microsoft documentation for the values.

**The separator depends on the region.** Sites with some regional settings require semicolons between arguments.

## Validation is a different feature

A calculated column produces a value. Column validation and list validation check values and block the save when a rule fails, for example that an end date must be after the start date. They use the same formula syntax and are configured in the column settings and the list settings. People often build a calculated column that shows an error text when a validation rule is what they need.

## Alternatives when the calculated column is not enough

| Need | Better option |
| --- | --- |
| Value based on today's date, such as overdue or days remaining | Column formatting with JSON, which evaluates when the view loads |
| Color, icons or progress bars | Column formatting |
| Value taken from another list | Lookup column with additional fields, or a flow |
| Totals of child items on a parent item | Power Automate flow that writes to a number column |
| Different result per user | Filtered views or a Power Apps form |
| Complex rules across several lists | An application with a database |

Column formatting only changes how a value is displayed. The stored data is unchanged, so the formatted result cannot be used to filter or sort. For filtering on a computed value, a flow that writes into an ordinary column is the dependable method. The article on [Power Automate for SharePoint](/blog/power-automate-for-sharepoint) describes that pattern.

## Changing or deleting columns

People also ask how to delete a column in a SharePoint list that feeds a formula, and the order of operations matters. First, a note on edits. Changing a formula recalculates every item, which takes time on a large list. Changing the return type can break views and flows that depend on it.

To remove a column, open its settings from the column header and choose delete. You can also delete a column in SharePoint list settings, on the page that shows all columns. The data in that column is removed from every item. SharePoint blocks the deletion of a column that a calculated column formula refers to. Edit or delete the calculated column first, then delete the source column. Before removing any column, check the views, flows and apps that use it.

Renaming a column changes its display name only. The internal name stays as it was first created, which matters for flows and apps that refer to the column.

## When the platform is enough and when custom code is better

Calculated columns, validation and column formatting are enough for derived values inside one item: totals per line, deadlines, labels and simple checks. Adding Power Automate covers rollups and cross-list updates for lists of moderate size.

When the calculations span several lists, depend on dates and users, and have to be correct at every moment, the list is being used as a relational database. At that point a coded application with a real database, or Dataverse, is the better foundation. For more on what lists handle well, see [SharePoint lists](/blog/sharepoint-lists).

Kadmoon builds on SharePoint, Power Apps and Power Automate in the client's own tenant through its [Microsoft solutions](/services/microsoft-solutions) service, with custom code where the platform reaches its limit. Each project has a fixed scope and follows the steps in [how we work](/method). The commercial model is explained on the [pricing](/pricing) page. Microsoft licensing is separate and depends on your plan.

If your lists have accumulated formulas and flows that are hard to trust, [book a 30-minute call](/contact) and we will review the design.
