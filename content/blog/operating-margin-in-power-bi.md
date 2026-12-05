---
title: "Operating margin: how efficiently the core business turns revenue into profit"
description: "Operating margin measures profit from core operations as a share of revenue, before financing and tax. How it sits between gross and net margin, what moves it, and how a governed Power BI model trends it by segment."
category: "Power BI"
primaryKeyword: "operating margin"
date: "2026-12-05"
tags: ["operating margin", "profitability", "margin analysis", "finance", "Power BI"]
takeaways:
  - "Operating margin is operating income divided by revenue: the share of each revenue dollar left after cost of sales and operating expenses, before interest and tax."
  - "It sits between gross margin and net margin, and comparing the three shows whether a profit change came from production cost, operating expense, or financing and tax."
  - "A falling operating margin while gross margin holds points at operating expenses growing faster than revenue, which is a different problem from a production-cost squeeze."
  - "A governed Power BI model trends operating margin by segment and entity and drills into the expense lines moving it, instead of recomputing it each month."
faqs:
  - q: "How is operating margin calculated?"
    a: "Operating margin is operating income divided by revenue, expressed as a percentage. Operating income, sometimes called EBIT, is what remains after cost of sales and operating expenses but before interest and taxes. So if a business has $10M of revenue and $1.5M of operating income, its operating margin is 15 percent. It measures how efficiently the core business converts revenue into profit from operations, setting aside how the business is financed and taxed. Because it is a ratio, it lets you compare periods and segments of different sizes on the same footing."
  - q: "How does operating margin relate to gross margin and net margin?"
    a: "They are three margins at three points on the income statement, and reading them together is more useful than any one alone. Gross margin is after cost of sales only. Operating margin is after cost of sales and operating expenses. Net margin is after everything, including interest and tax. Comparing them locates where profitability is won or lost: if gross margin is steady but operating margin is falling, operating expenses are growing faster than revenue; if operating margin is steady but net margin is falling, the pressure is in financing or tax. One margin tells you the level; the three together tell you the cause."
  - q: "What makes operating margin fall even when sales grow?"
    a: "Operating expenses growing faster than revenue. A business can increase sales while its operating margin shrinks because it added headcount, marketing, or overhead faster than the revenue those investments produced. That is not necessarily bad, deliberate investment ahead of growth compresses margin on purpose, but it needs to be visible and intended rather than a drift nobody is watching. The way to tell the difference is to trend operating margin alongside the operating expense lines, so you can see whether the compression is a chosen investment or costs quietly outrunning revenue."
  - q: "How does Power BI help track operating margin?"
    a: "By trending it over time, by segment and entity, with the expense lines that move it one drill away. In a governed model, operating margin is a defined measure built on the same income statement as gross and net margin, so the three are consistent and comparable in one view. When operating margin moves, you can drill straight into the operating expense categories behind it rather than opening a separate analysis. That turns it from a figure recomputed each month into a standing view that shows not just that margin changed but which costs changed it."
---

Operating margin is the margin that tells you how well the core business runs, and it is most powerful read next to the other two margins rather than alone. It measures operating income as a share of revenue: how much of each dollar of sales survives cost of sales and operating expenses, before financing and tax enter. Where gross margin is about production and net margin is about the whole business, operating margin is about operations, and the gap between them is where the story usually is.

## What it measures

Operating margin is operating income divided by revenue. Operating income, or EBIT, is profit after cost of sales and operating expenses but before interest and taxes. As a ratio it compares periods and segments of different sizes fairly, which is why it is a standard efficiency measure.

## Read it with gross and net margin

The three margins mark three points on the income statement. [Gross margin](/blog/gross-margin-analysis-in-power-bi) is after cost of sales. Operating margin is after operating expenses too. [Net margin](/blog/net-income-in-power-bi) is after interest and tax. Comparing them locates the cause of a change: steady gross margin with falling operating margin points at operating expenses outrunning revenue; steady operating margin with falling net margin points at financing or tax. This is also why operating margin and [EBITDA](/blog/ebitda-explained-and-in-power-bi) are often looked at together, since both focus on operations.

## What moves it

The common cause of a falling operating margin during growth is operating expenses rising faster than revenue: headcount, marketing, or overhead added ahead of the return. That can be deliberate investment or quiet drift, and the only way to tell is to trend the margin alongside the expense lines behind it.

## Trending it in a governed model

In a governed Power BI model, operating margin is a defined measure on the same income statement as the other margins, so all three are consistent in one view. When it moves, you drill straight into the operating expense categories driving it, by segment and entity, instead of building a separate analysis. It becomes a standing view that shows which costs moved the margin, not just that it moved.

This is part of what we build in [Power BI for finance](/power-bi-for-finance). A short [Power BI assessment](/pricing/power-bi-assessment) builds a first governed model on your own data in about two weeks.
