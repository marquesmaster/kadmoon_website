---
title: "Approval workflow: how to design one that people follow"
description: "How to design an approval workflow: routing rules, thresholds, delegation, escalation and audit trail, the software options and mistakes to avoid."
category: "Internal Tools"
primaryKeyword: "approval workflow"
tags: ["approval workflow", "workflow approval", "approval workflow software", "approval workflow in sharepoint", "invoice workflow approval"]
takeaways:
  - "An approval workflow is defined by what is being approved, who decides under which conditions, what each decision triggers and how the decision is recorded."
  - "Most delays come from design choices, such as too many approvers in sequence and no rule for absence, and are fixed by changing the rules before changing the software."
  - "Document-centered approvals fit tools such as SharePoint, while approvals tied to financial or operational records work best inside the system that holds those records."
faqs:
  - q: "What is an approval workflow?"
    a: "It is a defined sequence in which a request, document or transaction is sent to one or more people who must approve or reject it before it proceeds. It specifies who approves, in what order, under which conditions, and what happens after each decision."
  - q: "What is the difference between sequential and parallel approval?"
    a: "In a sequential approval each approver acts after the previous one has approved. In a parallel approval several approvers receive the request at once, and the rule states whether all must approve or one is enough. Parallel routing is faster when the approvers do not depend on each other's decision."
  - q: "Can SharePoint run an approval workflow?"
    a: "Yes. SharePoint supports approvals on documents and list items through Microsoft's workflow tooling. It suits approvals where the object is a document or a simple list entry. Approvals that depend on data in an accounting system or ERP are usually better handled in or alongside that system."
  - q: "How many approval levels should a process have?"
    a: "As few as the risk requires. Each level adds waiting time, and approvers who know others will review after them tend to check less carefully. Thresholds help: small items need one approval and larger ones add a level."
---

An approval workflow is the defined route a request takes to get a decision: who sees it, in what order, under which conditions, and what happens after they approve or reject it. Every company has approval workflow rules, whether written or informal, for purchases, invoices, time off, discounts, contracts and content. This article explains the elements of a sound design, the routing patterns, the software options including SharePoint, and the mistakes that make people bypass the process.

## The elements of a design

A workflow approval design answers six questions. Writing the answers down, before looking at any software, exposes most of the problems.

1. **What is the object?** A purchase request, a vendor invoice, a quote with a discount, a leave request, a contract, a published article. The object determines the data the approver needs to see.
2. **Who requests?** The requester and the information they must provide. A request missing the cost center or the justification should not be allowed to start.
3. **Who decides, and under which conditions?** Approvers are assigned by rule: by amount, department, category, project or customer. Rules assigned to roles survive staff changes. Rules assigned to named people do not.
4. **What are the possible decisions?** Approve and reject are the minimum. Returning for correction and approving with a change are often needed.
5. **What does each decision trigger?** Approval of a purchase request creates a purchase order. Rejection notifies the requester with the reason. If nothing happens after approval, the approval was only a message.
6. **What is recorded?** Who decided, when, on which version of the data, with which comment.

## Routing patterns

Four patterns cover almost every case, and real processes combine them.

- **Single approver.** One person decides, typically the requester's manager or the budget owner.
- **Sequential.** Approvers act one after another. This fits cases where a later approver relies on the earlier review, such as a manager followed by finance.
- **Parallel.** Several approvers receive the request together. The rule states whether all are required or any one is sufficient.
- **Conditional.** The route depends on the data. A purchase under a threshold goes to the manager only. Above it, a director is added. A contract with non-standard terms adds legal review.

Thresholds do most of the work of keeping approvals proportionate. A company that sends every purchase through three levels regardless of amount trains its approvers to click without reading.

## Rules for the cases that go wrong

The main path is easy to design. The exceptions determine whether the process holds.

**Absence.** Each approver needs a delegate, with dates, and the record should show that the delegate acted on their behalf.

**Silence.** A request waiting past a set time should send a reminder and then escalate to a named person. Automatic approval on timeout is risky and should be limited to low-value items, if used at all.

**Changes after approval.** If the amount or the vendor changes after approval, the rule has to say whether approval is required again. A common rule is a tolerance: small changes pass and larger ones return to the approver.

**Conflict of interest.** A person should not approve their own request, and the system should enforce that when the requester is also the designated approver.

**Urgent requests.** If there is no defined fast path, people create one informally, and it leaves no record.

## Common examples

A purchase approval checks budget and need before money is committed. The details are in the article on a [purchase order approval system](/blog/purchase-order-approval-system).

An invoice workflow approval confirms that an invoice corresponds to what was ordered and received before payment. Where an invoice matches an approved order and a receipt, no further human approval may be needed, which is the logic described in the article on the [invoice approval workflow](/blog/invoice-approval-workflow).

A discount approval in sales routes quotes below a margin or above a discount level to a manager, with the customer history visible.

A document approval moves a policy, a contract or a marketing asset through review, with version control so approvers know which version they approved.

## Software options

| Option | Fits | Limit |
| --- | --- | --- |
| Email and spreadsheets | Very small teams, rare approvals | No enforcement, no reliable record |
| Approval features inside an existing system | Approvals on records that system already holds | Limited to that vendor's routing options |
| Document platforms such as SharePoint | Approvals on documents and list items | Weak link to financial and operational data |
| General approval workflow software | Many types of request with forms and standard routing | Needs integration to act on the result |
| A system built for the process | Rules specific to the business, tied to its own records | A scoped build with an initial cost |

An approval workflow in SharePoint is a sensible choice for a company that already uses Microsoft 365 and needs to route documents for review. The approver sees the document, decides, and the status is stored with the file. The fit weakens when the decision depends on data held elsewhere, such as remaining budget, receipt quantities or customer credit, because that data has to be brought in through integration.

The general principle is that an approval should live close to the record it concerns. If the accounting system or ERP holds the purchase order and offers adequate routing, use it. A broader comparison of tools is in the article on [workflow automation software](/blog/workflow-automation-software).

## Mistakes to avoid

Adding approvers to solve a past incident is the usual way a process becomes slow. Each addition seemed reasonable, and the sum is a request that waits far longer than its risk justifies.

Showing the approver too little is another. An approval notification that says only that a request is waiting forces the approver to go looking for context, and most will approve without it. The amount, the budget position, the history and the attachments should be on the same screen as the buttons.

A third mistake is building approvals that end in an email. The approved item then has to be typed into another system, and the delay and errors return.

The fourth is not measuring. Time waiting at each step shows where the process stalls, and it is easy to collect once the workflow runs in software.

## When to build it

Packaged tools are the right choice when routing is standard and the object is a document or a common request type. Most companies should start there.

A built system is worth it when the routing depends on the company's own data and rules: approvals by project budget and phase, by customer credit position, by contract terms, by job site, or across several legal entities with different authority tables. In those cases the approval is part of a larger operational tool. Kadmoon builds these as [internal tools](/services/internal-tools), starting from a proven base that already includes roles, notifications, delegation and an audit trail, and tailoring the rules and integrations to the company. Advanced AI does the heavy lifting and senior engineers review every step. The scope is fixed before work starts, and delivery takes up to two months. Each system has an implementation fee and then a monthly subscription, hosted by Kadmoon, as explained on the [pricing](/pricing) page.

If your approvals are slow or routinely bypassed, [book a 30-minute call](/contact). We will review the rules with you first, because the fix is sometimes in the design and not in the software.
