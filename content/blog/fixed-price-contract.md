---
title: "Fixed price contract: how it works and when to use one"
description: "What a fixed price contract is, how it compares with time and materials, what the document must contain, and how it applies to software and IT projects."
category: "Custom Software"
primaryKeyword: "fixed price contract"
tags: ["fixed price contract", "fixed price contracts", "fixed firm price contract", "fixed price it contract"]
takeaways:
  - "A fixed price contract sets one price for a defined result, so the supplier carries the risk of the work taking longer than estimated."
  - "The price is only as reliable as the scope description behind it, which is why the scope, acceptance criteria and change procedure matter more than the payment clause."
  - "Fixed price suits work that can be specified before it starts. Work that is still being discovered is better paid by time until it can be specified."
faqs:
  - q: "What is a fixed price contract?"
    a: "It is an agreement in which the supplier delivers a defined result for a price set in advance. The price does not change if the supplier spends more or less effort than planned. It changes only if the scope is changed through the procedure written in the contract."
  - q: "What is the difference between fixed price and time and materials?"
    a: "Under fixed price, the buyer pays for a result and the supplier carries the effort risk. Under time and materials, the buyer pays for hours and expenses at agreed rates and carries that risk, in exchange for freedom to change direction at any time."
  - q: "Who carries the risk in a fixed price contract?"
    a: "The supplier carries the risk that the work costs more than estimated. The buyer carries the risk that the scope written in the contract does not describe what the business needs, because anything outside it is a change with its own price."
  - q: "Can a fixed price contract be used for software?"
    a: "Yes, when the system can be described before work starts: its modules, users, integrations, data to migrate and acceptance criteria. It is a poor fit for research work or for products whose requirements are expected to change every few weeks."
  - q: "Who pays for mistakes in a cost-plus contract?"
    a: "It depends on the contract wording. Under cost plus, the buyer reimburses actual costs, so ordinary rework is often paid by the buyer unless the contract excludes it. Many contracts exclude costs caused by the supplier's negligence or defective work, or set a guaranteed maximum price. The terms should be reviewed with a lawyer before signing."
  - q: "Which is better, fixed-price or T&M?"
    a: "Neither is better in general. Fixed price fits work whose result can be described in detail before the start and a buyer who needs to know the total in advance. Time and materials fits work where the result is still being discovered and the buyer wants to change direction freely, accepting the effort risk."
---

A fixed price contract is an agreement to deliver a defined result for a price set before the work begins. The supplier is paid that price whether the work takes more or less effort than expected. This article explains how a fixed price contract allocates risk, how it differs from the other common contract types, what the document has to contain, and how the model applies to software and IT projects.

## How the model works

Three elements define the arrangement. There is a scope, which describes what will be delivered. There is a price for that scope. And there is a rule for what happens when someone wants to deliver something different from the scope.

The buyer's obligation is to pay the agreed amount, usually in installments tied to milestones. The supplier's obligation is to deliver what the scope describes, by the date agreed, to the acceptance criteria agreed. If the supplier underestimated, the supplier absorbs the extra effort. If the supplier finishes with less effort than planned, the supplier keeps the difference. That second point is what gives the supplier a reason to work efficiently, and it is also why the scope has to be written carefully: the supplier has an incentive to deliver exactly what is written and no more.

## Variants of fixed price contracts

The term covers several arrangements. The names below come mostly from government and construction contracting, and commercial contracts borrow them loosely.

- **Firm fixed price.** The price does not move for any reason other than a formal change to the scope. People searching for a fixed firm price contract are looking for this variant, which is the most common one in commercial work.
- **Fixed price with adjustment.** The price can be adjusted by a stated formula if a named input changes, such as a material or an index. It is used for long contracts where input prices are outside both parties' control.
- **Fixed price with incentive.** The parties agree on a target and a formula that shares savings or overruns up to a ceiling. It is used on large projects where neither side is willing to carry all the uncertainty.
- **Fixed price per unit or per phase.** Each phase or unit has its own fixed price, and the buyer commits to them one at a time.

