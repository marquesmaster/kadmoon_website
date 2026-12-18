---
title: "AI agents for finance: where they fit in the close and in daily work"
description: "AI agents for finance teams explained by process: payables, receivables, reconciliation and close, with the controls auditors expect and the data they need."
category: "AI in Development"
primaryKeyword: "ai agents for finance"
tags: ["ai agents for finance", "ai agents for finance teams", "invoice approval workflow", "erp for finance"]
takeaways:
  - "Agents suit finance work that combines reading documents with looking up records, such as invoice processing, collections follow-up and reconciliation exceptions."
  - "Calculations, postings and approvals should stay in deterministic software and with authorized people, with the agent preparing and proposing."
  - "Segregation of duties, approval limits and a complete audit trail apply to an agent exactly as they apply to an employee."
faqs:
  - q: "What can AI agents do for a finance team?"
    a: "They can read invoices and match them to purchase orders, draft collection messages based on account history, investigate unmatched bank transactions, prepare variance explanations for review, and answer staff questions about expense or procurement policy."
  - q: "Can an AI agent post journal entries?"
    a: "Technically it can be given that ability, but the common and prudent design is that the agent proposes an entry with its supporting evidence and an authorized person approves it. The right design for your company should be agreed with your controller and auditors."
  - q: "Do AI agents replace the ERP or accounting system?"
    a: "No. The ERP or accounting system remains the system of record. Agents work around it, handling the reading, matching and communication that the system itself does not do."
  - q: "What is the main risk of using agents in finance?"
    a: "An incorrect output that is accepted without checking, such as a wrong amount extracted from an invoice. The protections are validation rules, approval steps, limits on what the agent can do alone, and a log of every action."
---

AI agents for finance are software systems that use a language model to carry out multi-step accounting and finance tasks, working with the ERP, the bank feeds and the documents a finance team handles. Finance is a demanding setting for them, because the work must be exact and auditable. This article goes through the finance processes where agents help, the division of work between the agent and deterministic software, the controls that must apply, and how AI agents for finance are added to an existing system or built into a new one.

## Why finance work suits agents in part

Much of a finance team's time goes to tasks with the same shape: read a document, find the related records, compare, decide whether they agree, and either process the item or ask someone a question. Invoices, remittance advices, bank lines, expense reports and contracts all follow this shape.

Rule-based automation handles the cases where everything matches. The remaining cases (the invoice with a different supplier name, the payment covering three invoices less a deduction) have always gone to a person. Language models read varied documents and messages well, so agents can take on a share of these exceptions.

What agents do badly is also clear. They are unreliable at arithmetic and at applying long sets of exact rules. Those remain the job of ordinary software.

## Process by process

**Accounts payable.** The agent reads incoming invoices in any layout, extracts the header and lines, identifies the supplier, finds the purchase order and receipt, and checks the three against each other. Matched invoices go forward for approval. Mismatches go to a person with the difference explained. The approval chain is described in [invoice approval workflow](/blog/invoice-approval-workflow).

**Accounts receivable.** The agent reviews overdue accounts, reads the history of each (previous promises, disputes, contacts), drafts a message suited to the situation and records the response. It also reads remittance documents to apply incoming payments to the right invoices.

**Bank reconciliation.** For transactions the matching rules could not clear, the agent searches for candidates, such as a payment that combines several invoices, and proposes a match with its reasoning.

**Expenses.** It checks reports against policy, reads receipts and flags items that need a manager's attention.

**Month-end close.** It prepares first drafts of variance explanations by reading the transactions behind a movement, tracks the close checklist and chases missing items.

**Policy questions.** It answers staff questions about procurement and expense rules from the company's own policy documents.

## Division of work

| Activity | Agent | Deterministic software | Authorized person |
|---|---|---|---|
| Reading documents and messages | Yes | | |
| Finding and comparing related records | Yes | Yes, for exact matches | |
| Calculating amounts, taxes, allocations | | Yes | |
| Applying approval limits | | Yes | |
| Proposing an entry or a match | Yes | | |
| Approving and posting | | | Yes |
| Recording what was done and why | | Yes | |

This division is the core design principle for finance teams. The agent handles language and investigation. Code handles numbers and rules. People hold authority.

## Controls that apply to an agent

An agent is a new actor in the finance process and should be treated as one.

- **Segregation of duties.** The agent that prepares a payment must not be able to approve it. Its permissions in the ERP should be defined like a user role.
- **Limits.** Amount thresholds above which a person must act, and a list of actions the agent can never take, such as changing supplier bank details.
- **Validation.** Every extracted figure is checked by rules: totals add up, tax identifiers have a valid format, the supplier exists.
- **Audit trail.** Each action is logged with the input, the output and the evidence used, in a form an auditor can read.
- **Sampling.** Staff review a sample of the items the agent processed without intervention.
- **Fraud awareness.** Documents and emails can be crafted to mislead a model. Requests to change payment details need verification through a separate channel, as they do today.

Companies subject to financial reporting regulation should agree the control design with their controller and external auditors before going live. This article is not accounting or regulatory advice.

## Data conditions

Agents depend on the state of the finance data.

- A supplier and customer master without duplicates.
- Purchase orders and receipts actually recorded in the system.
- Access to the ERP through an API or another supported interface.
- Policies written down, current and stored where they can be read.

A team that lacks these will get more from fixing them than from adding AI. Where the ERP itself is the obstacle, the options are discussed in [ERP for finance](/blog/erp-for-finance).

## Options for adopting agents

**Features in the existing ERP or accounting product.** Many vendors are adding document reading and assistants. If your process is standard, use these first.

**Specialized finance automation products.** Products focused on payables, receivables or close. They bring their own workflows and connect to common ERPs.

**AI agents for finance built around your own process.** Appropriate when the process has company-specific rules (unusual matching logic, industry-specific documents, approval structures that products do not support) or when the ERP is custom or older and has no connectors.

The questions to ask any vendor are the control questions above: what the agent can do alone, what is logged and how its permissions are limited.

## How Kadmoon builds for finance teams

Kadmoon builds [custom ERP](/services/erp) systems and finance tools with these agents included in the design. The build starts from a proven base, roughly half already built, which already contains users, roles, approval flows and audit logging. Document reading, matching logic, exception queues and the review screens are tailored to the client's process, and integrations with the bank, the accounting ledger and other systems are part of the scope, as described in [ERP integration](/blog/erp-integration).

The work is done at a fixed scope, delivered in up to two months. Each system has an implementation fee and then a monthly subscription, hosted by Kadmoon, as explained on the [pricing](/pricing) page. The client owns its data. Model usage is billed by the model provider.

To look at one finance process and see whether a product or a build suits it, [book a 30-minute call](/contact). The delivery method is described on the [process](/method) page.
