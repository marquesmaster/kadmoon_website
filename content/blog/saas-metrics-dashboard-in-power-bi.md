---
title: "The SaaS metrics dashboard: one governed model for ARR, retention, and efficiency"
description: "SaaS metrics only tell the truth when they agree with each other and with finance. How a governed Power BI model brings ARR, MRR, retention, churn, CAC, and the Rule of 40 onto one foundation, so the board sees one coherent picture."
category: "Power BI"
primaryKeyword: "saas metrics"
date: "2026-12-06"
tags: ["saas metrics", "saas dashboard", "ARR", "retention", "Power BI"]
takeaways:
  - "SaaS metrics are interdependent: ARR, MRR, retention, churn, CAC, and the Rule of 40 only make sense read together, from the same data."
  - "The common failure is each metric living in its own spreadsheet, so the board deck, the investor update, and the finance model disagree."
  - "A governed Power BI model defines each metric once and builds them from the subscription and finance data, so they reconcile and drill down."
  - "The payoff is a single source of truth for the SaaS numbers, current, consistent, and decomposable, instead of a monthly assembly job."
faqs:
  - q: "What metrics belong on a SaaS dashboard?"
    a: "The core set covers growth, retention, and efficiency. Growth: ARR and MRR, with the movement bridge (new, expansion, contraction, churn). Retention: net revenue retention and gross retention, by cohort, plus churn rate. Efficiency: customer acquisition cost, CAC payback period, the magic number, and the LTV to CAC ratio. Balance: the Rule of 40. Underneath those sit the finance fundamentals, recurring revenue reconciled to recognized revenue, deferred revenue, gross margin, and cash runway. A good SaaS dashboard does not show all of these at once to everyone; it layers them, a headline view for the board and drill-downs for the team, but they all come from one model so they agree."
  - q: "Why do SaaS metrics so often disagree between reports?"
    a: "Because they are usually calculated in separate places with separate definitions. ARR lives in one spreadsheet, retention in another, CAC in a marketing file, and recognized revenue in the finance system, and each defines its terms slightly differently, what counts as recurring, how churn is timed, which spend goes into CAC. So the board deck says one ARR, the investor update says another, and finance cannot reconcile either to the income statement. The metrics are interdependent, ARR movement is retention is churn, so when they are built separately they cannot agree, and the disagreement erodes trust in all of them."
  - q: "How does a governed model fix that?"
    a: "By defining every metric once, on one foundation, from the subscription and finance data. In a governed Power BI model, recurring revenue, the movement bridge, retention, churn, CAC, and the Rule of 40 are all measures built from the same records, so ARR reconciles to MRR, retention reconciles to the ARR bridge, and recurring revenue reconciles to recognized revenue in the accounts. Each number drills down to the customers and transactions behind it. The board sees one coherent picture, the team can investigate any figure, and finance can tie the SaaS metrics back to the financial statements, which is what makes the numbers trustworthy."
  - q: "How do we start building a SaaS metrics dashboard?"
    a: "Start by agreeing the definitions and connecting the data, which is most of the work. The inputs are your subscription or billing system, the accounting system, and your sales-and-marketing spend. A short assessment connects those, defines the core metrics once in a governed model, and produces a first working dashboard, ARR and its bridge, retention by cohort, and the efficiency metrics, on your own data in about two weeks. From there the build layers on the board view and the drill-downs. The sequence matters: get the definitions and the governed model right first, and the dashboards on top are straightforward and, more importantly, consistent."
---

SaaS metrics are unusually interdependent: ARR movement is retention is churn, and efficiency only means something next to growth. That is exactly why they so often disagree, each one built in its own spreadsheet with its own definitions, so the board deck, the investor update, and the finance model never quite reconcile. A SaaS dashboard worth trusting is not a prettier version of those spreadsheets; it is one governed model where every metric is defined once and ties back to the others and to finance.

## The core set

Growth: [ARR](/blog/arr-annual-recurring-revenue-in-power-bi) and [MRR](/blog/mrr-monthly-recurring-revenue-in-power-bi) with the movement bridge. Retention: [net revenue retention](/blog/net-revenue-retention-in-power-bi), gross retention, and churn, by cohort. Efficiency: [CAC](/blog/customer-acquisition-cost-cac-in-power-bi), CAC payback, the [magic number](/blog/saas-magic-number-in-power-bi), and LTV to CAC. Balance: the [Rule of 40](/blog/rule-of-40-in-power-bi). Underneath, the finance fundamentals: recurring revenue reconciled to recognized revenue, [deferred revenue](/blog/deferred-revenue-in-power-bi), margin, and [runway](/blog/burn-rate-and-runway-in-power-bi).

## Why they disagree

Built separately, they cannot agree. ARR in one file, retention in another, CAC in marketing's, recognized revenue in finance, each with slightly different rules. The metrics are interdependent, so separate builds guarantee the board deck and the investor update show different numbers, and the disagreement erodes trust in all of them.

## One model fixes it

A governed Power BI model defines every metric once from the same subscription and finance data, so ARR reconciles to MRR, retention reconciles to the ARR bridge, and recurring revenue reconciles to recognized revenue in the accounts. Each number drills to the customers and transactions behind it. The board sees one coherent picture and finance can tie the SaaS metrics back to the financial statements.

## Where to start

Agree the definitions and connect the data, that is most of the work. A short [Power BI assessment](/pricing/power-bi-assessment) connects your billing system, accounting, and sales spend, defines the core metrics once, and ships a first working dashboard on your own data in about two weeks. This is what we build for [SaaS and subscription businesses](/blog/power-bi-for-saas-and-subscription-businesses) in [Power BI for finance](/power-bi-for-finance).
