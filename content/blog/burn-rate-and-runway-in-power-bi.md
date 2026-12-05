---
title: "Burn rate and runway: how long the cash lasts"
description: "Burn rate is how fast a business spends cash; runway is how many months that leaves. How to calculate both honestly, why gross and net burn differ, and how a governed Power BI model keeps them current."
category: "Power BI"
primaryKeyword: "burn rate"
date: "2026-12-05"
tags: ["burn rate", "runway", "cash flow", "SaaS metrics", "Power BI"]
takeaways:
  - "Burn rate is how much cash a business spends per month beyond what it brings in; runway is the cash balance divided by the burn, in months."
  - "Gross burn is total monthly cash spend; net burn is spend minus revenue, and the two tell different stories about the same business."
  - "Runway is the number that forces decisions, because it puts a clock on the business: months of cash left at the current burn."
  - "A governed Power BI model keeps burn and runway current and lets you flex revenue and cost scenarios to see runway extend or shrink."
faqs:
  - q: "What is the difference between gross burn and net burn?"
    a: "Gross burn is the total cash a business spends each month, all operating costs, regardless of revenue. Net burn is that spend minus the cash revenue coming in, so it is the net amount by which the cash balance falls each month. The distinction matters because a business can have a high gross burn but a modest net burn if revenue covers most of the spend, or a high net burn if revenue is thin. For runway, net burn is usually the relevant figure, because it is what actually drains the bank. Watching both tells you how much of the spend is self-funded by revenue and how much is coming out of the cash reserve."
  - q: "How do you calculate runway?"
    a: "Runway is the current cash balance divided by the monthly net burn, expressed in months. If you have $1.2M in the bank and you are burning $150,000 of net cash a month, your runway is 8 months. It is the simplest and most sobering metric a cash-consuming business has, because it puts a clock on everything: 8 months is how long you have at the current rate before the cash runs out, absent new revenue or funding. The honest version uses a realistic, current net burn rather than an optimistic average, and it is worth recalculating whenever burn changes, because runway moves fast when the burn does."
  - q: "Why do burn rate and runway matter even for profitable businesses?"
    a: "Because profit is not cash, and a business can be profitable on paper while cash is tight. Burn rate and runway are usually associated with startups, but any business that is investing ahead of returns, building inventory, funding growth in receivables, or spending on expansion, is burning cash even if the income statement shows a profit. Runway is the discipline of knowing how long the current path is sustainable. For a growing company, watching burn and runway alongside the income statement prevents the common trap of celebrating profit while walking toward a cash wall, which is the same gap working capital and the cash flow statement expose."
  - q: "How does Power BI help track burn rate and runway?"
    a: "By keeping both current and letting you test scenarios. Burn and runway are only useful if they reflect the real, latest numbers, and a figure calculated once a quarter in a spreadsheet is stale almost immediately. A governed Power BI model computes net burn from actual cash movements and runway from the current balance, updating as the data does, so the clock is always honest. More usefully, with what-if inputs you can model scenarios, a cost cut, a revenue ramp, a funding event, and see runway extend or shrink before you act. That turns runway from a number you dread into a planning tool you use."
---

Burn rate and runway are the two numbers that put a clock on a cash-consuming business, and they matter well beyond startups. Burn rate is how fast you spend cash; runway is how long the cash you have will last at that rate. They are simple to calculate and easy to keep optimistically out of date, which is the most dangerous way to get them wrong, because runway moves fast and a stale figure hides how little time is left.

## Gross burn and net burn

Gross burn is total monthly cash spend, regardless of revenue. Net burn is spend minus cash revenue, the net amount the balance falls each month. A business can carry a high gross burn with a modest net burn if revenue covers most of it, or a high net burn if revenue is thin. For runway, net burn is the figure that matters, because it is what actually drains the bank, but watching both shows how much of the spend revenue is already funding.

## Runway puts a clock on it

Runway is cash balance divided by monthly net burn, in months. $1.2M in the bank against $150,000 of net burn is 8 months. It is the most sobering metric a cash-consuming business has, because it is literally how long the current path lasts. The honest version uses a realistic current burn, not an optimistic average, and it is worth recalculating whenever burn changes.

## Not just for startups

Profit is not cash, so any business investing ahead of returns, building inventory, funding receivables, expanding, is burning cash even while the [income statement](/blog/net-income-in-power-bi) shows profit. Runway is the discipline of knowing how long that is sustainable, and it exposes the same profit-versus-cash gap as [working capital](/blog/working-capital-in-power-bi) and the [statement of cash flows](/blog/statement-of-cash-flows-in-power-bi).

## Keeping it current in a governed model

Burn and runway are only useful if they reflect the latest numbers; a quarterly spreadsheet figure is stale at once. A governed Power BI model computes net burn from actual cash movements and runway from the current balance, updating as the data does. With what-if inputs you can model a cost cut, a revenue ramp, or a funding event and watch runway move before you act, turning runway from a number you dread into a planning tool.

This is part of what we build in [Power BI for finance](/power-bi-for-finance). A short [Power BI assessment](/pricing/power-bi-assessment) builds a first governed model on your own data in about two weeks.
