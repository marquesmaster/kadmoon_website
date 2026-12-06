---
title: "Net revenue retention (NRR): whether your existing customers grow or shrink"
description: "NRR measures what happens to revenue from your existing customers over a year, before any new sales. Why it is the metric investors watch most, how it differs from gross retention, and how a governed Power BI model tracks it by cohort."
category: "Power BI"
primaryKeyword: "net revenue retention"
date: "2026-12-06"
tags: ["net revenue retention", "NRR", "churn", "SaaS metrics", "Power BI"]
takeaways:
  - "Net revenue retention is the percentage of recurring revenue you keep from existing customers over a period, including expansion and after churn and contraction."
  - "Above 100% means your existing base grows on its own even with no new customers, which is the strongest signal a subscription model can send."
  - "Gross retention strips out expansion and can never exceed 100%, so comparing the two shows how much expansion is masking churn."
  - "A governed Power BI model tracks NRR and gross retention by cohort, so you see whether retention is improving or a few expanding accounts are hiding a leaky base."
faqs:
  - q: "How is net revenue retention calculated?"
    a: "NRR takes the recurring revenue from a group of customers at the start of a period, then measures what that same group is worth at the end, including expansion, contraction, and churn, but excluding revenue from brand-new customers. The formula is starting revenue plus expansion minus contraction minus churn, divided by starting revenue. If a cohort started at $1M, expanded by $200K, contracted by $50K, and churned $100K, NRR is (1,000,000 + 200,000 - 50,000 - 100,000) / 1,000,000, or 105%. The key is that it only looks at the existing base, so it isolates whether your current customers are growing or shrinking in value, separate from new sales."
  - q: "What is a good NRR, and why does above 100% matter so much?"
    a: "Above 100% is the line that changes the economics. NRR over 100% means the revenue from your existing customers grows on its own, even if you acquired no new customers at all, because expansion outweighs churn and contraction. That compounding is what makes the best subscription businesses so valuable, and it is why investors treat NRR as one of the most important SaaS metrics. Benchmarks vary by segment, but strong B2B SaaS often targets 110% or more, while a figure below 100% means the base is leaking and new sales have to run just to stand still. The right target depends on your model, but crossing 100% is the structural milestone."
  - q: "What is the difference between net and gross retention?"
    a: "Gross revenue retention measures how much revenue you keep from the existing base after churn and contraction, but without counting expansion, so it can never exceed 100%. Net revenue retention includes expansion, so it can. Comparing the two is revealing: a high NRR with a much lower gross retention means expansion from some accounts is masking heavy churn in others, which is a fragile position because it depends on continued upsell. A high NRR with a high gross retention is far healthier, because the base is sticky before any expansion. Tracking both, not just NRR, is what keeps the metric honest."
  - q: "How does Power BI help track retention?"
    a: "By computing NRR and gross retention by cohort from the subscription data, so you see the trend and the composition rather than a single blended number. Retention is fundamentally a cohort problem: each group of customers that started in a given period has its own retention curve, and a blended company-wide figure hides which cohorts are strong and which are leaking. A governed Power BI model defines retention once, builds the cohorts automatically, and lets you drill from a retention figure into the expanding and churning accounts behind it, so you can tell whether retention is genuinely improving or a few big expansions are papering over a problem."
---

Net revenue retention is the metric that tells you whether your business would grow even if you stopped selling. It measures what happens to revenue from your existing customers over a period, expansion minus churn and contraction, before any new sales. That makes it the clearest read on the health of a subscription model, and the reason investors watch it more closely than almost any other number. Like the rest of the subscription metrics, it only means something when it is tracked by cohort and read alongside its gross counterpart.

## What NRR measures

NRR takes a group of customers' recurring revenue at the start of a period and measures what the same group is worth at the end, including expansion, contraction, and churn, excluding new customers. Start at $1M, add $200K expansion, subtract $50K contraction and $100K churn, and NRR is 105%. It isolates the existing base, separate from new sales.

## Why 100% is the line

Above 100%, the existing base grows on its own, expansion outweighs churn and contraction, so revenue compounds even with zero new customers. That is the structural milestone that makes the best subscription businesses so valuable. Below 100%, the base leaks and new sales run just to stand still. This is where [ARR](/blog/arr-annual-recurring-revenue-in-power-bi) and [MRR](/blog/mrr-monthly-recurring-revenue-in-power-bi) movement, expansion versus churn, comes together.

## Net versus gross retention

Gross retention excludes expansion and cannot exceed 100%; NRR includes it and can. A high NRR with a much lower gross retention means expansion from some accounts is masking churn in others, which is fragile. A high NRR with high gross retention is sticky before any upsell. Tracking both keeps the metric honest.

## Tracking it by cohort in a governed model

Retention is a cohort problem: each starting group has its own curve, and a blended figure hides which cohorts are strong and which leak. A governed Power BI model defines retention once, builds the cohorts automatically, and drills from a retention figure into the expanding and churning accounts behind it, so you can tell real improvement from a few big expansions papering over churn.

This is part of what we build for [SaaS and subscription businesses](/blog/power-bi-for-saas-and-subscription-businesses) in [Power BI for finance](/power-bi-for-finance), alongside the rest of the [SaaS metrics](/blog/saas-metrics-dashboard-in-power-bi). A short [Power BI assessment](/pricing/power-bi-assessment) builds a first governed model on your own data in about two weeks.
