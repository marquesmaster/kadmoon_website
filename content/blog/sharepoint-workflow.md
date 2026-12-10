---
title: "SharePoint workflow: the current options and how to choose"
description: "What a SharePoint workflow is today: built-in rules and approvals, Power Automate flows, the retired classic engines, design steps, limits and common mistakes."
category: "Microsoft"
primaryKeyword: "sharepoint workflow"
tags: ["sharepoint workflow", "sharepoint", "microsoft sharepoint", "sharepoint software"]
takeaways:
  - "In SharePoint Online, workflows are now built with list rules, built-in approvals and Power Automate. The classic workflow engines from older versions have been retired by Microsoft."
  - "A workflow should store its state in list columns, so that anyone can see where an item stands and the process can be restarted without losing information."
  - "Flows suit linear processes with a few branches. Processes with many states, parallel paths, deadlines and strict audit needs are easier to run in an application with custom code."
faqs:
  - q: "Do SharePoint Designer workflows still work?"
    a: "Microsoft has retired the classic SharePoint 2010 and 2013 workflow engines in SharePoint Online, which is where SharePoint Designer workflows ran. Check the current Microsoft documentation for the status in your tenant. On-premises SharePoint Server follows a separate support schedule."
  - q: "What replaced classic SharePoint workflows?"
    a: "Power Automate is the replacement Microsoft points to. It runs outside SharePoint as a cloud service, starts from list and library events, and connects to other Microsoft 365 services and to third-party systems."
  - q: "Do I need an extra license to build a workflow on a list?"
    a: "Flows that use standard connectors such as SharePoint, Outlook, Teams and Approvals are generally covered by Microsoft 365 plans. Premium connectors and some features require additional licensing. Confirm against your plan and the current Microsoft licensing terms."
  - q: "Can a workflow run on documents as well as list items?"
    a: "Yes. A document library is a list of files, so the same triggers apply. A flow can start when a file is created or modified, or be started manually for a selected file, and can then route the document for review and update its properties."
---

A SharePoint workflow is an automated sequence that runs when something happens to a list item or a document: a request is submitted, a file is uploaded, a status changes. The term has been in use since the on-premises versions of Microsoft SharePoint, and what it refers to has changed. This article explains the options available now, what happened to the old ones, how to design a workflow that can be maintained, and where the platform stops.

## What changed

Older versions of SharePoint had workflow engines inside the product. People built workflows in SharePoint Designer or used the built-in approval and feedback templates. Microsoft has retired those engines in SharePoint Online. Companies that still had classic workflows have had to rebuild them, and nothing new should be planned on that technology.

The current model has three levels, from simplest to most capable.

## Level 1: rules and built-in settings

Several needs do not require a flow at all.

- **Rules.** From a list or library, a user can create a rule that sends a notification when an item is created, when a column changes or when a date arrives. This covers the simple "tell me when" cases.
- **Content approval.** A library or list setting that keeps new or changed items in a pending state until someone with approval rights approves them. Drafts are hidden from readers until then.
- **Built-in approvals on lists.** Lists can be configured so that items go through an approval request, with status columns added automatically. Availability and naming change, so check what your tenant currently shows.
- **Retention and required metadata.** Some outcomes people expect from a workflow, such as keeping a record for a period, are better handled by policies.

Start here. A rule that the list owner can see and edit is easier to maintain than a flow that only its author understands.

## Level 2: Power Automate

Most of what is called a SharePoint workflow today is a Power Automate cloud flow. A flow has a trigger and a series of actions.

The common triggers are an item being created, an item being created or modified, a file being created in a folder, and a manual start for a selected item. Actions then read and update items, send approvals, post to Teams, send email, create documents and call other systems. If the term is new, [what is Power Automate](/blog/what-is-power-automate) explains the product, and [Power Automate for SharePoint](/blog/power-automate-for-sharepoint) covers the list and library connectors in detail.

Typical flows on lists and libraries include:

- A purchase request routed to the manager and then, above an amount, to finance.
- A contract uploaded to a library, sent for review and marked as approved with the approver's name and date.
- A new-hire item that creates tasks for IT, facilities and payroll.
- A weekly reminder to owners of items past their due date.

Approval steps are a topic of their own. See [SharePoint approval workflow](/blog/sharepoint-approval-workflow) for the patterns.

## Level 3: an application around the list

When the process has many screens, roles and rules, the list and flows are joined by a Power Apps interface, or the data moves to Dataverse or a database. At this level it is more accurate to speak of an application than of a workflow.

## How to design a SharePoint workflow that lasts

1. **Write the states first.** List every status an item can have, such as Draft, Submitted, In review, Approved, Rejected and Completed, and who can move it from each one to the next.
2. **Store the state in columns.** Add a status column, an assigned-to column and dates for each stage. The flow reads and writes these columns. Anyone looking at the list can then see where each item stands, without opening the flow's run history.
3. **Trigger narrowly.** A trigger on "created or modified" fires on every edit, including the flow's own updates. Use trigger conditions so the flow runs only when the status changes to the value it cares about. This prevents loops and wasted runs.
4. **Plan for rejection and resubmission.** Decide what happens when a request is rejected, edited and sent again. Many flows handle only the approval path.
5. **Handle failure.** Add a branch that runs when an action fails, records the error on the item and notifies an owner.
6. **Use a service account or a clear owner.** A flow owned by one employee stops being manageable when that person changes role. Share ownership and document the connections it uses.

## Limits and common mistakes

- **Long waits.** A flow run has a maximum duration. An approval that waits for months can time out. Check the current Microsoft documentation for the limit, and design long processes as several short flows driven by the status column.
- **Throttling.** Bulk edits to a list can start a large number of runs, and connectors limit the rate of calls.
- **Permissions.** Actions run with the connection's account, not the account of the person who edited the item. A flow can therefore expose or change data the user could not reach directly.
- **Hidden logic.** Business rules buried in nested conditions are hard to review. If nobody but the author can explain the flow, it is a risk.
- **Concurrent edits.** Two flows updating the same item can overwrite each other.
- **Reporting.** Run history is kept for a limited time and is not an audit trail. Write the dates, approvers and decisions to the item or to a log list.

## When the platform is enough and when custom code is the better choice

Rules and flows on SharePoint software already in the tenant are enough for linear processes: a request, one or two approval steps, notifications and a record of the result. They are quick to build, and the people who own the process can often maintain them.

Custom code is the better choice when the process has many states and exceptions, when steps run in parallel with deadlines and escalations, when rules must be enforced regardless of how the data is edited, when volumes are high, or when a complete audit trail is required. In those cases the workflow belongs in an application with its own database, where each transition is validated and logged in one place.

Kadmoon builds both kinds. In our [Microsoft solutions](/services/microsoft-solutions) work we build in the client's own tenant with SharePoint, Power Apps and Power Automate, and write custom code where the platform reaches its limit. Every project has a fixed scope and a [fixed price](/pricing), from $15,000 to $100,000, and is delivered in up to two months through the gated steps described in [our method](/method). The client owns the code and the flows. Microsoft licensing is separate and depends on the client's plan.

If you have a classic SharePoint workflow to replace or a process that has outgrown its flows, [book a 30-minute call](/contact). We will map the states with you and say which level fits.
