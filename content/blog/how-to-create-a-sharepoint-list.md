---
title: "How to create a SharePoint list: steps, columns and settings"
description: "How to create a SharePoint list step by step: starting blank or from Excel, choosing column types, building views, and setting permissions and versioning."
category: "Microsoft"
primaryKeyword: "how to create a sharepoint list"
tags: ["how to create a sharepoint list", "sharepoint list", "list in sharepoint", "how to create a sharepoint site"]
takeaways:
  - "Creating the list takes a minute. The work that matters is deciding the columns and their types before any data is entered."
  - "A list can start blank, from a template, from an existing list or from an Excel table, and each starting point has a different cleanup cost."
  - "Versioning, required columns, indexed columns and permissions should be set before the list is shared, because changing them later means correcting existing items."
faqs:
  - q: "What permission do I need to create a list?"
    a: "You need edit rights on the site, which members and owners normally have. Visitors cannot create lists. If the option to add a list does not appear, ask the site owner to check your access."
  - q: "Can I create a SharePoint list from an Excel file?"
    a: "Yes. The data must be formatted as a table in the workbook. During the import you choose the table and confirm the column type for each column. Review those types carefully, because the import often suggests text where a choice, date or number is correct."
  - q: "Can I change a column type after creating it?"
    a: "Some conversions are allowed, such as text to choice, and others are blocked. When a conversion is not available, the usual method is to create a new column of the right type, copy the values across and delete the old one."
  - q: "Where should the list be created, in a site or in my own lists?"
    a: "Create it in the SharePoint site of the team that owns the process. A list saved in personal storage depends on one user account and is harder to share, automate and hand over."
  - q: "What is the difference between a Microsoft list and a SharePoint list?"
    a: "They are the same kind of list. Microsoft Lists is the app used to create and work with lists, and SharePoint is where the data is stored. A list created in a site belongs to that site and follows its permissions. A list created under My lists is stored in the personal storage of the user who created it."
  - q: "How many items can be on a SharePoint list?"
    a: "Microsoft documents a limit of 30 million items per list. The practical limit appears much earlier: a view that has to scan more than 5,000 items reaches the list view threshold and can fail unless it filters on an indexed column. Check the current Microsoft documentation, since limits can change."
---

Knowing how to create a SharePoint list is simple at the level of clicks, and most guides stop there. The decisions that determine whether the list is still usable a year later are made in the same ten minutes: where it lives, which columns it has and how it is secured. This article goes through the steps in order and explains the choice behind each one. Microsoft renames buttons and moves menus from time to time, so the steps describe what you do and where, without relying on exact labels.

## Before you start: decide what one item is

Most instructions on how to create a SharePoint list start with the button. Start instead by writing down what a single row represents. One request, one asset, one contract, one visitor. If you find yourself describing two things, such as an order and its line items, you need two lists linked by a lookup column, or a different tool.

Then list the fields, and for each one decide the type: a fixed set of choices, a person, a date, a number, or free text. Decide which fields are required. This takes little time on paper and avoids rework after people have entered data.

## Step 1: choose the site and create the list

Open the SharePoint site that belongs to the team responsible for the process. The list will inherit that site's permissions. If no suitable site exists, create one first. The article on [how to create a SharePoint site](/blog/how-to-create-a-sharepoint-site) covers the difference between team sites and communication sites.

On the site's home page or its contents page, use the command for adding new content and choose the list option. You will be offered several starting points:

- **Blank list.** You get a title column and build the rest yourself. This is the cleanest start when you have planned the columns.
- **From a template.** Microsoft provides templates such as an issue tracker or an asset manager. They are useful as a starting structure if you delete the columns you do not need.
- **From an existing list.** Copies the columns, views and formatting of another list, without its items.
- **From Excel or a CSV file.** Imports a table and its rows, covered in the next section.

Give the list a short name without spaces or special characters at creation. The name becomes part of the web address, and a clean address is easier to use in flows and apps. You can change the display name afterwards to something more readable without changing the address.

### Creating a list from Excel

To import, the data in the workbook must be formatted as a table. During the import you select the table, and the wizard shows each column with a suggested type. Check every one. Dates stored as text, numbers with stray characters and status columns with inconsistent spelling should be cleaned in the workbook first.

Two points are often missed. The first column of the table is usually mapped to the title column, so choose which field should play that role. And formulas are not imported, only their current values. If the workbook depended on calculations, they need to be recreated as calculated columns, or the process may be a better fit for a spreadsheet. The comparison in [Microsoft Lists vs Excel](/blog/microsoft-lists-vs-excel) helps with that decision.

## Step 2: add the columns

Use the add column control at the right edge of the list, or the column settings in the list settings page, which exposes more options. For each column:

- Pick the narrowest type that fits. Choice for a known set of values, person for people, date for dates.
- Mark it as required if an item is not valid without it.
- Add a default value where one applies, such as a status of New.
- Add a description if the meaning is not obvious. It appears in the form.

The title column cannot be deleted. Rename it to something meaningful, such as Request summary or Asset tag, and keep it in use. Lookup columns that reference another list in SharePoint must point to a list in the same site. See [lookup column in a SharePoint list](/blog/lookup-column-in-sharepoint-list) for details.

## Step 3: build the views

The default view shows all items. Create the views people will open each day, for example items assigned to the current user, items in an open status, or items grouped by category. To create one, arrange the columns, filter, sort and grouping in the grid, then save the arrangement as a new view with a clear name. Decide which view is the default and whether each is public or personal.

If the list is expected to grow large, index the columns used in filters now, from the list settings page. Views that filter on indexed columns continue to work after the list passes the list view threshold. The current threshold values are in the Microsoft documentation.

## Step 4: set versioning, validation and the form

In the list settings:

- Confirm that versioning is on, so every change to an item is kept with its author and time.
- Add column validation where a rule applies, such as an end date that must be after the start date.
- Configure the form: hide fields that users should not fill in at creation, reorder the rest, and add conditional display where a field only applies in some cases.

## Step 5: set permissions and share

By default the list has the site's permissions. If that is correct, do nothing. If the list needs a different audience, stop inheriting at the list level and grant access to groups, not to individuals. Avoid unique permissions on single items where possible. The article on [SharePoint list permissions](/blog/sharepoint-list-permissions) explains the options and their cost.

Finally, add the list to the site navigation or as a tab in the team's channel in Teams so people can find it.

## Mistakes to avoid

- Starting to enter data before the columns are settled.
- Leaving every column as single line of text after an import.
- Creating the list in personal storage for a process the whole team depends on.
- Using spaces and symbols in the list and column names at creation, which produces encoded internal names that are awkward in formulas and flows.
- Giving every user edit access when most only need to add items and read their own.

## When a list is enough and when custom code is the better choice

A list created this way is enough for a single process with one main record type, moderate volume and simple access rules. Combined with a few Power Automate flows, it replaces a shared spreadsheet with something auditable.

It stops being enough when the process needs several related tables, calculations across records, strict server-side validation, access for people outside the company, or volumes where views and apps start returning partial data. In those cases a database with an application on top is the appropriate structure.

Kadmoon works on both sides of that line. Through our [Microsoft solutions](/services/microsoft-solutions) service we build on lists, Power Apps and Power Automate inside the client's tenant, and add custom code where the platform reaches its limit. Scope and [price](/pricing) are fixed before work starts, between $15,000 and $100,000, with delivery in up to two months, and the client owns what is built. Microsoft licensing remains separate under the client's plan.

If you now know how to create a SharePoint list but are unsure whether a list is the right base for your process, [book a 30-minute call](/contact) and we will go through it with you.
