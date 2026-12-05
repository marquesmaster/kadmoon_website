---
title: "CapEx vs OpEx: the difference, and how to track both in Power BI"
description: "CapEx and OpEx are treated differently in the accounts and felt differently in cash, and confusing them distorts both profit and cash reporting. The distinction, where it gets blurry, and how a governed Power BI model tracks spend against budget."
category: "Power BI"
primaryKeyword: "capex vs opex"
date: "2026-12-05"
tags: ["CapEx", "OpEx", "capital expenditure", "finance", "Power BI"]
takeaways:
  - "CapEx is spending on long-term assets that is capitalized and depreciated over time; OpEx is the day-to-day running cost expensed in the period it happens."
  - "The split matters because it hits the statements differently: OpEx reduces profit now, while CapEx hits cash now but profit gradually through depreciation."
  - "The line blurs with things like software subscriptions and cloud, where the same capability can be CapEx or OpEx depending on how it is bought, which changes the reporting."
  - "A governed Power BI model tracks CapEx and OpEx against budget with the depreciation link intact, so capital spending shows up in both the cash view and the profit view where it belongs."
faqs:
  - q: "What is the difference between CapEx and OpEx?"
    a: "CapEx, capital expenditure, is money spent to acquire or improve long-term assets the business will use for years: equipment, buildings, major software. It is capitalized on the balance sheet and expensed gradually through depreciation or amortization. OpEx, operating expenditure, is the ongoing cost of running the business in the period: salaries, rent, utilities, supplies, most subscriptions. It is expensed in full when incurred. The simplest test is duration and benefit: if the spend creates a lasting asset, it is usually CapEx; if it keeps the lights on this period, it is OpEx."
  - q: "Why does the CapEx vs OpEx distinction matter for reporting?"
    a: "Because the two hit the financial statements on different timelines. OpEx reduces this period's profit directly. CapEx leaves profit largely untouched at the moment of spend and instead reduces it slowly through depreciation over the asset's life, even though the cash went out immediately. So a quarter heavy on CapEx can show strong profit while cash is draining, and a shift of spend from CapEx to OpEx (or the reverse) changes the shape of both profit and cash. Reporting that does not keep the distinction clean misstates one or both, which is why the classification is a reporting concern, not just an accounting one."
  - q: "Why is the line between CapEx and OpEx getting blurry?"
    a: "Because of how modern spending works, especially software and cloud. Buying a server and owning it is CapEx; renting the same capacity in the cloud each month is OpEx, even though the business need is identical. Perpetual software licenses lean CapEx; subscriptions lean OpEx. The move from owning to subscribing has shifted a lot of spend from CapEx to OpEx, which changes how budgets, profit, and cash look year to year. The accounting rules have specific tests, but the practical point for reporting is that the same capability can land in either bucket depending on how it is procured, so the classification has to be deliberate and consistent."
  - q: "How does Power BI help track CapEx and OpEx?"
    a: "By holding both against budget with the links to profit and cash kept intact. A governed model tags spend by type, tracks CapEx and OpEx against their budgets, and preserves the connection from a capital purchase to the depreciation it generates, so the same spend appears correctly in the cash view (all of it, now) and the profit view (gradually, through depreciation). You can see capital projects against budget, the depreciation schedule they create, and operating expense trends, in one place and defined once. That keeps the two from being reconciled by hand in separate spreadsheets that drift apart."
---

CapEx and OpEx are two ways a business spends money, and the accounts treat them so differently that confusing them distorts both profit and cash. The distinction sounds like an accounting technicality until you see a quarter where strong profit sits next to draining cash because of heavy capital spending. Keeping the two clean, and connected, is a reporting problem that a governed model is well suited to, because the link between a capital purchase and its depreciation is exactly the kind of thing spreadsheets lose.

## The distinction

CapEx is spending on long-term assets, equipment, buildings, major software, that the business uses for years. It is capitalized and expensed gradually through depreciation or amortization. OpEx is the ongoing cost of running the business this period, salaries, rent, utilities, most subscriptions, expensed in full as incurred. The test is duration: lasting asset, usually CapEx; keeps this period running, OpEx.

## Why it matters for reporting

The two hit the statements on different clocks. OpEx reduces profit now. CapEx takes cash now but touches profit only slowly, through depreciation, across the asset's life. So a CapEx-heavy quarter can show healthy profit while cash is leaving, which is visible only if the reporting keeps the split clean and ties CapEx into both the [cash flow statement](/blog/statement-of-cash-flows-in-power-bi) and, through depreciation, the [income statement](/blog/net-income-in-power-bi). Blur the line and you misstate one or the other.

## Where the line blurs

Software and cloud have moved a lot of spend across the boundary. Owning a server is CapEx; renting the same capacity monthly is OpEx, for an identical need. Perpetual licenses lean CapEx; subscriptions lean OpEx. The shift from owning to subscribing changes how budgets, profit, and cash compare year to year, so the classification has to be deliberate and applied consistently, not decided case by case in a spreadsheet.

## Tracking both in a governed model

A governed Power BI model tags spend by type and tracks CapEx and OpEx against budget while keeping the link from a capital purchase to the depreciation it generates. The same spend then shows up correctly in the cash view (in full, now) and the profit view (gradually). Capital projects against budget, their depreciation schedules, and operating expense trends live in one model, defined once, instead of in separate files that drift. For the budget side of this, see [budget vs actual](/blog/budget-vs-actual-reporting-in-power-bi).

This is part of what we build in [Power BI for finance](/power-bi-for-finance). A short [Power BI assessment](/pricing/power-bi-assessment) stands up a first governed model on your own spend data in about two weeks.
