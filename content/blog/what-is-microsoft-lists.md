---
title: "What is Microsoft Lists: features, uses and limits"
description: "What is Microsoft Lists, how it relates to SharePoint, what teams track with it, how to start a list and where a list stops being the right tool for the job."
category: "Microsoft"
primaryKeyword: "what is microsoft lists"
tags: ["what is microsoft lists", "microsoft 365", "microsoft sharepoint", "microsoft 365 subscriptions"]
takeaways:
  - "Microsoft Lists is an app in Microsoft 365 for tracking structured information in rows and typed columns, and it stores its data as SharePoint lists."
  - "A list works well for one table of records shared by a team, such as issues, assets, requests or onboarding steps."
  - "When the data needs several related tables, record-level security rules or transactions, a list is the wrong foundation and a database-backed app is needed."
faqs:
  - q: "Is Microsoft Lists the same as a SharePoint list?"
    a: "The data is the same thing. Microsoft Lists is the app and interface for creating and working with lists, and each list is stored as a SharePoint list, either in a team's SharePoint site or in the creator's personal storage."
  - q: "Is Microsoft Lists included in Microsoft 365?"
    a: "It is part of Microsoft 365 plans for business and enterprise that include SharePoint. Plans change, so check the current Microsoft documentation for the plan your company has."
  - q: "What is the difference between Microsoft Lists and Excel?"
    a: "Excel is a calculation tool with free-form cells. A list is a set of records with typed columns, a form for each record, views, permissions, version history and automation. Lists are better for records that many people update, and Excel is better for analysis."
  - q: "Can Microsoft Lists be used in Teams?"
    a: "Yes. A list can be added as a tab in a Teams channel, where the team can view and edit it without leaving Teams. The list itself is stored in the SharePoint site connected to that team."
  - q: "What would you use Microsoft Lists for?"
    a: "Microsoft Lists is used to track items that have the same set of fields, such as issues, assets, requests, project tasks, event schedules, onboarding steps or contacts. Each row is an item, each column has a type, and views, rules and forms control how the team sees and updates the information."
  - q: "Why use Microsoft Lists instead of Excel?"
    a: "Use Lists when several people add and update records at the same time and each record needs its own history, permissions, attachments or automation. Lists has typed columns, version history per item and views for different users. Excel remains the better tool for calculations, analysis and free-form models."
---

The plain answer to what is Microsoft Lists is that it is an app in Microsoft 365 for tracking information in rows and columns, with a form for each row and several ways to view the same data. It sits between a spreadsheet and a database. This article explains how the app relates to SharePoint, what it can do, how teams use it, how to start a list, and where a list stops being the right tool.

## What is Microsoft Lists in relation to SharePoint

Lists have existed in Microsoft SharePoint for many years. Microsoft Lists is a newer app that gives those lists their own home, a modern interface and ready-made templates. Every list you create in the app is stored as a SharePoint list. If you save it to a team's site, it lives in that SharePoint site and follows the site's permissions. If you save it under your own name, it is stored in your personal storage area and is private until you share it.

The practical consequence is that nothing is lost by using one entry point or the other. A list opened from the Lists app, from a SharePoint site or from a Teams tab is the same list. The comparison is covered in detail in [Microsoft Lists vs SharePoint lists](/blog/microsoft-lists-vs-sharepoint-lists).

The app is available on the web from the Microsoft 365 app launcher, inside Teams and on mobile devices. It is included with Microsoft 365 subscriptions that include SharePoint, and you should confirm the details for your plan in Microsoft's current documentation.

## What a list contains

A list is a table of items. Each item is a record, and each column has a type that controls what can be entered.

