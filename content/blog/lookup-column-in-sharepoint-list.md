---
title: "Lookup column in SharePoint list: setup, limits and alternatives"
description: "How to create a lookup column in SharePoint list settings, what options it offers, how it behaves in views, Power Apps and flows, and the limits to plan for."
category: "Microsoft"
primaryKeyword: "lookup column in sharepoint list"
tags: ["lookup column in sharepoint list", "how to delete column in sharepoint list", "sharepoint list remove column"]
takeaways:
  - "A lookup column links an item in one list to an item in another list on the same site, so shared values such as customers or projects are stored once."
  - "Lookup columns can show additional fields from the source list and can enforce rules on deletion, but each one adds cost to views and queries on large lists."
  - "A list design that needs many lookups across large lists is a sign that the data is relational and may belong in Dataverse or a custom database."
faqs:
  - q: "How do I create a lookup column in a SharePoint list?"
    a: "Open the list, add a column and choose the lookup type. Select the source list on the same site and the column whose value should be displayed. Optionally include additional columns from the source list, then save."
  - q: "Can a lookup column point to a list on another site?"
    a: "Not directly. A lookup column created in a list can only use lists on the same site. A lookup defined as a site column at the top-level site can be reused in subsites of that site collection, but it cannot reach lists in a different site collection."
  - q: "What is the difference between a lookup column and a choice column?"
    a: "A choice column holds a fixed set of options defined in the column itself. A lookup column takes its options from the items of another list, so the options can have their own fields, be edited by list users and be shared by several lists."
  - q: "How do I delete a lookup column from a SharePoint list?"
    a: "Open the list settings, select the column and delete it, or use the column settings from the column header in the list view. If other columns or relationship rules depend on it, remove those dependencies first. Deleting a column removes its data from every item."
---

A lookup column in SharePoint list design is the way to connect two lists, so that an item in one refers to an item in the other. Typical cases are an orders list where each order points to a customer in a customers list, or a tasks list where each task points to a project. This article explains how to create a lookup column in SharePoint list settings, the options available, how lookups behave in views, Power Apps and Power Automate, the limits to plan for, and what to use when lookups are not enough.

## What a lookup column does

A lookup column stores a reference to an item in another list, called the source list. In the form, the user sees a dropdown of values from the source list. In the view, the column shows the chosen value as a link to the source item.

Technically the column stores the ID of the source item and displays one of its fields. This has a useful consequence: if the customer's name is corrected in the customers list, every order shows the corrected name, because the orders only hold the reference.

A lookup column in SharePoint list design is preferable to a choice column when the options change often, when each option has its own attributes (a customer has an address and an account manager), or when several lists need the same set of options.

## Creating one step by step

1. Create the source list first and make sure it has a column with a clear, unique value for each item, usually the title.
2. Open the list that will hold the reference and add a new column.
3. Choose the lookup type. In the current interface it may be listed among additional column types.
4. Select the source list. Only lists on the same site are offered.
5. Select the column from the source list to display.
6. Save the column and test it by creating an item.

Labels and screen positions in SharePoint change over time, so the wording you see may differ slightly. The same options are also available from the list settings page, which exposes more of them than the quick panel in the list view.

## The options that matter

- **Additional columns.** You can bring in more fields from the source list, such as the customer's city next to the customer's name. These are displayed as read-only columns and stay in sync with the source.
- **Multiple values.** A lookup can allow several selections, for example a document linked to several projects. Multi-value lookups are harder to filter, sort and total, and some features do not support them.
- **Required.** The column can be mandatory.
- **Relationship behavior.** A lookup can enforce a rule on deletion of the source item. Restrict delete prevents deleting a customer that still has orders. Cascade delete removes the orders together with the customer. Enforcement requires the lookup column to be indexed and is not available for multi-value lookups.

Only certain column types in the source list can be chosen as the displayed field, mainly single line of text, number and date columns, and calculated columns that return those types. Choice, person and multi-line text columns from the source are not offered.

## Lookups in views and filters

Lookup columns behave like ordinary columns for display, sorting and filtering in most cases. Two points need attention on larger lists.

First, SharePoint limits how many lookup-type columns a single view can include. Person columns, managed metadata columns and workflow status columns count toward this limit along with lookups, so a view with many of them fails to load. Check the current Microsoft documentation for the number.

Second, large lists are subject to the list view threshold. Filtering a large list by a lookup column works reliably only when that column is indexed. Create the index while the list is still small.

## Lookups in Power Apps and Power Automate

In Power Apps, a lookup field is a record with an ID and a value, not plain text. Forms generated from the list handle it automatically with a dropdown. In custom formulas, writing to a lookup means supplying both properties, and filtering by a lookup can produce delegation warnings depending on how the filter is written. Each lookup column also makes the app's requests to the list heavier, which slows galleries on lists with many of them.

In Power Automate, the create and update item actions ask for the ID of the source item in the lookup field. A flow that receives a customer name must first find that customer in the source list, take the ID and then write it. Filter queries on lookup columns use a specific syntax that refers to the lookup's ID or its displayed field.

These details are the reason apps built on several interlinked lists take longer to build than expected. Related list features are covered in [SharePoint list calculated column](/blog/sharepoint-list-calculated-column).

## Changing and deleting lookup columns

Some properties cannot be changed after creation. The source list of a lookup is fixed. To point to a different list, create a new column, move the values and remove the old one.

To delete a column in a SharePoint list, open the list settings, select the column and choose delete, or use the column settings from the column header. For lookups, check three things first:

- Additional columns that depend on the lookup are removed along with it.
- Views, forms, apps and flows that reference the column will break and need editing.
- The data in the column is deleted for all items. Export the list beforehand if the values may be needed.

The source list itself cannot be removed cleanly while other lists look it up with enforced relationships.

## Common mistakes

- Using free text for values such as customer names, then trying to convert to a lookup after hundreds of inconsistent entries exist.
- Displaying a column that is not unique, so the dropdown shows several identical entries.
- Allowing multiple values by default, then finding that grouping and totals no longer work.
- Adding lookups to a list that is already over the view threshold without indexing them.
- Building chains of lookups across many lists to imitate a relational database.

## When the platform is enough and when custom code is better

Lookup columns are enough for a small number of related lists with moderate volume: tasks linked to projects, assets linked to locations, requests linked to departments. With indexes and sensible views, such designs run well for years. The basics of structuring lists are in [how to create a SharePoint list](/blog/how-to-create-a-sharepoint-list).

SharePoint lists are not a relational database. When the model has many entities with relationships in several directions, when lists hold tens of thousands of rows, or when rules must hold across related records (an order cannot exceed the customer's credit limit), lookups become a source of slow screens and inconsistent data. Dataverse is the platform option for relational data, described in [what is Dataverse](/blog/what-is-dataverse). A custom application with its own database is the option when licensing, external users or complex logic point away from the platform.

Kadmoon builds [business software on Microsoft 365](/services/microsoft-solutions) in the client's own tenant, and custom applications where the platform reaches its limit. Scope and [price are fixed](/pricing) before work starts, from $15,000 to $100,000, with delivery in up to two months and the client owning the result. Microsoft licensing is separate. If your lists have grown into something that behaves like a database, [book a 30-minute call](/contact) and we will review the options.
