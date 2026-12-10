---
title: "Power Apps repeating table: how to build one in a canvas app"
description: "How to build a Power Apps repeating table (powerapps repeating table) with a gallery and a collection, save the rows to a child list, and avoid common errors."
category: "Microsoft"
primaryKeyword: "powerapps repeating table"
tags: ["powerapps repeating table", "powerapps table", "power apps repeating table", "power apps gallery"]
takeaways:
  - "Power Apps has no repeating table control. The pattern is a gallery with input controls, bound to a collection that holds the rows while the user edits."
  - "The rows are saved to a child list or table that stores the ID of the parent record, which keeps each line reportable and searchable."
  - "Most defects come from the save step: lines saved before the parent exists, edits that are not written back to the collection, and deleted lines that remain in the data source."
faqs:
  - q: "Does Power Apps have a repeating table control like InfoPath?"
    a: "No. Canvas apps have no single control that does this. The same result is built with a gallery that contains input controls and a button that adds a row. Model-driven apps offer editable grids over related records, which serve a similar purpose."
  - q: "Where should the rows of a repeating table be stored?"
    a: "The usual design is a second SharePoint list or Dataverse table for the lines, with a column that holds the ID of the parent record. Storing all lines as text in one column of the parent is simpler to build but makes the lines hard to report on."
  - q: "How do I total a column in the repeating section?"
    a: "Use a label whose formula sums the amount field of the collection behind the gallery. Because the collection is held in the app, the total updates as soon as a line is changed."
  - q: "Can the repeating rows be printed or sent as a PDF?"
    a: "Yes, usually by passing the parent ID to a Power Automate flow that reads the lines and fills a document template or an HTML table. The layout is produced by the flow and not by the app screen."
---

A Power Apps repeating table (often searched as powerapps repeating table) is a section of a form where the user adds as many rows as needed, such as the lines of an expense report or the items on an order. People who used InfoPath expect a ready control for this, and Power Apps does not have one. This article shows the standard way to build it in a canvas app, how to store the rows, and the errors to avoid.

## What the pattern has to do

A Power Apps repeating table has four jobs:

- show the existing rows with editable fields
- let the user add and remove rows
- calculate totals as the user types
- save all rows together with the parent record, and load them again when the record is opened

In a canvas app these are done with three parts: a collection that holds the rows in memory, a gallery that displays the collection with input controls, and a save routine that writes the collection to the data source.

## The data model

Use two lists or tables. The example here is an expense report.

- **Expense Reports** (parent): title, employee, date, status.
- **Expense Lines** (child): description, category, amount, and a number column called ReportID that stores the ID of the parent report.

A lookup column can be used in place of the number column. A plain number column is simpler to filter and write from Power Apps, and it avoids some delegation issues with lookups in SharePoint. If the data is in Dataverse, use a proper relationship between the two tables.

## Building it step by step

**1. Create the collection.** When the screen opens for a new report, create an empty collection with the right columns. A reliable way is to create it with one blank row:

`ClearCollect(colLines, {LineKey: GUID(), Description: "", Category: "", Amount: 0})`

The LineKey value identifies each row inside the app before it has an ID in the data source.

**2. Add the gallery.** Insert a blank vertical gallery and set its Items property to `colLines`. Inside the template, add a text input for the description, a dropdown for the category and a text input for the amount. Set each control's default to the matching field, for example `ThisItem.Description`.

**3. Write edits back to the collection.** The collection does not update itself when the user types. In the OnChange property of each input, patch the row:

`Patch(colLines, ThisItem, {Description: Self.Text})`

For the amount, convert the text to a number with `Value(Self.Text)`.

**4. Add a row.** A button below the gallery appends a blank row:

`Collect(colLines, {LineKey: GUID(), Description: "", Category: "", Amount: 0})`

**5. Remove a row.** A delete icon inside the gallery template runs `Remove(colLines, ThisItem)`.

**6. Show a total.** A label outside the gallery uses `Sum(colLines, Amount)`.

**7. Add column headers.** Place labels above the gallery, aligned with the inputs. This is what makes the gallery look like a Power Apps table.

## Saving the rows

Save the parent first, keep the record it returns, and then save the lines with the parent's ID.

`Set(varReport, Patch('Expense Reports', Defaults('Expense Reports'), {Title: txtTitle.Text}))`

`ForAll(colLines, Patch('Expense Lines', Defaults('Expense Lines'), {Title: Description, Category: Category, Amount: Amount, ReportID: varReport.ID}))`

If the header uses an edit form control, submit the form and run the second step in the form's OnSuccess property, using the form's last submitted record for the ID. Function behavior and naming rules for fields inside ForAll can be confusing when the collection and the list share column names, so rename fields in the collection where needed. The article on the [Power Apps Patch function](/blog/power-apps-patch-function) explains the variants of Patch in more detail.

## Loading and editing existing rows

When an existing report is opened, fill the collection from the child list:

`ClearCollect(colLines, Filter('Expense Lines', ReportID = varReport.ID))`

Editing introduces three cases at save time: new rows, changed rows and removed rows. A straightforward approach that works for small numbers of lines is:

- rows in the collection that have an ID from the data source are patched as updates
- rows without an ID are created
- rows that were removed are deleted from the data source, which requires recording their IDs in a second collection when the user deletes them

Some builders delete all child rows and recreate them on every save. It is simpler, but it changes the IDs and the created dates of the lines, and it is risky if the save is interrupted halfway.

## The single-column alternative

For small, self-contained forms, the rows can be stored in the parent record itself. The collection is converted to text with the JSON function and saved in a multiple-lines text column. On load, the text is parsed back into a collection.

This avoids the second list and the save logic. The cost is that the lines cannot be filtered, summed or reported on in the data source, and a change to the row structure affects every stored record. Use it only where the rows are never needed outside the form.

## Common mistakes and limits

- **Edits lost on save.** The inputs were never patched back to the collection, so the collection still holds the default values.
- **Lines saved before the parent exists.** The lines receive a blank parent ID and become orphans.
- **Delegation.** The filter that loads child rows must be delegable for the data source, or only part of the lines will load once the list is large. A filter on a number column with an equals comparison is delegable in SharePoint.
- **Slow saves.** Each line is a separate write. Saving dozens of lines one at a time takes noticeable time. Patching the whole collection in one call, where the data source supports it, is faster.
- **Too many controls.** A gallery with many inputs per row and many rows becomes slow on phones. Keep each row to the fields that are needed.
- **Validation.** Required fields inside the gallery have to be checked in the save formula, because the gallery has no built-in validation.

For forms that do not repeat, the standard controls are described in [Power Apps forms](/blog/power-apps-forms).

## When the platform is enough and when custom code is better

For a form with a header and a modest number of lines, used by employees inside the company, a Power Apps repeating table built with the gallery and collection pattern is enough. It is the normal way to build expense reports, purchase requests, timesheets and inspection checklists in Power Apps.

Custom code is the better choice when the grid is the application. Examples are order entry with hundreds of lines and keyboard navigation, pricing rules that have to run on the server, lines that several people edit at once, or a save that must succeed or fail as a single transaction. A web application with a real grid component and a database handles these directly, and it can still sign users in with Microsoft 365.

We build both in our [Microsoft solutions](/services/microsoft-solutions) line, in the client's own tenant, with scope and [price](/pricing) fixed before the build starts. If you are replacing InfoPath forms or a spreadsheet that works as a multi-line form, [book a 30-minute call](/contact).
