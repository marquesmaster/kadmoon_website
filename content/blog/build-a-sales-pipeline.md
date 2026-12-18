---
title: "How to build a sales pipeline: stages, exit rules and records"
description: "How to build a sales pipeline step by step: define the sale you are tracking, write stages with exit rules, choose the required fields and set a review routine."
category: "CRM"
primaryKeyword: "how to build a sales pipeline"
tags: ["how to build a sales pipeline", "build a sales pipeline", "how to build a pipeline in sales", "sales pipeline stages", "custom crm"]
takeaways:
  - "A pipeline is built from the buyer's decisions backward: each stage should correspond to something the buyer has done, with a written rule for leaving the stage."
  - "The fields required at each stage matter as much as the stage names, because they decide whether the forecast and the reports can be trusted."
  - "A packaged CRM is enough for a standard single-product sale, and a custom CRM fits when the sale involves quoting rules, approvals or handoffs the product cannot represent."
faqs:
  - q: "How many stages should a sales pipeline have?"
    a: "As many as there are distinct buyer commitments in your sale. A sale with few steps needs few stages. If two stages have the same exit rule, they are one stage."
  - q: "What is the difference between a lead and an opportunity in a pipeline?"
    a: "A lead is a person or company that might buy and has not been qualified. An opportunity is a specific potential sale with a known need, an amount and an expected close date. The pipeline tracks opportunities, and leads are qualified before they enter it."
  - q: "Can a pipeline be built in a spreadsheet first?"
    a: "Yes, and it is a reasonable way to test stage definitions with a small team. It stops working when several people edit it, when activity history is needed, or when the figures have to feed quoting, orders or invoicing."
  - q: "How long does it take to see whether the pipeline design works?"
    a: "At least one full sales cycle. The design can only be judged when deals have moved from the first stage to won or lost under the new rules."
---

Knowing how to build a sales pipeline starts with a clear definition: a pipeline is the list of open opportunities, organized by how far each one has advanced toward a signed order. Most guides on how to build a sales pipeline begin with the software. This one begins with the sale itself, because the stages, fields and reports all depend on how your buyers actually decide. It covers the steps in order, the mistakes that make a pipeline unreliable, and when the pipeline should live in a packaged CRM or in a system built for your company.

## Step 1: define the sale you are tracking

A pipeline tracks one type of sale. A company that sells a subscription to small customers and a negotiated contract to large ones has two sales with different lengths, different people involved and different steps. Putting both in one pipeline produces stages that fit neither.

Write down, for each type of sale:

- Who buys, and who else has to approve.
- What the buyer needs to see before deciding (a demo, a site visit, a quote, a sample, a security review).
- How long a typical sale takes from first conversation to signature.
- What happens right after the signature (onboarding, production, installation, a project).

This is also the point to separate leads from opportunities. A lead has not been qualified. An opportunity has a need you can meet, a person with authority involved and a reason to act. Only opportunities enter the pipeline.

## Step 2: write stages from the buyer's side

A stage should describe what the buyer has done, and it should be verifiable. "Proposal sent" describes the seller's activity. "Buyer confirmed the proposal covers the requirement" describes progress. The second is harder to reach and much more useful for forecasting.

A common structure for a business-to-business sale looks like this:

| Stage | Exit rule (what must be true to move on) |
| --- | --- |
| Qualified | Need, decision maker and timing are confirmed in a conversation |
| Discovery complete | Requirements are documented and the buyer has agreed they are correct |
| Solution presented | The buyer has seen the proposed solution and named any gaps |
| Proposal reviewed | A priced proposal is with the decision maker, with a decision date |
| Negotiation | Terms are being adjusted and the buyer has stated intent to proceed |
| Closed won or lost | Contract signed, or a recorded reason for the loss |

The names can change. The exit rules are the part that makes the pipeline consistent between sellers. The article on the [stages of a sales pipeline](/blog/stages-of-sales-pipeline) describes each stage in more detail.

## Step 3: decide the required fields

Each stage should require a small set of fields before a deal can advance. Without required fields, reports are built on blanks.

- **At entry:** company, contact, source, estimated value, owner.
- **After discovery:** the problem in the buyer's words, the people involved in the decision, competing options.
- **At proposal:** amount, products or services quoted, expected close date, next step with a date.
- **At close:** won or lost, and a reason chosen from a fixed list.

Keep the list short. Sellers fill in what is required to move the deal and skip the rest, so every field that is not used in a report or a decision should be removed.

## Step 4: connect activities and next steps

A deal with no scheduled next step is not moving. The pipeline should show, for every open opportunity, the last activity and the next one with a date. Emails, calls and meetings should be recorded against the deal automatically where possible, since manual logging is the first habit a busy team drops.

Two simple rules catch most stalled deals: flag any opportunity with no next step, and flag any opportunity that has stayed in one stage longer than is normal for that stage.

## Step 5: set the review routine and the measures

A pipeline is maintained in a weekly review. The manager and each seller go through open deals, confirm the stage against the exit rule, update dates and remove deals that are no longer real. The discipline of removing dead deals matters more than any report.

The measures worth tracking from the first month are few:

- Number and value of open opportunities by stage.
- Conversion from each stage to the next.
- Average time spent in each stage.
- Win rate and the recorded reasons for losses.

These are the basis of [sales pipeline management](/blog/sales-pipeline-management). They also show where the design is wrong. A stage that almost every deal passes through in a day is probably not a real stage.

## Common mistakes

- **Stages copied from a template.** Default stages in a CRM describe a generic sale. They need to be rewritten for yours.
- **Close dates that keep moving.** If the expected close date is changed every week without a reason, the forecast has no value. Require a note when the date changes.
- **Mixing marketing and sales steps.** The funnel that measures how visitors become leads is a different tool. The difference is explained in [sales funnel vs pipeline](/blog/sales-funnel-vs-pipeline).
- **No step after the sale.** A won deal that has to be retyped into an order, a project or an invoice creates errors at the moment the customer is paying most attention.

## Where the pipeline should live

For a small team with a standard sale, a packaged CRM is the right choice. These products are licensed per user, include a pipeline view and reports, and can be configured in days. If your stages and fields fit the product, there is no reason to build anything.

A built system makes sense when the sale itself does not fit. Typical cases are pricing that follows rules the product cannot calculate, quotes that need approval by margin or by customer type, several pipelines that share customers and hand off to each other, or a won deal that has to create an order, a job or a project with its own data. In those cases teams usually end up running the real process in spreadsheets beside the CRM.

Kadmoon builds a [custom CRM](/services/crm) for that situation. The build starts from a proven base that already contains accounts, contacts, opportunities, activities and reporting, and the stages, required fields, quoting rules and handoffs are tailored to how your team sells. Advanced AI does the heavy lifting during the build and senior engineers review every step. The scope is fixed before work starts, with delivery in up to two months. Each system has an implementation fee and then a monthly subscription, hosted by Kadmoon, as explained on the [pricing](/pricing) page. You own your data. The approach is described in [custom CRM development](/blog/custom-crm-development), and the delivery steps are in [how we work](/method).

If you are working out how to build a sales pipeline for a sale with its own rules and are unsure whether a packaged CRM can hold it, [book a 30-minute call](/contact). We will go through your stages and tell you which option fits.
