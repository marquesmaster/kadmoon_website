---
title: "Power Automate approvals: types, setup and what to plan for"
description: "How Power Automate approvals work: the approval types, where approvers respond, how to build an approval flow, and how to handle timeouts, reminders and audits."
category: "Microsoft"
primaryKeyword: "power automate approvals"
tags: ["power automate approvals", "power automate", "microsoft power automate", "what is power automate"]
takeaways:
  - "An approval flow sends a request to one or more people, waits for a response and continues based on the outcome and comments."
  - "The approval type decides whether one response or every response is needed, and flows with several approvers must read each response instead of a single outcome value."
  - "Reminders, escalation, delegation during absence and a permanent audit record are not automatic and have to be designed into the flow."
faqs:
  - q: "How do approvals work in Power Automate?"
    a: "A flow uses the Approvals connector to create a request with a title, details and a list of approvers. The approvers respond by email, in Teams or in the Power Automate portal or mobile app. The flow receives the outcome and comments and continues with the next steps."
  - q: "Can an approval go to several people in sequence?"
    a: "Yes. A sequence can be built by placing one approval action after another, each depending on the previous outcome, or by using the sequential approval type where it is available. Parallel approval, where several people are asked at once, is also supported."
  - q: "What happens if an approver never responds?"
    a: "The flow keeps waiting until the run reaches its maximum duration and then times out. To avoid that, design a reminder and an escalation path, and set a timeout on the approval action with a branch that handles it."
  - q: "Where is the approval history stored?"
    a: "Approval requests and responses are stored in Dataverse in the environment, and they can be seen in the approvals history. For a record tied to the business item, the flow should also write the approver, decision, date and comments to the list or system that holds the item."
---

Power Automate approvals are the feature of Microsoft Power Automate that sends a request to a person, waits for a decision and continues the flow according to the answer. They are used for leave requests, purchase requests, document sign-off, content publishing and any process where someone has to say yes before work proceeds. This article covers the approval types, how a flow is assembled, where approvers respond, and the parts that need design: timeouts, reminders, absence and the audit record.

## How an approval works

The Approvals connector supplies the actions. The simplest form is a single action that starts an approval and waits for it. The flow pauses on that step until the approvers respond, then exposes the outcome, the responders and their comments to the following steps.

There is also a two-step form: one action creates the approval and returns immediately, and a second action waits for the result. The split lets the flow do something between the two, such as writing the approval link to a record or posting a custom message.

The first approval created in an environment sets up storage in Dataverse for approval data, which can take a few minutes. After that, requests are created quickly.

## Approval types

| Type | Behavior | Typical use |
| --- | --- | --- |
| Approve or reject, first to respond | The first response decides | Any one manager in a group may approve |
| Approve or reject, everyone must approve | All approvers must approve, and one rejection ends it | Sign-off by finance and legal together |
| Custom responses, wait for one | Options you define, first response decides | Triage with choices such as accept, return, escalate |
| Custom responses, wait for all | Options you define, all must answer | Collecting a position from each reviewer |
| Sequential | Approvers are asked in order | Manager first, then director |

Microsoft adjusts the names of these options from time to time, so the labels in the designer may differ slightly.

## Building an approval flow

Take a purchase request stored in a SharePoint list.

1. **Trigger.** The flow starts when an item is created, or when its status changes to Submitted. A trigger condition on the status prevents the flow from starting on every edit.
2. **Find the approver.** The flow looks up the requester's manager from the directory, or reads the approver from a table that maps departments and amounts to people. Keeping the routing rules in a table means they can change without editing the flow.
3. **Start the approval.** The title states the decision being asked. The details field accepts formatted text, so include the amount, supplier, cost center and a link to the item. An approver should be able to decide from the request without opening three other screens.
4. **Branch on the result.** A condition checks the outcome. On approval, the status is updated and the next team is notified. On rejection, the requester receives the comments.
5. **Record the decision.** The flow writes the approver's name, the decision, the date and the comments back to the item.
6. **Handle failure and timeout.** A branch that runs when the approval action times out or fails notifies the process owner.

A broader view of designing these processes is in [approval workflow](/blog/approval-workflow), and the SharePoint specifics are in [SharePoint approval workflow](/blog/sharepoint-approval-workflow).

## Where approvers respond

Approvers receive the request in several places at once. An email arrives with buttons to approve or reject and a field for comments, which works directly in Outlook. The Approvals app in Teams shows pending and past requests. The Power Automate portal and mobile app have an approvals area as well. A response in any of these completes the request everywhere.

Approvers generally need an account in the tenant. Requests to people outside the organization need a different design, such as a guest account or a form on a portal.

## What needs design

The built-in action covers the request and the response. In Power Automate approvals, the following items are not automatic.

**Timeouts.** A flow run has a maximum duration documented by Microsoft, and an approval that sits unanswered will end with the run. Set a shorter timeout on the action and decide what happens when it expires: remind, escalate or cancel.

**Reminders.** No reminder is sent by default. A common pattern runs a loop in parallel with the approval that sends a reminder every few days until a response arrives. Another uses a scheduled flow that reads pending requests from the list.

**Absence and delegation.** If the approver is on leave, the request waits. Options include allowing reassignment on the request, routing to a deputy from a delegation table, or assigning approvals to a group with the first-to-respond type.

**Multiple approvers.** With more than one approver, the outcome value can contain several responses joined together, so a condition that tests whether it equals a single word fails. Read the list of responses and test each one, or test for the presence of a rejection.

**Changes after submission.** If the requester edits the amount after sending, the approver has approved something else. Lock the item during approval, or cancel and restart the approval when key fields change.

**Audit record.** The approvals history is useful, but it is not attached to the business record. Writing each decision to the item, and keeping version history on the list, gives auditors one place to look. Retention and evidence requirements for regulated processes should be confirmed with your compliance advisers.

**Ownership.** The request is sent with the flow's connection. If the flow belongs to one employee and that employee leaves, approvals stop. Add co-owners and plan which account holds the connection.

## Multi-level and conditional routing

Real approval chains depend on data. A request under a threshold needs only the manager. Above it, finance is added. Capital purchases go to a director. Three approaches handle this:

- **Conditions in the flow.** Simple and visible, but every rule change means editing the flow.
- **A routing table.** A list holds the levels, thresholds and approvers. The flow reads the rows that apply and loops through them in order.
- **State on the item.** A column records the current stage. Each approval ends by advancing the stage, and the status change starts the next approval.

The routing table is the approach that survives reorganizations, because business users can maintain it. Invoice-specific rules are discussed in [invoice approval workflow](/blog/invoice-approval-workflow).

## When the platform is enough and when custom code is the better choice

Power Automate approvals are enough for most departmental sign-offs: one to three levels, approvers inside the company, decisions made from an email or Teams, and a list or library holding the record. The connector is standard for flows inside Microsoft 365, though licensing should be confirmed against current Microsoft documentation.

Custom code is the better choice when approvals are part of a larger system with its own rules. Examples are approval matrices with many dimensions, approvals of individual lines within a document, external approvers such as suppliers or clients, strict segregation of duties, or decisions that must post transactions to an ERP in the same step. In those cases the approval logic belongs inside the application that owns the data, with Teams and email used to notify people.

Kadmoon builds these systems on [Microsoft 365](/services/microsoft-solutions) in the client's own tenant, with a fixed scope and the commercial terms explained on the [pricing](/pricing) page, and writes custom code where the platform reaches its limit. To review an approval process that has outgrown its flow, [book a 30-minute call](/contact).
