---
title: "Analytics for CRM: the questions worth asking and the data needed"
description: "A guide to analytics for CRM data: conversion, cycle time, win and loss, source and retention analysis, the data each one requires, and where to run it."
category: "CRM"
primaryKeyword: "analytics for crm"
tags: ["analytics for crm", "crm analytics", "sales analytics", "crm reporting", "custom crm"]
takeaways:
  - "CRM analytics answers why results changed and what is likely to happen, which goes beyond the current-state view that a dashboard provides."
  - "Most useful analyses depend on history: when each deal changed stage, when each lead was first contacted and why each deal was lost. Systems that keep only the current value cannot support them."
  - "Analysis is worth the effort only when it is tied to a decision, such as where to spend on lead generation, which deals to stop pursuing or which customers to contact before renewal."
faqs:
  - q: "What is CRM analytics?"
    a: "It is the examination of CRM data to explain sales, marketing and service results and to estimate future ones. Typical work includes conversion analysis, sales cycle analysis, win and loss analysis, source performance, forecasting and customer retention analysis."
  - q: "What is the difference between CRM reporting and CRM analytics?"
    a: "Reporting shows what happened, such as deals closed last month. Analytics asks why and what next, for example which lead sources produce deals that close fastest, or which open deals resemble those that were lost in the past."
  - q: "How much data is needed for predictive analysis?"
    a: "Enough closed outcomes, both won and lost, with consistent fields, for patterns to be distinguishable from chance. A company with a small number of large deals per year will get more from structured deal reviews than from a statistical model."
  - q: "Do we need a data warehouse for CRM analytics?"
    a: "Not for analysis within CRM data alone, which the CRM's own reports often handle. A warehouse or a combined data model becomes necessary when CRM data has to be joined with orders, invoices, product usage or support records."
  - q: "What are some CRM KPIs?"
    a: "Common CRM KPIs are lead conversion rate, win rate, average deal size, sales cycle length, pipeline value by stage, customer acquisition cost, retention or churn rate, and customer lifetime value. Service teams add first response time and resolution time. Each one needs a written definition so that everyone calculates it the same way."
---

Analytics for CRM is the practice of using the data in the CRM to explain results and inform decisions about sales, marketing and customers. A dashboard shows the current position. Analytics for CRM data goes further and asks what caused a change and what is likely to follow. This article describes the analyses that produce useful answers, the data each one needs, where the work can be done, and the errors that lead to wrong conclusions.

## Three levels of question

**What happened.** Deals won, leads received, cases closed, by period, person and segment. This is reporting, and most CRM products do it well.

**Why it happened.** Comparing groups and periods to find the cause. Win rate fell: was it across all sources or only one, at all deal sizes or only large ones, at one stage or throughout.

**What will happen.** Estimating outcomes from patterns in the past: a forecast, a likelihood that a deal closes, a customer at risk of leaving.

Each level depends on the one before it. A company that cannot reliably state what happened last quarter is not ready to predict the next one.

## Analyses that repay the effort

**Stage conversion.** Of the deals that entered each stage, the share that advanced to the next. This locates the point where deals are lost. A large drop after the proposal stage suggests pricing or scope problems. A large drop after discovery suggests weak qualification.

**Cycle time.** The time deals spend in each stage and in total, for won and lost deals separately. Lost deals that lingered far longer than won ones indicate that the team holds on to dead opportunities. A deal that has been in a stage well beyond the normal time for won deals deserves review.

**Win and loss.** Win rate by deal size, industry, competitor, product and salesperson, together with recorded loss reasons. The aim is to identify the kinds of deals the company wins and those it should decline early.

**Source performance.** Following leads from each source through to revenue, and comparing sources on conversion, deal size and cycle length as well as on volume. A source with many leads and few deals costs sales time.

**Cohort analysis.** Grouping deals or customers by the period in which they started and following each group over time. This avoids a common distortion: comparing this month's wins with this month's new deals, when the wins came from deals created months earlier.

**Retention and expansion.** For businesses with repeat or recurring revenue: renewal rates by segment, time between purchases, and the signs that precede a customer leaving, such as falling order frequency or a rise in support cases.

