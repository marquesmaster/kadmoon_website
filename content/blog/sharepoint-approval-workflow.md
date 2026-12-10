---
title: "SharePoint approval workflow: options, design and common mistakes"
description: "How to build a SharePoint approval workflow: content approval, built-in list approvals and Power Automate flows, with the design decisions that make it hold up."
category: "Microsoft"
primaryKeyword: "sharepoint approval workflow"
tags: ["sharepoint approval workflow", "sharepoint workflow", "workflow in sharepoint", "workflow for sharepoint"]
takeaways:
  - "There are three ways to run approvals on SharePoint today: the content approval setting of a list or library, the built-in approvals feature in lists, and a Power Automate flow."
  - "The classic SharePoint 2010 and 2013 workflows are retired in SharePoint Online, so new approvals are built with Power Automate."
  - "An approval that works needs more than the approve button: a status column, a rule for who approves, protection against edits after submission, and a path for requests nobody answers."
faqs:
  - q: "How do I create an approval workflow in SharePoint?"
    a: "For a simple case, turn on the approvals feature offered in the list or library, or use a Power Automate template that starts an approval when an item is created. For multi-step or rule-based routing, build a flow in Power Automate that reads the item, sends approvals with the approvals action and writes the outcome to a status column."
  - q: "What is content approval in SharePoint?"
    a: "It is a setting in the versioning options of a list or library. When it is on, new or changed items stay in a pending state and are visible only to their author and to people with approval permission until someone approves them."
  - q: "Can SharePoint approvals have multiple levels?"
    a: "Yes, with Power Automate. A flow can send approvals in sequence, such as manager and then finance, and can decide the number of levels from data on the item, such as the amount."
  - q: "Where do approvers respond to requests?"
    a: "Approval requests from Power Automate arrive by email and in the Approvals app in Microsoft Teams, and they also appear in the Power Automate portal. Approvers can respond from any of those places."
---

A SharePoint approval workflow routes a document or list item to one or more people for a decision and records the result. It is the most requested automation on the platform, used for policies, purchase requests, contracts, time off and published pages. This article describes the ways to build a SharePoint approval workflow today, the design decisions that determine whether it holds up in use, and the mistakes seen most often.

## What an approval has to do

Reduced to its parts, any approval process has five requirements:

1. Capture the request with the information the approver needs.
2. Identify the right approver for that request.
3. Notify the approver and collect a decision with comments.
4. Record the outcome on the item, with who decided and when.
5. Act on the outcome: publish, notify the requester, or pass the item to the next step.

The options below differ in how many of these they cover without extra work.

## Option one: content approval

Lists and libraries have a content approval setting in their versioning options. When it is turned on, the list gains an approval status column. New items and edits are saved as pending, and people with the approve permission can approve or reject them from the item's menu. Until approval, the pending version is visible only to its author and to approvers.

This option controls visibility. It suits a library of policies where drafts must not be seen before sign-off. It does not notify anyone, does not choose an approver by rule, and has no sequence. It is often combined with a flow that sends the request and then sets the approval status.

## Option two: built-in approvals in lists

Microsoft has added an approvals feature directly to lists, connected to the Approvals app in Teams. A list owner turns it on, and users can then submit an item for approval and name the approvers. Status columns are added to the list automatically.

It is quick to enable and needs no flow. The routing is chosen by the person submitting, so it does not enforce rules such as amounts above a limit going to a director. The feature and its labels have been changing, so check what your tenant currently offers in the list toolbar.

## Option three: a Power Automate flow

Power Automate is the general tool for a workflow in SharePoint. The flow is triggered when an item is created or modified, or when a user starts it for a selected item. It uses the approvals action, which sends the request and waits for the response. The action supports several types:

- **First to respond.** Any one of the listed approvers decides.
- **Everyone must approve.** All listed approvers must agree.
- **Custom responses.** Options other than approve and reject, such as return for changes.
- **Sequential approval.** Several stages in order.

