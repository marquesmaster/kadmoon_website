---
title: "Billing software for law firms: fee types, trust and e-billing"
description: "A guide to billing software for law firms: time capture, fee arrangements, trust accounting, pre-bill review and e-billing, and how to choose a system."
category: "Internal Tools"
primaryKeyword: "billing software for law firms"
tags: ["billing software for law firms", "time and billing software for law firms", "billing software for small law firms", "trust accounting"]
takeaways:
  - "Legal billing differs from ordinary invoicing in three ways: time recorded in small increments, client funds held in trust, and fee arrangements that vary by matter."
  - "The pre-bill review cycle is where most delay occurs, so the software should be judged on how it moves a draft from timekeeper to final invoice."
  - "A built billing layer is worth considering when the firm has fee arrangements or client billing guidelines that its packaged system cannot enforce."
faqs:
  - q: "What makes legal billing software different from general invoicing software?"
    a: "It records time against client matters in small increments with narrative descriptions, supports several fee arrangements, keeps client trust funds separate with a ledger per client, and can produce invoices in the electronic formats that corporate clients require."
  - q: "What is trust accounting in a law firm?"
    a: "It is the handling of money that belongs to clients, such as retainers and settlement proceeds, in accounts kept separate from the firm's operating funds, with a ledger for each client. The rules are set by each state's bar and should be confirmed with the bar's guidance and the firm's accountant."
  - q: "What is LEDES?"
    a: "LEDES is a set of standard electronic invoice formats used in legal e-billing. Corporate clients and insurers often require invoices in a LEDES format with task and activity codes, submitted through their e-billing system."
  - q: "Does a small firm need separate billing software?"
    a: "Usually a practice management product that includes time, billing and trust functions is enough. A separate or custom billing system is relevant mainly for firms with complex fee arrangements or heavy e-billing requirements."
  - q: "What are billables at a law firm?"
    a: "Billables, or billable hours, are the time lawyers and staff spend on client matters that can be charged to the client, such as drafting, research, meetings and court appearances. Time on administration, training or business development is non-billable. Firms record billable time in small increments against a client and matter, and that record becomes the basis of the invoice."
  - q: "What software do lawyers use?"
    a: "Law firms typically use practice management software for matters, contacts and calendars, time and billing software, a document management system, legal research services and an accounting system that handles trust accounts. Litigation practices add e-discovery tools. Some products combine several of these functions, and others are connected through integrations."
---

Billing software for law firms turns recorded time and expenses into invoices while keeping client funds properly accounted for. General invoicing tools do not cover this well, because legal billing has its own structure: time in small increments with narratives, several kinds of fee agreement, trust accounts, and corporate clients with detailed billing rules. This article walks through the billing cycle, the fee arrangements a system must support, trust accounting, e-billing, the product options and the cases where a firm should build part of the process.

## The billing cycle

1. **Time and expense capture.** Timekeepers record entries against a matter with a duration, a narrative and, where required, task and activity codes. Costs such as filing fees and expert charges are recorded against the matter.
2. **Pre-bill generation.** At the end of the period the system produces a draft for each matter with all unbilled entries.
3. **Review and edit.** The billing attorney reviews the draft, edits narratives, writes time down or off, transfers entries entered on the wrong matter and holds items for a later bill.
4. **Finalization.** The invoice is issued in the client's required form, and trust funds are applied where the fee agreement allows.
5. **Delivery.** By email, client portal or the client's e-billing system.
6. **Collection.** Payments are received and posted, reminders are sent, and aging is monitored.
7. **Reporting.** Hours recorded, billed and collected by timekeeper, client and matter.

Delays concentrate in steps one and three. Time entered late is less accurate, and pre-bills that sit on an attorney's desk postpone cash. Evaluate products on these two steps before anything else.

## Fee arrangements the system must handle

| Arrangement | What the system needs |
| --- | --- |
| Hourly | Rates by timekeeper, client and matter, with effective dates |
| Flat fee | A fixed amount per matter or phase, with time still tracked for analysis |
| Contingency | Fee as a share of recovery, cost tracking, and a settlement statement |
| Retainer against work | Trust deposit, application to invoices, and replenishment requests |
| Subscription or periodic fee | Recurring invoices independent of time recorded |
| Capped or blended | Limits per matter or phase and alerts as the cap approaches |
| Split billing | One matter's fees divided among several payers by percentage or rule |