## What the data must contain

| Analysis | Data required |
| --- | --- |
| Stage conversion and cycle time | A dated history of every stage change, in addition to the current stage |
| Win and loss | A loss reason from a fixed list, competitor, deal attributes filled consistently |
| Source performance | Original source stored at creation and never overwritten, leads linked to deals |
| Cohorts | Creation dates and close dates that reflect reality |
| Retention | Orders, renewals or contract data, often from outside the CRM |
| Forecast accuracy | Snapshots of the pipeline and forecast taken at regular intervals |

The first row is the one most often missing. Many CRM setups overwrite the stage and keep no record of when it changed, which makes conversion and cycle analysis impossible for past periods. History tracking should be turned on or built before it is needed, because it cannot be reconstructed afterward. Structural choices of this kind are discussed in [database for CRM](/blog/database-for-crm).

## Forecasting and prediction

A sales forecast can be built in several ways: summing the salespeople's own commitments, weighting each open deal by the historical win rate of its stage, or fitting a statistical model to past deals. The weighted method is a reasonable baseline and can be checked against actual results each period. Whichever method is used, the measure that matters is forecast accuracy over time, which is why snapshots are kept.

Predictive scoring of leads and deals uses the same history. It needs a sufficient number of past outcomes and consistent data. Where the company closes few deals a year, a model has little to learn from, and a disciplined review of each deal against written criteria is more reliable. The use of language models and scoring in this area is covered in [AI for CRM](/blog/ai-for-crm).

## Where the analysis runs

The first place to run analytics for CRM is the product's own reporting. Standard products provide funnel reports, win rate and source reports, and some include forecasting. Advanced reporting is often tied to higher license tiers.

The second is export to a spreadsheet. This is acceptable for a one-time investigation and becomes a problem when the same export is repeated every month by hand, with formulas that only one person understands.

The third is a combined data store, where CRM data is copied on a schedule and joined with orders, invoices, usage and support data. This is necessary for retention, profitability and lifetime value questions, since the CRM alone does not hold the figures.

The fourth is analysis built into a system designed for the company, where the history and the cross-system links exist in the data model from the start.

## Errors that lead to wrong conclusions

- **Mixing populations.** A blended win rate across new business and renewals describes neither. Segment before comparing.
- **Small samples.** A salesperson who won two of three deals does not have a reliably higher win rate than one who won five of ten. Show the counts beside the rates.
- **Correlation read as cause.** Deals with more meetings may close more often because interested buyers agree to more meetings, not because meetings cause the sale.
- **Analysis without a decision.** A finding that changes nothing was not worth producing. State the decision before starting the work.

## Putting it to use

Analysis earns its place when it has a routine. A practical rhythm is a monthly review of conversion, cycle time and source performance, a quarterly win and loss review with a sample of deals read in detail, and a forecast accuracy check at the end of each period. Each review should end with a specific change: a qualification rule, a reallocation of lead budget, a stage definition, or a list of accounts to contact. Process recommendations of this kind are collected in [sales pipeline best practices](/blog/sales-pipeline-best-practices). The day-to-day view that results from this work is described in [dashboard for CRM](/blog/dashboard-for-crm).

## When a custom system helps

For standard sales analysis, the reporting in a packaged CRM is adequate and a build would add little. The case for a custom system arises when the questions the business cares about cross systems, or when the CRM does not keep the history the analysis needs. Examples are profitability by customer or by salesperson, which needs cost and invoice data, and retention analysis based on delivery or usage records.

A [custom CRM](/services/crm) from Kadmoon keeps full change history, links sales records to the operational and financial data that matter to the company, and includes the reports as part of the application. We start from a proven base, roughly half already built, and tailor the rest. Advanced AI does the heavy lifting and senior engineers review every step, following our [process](/method). The scope is fixed, with delivery in up to two months. Each system has an implementation fee and then a monthly subscription, hosted by Kadmoon, as explained on the [pricing](/pricing) page, and the client owns its data.

To examine what your CRM data can and cannot answer today, [book a 30-minute call](/contact).
