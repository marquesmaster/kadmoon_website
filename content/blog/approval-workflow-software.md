---
title: "Approval workflow software: what to require and how to choose"
description: "A buyer's guide to approval workflow software: the functions that matter, the four product categories, evaluation tests and when a custom build fits."
category: "Internal Tools"
primaryKeyword: "approval workflow software"
tags: ["approval workflow software", "workflow approval software", "sharepoint approval workflow", "power automate approval workflow"]
takeaways:
  - "Approval software has to do five things reliably: collect a complete request, find the right approver by rule, record the decision, act on the outcome and keep a history that can be audited."
  - "Approvals built into the system that owns the record are usually the best option. Standalone and platform tools fill the gaps for requests that have no system of their own."
  - "A custom build is justified when approval rules depend on the company's own data, such as budgets, contracts or project status, and when the approved record must update other systems."
faqs:
  - q: "What is approval workflow software?"
    a: "It is software that routes a request, such as a purchase, an invoice, a contract or a time-off request, to the people who must approve it, records each decision with the approver and time, and moves the request to its next step."
  - q: "Can approvals be handled with tools a company already has?"
    a: "Often, yes. Accounting, ERP and HR systems usually include approvals for their own records, and office suites include general approval features. Check these before buying a separate product."
  - q: "What is an approval matrix?"
    a: "It is the table of rules that says who approves what: by request type, amount, department, entity or project. Good software stores the matrix as data that an administrator can change without rebuilding the workflow."
  - q: "How should approvals work when an approver is absent?"
    a: "The software should support delegation to a named substitute for a period, and escalation to another person when a request waits beyond a set time. Both should be recorded in the request history."
---

Approval workflow software routes requests to the people who must authorize them and keeps a record of each decision. Companies look for it when approvals by email have become slow and impossible to audit, or when an auditor or a new finance lead asks who approved a payment and nobody can show it. This article lists what the software must do, describes the categories on the market in general terms, gives tests for evaluating a product and explains when building is the better route.

## Where approval processes break down

It helps to identify the failure before choosing a tool. The common ones are:

- **Incomplete requests.** The approver has to ask for the quote, the cost center or the justification, and the request waits.
- **Wrong or unclear approver.** The requester decides who to ask, or the rule exists only in someone's memory.
- **Stalled requests.** An approver is traveling and nothing moves, and the requester has no view of the status.
- **No link to the record.** The approval is in an inbox while the purchase order or invoice is in another system, and the two are matched by hand.
- **No usable history.** Decisions are scattered across mailboxes and chat.

The general design of the process is discussed in [approval workflow](/blog/approval-workflow).

## What approval workflow software must do

**Collect a complete request.** A form per request type, with required fields, attachments and validation, so that the approver has what is needed to decide.

**Route by rule.** The approver is determined by the approval matrix: the requester's manager, the budget owner, finance above an amount, legal for certain contract types. Routing may be sequential, parallel or a mix.

**Reach approvers where they work.** Notification and response by email, chat or mobile, with enough detail shown to decide without opening another system.

**Handle exceptions.** Delegation during absence, reminders, escalation after a deadline, rejection with a reason, return for correction and resubmission, and withdrawal by the requester.

**Record everything.** Who approved, when, with what comment, on which version of the request. If the request is edited after approval, the software should require approval again or block the edit.

**Act on the outcome.** Update the status of the business record, release the purchase order, schedule the payment, file the signed document, notify the requester.

**Report.** Open requests by approver, time taken per step, volumes by type.

## Four categories of approval workflow software

| Category | What it is | Fits when |
| --- | --- | --- |
| Built into a business system | Approval features of an ERP, accounting, HR or procurement product | The record being approved lives in that system |
| Standalone workflow approval software | A product dedicated to forms, routing and approvals, usually licensed per user | Several request types have no system of their own |
| Platform tools | Approval features in an office suite or low-code platform the company already uses | Requests are simple and users are all on the platform |
| Custom-built | Approvals built into a system made for the company | Rules depend on the company's own data and processes |

**Built-in approvals** should be checked first. An invoice approved inside the accounting system needs no integration to be paid. The limitation is that these features follow the vendor's model, and approvers may need a license for the system.

**Standalone products** give a form builder, a workflow designer and an approver inbox. They are quick to adopt. Their weak point is the connection to the systems that hold the records, which depends on connectors and their maintenance.

**Platform tools** are the usual choice for companies on Microsoft 365. A SharePoint approval workflow built on a list, or a Power Automate approval workflow that sends requests to Teams and email, handles many everyday cases without new software. The patterns are described in [SharePoint approval workflow](/blog/sharepoint-approval-workflow) and [Power Automate approvals](/blog/power-automate-approvals). These tools become hard to maintain when the matrix is complex or the number of request types grows.

**Custom-built** approvals are part of a larger system, covered below.

## Tests for evaluating a product

Feature lists are similar across vendors. Ask each vendor to show these cases with your own examples.

1. **Your approval matrix.** Give the real rules, including the awkward ones, and see whether they can be configured as data or need a separate workflow per case.
2. **A change in the matrix.** Ask how a new threshold or a reorganization is applied, and what happens to requests already in progress.
3. **Absence.** Set a delegate for an approver and send a request.
4. **Rejection and resubmission.** Reject a request, correct it and resubmit, then look at the history.
5. **Edit after approval.** Change the amount on an approved request and see what the system does.
6. **Integration.** Show the approved record arriving in the accounting or ERP system, and what happens when that transfer fails.
7. **Audit export.** Produce the full history of one request and a report of all approvals in a period.
8. **Segregation of duties.** Try to approve your own request, directly and through delegation.
9. **Total cost.** Count every person who will approve, even occasionally, under the licensing model.

Requirements for financial controls and audit evidence should be confirmed with the company's auditors or compliance advisers.

## Common errors

- Automating the current email chain without first writing down the rules.
- Letting requesters choose approvers for spending.
- Leaving out the rejection path.
- Building a separate workflow for every request type, each maintained by a different person.
- Keeping the approval outside the system that holds the record, and reconciling the two by hand.

## When a packaged or platform tool is the right choice

If the records live in a system that has approvals, use them. If the need is a handful of simple requests such as time off, small purchases and document sign-off, the office suite's tools or a standalone product are sufficient, and a custom build would be unnecessary. Most companies should start there.

## When a custom build fits

Building is justified when the approval cannot be separated from the company's own data and rules. Examples:

- A purchase request that must be checked against the remaining budget of a project at the moment of approval, with the commitment recorded when it is approved.
- A vendor invoice that is approved automatically when it matches the order and the receipt within tolerance, and routed to a person only when it does not. See [invoice approval workflow](/blog/invoice-approval-workflow).
- A matrix that varies by legal entity, location and category, and changes often.

In these cases the approval is one step in an operational system. The rules are stored as data, every transition is validated on the server and logged, and the approved record updates accounting or the ERP directly. Approvers can still respond from email or Teams.

Kadmoon builds these systems as [internal tools](/services/internal-tools), and on Microsoft 365 where that suits the client. Each build starts from a proven base and is tailored to the client's process, with advanced AI doing the heavy lifting and senior engineers reviewing every step. The scope and [price](/pricing) are fixed before work begins, from $15,000 to $100,000, with delivery in up to two months in the client's environment through the steps in [our method](/method). The client owns the code, and Kadmoon charges no per-seat license of its own.

If you are comparing approval workflow software and your rules do not fit what the products offer, [book a 30-minute call](/contact). We will review your approval matrix and tell you whether a product, a platform configuration or a build is the right answer.
