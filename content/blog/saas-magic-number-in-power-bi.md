---
title: "The SaaS magic number: how efficiently your sales spend turns into revenue"
description: "The magic number measures how much new recurring revenue each dollar of sales and marketing produces. How it is calculated, what the thresholds mean, and how a governed Power BI model tracks it alongside CAC and payback."
category: "Power BI"
primaryKeyword: "saas magic number"
date: "2026-12-06"
tags: ["saas magic number", "sales efficiency", "SaaS metrics", "CAC", "Power BI"]
takeaways:
  - "The magic number measures sales-and-marketing efficiency: how much new annualized recurring revenue each dollar of sales and marketing generates."
  - "Roughly, above 0.75 suggests you can invest more in growth; below about 0.5 suggests the go-to-market engine needs fixing before spending more."
  - "It is a lagging, blunt measure, so it is read with CAC, CAC payback, and retention, not on its own."
  - "A governed Power BI model computes it from the same sales spend and ARR data as the rest of the metrics, so the inputs agree."
faqs:
  - q: "How is the SaaS magic number calculated?"
    a: "The common version takes the increase in recurring revenue from one quarter to the next, annualizes it by multiplying by four, and divides by the previous quarter's sales and marketing spend. So if ARR grew by $500K in a quarter (which annualizes the quarterly MRR gain) and the prior quarter's sales and marketing spend was $1M, the magic number is roughly 0.5. It is measuring how much new annual recurring revenue each dollar of go-to-market spend produced, with a lag, since this quarter's revenue reflects last quarter's spend. There are variants in exactly how the revenue delta and the spend period are defined, so, as always, the definition should be stated."
  - q: "What do the magic number thresholds mean?"
    a: "As a rule of thumb: above about 0.75 means your sales and marketing are efficient enough that investing more should produce profitable growth, so it is a signal to spend more. Between roughly 0.5 and 0.75 is acceptable but worth watching. Below about 0.5 means each dollar of go-to-market spend is producing too little new recurring revenue, and the usual advice is to fix the efficiency, through targeting, conversion, pricing, or retention, before pouring in more spend. These bands are guidelines, not hard lines, and they matter more as a trend than as a single reading, because one quarter can be noisy."
  - q: "What are the limitations of the magic number?"
    a: "It is blunt and lagging. It attributes a whole quarter's revenue gain to the prior quarter's spend, which ignores longer sales cycles and the contribution of retention and expansion that is not really new sales efficiency. It also says nothing about profitability or the cost to serve. For those reasons it is best used as one of several go-to-market efficiency reads, alongside customer acquisition cost, CAC payback period, and net revenue retention, rather than as a standalone verdict. Used that way it is a quick, useful check on whether the growth engine is earning the right to more fuel."
  - q: "How does Power BI help track the magic number?"
    a: "By computing it from the same recurring revenue and sales-and-marketing data as the rest of your metrics, so the inputs are consistent and the lag is handled correctly. The magic number depends on lining up a revenue delta with the right prior-period spend, which is fiddly to do by hand and easy to do differently each quarter. A governed Power BI model defines the calculation once, computes it automatically, and shows it next to CAC, CAC payback, and retention, so the go-to-market efficiency picture is coherent rather than assembled from separate spreadsheets that disagree."
---

The SaaS magic number is a quick read on whether your growth engine deserves more fuel. It measures how much new annualized recurring revenue each dollar of sales and marketing spend produces. A strong number says investing more should pay off; a weak one says fix the engine first. It is blunt and lagging, so it belongs in a set with the other go-to-market metrics, but as a fast efficiency check it earns its place.

## What it measures

Take the quarter-over-quarter increase in recurring revenue, annualize it, and divide by the prior quarter's sales and marketing spend. A $500K annualized ARR gain on $1M of prior-quarter spend is a magic number of about 0.5. It captures go-to-market efficiency with a lag, since this quarter's revenue reflects last quarter's spend. Definitions vary, so state yours.

## What the bands mean

Above roughly 0.75: efficient enough to invest more in growth. Between 0.5 and 0.75: acceptable, watch it. Below about 0.5: each dollar is producing too little new recurring revenue, so fix efficiency, targeting, conversion, pricing, [retention](/blog/net-revenue-retention-in-power-bi), before spending more. These are guidelines, and the trend matters more than one noisy quarter.

## Its limits

It attributes a quarter's revenue gain to the prior quarter's spend, ignoring longer sales cycles and the retention and expansion that are not really new-sales efficiency. It says nothing about profitability. So it is read with [customer acquisition cost](/blog/customer-acquisition-cost-cac-in-power-bi) and CAC payback, not alone.

## Tracking it in a governed model

The magic number depends on lining up a revenue delta with the right prior-period spend, fiddly by hand and easy to do inconsistently. A governed Power BI model defines it once, computes it automatically, and shows it next to CAC, payback, and retention, so the efficiency picture is coherent, read from the same model as the rest of the [SaaS metrics](/blog/saas-metrics-dashboard-in-power-bi).

This is part of what we build for [SaaS and subscription businesses](/blog/power-bi-for-saas-and-subscription-businesses) in [Power BI for finance](/power-bi-for-finance). A short [Power BI assessment](/pricing/power-bi-assessment) builds a first governed model on your own data in about two weeks.
