---
title: "MRR (monthly recurring revenue): the pulse of a subscription business"
description: "MRR is the monthly view of recurring revenue, and its movement is the clearest early signal of momentum or trouble. How to calculate it, the MRR movement bridge, and how a governed Power BI model keeps it current."
category: "Power BI"
primaryKeyword: "monthly recurring revenue"
date: "2026-12-06"
tags: ["MRR", "monthly recurring revenue", "SaaS metrics", "subscription", "Power BI"]
takeaways:
  - "MRR is the normalized monthly value of your recurring subscriptions: the monthly counterpart of ARR and the shorter-term pulse of the business."
  - "Annual and multi-year contracts are normalized to a monthly figure, so MRR is comparable across billing terms."
  - "The MRR movement bridge, new, expansion, contraction, reactivation, and churn, is where the real signal lives."
  - "A governed Power BI model computes MRR and its movements from the subscription data, current and consistent, instead of a monthly spreadsheet rebuild."
faqs:
  - q: "How is MRR calculated?"
    a: "MRR is the sum of the normalized monthly value of all active recurring subscriptions. For monthly plans that is just the monthly price; for annual or multi-year contracts you divide the contracted recurring value by the number of months to get the monthly figure, so a $12,000 annual subscription contributes $1,000 of MRR. Normalizing this way makes MRR comparable across customers on different billing terms. As with ARR, only contracted recurring revenue counts: one-time fees, professional services, and uncommitted usage are excluded. MRR and ARR are the same measure at two cadences, ARR is MRR times twelve, so most businesses track one as primary and derive the other."
  - q: "What is the MRR movement bridge?"
    a: "It is the breakdown of how MRR changed from one month to the next, and it is the most useful view of the metric. The movements are: new MRR from new customers, expansion MRR from existing customers upgrading or adding seats, reactivation MRR from previously churned customers returning, contraction MRR from downgrades, and churned MRR from cancellations. Net new MRR is the sum of the positives minus the negatives. The bridge matters because a flat or growing MRR total can hide a business that is adding new customers fast while losing almost as much to churn and contraction, which is a very different situation from steady growth with low churn."
  - q: "Should we track MRR or ARR?"
    a: "Both, but which is primary depends on your business. MRR is the more sensitive, shorter-term pulse, useful for businesses with monthly plans, faster sales cycles, or a need to spot changes quickly. ARR is the cleaner headline for businesses dominated by annual contracts and for board and investor communication. Since ARR is just MRR times twelve, you do not have to choose one or the other at the data level; a governed model holds the underlying subscription data once and presents either cadence. The point is consistency: the monthly pulse and the annual headline should come from the same definitions, not two separate calculations that drift apart."
  - q: "How does Power BI help track MRR?"
    a: "By computing MRR and its movement bridge from the subscription records automatically, so the number is current and consistent. MRR is a scheduling and normalization problem, annualized contracts normalized to monthly, movements classified correctly, and doing that by hand each month is slow and error-prone. A governed Power BI model defines the normalization and the movement logic once, produces the bridge every month on current data, and lets you drill from any movement into the customers behind it, by segment, plan, and cohort. That turns MRR from a lagging spreadsheet figure into a live pulse the team can act on."
---

MRR is the heartbeat of a subscription business, the monthly view of recurring revenue that moves fast enough to show momentum or trouble before the annual numbers do. It is the same underlying measure as ARR at a monthly cadence, and like ARR its value is less in the headline than in how it moves. Keeping it current and correctly decomposed is where a governed model earns its place.

## What MRR is

MRR is the normalized monthly value of all active recurring subscriptions. Monthly plans contribute their monthly price; annual contracts are divided to a monthly figure, so a $12,000 annual plan is $1,000 of MRR. Normalizing makes customers on different terms comparable. Only contracted recurring revenue counts, the same exclusions as [ARR](/blog/arr-annual-recurring-revenue-in-power-bi): no one-time fees, services, or uncommitted usage.

## The movement bridge is the signal

MRR changes through new, expansion, reactivation, contraction, and churn. Net new MRR is the positives minus the negatives. The bridge matters because a growing MRR total can hide a business adding customers fast while losing nearly as much to churn and contraction, which is a different story from steady low-churn growth. This ties directly to [net revenue retention](/blog/net-revenue-retention-in-power-bi).

## MRR or ARR as primary

MRR is the sensitive short-term pulse; ARR is the cleaner board and investor headline. Since ARR is MRR times twelve, the choice is presentation, not data: a governed model holds the subscription data once and presents either cadence from the same definitions, so the monthly pulse and the annual headline never drift apart.

## Keeping it live in a governed model

MRR is a normalization and classification problem, and doing it by hand each month is slow and error-prone. A governed Power BI model defines the normalization and movement logic once, produces the bridge every month on current data, and drills from any movement into the customers behind it, by segment, plan, and cohort. It becomes a live pulse rather than a lagging spreadsheet, read from the same model as the rest of the [SaaS metrics](/blog/saas-metrics-dashboard-in-power-bi).

This is part of what we build for [SaaS and subscription businesses](/blog/power-bi-for-saas-and-subscription-businesses) in [Power BI for finance](/power-bi-for-finance). A short [Power BI assessment](/pricing/power-bi-assessment) builds a first governed model on your own subscription data in about two weeks.
