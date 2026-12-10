---
title: "Invoice approval workflow: steps, rules and controls"
description: "How to design an invoice approval workflow in accounts payable: capture, coding, matching to purchase orders, routing rules, exceptions and payment controls."
category: "Internal Tools"
primaryKeyword: "invoice approval workflow"
tags: ["invoice approval workflow", "approval workflow", "invoice approval workflow software", "approval workflow software"]
takeaways:
  - "An invoice approval workflow has seven steps: receipt, data capture, coding, matching, routing for approval, exception handling and release for payment."
  - "Invoices that match a purchase order and a receipt within tolerance can be approved automatically, which leaves people to handle only the exceptions."
  - "The controls that protect against fraud and error are duplicate detection, separation of duties, verified changes to supplier bank details and a complete audit trail."
faqs:
  - q: "What is an invoice approval workflow?"
    a: "It is the defined sequence a supplier invoice follows from arrival to payment: it is received, its data is captured, it is coded to accounts and cost centers, matched against the order and receipt, approved by the responsible people and released to be paid."
  - q: "What is three-way matching?"
    a: "It is the comparison of the invoice with the purchase order and with the record of goods or services received. If quantities and prices agree within a set tolerance, the invoice can proceed without further review. Two-way matching compares only the invoice and the purchase order."
  - q: "Who should approve an invoice?"
    a: "The person responsible for the budget the cost is charged to, with additional approvers above defined amounts. The person who approves should not be the person who created the supplier record or who releases the payment. The exact policy is set by the company's finance leadership."
  - q: "Does a small company need invoice approval workflow software?"
    a: "A company with a few invoices a week can manage with its accounting product and a clear written policy. Software becomes worthwhile when volume grows, when approvers are spread across locations, or when late payments and duplicate payments begin to occur."
---

An invoice approval workflow is the path a supplier invoice follows between the moment it arrives and the moment it is paid. When the invoice approval workflow is informal, invoices wait in inboxes, suppliers call asking about payment, and the finance team closes the month without a clear view of what is owed. This article lays out the steps of the process, the rules that decide who approves what, the controls that should be built in, the software options and the circumstances in which a company should have the workflow built around its own structure.

## The seven steps

1. **Receipt.** Invoices arrive by email, supplier portal, electronic data exchange or paper. All channels should lead to one queue, so that no invoice exists only in an employee's personal inbox.
2. **Data capture.** Supplier, invoice number, date, due date, amounts, tax, purchase order reference and line items are recorded. Extraction software can read these from PDFs and scans, with a person checking values the software is unsure about.
3. **Coding.** Each line is assigned to a general ledger account, cost center, project or job. For invoices tied to a purchase order, the coding is inherited from the order.
4. **Matching.** The invoice is compared with the purchase order and, where goods are involved, with the receiving record.
5. **Approval routing.** The invoice is sent to the people who must approve it, according to rules.
6. **Exception handling.** Invoices that fail matching, lack a reference or are disputed are resolved with the buyer or the supplier.
7. **Release for payment.** Approved invoices are posted to the ledger and scheduled for payment according to terms.

Each step produces a status that anyone with permission can see.

## Invoices with and without a purchase order

The distinction between these two types shapes the whole design.

An invoice that references a purchase order has already been approved in substance, because someone authorized the spend when the order was issued. The task at invoice time is verification. If the invoice agrees with the order and the receipt within tolerance, no person needs to approve it again. This is the basis for automatic approval, sometimes called touchless processing.

An invoice without a purchase order, such as a utility bill, a professional services fee or a one-time repair, has not been authorized beforehand. It requires coding and a real approval decision by the budget owner.

A company that wants a faster and safer process should therefore direct more of its purchasing through purchase orders. The related controls are described in our article on the [purchase order approval system](/blog/purchase-order-approval-system).

## Routing rules

Routing rules answer the question of who approves. They are usually built from a few dimensions:

