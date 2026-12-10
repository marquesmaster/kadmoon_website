---
title: "Power Automate for SharePoint: triggers, actions and common mistakes"
description: "A practical guide to Power Automate for SharePoint: the triggers and actions for lists and libraries, the flows worth building first and the mistakes to avoid."
category: "Microsoft"
primaryKeyword: "power automate for sharepoint"
tags: ["power automate for sharepoint", "power automate", "microsoft power automate", "power automate array"]
takeaways:
  - "SharePoint flows start from list and library events, and there is no trigger for a change to one specific column, so the flow has to check what changed."
  - "A flow that updates the item that triggered it will run again unless a trigger condition or a status column stops the loop."
  - "Automated flows run with the connection of the person who built them, so production flows need co-owners and an account that will not be disabled."
faqs:
  - q: "Can Power Automate work with SharePoint lists and document libraries?"
    a: "Yes. The SharePoint connector has triggers for items and files being created, modified or deleted, and actions to read, create, update and move items and files. It works with lists and libraries in SharePoint Online, and with on-premises SharePoint through a data gateway."
  - q: "Why does my SharePoint flow run twice or keep running?"
    a: "The usual cause is a flow triggered by item changes that then updates the same item. The update counts as a modification and starts the flow again. A trigger condition that checks a status column, or a separate column that records the flow has finished, breaks the loop."
  - q: "Do I need a premium license to use Power Automate with SharePoint?"
    a: "The SharePoint connector is a standard connector, and flows that use only standard connectors are generally covered by Microsoft 365 plans that include Power Automate. Adding a premium connector changes that. Confirm against Microsoft's current licensing documentation."
  - q: "What happens to a flow when its owner leaves the company?"
    a: "The flow keeps running until the owner's account or connections stop working, and then it fails. Add at least one co-owner to every production flow and consider building flows under an account kept for automation."
  - q: "What is Power Automate in SharePoint?"
    a: "Power Automate is the Microsoft workflow service that SharePoint uses for automation. From a list or library, a user can create a flow that starts when an item or file is created or changed, and then sends notifications, requests approvals, updates columns or copies data to other systems. The flows run in the cloud, outside the SharePoint site."
  - q: "What happens if a SharePoint list has more than 5,000 items?"
    a: "The list continues to store items, but queries that scan more items than the list view threshold can fail. In a flow, this affects the Get items action. Use a filter query on indexed columns so SharePoint returns only the matching rows, and turn on pagination in the action settings when more rows than the default are needed."
---

Power Automate for SharePoint is the use of Microsoft's flow tool to react to what happens in lists and document libraries: an item is added, a file is uploaded, a status changes. Most teams that adopt Power Automate for SharePoint begin with a notification and soon build approvals, document routing and data synchronization on the same pattern. This article covers how the two products connect, the triggers and actions that matter, the flows worth building first, and the mistakes that cause most failures.

## How the two products connect

A flow reaches SharePoint through the SharePoint connector. The connector needs a connection, which is a stored sign-in for a specific account. Whatever the flow reads or writes, it does with the permissions of that account.

There are three places to start a flow. The first is the Power Automate portal, where you create a flow and choose a SharePoint trigger. The second is the list or library itself, which has an automation menu in its command bar that opens templates tied to that list. The third is a button on a selected item or file, which runs an instant flow on demand. Microsoft moves and renames these menus from time to time, so the exact labels in your tenant may differ from older screenshots.

## Triggers

The trigger decides when the flow runs. The SharePoint connector offers triggers for these events:

- An item is created in a list.
- An item is created or modified.
- A file is created in a folder, or a file's properties are created or modified in a library.
- An item or file is deleted.
- A user selects an item or file and starts the flow manually.

Two behaviors surprise new authors. First, there is no trigger that fires only when one specific column changes. The flow starts on any modification, and the flow has to work out whether the change matters. With versioning enabled on the list, an action can compare the current version with an earlier one and report which columns changed. Second, most of these triggers check for changes at intervals, so a flow may start a short time after the event, and the interval depends on the licensing plan.

Trigger conditions solve both the noise and the loop problem. A trigger condition is an expression in the trigger settings, and the flow starts only when it evaluates to true, for example when the Status column equals Submitted.

