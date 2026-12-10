---
title: "SharePoint lists: what they are, how they work and their limits"
description: "A practical guide to SharePoint lists: columns, views, forms, permissions, automation, the limits to plan for, and when a list should become a custom app."
category: "Microsoft"
primaryKeyword: "sharepoint lists"
tags: ["sharepoint lists", "microsoft sharepoint", "sharepoint software", "sharepoint"]
takeaways:
  - "A list is a table of records with typed columns, views, per-item version history and permissions, stored in a SharePoint site inside your Microsoft 365 tenant."
  - "Most problems with lists come from design choices made on the first day: free-text columns where a choice or lookup was needed, no indexed columns, and permissions set item by item."
  - "A list works well as the data store for a single process. When the process needs many related tables, complex rules or large volumes, a database with custom code is the better base."
faqs:
  - q: "What is a SharePoint list used for?"
    a: "It stores structured records that a team works on together, such as requests, issues, assets, contacts, contracts or inventory. Each row is an item, each column has a data type, and people work with the items through views and forms instead of a shared spreadsheet."
  - q: "What is the difference between a list and a document library?"
    a: "A library is a list whose items are files. Both have columns, views, version history and permissions. Use a library when the file is the record, and a list when the record is a set of fields that may or may not have attachments."
  - q: "How many items can a list hold?"
    a: "A list can store a very large number of items, but views that return too many items at once hit the list view threshold. The exact numbers are in the current Microsoft documentation. In practice, large lists need indexed columns and filtered views from the start."
  - q: "Are Microsoft Lists and SharePoint lists the same thing?"
    a: "Yes, in terms of storage. Microsoft Lists is the app and the experience for creating and using lists. The data lives in a SharePoint site, or in the personal storage of the user who created the list."
  - q: "Where can I find lists in SharePoint?"
    a: "Open the site and select Site contents from the settings menu or the site navigation. That page shows every list and library in the site. Lists can also be reached through the Microsoft Lists app in the Microsoft 365 app launcher, which shows recent and favorite lists across the sites you can access."
  - q: "What happens if a SharePoint list has more than 5,000 items?"
    a: "The list keeps working and continues to accept new items. What changes is that a view or query that has to scan more items than the list view threshold can fail or return partial results. Views that filter on indexed columns keep working, which is why indexes should be added before the list grows."
  - q: "How do Microsoft Lists work in Teams?"
    a: "A list is added to a Teams channel as a tab. Team members can then view and edit the items without leaving Teams. The data is not stored in Teams itself. It is stored in the SharePoint site that belongs to the team, so the same list can also be opened from that site with the same permissions."
---

SharePoint lists are the structured-data side of Microsoft SharePoint: tables of records that a team can view, filter, edit and automate inside a site. Most companies with Microsoft 365 already have them and use only a small part of what they do. This article explains how a list is built, what the main features are for, which limits need planning, and when a process has outgrown the list it started in.

## What a list is

A list is a collection of items. Each item is a row, and each column has a defined type. The list lives in a SharePoint site and inherits that site's permissions unless someone changes them. People reach it through the site, through the Microsoft Lists app, or through Teams when a list is added as a tab.

The difference from a spreadsheet is that the list is a record store. Every item has an ID, an author, a created date, a modified date and its own version history. Two people can edit two different items at the same time without conflict. A document library is the same structure with a file attached to every item, which is why libraries and lists share most of their settings.

## Columns carry the design

The column types decide how useful the list will be later. The common ones are:

- **Single line and multiple lines of text.** Free text. Easy to add and hard to filter or report on.
- **Choice.** A fixed set of values, such as a status or category. This is what makes grouping and filtering reliable.
- **Number, currency, date and yes/no.** Typed values that sort and validate correctly.
- **Person.** A user or group from the directory, which is what automation uses to send a notification to the right person.
- **Lookup.** A reference to an item in another list in the same site. See [lookup column in a SharePoint list](/blog/lookup-column-in-sharepoint-list) for how this works and where it stops.
- **Calculated.** A value derived from other columns in the same item with a formula.
- **Managed metadata.** A term from a central term store, used when several sites must share the same vocabulary.