Many firms use more than one arrangement, sometimes within the same client relationship. A product chosen only for hourly billing becomes a constraint when the firm starts offering alternatives.

## Trust accounting

When a firm holds client money, it must keep that money separate from its own and maintain a record for each client. Billing software for law firms supports this with a ledger per client and matter, controls that prevent a client's balance from going negative, a clear record when funds move from trust to operating in payment of an invoice, and reconciliation reports comparing the bank statement, the trust account book balance and the total of the client ledgers.

The rules for trust accounts are set by each state's bar and they differ. The software provides the mechanics. The firm should confirm what its jurisdiction requires with the bar's guidance and its accountant.

## E-billing and client guidelines

Corporate clients and insurers frequently require invoices submitted through an e-billing system in a standard electronic format, with each entry coded by task and activity. They also issue billing guidelines: which timekeepers may bill, what rates were approved, which activities are not payable, limits on staffing, rules about narrative content and block billing.

Invoices that break a guideline are reduced or rejected, and each rejection adds weeks. A system that checks entries against the client's rules at the time of entry or at pre-bill, before submission, shortens the cycle. Support for this varies widely between products and deserves specific testing.

## Product options

**Practice management suites.** Time, billing and trust functions together with case management. This is where most searches for billing software for small law firms should end, since one system covers the cycle with little integration work.

**Dedicated legal billing and accounting systems.** Deeper financial functions, including full general ledger accounting for the firm, more fee arrangements and stronger e-billing. Used by mid-size and large firms.

**Time capture tools.** Products focused on recording time accurately, including passive capture of activity, feeding a billing system. See [time tracking software for law firms](/blog/time-tracking-software-for-law-firms).

**General accounting software with a legal add-on.** Workable for very small practices, with attention needed on trust handling.

Most time and billing software for law firms is licensed per user.

## Evaluation points

- Enter a week of time on a phone and on a desktop and observe how many steps each entry takes.
- Produce pre-bills for ten matters and perform real edits: write-downs, transfers, holds, narrative changes. Check whether the original entry is preserved.
- Set up each fee arrangement the firm uses, including the unusual ones.
- Run a trust deposit, an application to an invoice and a reconciliation.
- Generate an e-billing file for a client that requires one and review how errors are reported.
- Confirm how data reaches the firm's general ledger and what can be exported if the firm changes systems.

## Where a built layer makes sense

The core ledger functions, particularly trust accounting, belong in an established product. The cases for building sit on top of that core.

A firm with many corporate clients may need a guideline engine: each client's rules stored as data, entries validated as they are recorded, and pre-bills flagged before the attorney reviews them. A firm with negotiated fee structures (phased flat fees with success components, volume discounts across matters, caps that reset annually) may find its product cannot calculate them, so the finance team computes invoices in spreadsheets. A firm with a slow review cycle may want a pre-bill workflow with routing, deadlines, escalation and a dashboard of drafts by age and reviewer, which follows the same design as an [invoice approval workflow](/blog/invoice-approval-workflow).

In each case the built component reads time and matter data from the existing system, applies the firm's rules and writes results back or produces the invoice file. The integration methods are those described in [ERP integration](/blog/erp-integration). A wider view of the systems a firm runs is in [software for law firms](/blog/software-for-law-firms).

## How Kadmoon approaches it

Kadmoon builds [management and internal tools](/services/internal-tools) from a proven base, roughly half already built, tailored to the firm's rules. Before fixing a scope we review what the firm's billing system exposes through its interfaces, because that determines what the built layer can read and write. Advanced AI does the heavy lifting and senior engineers review every step. Kadmoon does not advise on bar rules; trust and ethics requirements are confirmed by the firm with its own advisers.

The scope is agreed in advance, with delivery in up to two months as described in [our process](/method). Each system has an implementation fee and then a monthly subscription, hosted by Kadmoon, as explained on the [pricing](/pricing) page. The firm owns its data.

If invoices are being calculated or checked in spreadsheets beside your billing system, [book a 30-minute call](/contact). If a packaged product already covers your arrangements, we will say so.