## Actions

The actions cover what a person would do in the list by hand.

- **Get item and Get items.** Read one item by ID or a set of items. Get items accepts a filter query so SharePoint returns only matching rows, and returns a limited number of rows unless pagination is turned on in the action settings.
- **Create item and Update item.** Write rows. Update item needs the required columns supplied again.
- **File actions.** Create, copy and move files, read file content and properties, and create folders.
- **Permission actions.** Stop inheriting permissions on an item and grant access to specific people, which is useful for confidential requests.
- **HTTP request to SharePoint.** Calls the SharePoint REST API directly for operations the other actions do not cover, such as updating a single column or creating a list.

Column types affect how values appear. A choice or person column that allows multiple selections arrives as a Power Automate array, and the flow needs a loop or a select step to turn it into text. Lookup and person columns arrive as objects with an ID and a display value.

## Flows worth building first

- **Request intake.** A new item in a requests list sends a message to the responsible team and writes back an assigned owner.
- **Document approval.** A file uploaded to a library starts an approval, and the result is written to a status column. The pattern is described in [Power Automate approvals](/blog/power-automate-approvals).
- **Reminders.** A scheduled flow reads items whose due date is near and notifies the owner. This uses a scheduled trigger and Get items, not a SharePoint trigger.
- **Filing.** A file dropped into an intake folder is renamed, tagged with metadata and moved to the correct library.
- **Synchronization.** An item marked as approved is copied to another list, a spreadsheet or a line-of-business system.

## Common mistakes

**Infinite loops.** A flow triggered by item changes updates the same item and triggers itself. Use a trigger condition or a dedicated column that the flow sets when it has finished.

**Display names instead of internal names.** Filter queries and expressions use the internal column name, which is fixed when the column is created and does not change when the column is renamed. A column created as Due Date has an internal name with an encoded space. Creating columns with short names without spaces and renaming them afterward avoids the problem.

**Filtering in the flow instead of in the query.** Reading every row and then testing each one inside a loop is slow and fails on large lists. Put the filter in the Get items query, and index the columns used in filters on lists that will grow large, because SharePoint restricts queries on unindexed columns in large lists.

**Personal connections in production.** An automated flow runs with the connection of its author. When that person changes role or leaves, the flow stops. Add co-owners and decide which account owns production connections.

**No failure path.** By default, a failed action ends the run and nobody is told. Configure a step that runs after a failure to notify the owner, and review the run history regularly. Microsoft may also turn off flows that fail repeatedly or stay unused for long periods.

**Hard-coded site addresses.** Flows built with a site URL typed into each action are difficult to move from a test site to production. Environment variables inside a solution make the move a configuration change.

## Design checks before a flow goes live

| Question | Why it matters |
| --- | --- |
| Which account owns the connection? | The flow has that account's permissions and depends on it staying active. |
| What stops the flow from triggering itself? | Prevents loops and wasted runs. |
| How large will the list get? | Decides whether filters and indexes are needed from the start. |
| Who is told when a run fails? | Silent failures are found weeks later. |
| Is the flow in a solution? | Makes it possible to move between environments and keep versions. |

Related topics are covered in [SharePoint workflow](/blog/sharepoint-workflow) and [SharePoint lists](/blog/sharepoint-lists).

## When the platform is enough and when custom code is the better choice

Power Automate for SharePoint is enough for notifications, approvals, filing and light synchronization inside Microsoft 365, at the volumes of a department. The work is configuration, and a careful author can maintain it.

Custom code becomes the better choice when the list has turned into a database with many related tables, when flows have grown to dozens of branches that nobody can follow, when volumes meet the platform's throttling, or when transactions must be all-or-nothing across several records. At that point a small application with a proper database, connected to SharePoint for documents, is easier to maintain than a stack of flows.

Kadmoon builds business software on [Microsoft 365](/services/microsoft-solutions) in the client's own tenant, and adds custom code where the platform reaches its limit. Scope and [price](/pricing) are fixed before the work starts, and delivery takes up to two months. If your SharePoint flows have become hard to maintain, [book a 30-minute call](/contact) and we will review them with you.