- **Columns.** Text, number, date, choice, yes or no, person, hyperlink, image, currency and lookup to another list, among others. A choice column restricts values to a set, and a person column picks from the company directory.
- **Forms.** Each item opens in a form for viewing and editing. Fields can be hidden or shown based on conditions.
- **Views.** The same data can be shown as a grid, a gallery of cards, a calendar based on date columns, or a board grouped by a choice column. Each view can filter, sort and group, and can be shared or personal.
- **Formatting.** Columns and views can be formatted so values display as colored labels, progress bars or icons, depending on the value.
- **Rules.** A rule sends a notification when an item is created, a column changes or a value matches a condition.
- **Comments and history.** People can comment on an item, and version history records who changed what.
- **Attachments.** Files can be attached to an item.

## Common uses

The built-in templates show what Microsoft designed the app for: issue tracking, employee onboarding, asset management, event itineraries, recruitment tracking, travel requests, content scheduling and work progress. In practice, the uses that last are those where one team keeps one table of records and several people update it.

Examples from ordinary operations:

- An IT team records every laptop with its serial number, assigned user, purchase date and status.
- An office manager tracks facility requests from submission to completion.
- A marketing team schedules content with owner, channel, publish date and approval status.
- A project team keeps a risk and issue log that is reviewed weekly.

## How to start a list

There are four starting points: a blank list, a template, an existing list whose structure you copy, and a spreadsheet or CSV file whose columns are imported.

1. Open the Lists app and choose to create a new list.
2. Pick the starting point. For an import, check the column types the app proposes, because a date stored as text in the spreadsheet will arrive as text.
3. Name the list and choose where to save it. Choose a team's site for anything the team depends on. A list in personal storage is tied to one person's account.
4. Add or adjust columns. Decide which are required.
5. Create the views people need, such as one for open items and one for items assigned to the current user.
6. Share the list or confirm that the site's members have the right access.

The decision in step 3 matters most. A list that becomes important while it sits in one person's storage creates a problem when that person changes role or leaves. Step-by-step instructions for the SharePoint side are in [how to create a SharePoint list](/blog/how-to-create-a-sharepoint-list).

## Automation and integration

A list becomes more useful when it is connected to other tools in Microsoft 365.

- **Teams.** A list added as a channel tab lets the team work on it where they already communicate.
- **Power Automate.** A flow can start when an item is created or changed, to request an approval, send a reminder or copy data to another system.
- **Power Apps.** The default form can be replaced with a custom form, or a full app can use the list as its data source.
- **Excel.** A list can be exported to a spreadsheet for analysis.

## Limits to know before depending on a list

A complete answer to what is Microsoft Lists has to include what it is not. It is not a relational database, and the table below shows where that matters.

| Need | How a list handles it |
| --- | --- |
| One table of records | Well |
| Two or three related tables | Possible with lookup columns, with limits on filtering and reporting |
| Many related tables | Poorly, since a list is not a relational database |
| Different people seeing different rows | Possible with item permissions, hard to manage at scale |
| Very large numbers of items | Works with indexed columns and filtered views, and needs planning |
| Calculations across rows | Limited, usually done in an export |
| Records changed together as one transaction | Not supported |

Microsoft documents numeric limits for list size, view size and lookup columns, and these change over time, so check the current documentation before designing a list that will grow large. Other comparisons are in [Microsoft Lists vs Excel](/blog/microsoft-lists-vs-excel).

## When the platform is enough and when custom code is the better choice

A list is enough when a team needs a shared table with a form, a few views, notifications and perhaps an approval. It can be set up in an afternoon, is covered by the Microsoft 365 plan the company already has, and can be maintained by anyone on the team.

Custom code is the better choice when the process has outgrown a single table. Signs include several lists joined by lookup columns that are hard to report on, rules about who may see or edit which records, calculations that people perform in exported spreadsheets, and volumes that make views slow. A database-backed application handles these directly, and it can still store documents in SharePoint and sign users in with their Microsoft 365 accounts.

Kadmoon builds business software on [Microsoft 365](/services/microsoft-solutions) in the client's own tenant, using lists, Power Apps and Power Automate where they fit and custom code where they do not. Each build has a fixed scope, and the pricing model is explained on the [pricing](/pricing) page. If a list in your company has become a critical system, [book a 30-minute call](/contact) and we will look at whether it should stay a list.
