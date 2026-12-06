---
title: "ARR (annual recurring revenue): what counts, what doesn't, and how to track it"
description: "ARR is the headline number for a subscription business, and it is easy to inflate by counting the wrong things. What belongs in ARR, how it differs from revenue and bookings, and how a governed Power BI model keeps it honest."
category: "Power BI"
primaryKeyword: "annual recurring revenue"
date: "2026-12-06"
tags: ["ARR", "annual recurring revenue", "SaaS metrics", "subscription", "Power BI"]
takeaways:
  - "ARR is the annualized value of your recurring subscription revenue at a point in time, not total revenue and not bookings."
  - "What you exclude matters: one-off fees, professional services, and usage overages that are not contracted recurring revenue do not belong in ARR."
  - "ARR is a snapshot that moves through new, expansion, contraction, and churn, and the movement tells you more than the level."
  - "A governed Power BI model builds ARR from the subscription data so the number is consistent and decomposable, instead of a figure assembled by hand each month."
faqs:
  - q: "What is ARR and what is included in it?"
    a: "Annual recurring revenue is the annualized value of the recurring portion of your subscriptions at a given moment. If you have 100 customers each paying $1,000 a month on ongoing subscriptions, your MRR is $100,000 and your ARR is $1.2M. What belongs in it is contracted, recurring subscription revenue. What does not belong: one-time setup or implementation fees, professional services, and usage or overage charges that are not part of a committed recurring contract. The common inflation is to let non-recurring revenue creep into ARR, which makes the business look more subscription-like and predictable than it is. ARR is meant to measure the durable, repeatable revenue base, so the exclusions are the whole point."
  - q: "How is ARR different from revenue and bookings?"
    a: "They measure three different things. Bookings is the total contracted value of deals signed, including one-time items, at the moment of signing. Recognized revenue is what accounting has earned in a period under revenue recognition rules. ARR is the annualized run-rate of recurring revenue at a point in time. A customer who signs a one-year deal is booked at the full contract value, contributes to ARR at its recurring annual rate, and is recognized as revenue month by month as the service is delivered. Confusing them is a common error: ARR is not a GAAP number and should not be reconciled directly to the income statement, which is why it belongs next to recognized revenue, not in place of it."
  - q: "What are the components of ARR movement?"
    a: "ARR changes through four movements, and tracking them is more useful than the headline. New ARR comes from new customers. Expansion ARR comes from existing customers upgrading or adding seats. Contraction ARR is existing customers downgrading. Churned ARR is customers leaving entirely. Net new ARR is new plus expansion minus contraction minus churn. A business can grow ARR while churn and contraction quietly rise underneath, so the bridge from last period's ARR to this period's, broken into these four, is what shows whether growth is healthy or masking a retention problem."
  - q: "How does Power BI help track ARR?"
    a: "By building ARR from the subscription data and decomposing its movement, consistently. ARR assembled by hand in a spreadsheet tends to drift, because the rules for what counts and how to annualize get applied differently each time. A governed Power BI model defines ARR once from the contract and subscription records, so the number is consistent, and it can produce the ARR bridge, new, expansion, contraction, churn, automatically each period. You can see ARR by segment, cohort, and product, and drill from a movement into the specific customers behind it, which turns ARR from a headline into something you can actually diagnose."
---

ARR is the number a subscription business leads with, and it is also one of the easiest to quietly inflate. Annual recurring revenue is the annualized value of your recurring subscription revenue at a point in time. The discipline is in what you leave out and in watching how it moves, not just how big it is. A governed model is what keeps ARR honest and diagnosable, rather than a figure reassembled by hand each month with slightly different rules.

## What ARR is, and is not

ARR is the annualized run-rate of contracted, recurring subscription revenue. $100,000 of MRR is $1.2M of ARR. What does not belong: one-time setup fees, professional services, and uncontracted usage overages. Letting those creep in makes the business look more predictable than it is, which defeats the purpose of the metric. ARR measures the durable, repeatable base.

## ARR is not revenue or bookings

Bookings is contracted deal value at signing. Recognized [revenue](/blog/revenue-vs-profit-in-power-bi) is what accounting earns over the period. ARR is a point-in-time run-rate. They do not reconcile directly, and ARR is not a GAAP figure, which is why it sits beside recognized revenue and [deferred revenue](/blog/deferred-revenue-in-power-bi), not in place of them.

## The movement matters more than the level

ARR changes through four movements: new, expansion, contraction, and churn. Net new ARR is new plus expansion minus contraction minus churn. A business can grow headline ARR while churn and contraction rise underneath, so the bridge from last period to this one, split four ways, is what shows whether the growth is healthy. This connects directly to [net revenue retention](/blog/net-revenue-retention-in-power-bi).

## Building it in a governed model

Hand-built ARR drifts because the rules get applied inconsistently. A governed Power BI model defines ARR once from the contract and subscription data, produces the ARR bridge automatically, and lets you see it by segment, cohort, and product, drilling from any movement to the customers behind it. It becomes diagnosable rather than just a headline, and it reads from the same model as the rest of the [SaaS metrics](/blog/saas-metrics-dashboard-in-power-bi).

This is part of what we build for [SaaS and subscription businesses](/blog/power-bi-for-saas-and-subscription-businesses) in [Power BI for finance](/power-bi-for-finance). A short [Power BI assessment](/pricing/power-bi-assessment) builds a first governed model on your own subscription data in about two weeks.
