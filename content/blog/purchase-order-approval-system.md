---
title: "Purchase order approval system: rules, routing and controls"
description: "How a purchase order approval system works: approval rules, routing, budget checks, audit trail and matching, and when to buy a product or build your own."
category: "ERP"
primaryKeyword: "purchase order approval system"
tags: ["purchase order approval system", "purchase order system", "purchase order approval workflow", "purchase order system software", "ERP"]
takeaways:
  - "An approval system is defined by its rules: who approves what, based on amount, category, department, project and vendor, and what happens when the approver is unavailable."
  - "Approval has value only if it happens before the commitment is made, so the system must block a purchase order from reaching the vendor until it is approved."
  - "Packaged procurement tools fit standard approval chains. A built system fits when the rules depend on data the product does not hold, such as job budgets or contract terms."
faqs:
  - q: "What is a purchase order approval system?"
    a: "It is software that routes each purchase request or purchase order to the people who must authorize it, according to defined rules, and records every decision. The order can be sent to the vendor only after the required approvals are complete."
  - q: "Who should approve purchase orders?"
    a: "That is a policy decision for each company. A common structure assigns approval by amount and by budget owner, so a department head approves spending against the department budget and larger amounts need a second approver from finance or management."
  - q: "What is the difference between a purchase requisition and a purchase order?"
    a: "A requisition is an internal request to buy something. A purchase order is the document sent to the vendor that commits the company to the purchase. Many companies approve the requisition and then generate the purchase order from it without a second approval."
  - q: "Can purchase order approvals be done by email or phone?"
    a: "Yes, most systems let an approver act from an email link or a mobile screen. The decision still has to be recorded in the system with the approver, date and the version of the order that was approved."
---

A purchase order approval system routes each purchase to the people who must authorize it and stops the order from going to the vendor until they have done so. This article explains what a purchase order approval system has to do, how approval rules are usually designed, the kinds of products that provide it, and when it is reasonable to build one around your own purchasing process.

## The problem it solves

In a company without controlled approvals, purchases are authorized by email, by a signature on a printed form, or verbally. Three problems follow. Finance learns about a commitment when the invoice arrives, which is too late to refuse it. Nobody can show afterward who approved a purchase and on what information. And approvals wait in an inbox while the requester follows up by phone.

An approval system addresses all three by making the purchase order a record with a status. The order starts as a draft, moves to pending approval, and becomes approved or rejected. Only an approved order can be issued. Every step is stored with the user and the time.

## How approval rules are designed

The rules are the core of the system. A purchase order approval workflow is usually built from a small number of conditions.

- **Amount thresholds.** Orders under a limit need one approver. Orders above it need a second or third level.
- **Budget ownership.** The order goes to whoever owns the budget it will be charged to: a department, a cost center, a project or a job.
- **Category.** Certain purchases need a specialist regardless of amount. IT equipment goes to IT, capital purchases go to finance, regulated materials go to a safety or quality lead.
- **Vendor status.** An order to a vendor that is new or not yet approved can require an extra review.
- **Budget availability.** If the order would take the budget line over its limit, it is routed to a higher level or blocked.

Rules also need answers for the exceptions. Decide what happens when an approver is on leave (delegation to a named substitute), when an approver does not respond (reminders, then escalation), and when the requester is also the approver (the order goes to the approver one level above). Decide whether a change to an approved order restarts approval. A common rule is that a change in price or quantity above a tolerance does, and a change in delivery date does not.

Write the rules in a table before evaluating any product. The table shows quickly whether a tool can represent them.

## What the system has to do

Beyond routing, a working system includes the following.

- **Request entry** with vendor, items, quantities, prices, the account or job to charge, and attachments such as quotes.
- **Notifications and action from email or mobile**, so that approval takes a minute and does not require logging into a system the approver rarely uses.
- **A budget check** that shows the approver what has been committed and spent against the budget line, including this order.
- **A complete audit trail**: who approved, when, which version, and any comment.
- **Issue to the vendor** only after approval, as a PDF by email or through a vendor portal.
- **Receiving and matching.** Goods received are recorded against the order, and the vendor invoice is compared with the order and the receipt before payment. This comparison is commonly called three-way matching.
- **Reporting** on open commitments, approval time by approver, and spend by vendor and category.

The matching step is where the approval pays off. An invoice that agrees with an approved order and a receipt needs no further approval. An invoice with no order behind it is an exception that someone has to explain. The design of that second control is covered in [invoice approval workflow](/blog/invoice-approval-workflow).

## Where approval systems come from

A purchase order approval system usually comes from one of four sources.

| Source | Fits when | Limit |
| --- | --- | --- |
| Approval features in the accounting or ERP package | The company already runs the package and rules are simple | Rule options are fixed by the product |
| Dedicated procurement or purchase order system software | Purchasing is a significant function with many requesters | Licensed per user, and it needs integration to accounting |
| General workflow or form tools | Low volume and a simple chain | No budget check, no receiving, no matching |
| A system built for the company | Rules depend on the company's own data | Requires a build project |

A packaged product is the right choice for most companies with a standard chain: requester, department head, finance above a threshold. Configure it, connect it to accounting and use it. A broader comparison of features is in our article on the [purchase order system](/blog/purchase-order-system).

## When the rules do not fit a product

Some companies find that the approval decision depends on information the purchasing tool does not have.

- A construction company approves against the remaining budget of a cost code on a specific job, including committed subcontracts and pending change orders.
- A manufacturer approves a material purchase by comparing it with open production orders and current stock, because the question is whether the material is needed.
- A services firm approves a purchase only if it is billable to a client contract with remaining funds.
- A multi-entity group has different chains per entity and needs intercompany purchases handled in one flow.

In these cases the packaged tool handles the routing while the real check is done by a person looking at another system. The approval becomes a formality. This is the situation where a custom build is justified: the approval screen shows the approver the job budget, the stock or the contract balance next to the order, and the rule itself can use those values.

## How we build one

Kadmoon builds a purchase order approval system as part of a [custom ERP](/services/erp) or as a standalone module connected to the accounting system the company keeps. Each build starts from a proven base, roughly half already built, which already includes users, roles, approval routing, notifications and an audit log. The tailoring is the rule table, the budget and job data the rules use, the vendor and item records, and the [integration with accounting](/blog/erp-integration).

Scope and price are fixed before work begins, from $15,000 to $100,000 depending on scope, with delivery in up to two months. Details are on the [pricing](/pricing) page and the delivery steps are on the [process](/process) page. The system runs in your environment, you own the code, and there is no per-seat license, which matters when occasional approvers across the company need access.

## Mistakes to avoid

- **Too many levels.** Each level adds waiting time. If the third approver never rejects anything, the level adds delay without control.
- **Approval after the fact.** If staff can order by phone and create the purchase order later, the system records decisions and controls nothing. Vendors should be told that an order without a PO number is not valid.
- **No path for small purchases.** A low-value limit, a purchasing card or a blanket order for recurring supplies keeps trivial purchases out of the queue.

For general principles of routing and escalation that apply beyond purchasing, see [approval workflow](/blog/approval-workflow).

If your approval rules depend on job, stock or contract data and your current tool cannot use it, [book a 30-minute call](/contact). We will review the rule table with you and say whether a packaged product can cover it or a build makes sense.
