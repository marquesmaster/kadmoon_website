---
title: "Days payable outstanding (DPO): how long you take to pay, and what it costs"
description: "DPO measures how long you take to pay suppliers, and it is a lever on cash that cuts both ways. How it is calculated, why too high is as risky as too low, and how a governed Power BI model tracks it with DSO and DIO."
category: "Power BI"
primaryKeyword: "days payable outstanding"
date: "2026-12-06"
tags: ["days payable outstanding", "DPO", "working capital", "cash conversion cycle", "Power BI"]
takeaways:
  - "Days payable outstanding is how many days, on average, you take to pay suppliers: accounts payable over cost of goods sold, times the days in the period."
  - "A higher DPO holds cash in the business longer, because suppliers are effectively financing your operations, which improves the cash conversion cycle."
  - "Too high is a real risk, not a free win: it can strain supplier relationships, forfeit early-payment discounts, and signal cash trouble."
  - "DPO is the payables leg of the cash conversion cycle, alongside DSO and DIO, and a governed Power BI model tracks all three from the same data."
faqs:
  - q: "How is days payable outstanding calculated?"
    a: "DPO is accounts payable divided by cost of goods sold, times the number of days in the period. If payables average $600,000 and annual COGS is $4M, DPO is 600,000 divided by 4,000,000 times 365, about 55 days. It measures how long, on average, the business takes to pay its suppliers. Some calculations use purchases rather than COGS in the denominator, which is more precise when inventory levels are changing a lot, but COGS is the common and consistent choice. Like the other cash-cycle metrics, it can be computed for the whole business or for any supplier group or entity."
  - q: "Is a higher DPO good or bad?"
    a: "It cuts both ways, which is why it should not be maximized blindly. A higher DPO means you hold onto cash longer, because suppliers are financing your operations in the gap between receiving goods and paying for them. That improves cash flow and shortens the cash conversion cycle. But pushed too far it damages supplier relationships, can cost you early-payment discounts that are worth more than the financing benefit, and to suppliers a stretching DPO can read as a sign of cash trouble. The goal is to use payment terms deliberately, not to pay as late as possible regardless of the cost."
  - q: "How does DPO fit with DSO and DIO?"
    a: "They are the three legs of the cash conversion cycle. Days inventory outstanding (DIO) is how long stock sits before selling. Days sales outstanding (DSO) is how long customers take to pay you. Days payable outstanding (DPO) is how long you take to pay suppliers. The cash conversion cycle is DIO plus DSO minus DPO: the days your cash is tied up after accounting for the financing your suppliers provide. DPO is the one lever that shortens the cycle by extending, rather than speeding up, so it is read together with the other two rather than on its own."
  - q: "How does Power BI help track DPO?"
    a: "By trending it over time and breaking it down to where it is driven, alongside the other cash-cycle metrics. In a governed model, DPO, DSO, and DIO are defined once from the same data, so the cash conversion cycle is consistent and you can drill from the headline into the payables by supplier that move DPO. That turns payment-terms management into something concrete: which suppliers you are paying fast, where terms could be renegotiated, and what each change does to the cash cycle, rather than a single ratio computed once a quarter."
---

Days payable outstanding is the one cash-cycle metric where slower is, up to a point, better, and that makes it easy to misuse. DPO measures how long you take to pay suppliers. Stretch it and you hold cash longer; stretch it too far and you pay for it in other ways. It is the payables side of working capital, and read on its own it misleads, which is why it belongs next to the other two cash-cycle days.

## What it measures

DPO is accounts payable divided by [cost of goods sold](/blog/cost-of-goods-sold-cogs-in-power-bi), times the days in the period. A DPO of 55 days means you take about eight weeks to pay suppliers on average. In the gap between receiving goods and paying for them, suppliers are financing your operations, which is why a longer DPO keeps cash in the business.

## Higher is not simply better

Because DPO improves cash flow, the temptation is to maximize it. That is a mistake. Pushed too far it strains supplier relationships, forfeits early-payment discounts that often beat the financing benefit, and signals cash trouble to the people you depend on. Payment terms are a tool to use deliberately, not a race to pay as late as possible.

## The payables leg of the cash cycle

DPO is one of three legs of the [cash conversion cycle](/blog/cash-conversion-cycle-in-power-bi), with [days sales outstanding](/blog/dso-days-sales-outstanding-in-power-bi) and [days inventory outstanding](/blog/days-inventory-outstanding-in-power-bi). The cycle is DIO plus DSO minus DPO: the days your cash is tied up after the financing suppliers provide. DPO is the leg that shortens the cycle by extending rather than speeding up, so it is always read with the other two.

## Tracking it in a governed model

In a governed Power BI model, DPO, DSO, and DIO are defined once from the same data, so the cash conversion cycle is consistent and you can drill from DPO into the payables by supplier behind it. Payment-terms management becomes concrete: which suppliers you pay fast, where terms could be renegotiated, and what each change does to [working capital](/blog/working-capital-in-power-bi) and the cash cycle.

This is part of the cash and working capital reporting we build in [Power BI for finance](/power-bi-for-finance). A short [Power BI assessment](/pricing/power-bi-assessment) builds a first governed model on your own data in about two weeks.
