---
title: "Stages of sales pipeline: how to define them with exit criteria"
description: "The typical stages of sales pipeline design, from lead to closed, with exit criteria for each stage, examples by business type and the mistakes to avoid."
category: "CRM"
primaryKeyword: "stages of sales pipeline"
tags: ["stages of sales pipeline", "stages in sales pipeline", "sales pipeline", "pipeline of sales"]
takeaways:
  - "A stage is useful when it is defined by something the buyer has done and can be verified, not by an activity the seller has completed."
  - "Most B2B teams work well with five to seven stages, and the right set depends on how the company's customers buy."
  - "Each stage needs an entry condition, an exit condition and the fields required to move forward, and the CRM should enforce them."
faqs:
  - q: "What are the stages of a sales pipeline?"
    a: "A common sequence is lead, qualified, discovery, proposal, negotiation and closed won or closed lost. Each company should adjust the names and number of stages to match the real steps its buyers take."
  - q: "How many stages should a pipeline have?"
    a: "Enough to show where deals stall, and few enough that reps can tell them apart without a manual. Five to seven is common for B2B sales. Short transactional sales may need three or four."
  - q: "What are exit criteria?"
    a: "Exit criteria are the verifiable conditions a deal must meet before it leaves a stage, such as a confirmed budget holder or a proposal reviewed with the buyer. They make the stage mean the same thing for every rep."
  - q: "Should closed lost be a stage?"
    a: "Yes. Closed lost is an end state with a required reason. Recording it keeps win rate calculations correct and shows at which stage and for what reason deals are lost."
---

The stages of sales pipeline design determine whether a forecast can be trusted. If each rep interprets a stage differently, the pipeline report adds up numbers that do not mean the same thing. This article describes the usual stages of sales pipeline setups, how to write entry and exit criteria, how stages differ by business type, and how to make the CRM hold the definitions.

## What a stage is

A stage is a checkpoint in the buyer's decision. A deal is in a stage because certain things are known and agreed, and it leaves when the next set of things is known and agreed.

This definition has a practical consequence. A stage named Demo Done describes what the seller did. It says nothing about whether the buyer moved closer to a decision. A stage named Solution Validated, with the condition that the buyer confirmed the product meets the stated requirements, describes progress.

The overall concept and its uses are explained in the article on the [sales pipeline](/blog/sales-pipeline). This article deals only with the stages.

## A typical set of stages

The sequence below fits many B2B sales processes. The names are less important than the conditions.

| Stage | Meaning | Exit criteria |
| --- | --- | --- |
| Lead | A person or company has shown interest or been identified as a target | Contact made and a first conversation scheduled |
| Qualified | The company fits and has a problem the product addresses | Need confirmed, the contact's role known, a reason to act now identified |
| Discovery | Requirements and the decision process are being understood | Requirements documented, decision makers and steps to purchase identified, budget range discussed |
| Proposal | A specific offer has been presented | Proposal reviewed with the buyer in a conversation, feedback received |
| Negotiation | Terms, price and contract are being finalized | Final terms agreed, contract issued for signature |
| Closed won | The contract is signed | Handoff to delivery or onboarding completed |
| Closed lost | The deal ended without a sale | Loss reason and the stage at loss recorded |

A deal that is not ready to buy and is not lost needs somewhere to go. Many teams add a nurture or on-hold status outside the active stages, with a date to revisit, so that those deals do not sit in the forecast.

## Writing entry and exit criteria

Good criteria share three properties.

- **Verifiable.** Someone else can check them. A scheduled meeting, a named decision maker and a document sent are verifiable. Interest is not.
- **Based on the buyer.** They record what the buyer said, did or agreed.
- **Few.** Two to four conditions per stage. A long checklist is ignored.

For each stage, write down:

1. The condition for a deal to enter.
2. The information that must be captured while it is there, as required fields.
3. The condition for it to leave.
4. The usual next action.

The team that sells should write these definitions together, using recent won and lost deals as test cases. If a real won deal cannot be mapped onto the stages, the stages are wrong.

## Stage probabilities

Many CRMs assign a probability to each stage for weighted forecasting. The figure should come from the company's own history: of the deals that reached a stage, the share that eventually closed as won. Default probabilities supplied with a product are placeholders. Using them without checking produces a forecast based on someone else's assumptions. A company without enough closed deals to calculate rates should treat any weighted figure as rough and rely more on deal-by-deal review.

## How the stages change by business type

**Transactional sales with short cycles.** A company selling a standard service with a quick decision may need only inquiry, quote sent, and won or lost. Adding more stages creates data entry without insight.

**Complex B2B sales.** Longer cycles with several stakeholders often need a stage for technical validation or a pilot, and one for procurement and legal review, because deals routinely wait there.

**Subscription software.** A trial or evaluation stage is common, with exit criteria tied to usage during the trial.

**Project-based services.** A scoping stage precedes the proposal, since the price depends on a defined scope. Some firms add a verbal agreement stage, because the period between a verbal yes and a signed contract can be long.

**Sales through bids.** Companies that respond to tenders work with stages such as opportunity identified, bid decision, bid submitted, shortlisted and awarded, with fixed external deadlines.

A company that sells in two of these ways needs two pipelines. Forcing both into one set of stages makes the reports for each misleading. The steps to set one up from the beginning are in [build a sales pipeline](/blog/build-a-sales-pipeline).

## Common mistakes

- **Stages named after seller activities.** Call made, demo done, proposal sent. They measure effort.
- **Too many stages.** Reps cannot distinguish them and pick one arbitrarily.
- **No exit criteria.** The stage reflects the rep's optimism.
- **Skipping stages freely.** A deal jumps from qualified to negotiation and the discovery data is never captured.
- **No handling of stalled deals.** Deals stay in a late stage for months and distort the forecast.
- **Mixing lead status with deal stage.** Whether a lead has been contacted is a different question from where a deal stands.
- **Never revising.** The stages were set when the company sold a different product to a different buyer.

Reviewing the stages once or twice a year against actual conversion and time in stage is a reasonable practice. The other habits that keep a pipeline accurate are covered in [sales pipeline best practices](/blog/sales-pipeline-best-practices).

## Putting the stages into the CRM

Definitions written in a document are forgotten. The CRM should carry the stages of sales pipeline work and their criteria.

- Required fields per stage, so a deal cannot advance without the information.
- Help text on each stage with its exit criteria.
- Stage history with dates, to calculate conversion and time in stage.
- Alerts when a deal exceeds the usual time in a stage.
- A required loss reason from a fixed list.
- Separate pipelines where the sales process differs.

Packaged CRMs support most of this through configuration, and for a standard process that is all a team needs. The need for something else appears when moving between stages depends on logic the product cannot express. Examples are an approval for discounts above a threshold that varies by product line, a credit check before a proposal can be issued, or a stage that completes only when another system confirms a site survey or a technical review.

In those cases a [custom CRM](/services/crm) can enforce the rules exactly as the company defines them and connect each stage to the systems involved. Kadmoon builds from a proven base, roughly half already built, with advanced AI doing the heavy lifting and senior engineers reviewing every step. The scope is fixed, with delivery in up to two months. Each system has an implementation fee and then a monthly subscription, hosted by Kadmoon, as explained on the [pricing](/pricing) page. The client owns its data. The reasoning for and against building is in [custom CRM development](/blog/custom-crm-development).

If your stages mean different things to different reps, [book a 30-minute call](/contact). We will go through the sales process with you and say whether reconfiguring the current CRM solves it or whether the rules call for a build.
