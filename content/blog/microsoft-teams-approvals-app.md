---
title: "Microsoft Teams Approvals app: how it works and where it stops"
description: "A practical guide to the Microsoft Teams Approvals app: creating requests, templates, approver options, the link to Power Automate and its limits."
category: "Microsoft"
primaryKeyword: "microsoft teams approvals app"
tags: ["microsoft teams approvals app", "microsoft teams app", "microsoft teams desktop app", "microsoft teams web app"]
takeaways:
  - "The Approvals app is a front end in Teams for the same approval service that Power Automate uses, so requests created in either place appear in one list."
  - "Templates give a team a standard form for a recurring request, but routing in the app is simple. Conditional or multi-stage routing is built with a flow."
  - "An approval records a decision. It does not update the business record, so a process that depends on the outcome needs a list or system connected to it."
faqs:
  - q: "Is the Approvals app included in Microsoft Teams?"
    a: "It is a Microsoft app available in Teams for most Microsoft 365 business and enterprise plans, subject to the organization's app policies. An administrator can allow or block it. Check your plan and tenant settings if it does not appear."
  - q: "Where is the approval data stored?"
    a: "Approvals are stored in Dataverse in the tenant's default Power Platform environment. This matters for retention, reporting and administration, and administrators should know that the app creates and uses that storage."
  - q: "Can someone outside the organization approve a request?"
    a: "The app is designed for users in the organization. Guest scenarios are limited and depend on tenant configuration. For signatures from external parties, the app offers integrations with e-signature providers, which require an account with the provider."
  - q: "Can approvals in Teams be reported on or audited?"
    a: "Each request keeps its history of responses and comments, and requests can be exported from the app. For a controlled audit trail, write the outcome, approver and date to a list or system of record through a flow."
---

The Microsoft Teams Approvals app is a built-in app for sending, tracking and answering approval requests inside Teams. It suits everyday requests that currently travel by chat message or email and leave no reliable record. This article explains how the app works, what templates and approver options it offers, how it relates to Power Automate, and the point at which a process needs more than the app provides. Menu names in Teams change from time to time, so steps are described by what the user does.

## What the app is

The Microsoft Teams Approvals app is a hub that shows every approval a user has sent or received. Behind it is the approvals service of the Power Platform, the same one used by the approval actions in Power Automate. A request created by a flow and a request created by hand in Teams end up in the same place, and the approver answers them the same way.

Like any Microsoft Teams app, it is found in the app list and can be pinned to the app bar. It works in the Microsoft Teams desktop app, the Microsoft Teams web app and the mobile clients. Requests can also be started from the message compose area of a chat or channel, which posts a card that approvers can answer in the conversation.

## Creating a request

A basic request has a small set of fields:

- A name and, optionally, details.
- One or more approvers.
- An option that controls whether one response is enough or every approver must respond.
- Attachments, from the device or from files in Microsoft 365.
- Optional custom responses in place of the default approve and reject.

After sending, approvers are notified in Teams. Each one approves or rejects, with an optional comment. The requester sees the status and each response in the app. Depending on the current feature set, requests can be cancelled, followed up on or reassigned to another person.

## Templates

A template turns a recurring request into a form. Someone with the right permission defines the fields, such as amount, cost center, dates or a file upload, sets default approvers if wanted, and publishes it. Templates can be scoped to the whole organization or to a specific team, and who may create each kind is governed by role and admin settings.

Typical templates are time off, expense reimbursement, purchase requests, travel, overtime and document sign-off.

The value of a template is consistency. Every purchase request arrives with the same fields, so the approver does not have to ask for missing information. The limitation is that a template collects data and routes it to approvers. It does not apply business rules to that data.

## E-signature requests

The app can create requests that require a signature on a document, through integrations with third-party e-signature providers. The signing happens with the provider, and the status is tracked in the app. The company needs its own account with the provider. Whether an electronic signature is sufficient for a given document is a legal question to confirm with the company's advisers.

## How it relates to Power Automate

The app on its own handles a single step: a request goes to a set of approvers and returns a result. Anything before or after that step is automation.

A flow can start from an event, such as a new item in a list or a file added to a library, send an approval, wait for the result and then act on it: update a status column, move a file, notify a channel, create a record in another system. The approver still sees and answers the request in the Approvals app or on the Teams card. The article on [Power Automate approvals](/blog/power-automate-approvals) covers the approval actions and their options.

The usual combination is:

1. A list or library holds the business record, with a status column.
2. A flow sends the approval when the record is submitted.
3. Approvers respond in Teams.
4. The flow writes the decision, approver and date back to the record.

Built this way, the record of what was approved lives with the business data as well as in the approvals history. The pattern is described for lists in [SharePoint approval workflow](/blog/sharepoint-approval-workflow).

## Limits to know

- **Routing.** In the app, the requester picks the approvers. Rules such as "amounts above a threshold go to finance" or "the approver is the requester's manager, then the department head" need a flow.
- **Stages.** Multi-stage approval with different approvers at each stage is a flow design, or several requests in sequence.
- **Delegation and absence.** When an approver is away, someone must reassign the request. Automatic substitution based on a calendar or a delegation table has to be built.
- **Reminders and escalation.** Chasing overdue approvals on a schedule and escalating after a deadline are not behaviors the app provides in a configurable way. They are built with flows.
- **Connection to the record.** An approval created by hand is not linked to a purchase order, an invoice or a contract record. The link exists only if a flow or app creates it.
- **Reporting.** The app lists requests and allows export. Analysis of approval times by department or type needs the data in a list or database.
- **Waiting time.** A flow that waits for an approval is subject to the maximum duration of a flow run. Check the current Microsoft documentation for the limit, and design long approvals so that they can time out and resume cleanly.

## Common mistakes

- Using free-form requests for a recurring process, so every request has different information.
- Letting requesters choose their own approvers for spending requests.
- Treating the approval history as the system of record.
- Building one large flow per request type with rules written into conditions, instead of keeping approver rules in a list that an administrator can edit.
- Forgetting the rejection path, so a rejected request has no route to correction and resubmission.

## When the platform is enough and when custom code is the better choice

The Microsoft Teams Approvals app is enough for decisions that stand alone: a day off, a small purchase, a sign-off on a document. With templates, it gives those requests a standard form and a history without any development.

Adding Power Automate and a list covers the next level: a few request types with defined routing and a status that others can see. This is where many small and mid-sized companies should stop, and it is a sound solution.

Custom code is the better choice when approvals are a core control of the business. Examples are purchasing with budgets checked at approval time, invoice approval matched against orders and receipts, approval matrices that vary by amount, entity and category, and processes that auditors will examine. Those need an application with its own data model, where routing rules are data, every action is logged and the approved record updates the ERP or accounting system directly. The product category is described in [approval workflow software](/blog/approval-workflow-software), and connecting Teams to other systems in [Microsoft Teams integration](/blog/microsoft-teams-integration).

Kadmoon builds these through its [Microsoft solutions](/services/microsoft-solutions) service, in the client's own tenant, with approvals answered in Teams and custom code where the platform reaches its limit. Each project has a fixed scope and a [fixed price](/pricing), from $15,000 to $100,000, delivered in up to two months, and the client owns the code. Microsoft licensing is separate and depends on the client's plan.

If approvals in your company have outgrown chat messages or a set of fragile flows, [book a 30-minute call](/contact) and we will go through the process with you.