After the response, the flow updates the item and notifies the requester. The article on [Power Automate approvals](/blog/power-automate-approvals) describes the action in detail. Libraries of site pages also offer a page approval flow that can be configured from the library, which is a prebuilt version of this pattern.

The older workflow engines, known as SharePoint 2010 and 2013 workflows and built with SharePoint Designer, are retired in SharePoint Online. Any process still described in those terms needs to be rebuilt.

| | Content approval | Built-in list approvals | Power Automate flow |
|---|---|---|---|
| Setup effort | A setting | A setting | Build and test a flow |
| Chooses the approver by rule | No | No, the submitter chooses | Yes |
| Multiple stages | No | Limited | Yes |
| Hides drafts until approved | Yes | No | Only if combined with content approval |
| Reminders and escalation | No | No | Yes, if built |

## Design decisions that matter

The following decisions determine whether a SharePoint approval workflow holds up once real requests pass through it.

**A status column that the flow owns.** Use a choice column with values such as Draft, Submitted, Approved and Rejected. The flow sets it. Views, formatting and reports all read from it.

**How the approver is determined.** Options are the requester's manager from the directory, a person column on the item, or a lookup to a separate list that maps departments or amount ranges to approvers. The lookup list is the easiest to maintain, because changing an approver means editing a list item, not the flow.

**When the approval starts.** A flow triggered on creation starts before the user has attached files or finished editing. A flow triggered on every modification restarts itself when it updates the item. The common solution is to start only when the status changes to Submitted, using a trigger condition, as covered in [SharePoint workflow](/blog/sharepoint-workflow).

**Edits after submission.** If the requester can change the amount after the approver has opened the request, the approval is worthless. Options include removing the requester's edit permission during the approval, or recording the approved values and comparing them later.

**Requests nobody answers.** An approval action waits. Flow runs have a maximum duration, so a request left unanswered long enough ends in a timeout. Decide the rule: a reminder after a number of days, escalation to a deputy, or automatic rejection with a notice. Check the current Microsoft documentation for the run duration limit.

**Absences and delegation.** Approvers go on leave. A deputy column in the approver list, or a first-to-respond approval sent to two people, avoids stuck requests.

**The audit record.** The approval action returns the responder, the response, the comments and the time. Write them to columns on the item or to a separate history list. The approval records kept by the platform are not a substitute for a record on the item itself.

## Common mistakes

- **One flow per approver level, triggering each other.** Chains of flows are difficult to trace. One flow with sequential stages is easier to maintain.
- **Flows owned by a personal account.** When the owner leaves, the flow's connections break. Use a service account or shared ownership, according to your tenant's policy.
- **No handling of rejection.** The reject branch is left empty, and the requester never learns the result.
- **Hard-coded approver names.** Every staff change requires editing the flow.
- **Approving on incomplete information.** The approval message shows only the title. Include the fields the approver needs and a link to the item.
- **Ignoring item permissions.** Everyone with access to the list can read every request, including sensitive ones. Review this before go-live.

## When the platform is enough and when custom code is the better choice

For document sign-off, internal requests and one to three approval levels with rules that fit in a lookup list, SharePoint with Power Automate is enough. It uses tools the company already has, and approvers respond in Teams or email.

Custom code is the better choice when the approval is one part of a transactional process: purchase orders with budgets and line items, invoice matching, or approvals that must be consistent with accounting data. Those need a relational data model, strict permissions and reporting that a list handles poorly. The article on a [purchase order approval system](/blog/purchase-order-approval-system) shows what that involves.

Kadmoon builds [Microsoft 365 solutions](/services/microsoft-solutions) in the client's tenant, including approval flows on SharePoint, and builds custom systems where the platform reaches its limit. Scope and [price](/pricing) are fixed before the work starts. Microsoft licensing is separate and depends on your plan. To map an approval process and decide where it should run, [book a 30-minute call](/contact).