- **Cost center or department.** The manager of the area charged.
- **Amount thresholds.** Additional approvers as the value rises, for example a director above one level and an executive above another. The thresholds are a finance policy decision.
- **Project or job.** The project manager for costs charged to a project.
- **Category.** Certain categories, such as capital purchases or legal fees, may require a specific approver regardless of amount.
- **Supplier status.** A first invoice from a new supplier may receive an extra review.

The rules must also cover absence and delay. Each approver needs a delegate. Reminders should go out before the due date, and an escalation should occur when an invoice has waited longer than a set number of days. Approval should be possible from a phone, with the invoice image and the matching result on one screen, because approvers who must log in to a desktop system tend to postpone the task. Sequential and parallel routing patterns are explained in [approval workflow](/blog/approval-workflow).

## Controls that belong in the process

**Duplicate detection.** The same invoice often arrives twice, by email and by post, or with a slightly altered number. The system should compare supplier, invoice number, date and amount and block or flag probable duplicates.

**Separation of duties.** The person who creates or edits a supplier record, the person who approves the invoice and the person who releases the payment should be different people. The system should enforce this through permissions.

**Verification of bank detail changes.** Requests to change a supplier's bank account are a known fraud method. A change should require confirmation through a contact already on file and a second person's approval before it takes effect.

**Tolerance settings.** Matching tolerances for price and quantity should be explicit and approved by finance, not adjusted informally.

**Audit trail.** Every action on an invoice is recorded with user, time and previous value.

The specific control requirements for a company, including any that follow from audit or regulatory obligations, should be confirmed with its accountants and auditors.

## What to measure

A working process produces a few useful measures: the time from receipt to approval, the share of invoices approved without manual intervention, the number of exceptions by cause, the invoices paid after their due date, and early payment discounts taken or missed. The causes of exceptions deserve the most attention. If most of them come from missing purchase order numbers, the remedy lies with suppliers and buyers and no software setting will fix it.

## Software options

| Option | Fits | Watch for |
| --- | --- | --- |
| Approval features in the accounting product | Low volume, simple hierarchy | Limited routing rules and limited matching |
| Accounts payable automation products | Mid to high volume, standard processes | Pricing by invoice or user, depth of integration with the ERP |
| The ERP's own payables module | Companies already running purchasing in the ERP | Approver experience, license cost for occasional approvers |
| A workflow built for the company | Unusual structure, multiple entities, project-based coding | Needs a clear scope and integration plan |

Packaged invoice approval workflow software is a mature category and suits most companies. Its fit depends heavily on how well it exchanges data with the accounting system, in both directions. Our article on [vendor invoice management software](/blog/vendor-invoice-management-software) describes that category in more detail.

## When a built workflow makes sense

Some organizations have approval structures that packaged products handle poorly. A construction company codes each line to a job, phase and cost code and must check invoices against subcontracts and retainage. A group with several legal entities shares suppliers and splits invoices between entities. A franchise operator routes by location with regional overrides. In these cases the configuration of a standard product becomes a project in itself, and the result still leaves part of the logic in spreadsheets.

A second reason is licensing. When dozens of managers approve a few invoices a month, paying for a named user for each of them is hard to justify, and shared logins defeat the audit trail.

Kadmoon builds the invoice approval workflow as part of a [custom ERP](/services/erp) or as a standalone internal tool connected to the existing accounting system. The build starts from a proven base, roughly half already built, with users, permissions, documents, notifications and audit logs. The tailored part is the company's coding structure, matching rules, routing matrix, exception queues and integrations. Advanced AI does the heavy lifting and senior engineers review every step. The scope and price are fixed in advance, from $15,000 to $100,000, with delivery in up to two months in the client's environment. The client owns the code and there is no per-seat license. See [pricing](/pricing) and [our process](/process).

If your payables process relies on forwarded emails and a spreadsheet of pending invoices, [book a 30-minute call](/contact). We will review your volumes and structure and tell you whether a packaged product would cover them.