For a small or mid-sized project, the firm version and the phased version cover nearly every case.

## Fixed price compared with other contract types

| Aspect | Fixed price | Time and materials | Cost plus |
| --- | --- | --- | --- |
| What the buyer pays for | A defined result | Hours and expenses at agreed rates | Actual costs plus a fee |
| Who carries effort risk | Supplier | Buyer | Buyer |
| Scope definition needed before start | Detailed | Light | Light to moderate |
| Budget certainty for the buyer | High | Low unless capped | Low |
| Ease of changing direction | Through change orders | Immediate | Immediate |

None of these is better in general. Time and materials is the honest choice when nobody can yet say what the result should be. Fixed price is the honest choice when the result can be described and the buyer needs to know the total before committing.

## What the contract has to contain

The payment clause is the shortest part of a good fixed price contract. Most of the document, or its attachments, deals with the following.

- **Scope.** A description of each deliverable specific enough that a third party could tell whether it was delivered. The article on writing a [scope of work](/blog/scope-of-work) covers this in detail.
- **Exclusions.** A list of what is not included. An explicit exclusion prevents more disputes than a long inclusion list.
- **Assumptions and buyer obligations.** What the supplier is relying on: access to systems, data in a usable state, a named person who answers questions within a stated time.
- **Acceptance criteria.** How each deliverable is tested, who signs off, and how long the buyer has to respond.
- **Change procedure.** How a change is requested, estimated, priced and approved before any work on it starts.
- **Payment schedule.** Installments tied to milestones that can be verified, not to dates alone.
- **Warranty period.** How long after delivery the supplier corrects defects without charge, and what counts as a defect versus a new request.
- **Ownership.** Who owns what is produced, and when ownership passes.

## Where fixed price fails

The usual failure is a price set on a vague scope. The supplier, unsure what is being asked, adds a large margin for uncertainty or bids low and plans to recover through change orders. In both cases the buyer loses the benefit the model was supposed to give.

A second failure is treating the scope as frozen when the business has learned something. A fixed price does not forbid change. It requires that change be priced openly. A contract with no workable change procedure pushes both sides toward arguing about what the original words meant.

A third failure is a buyer who cannot meet the assumptions. If the data arrives late or decisions take weeks, the supplier's plan no longer holds, and the contract should say what happens then.

## Using a fixed price IT contract for software

Software has a reputation for being impossible to price in advance. The reputation comes from projects priced before anyone had written down what the system should do. A fixed price IT contract works when a short discovery phase comes first and produces the scope: the modules, the user roles, the screens and rules that matter, the integrations, the data to migrate, and the acceptance test for each part. A [software requirements specification document](/blog/software-requirements-specification-document) is the usual form of that output.

The model is a poor fit for research, for products whose direction is expected to change every few weeks, and for staff augmentation, where the buyer is directing people day to day. In those cases paying by time is more accurate.

## How we apply it

Kadmoon takes the fixed scope from this model: every build has a scope agreed in writing before work starts and is delivered in up to two months. We can commit to that because each system, whether a [CRM](/services/crm), an [ERP](/services/erp) or an [internal tool](/services/internal-tools), starts from a proven base that is roughly half built, and the scope is written and agreed before the proposal sets the amounts. Advanced AI does the heavy lifting during the build and senior engineers review every step. The commercial model is an implementation fee and then a monthly subscription, hosted by Kadmoon, with the amounts set in the proposal. The client owns its data. The model is explained on the [pricing](/pricing) page, and general reading on fixed scope is in [fixed scope, fixed price software](/blog/fixed-scope-fixed-price-software).

If you have a system in mind and want to know whether it can be given a fixed scope, [book a 30-minute call](/contact). The steps from scope to delivery are described in [how we work](/method).