Column validation and required columns keep bad data out at entry. Content types group a set of columns so the same structure can be reused across lists.

## Views, formatting and forms

A view is a saved way of looking at the list: which columns appear, in what order, with which filter, sort and grouping. A list usually needs several, for example "my open items", "waiting for approval" and "closed this month". Besides the standard grid there are calendar, gallery and board layouts, and their names and options change over time, so check what your tenant currently offers.

Column and view formatting changes how values are displayed, for example a colored status label or a progress bar. It is configured in the browser or with JSON for more control. It affects display only and never the stored data.

The built-in form can be configured to show, hide and reorder fields, and to show a field only when a condition is met. When the form needs logic beyond that, the usual step is a custom form built in Power Apps, covered in [SharePoint forms](/blog/sharepoint-forms).

## Permissions and version history

By default everyone with access to the site has the same access to the list. Inheritance can be broken at the list level, at the folder level or for a single item. Item-level permissions are the feature most often misused. A few restricted items are manageable. Thousands of items with unique permissions are slow to administer and can affect performance. When different groups must see different records, separate lists or a different data store is usually cleaner. The details are in [SharePoint list permissions](/blog/sharepoint-list-permissions).

Versioning keeps the previous values of each item and who changed them. It is useful as a basic audit trail, with the caveat that an owner can change the versioning settings.

## Automation

SharePoint lists connect directly to Power Automate. A flow can start when an item is created or modified, then send an approval, update other columns, create a document or call another system. Simple notification rules can also be set from the list itself without building a flow. The article on [Power Automate for SharePoint](/blog/power-automate-for-sharepoint) describes the triggers and their common problems.

## Limits to plan for

- **The list view threshold.** A view that needs to scan more items than the threshold allows will fail or return partial results unless it filters on an indexed column. Add indexes on the columns used for filtering before the list grows, and check the current Microsoft documentation for the numbers.
- **Relationships.** Lookup columns link lists, but there are limits on how many a view can include, and there is no real equivalent to a database join or a transaction across lists.
- **Delegation in Power Apps.** An app that reads a large list can only push certain filters to the server. Other operations run on a partial set of rows, and the results are incomplete without any error.
- **Row-level security.** Item permissions exist but do not scale to rules such as "each region sees its own customers".
- **Reporting.** Views give filtered lists and simple totals. Aggregations across several lists need another tool.

## Common mistakes with SharePoint lists

- Importing a spreadsheet and keeping every column as text.
- Storing several values in one text field, which blocks filtering later.
- Using one list for unrelated record types, separated only by a category column.
- Building a critical process on a list in someone's personal storage.
- Skipping indexes and discovering the threshold when a view stops loading.
- Treating a list as a database for a whole department, with a dozen lists linked by lookups and flows that compensate for missing relationships.

## When a list is enough and when custom code is the better choice

A list is the right tool when one process has one main record type, a manageable volume, simple permissions and automation that fits in a few flows. Request tracking, asset registers, onboarding checklists and issue logs are typical cases, and as SharePoint software goes this is one of the fastest ways to replace a shared spreadsheet.

Custom code becomes the better choice when the data is relational, when rules must be enforced on the server, when volumes are high, when external users need access, or when the process is important enough that silent partial results are not acceptable. At that stage the records belong in a database, with an application built for the people who use it.

Kadmoon builds both. Our [Microsoft solutions](/services/microsoft-solutions) work happens in the client's own tenant, using lists, Power Apps and Power Automate where they fit and custom code where the platform reaches its limit. Each build has a fixed scope and a [fixed price](/pricing), from $15,000 to $100,000, and is delivered in up to two months. The client owns the result, and Microsoft licensing stays separate under the client's plan.

If you have a process running on SharePoint lists that has become hard to maintain, [book a 30-minute call](/contact). We will look at the structure with you and say whether it needs a cleanup or a different foundation.
