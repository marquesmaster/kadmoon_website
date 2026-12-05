---
title: "Customer acquisition cost (CAC): what it really costs to win a customer"
description: "CAC tells you what you spend to acquire a customer, and it only means something next to what that customer is worth. How to calculate it honestly, the LTV to CAC ratio, and how a governed Power BI model ties marketing spend to finance."
category: "Power BI"
primaryKeyword: "customer acquisition cost"
date: "2026-12-05"
tags: ["customer acquisition cost", "CAC", "LTV", "SaaS metrics", "Power BI"]
takeaways:
  - "CAC is the fully loaded cost of winning a customer: sales and marketing spend divided by the customers acquired in the period."
  - "It only means something next to customer lifetime value; CAC on its own says nothing about whether acquisition is profitable."
  - "The honest version includes salaries, tools, and overhead, not just ad spend, and counts the period's spend against the period's new customers consistently."
  - "A governed Power BI model joins marketing spend to the finance numbers, so CAC and the LTV to CAC ratio are calculated once and agree across teams."
faqs:
  - q: "How is customer acquisition cost calculated?"
    a: "CAC is total sales and marketing spend for a period divided by the number of new customers acquired in that period. If you spent $200,000 on sales and marketing in a quarter and gained 100 customers, CAC is $2,000. The honest version includes the fully loaded cost: not just advertising, but the salaries of sales and marketing staff, the tools they use, agency fees, and related overhead. A common understatement counts only ad spend, which makes CAC look far lower than it is. Consistency matters too: the spend and the new customers should cover the same period, and you should be clear about any lag between spend and the customers it produced."
  - q: "What is the LTV to CAC ratio and why does it matter?"
    a: "Lifetime value (LTV) is the total profit you expect from a customer over the relationship; CAC is what you paid to acquire them. The LTV to CAC ratio compares the two, and it is the number that says whether acquisition is actually worth it. A ratio around 3 to 1 is often cited as healthy for subscription businesses, meaning a customer returns about three times their acquisition cost, though the right level depends on margins and payback period. CAC on its own is meaningless for this: a high CAC can be fine if customers are very valuable, and a low CAC can be bad if they churn quickly. The ratio, not either number alone, is what tells you whether to spend more or less on acquisition."
  - q: "What is CAC payback period?"
    a: "CAC payback is how long it takes for a customer to generate enough margin to cover what you spent acquiring them. If CAC is $2,000 and a customer contributes $400 of gross margin a month, payback is about five months. It matters because it connects acquisition to cash: even a healthy LTV to CAC ratio can strain a business if payback is long, because the cash goes out to acquire customers well before it comes back. Watching payback alongside the ratio keeps the growth plan tied to cash reality, not just to long-run profitability."
  - q: "How does Power BI help track CAC?"
    a: "By joining marketing and sales spend to the finance and customer data in one model, so CAC, LTV, and their ratio are calculated once and agree across teams. CAC often lives in a marketing spreadsheet while revenue and margin live in finance, and the two define things differently, so the numbers disagree. A governed Power BI model brings spend, new customers, revenue, and margin onto one foundation, defines CAC and the LTV to CAC ratio as measures, and trends them by channel and segment. That lets you see which acquisition channels are actually profitable, with the finance numbers and the marketing numbers finally agreeing."
---

Customer acquisition cost is a marketing number that only becomes meaningful when it meets the finance numbers, which is exactly where it usually falls apart. CAC tells you what you spend to win a customer. On its own that says nothing about whether the spending is worth it, because a high CAC can be fine for a valuable customer and a low CAC can be terrible for one who churns in a month. The useful version of CAC is honest about what it includes and is read next to what a customer is worth.

## What CAC is, honestly

CAC is sales and marketing spend divided by new customers acquired in the period. The honest version is fully loaded: not just ad spend, but the salaries, tools, agencies, and overhead behind acquisition. Counting only advertising is the common way CAC gets understated and acquisition looks cheaper than it is. The spend and the new customers should cover the same period, with any lag made explicit.

## CAC means nothing without value

Lifetime value is the profit you expect from a customer over the relationship. The LTV to CAC ratio is what actually says whether acquisition pays: a ratio near 3 to 1 is a common health marker for subscription businesses, though it depends on margins and payback. CAC alone cannot tell you to spend more or less; the ratio can.

## Payback ties it to cash

CAC payback is how long a customer takes to generate enough margin to cover their acquisition cost. Even a healthy ratio can strain cash if payback is long, because the money goes out well before it returns. Payback keeps the growth plan tied to [cash](/blog/working-capital-in-power-bi), not just to eventual profit.

## Joining marketing to finance in a governed model

CAC usually lives in a marketing spreadsheet while revenue and [margin](/blog/gross-margin-analysis-in-power-bi) live in finance, defined differently, so the numbers disagree. A governed Power BI model brings spend, new customers, revenue, and margin onto one foundation, defines CAC and the LTV to CAC ratio once, and trends them by channel and segment. You see which channels are actually profitable, with marketing and finance finally agreeing on the numbers.

This is part of what we build in [Power BI for finance](/power-bi-for-finance). A short [Power BI assessment](/pricing/power-bi-assessment) builds a first governed model on your own data in about two weeks.
