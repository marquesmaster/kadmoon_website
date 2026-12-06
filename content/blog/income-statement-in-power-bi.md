---
title: "The income statement, explained and built in Power BI"
description: "The income statement shows how revenue becomes profit, line by line. How it is structured, the margins at each level, and how a governed Power BI model makes it a report you can drill rather than a static statement."
category: "Power BI"
primaryKeyword: "income statement"
date: "2026-12-06"
tags: ["income statement", "profit and loss", "financial statements", "finance", "Power BI"]
takeaways:
  - "The income statement, or P&L, walks from revenue down to net income through cost of sales, operating expenses, interest, and tax."
  - "The margins at each level, gross, operating, and net, are where the statement tells its story, not the endpoints alone."
  - "In Power BI the income statement becomes interactive: drillable to the transactions, sliceable by segment, and comparable to budget and prior year."
  - "A governed model defines each line once, so the P&L agrees with the board pack, the budget-vs-actual, and the other statements."
faqs:
  - q: "What is on an income statement?"
    a: "The income statement, also called the profit and loss statement or P&L, reports financial performance over a period. It starts with revenue, subtracts cost of goods sold to reach gross profit, subtracts operating expenses (sales, general, administrative, and depreciation) to reach operating income, then subtracts interest and taxes to reach net income. Along the way it may separate operating from non-operating items. Unlike the balance sheet, which is a snapshot at a point in time, the income statement covers a span, a month, quarter, or year, and shows how the business performed over it."
  - q: "What is the difference between the income statement and the balance sheet?"
    a: "They answer different questions. The income statement covers a period and shows performance: how much profit the business made over the month or year. The balance sheet is a snapshot at a moment and shows position: what the business owns and owes right then. They connect, net income from the income statement flows into retained earnings on the balance sheet, but they are not interchangeable. The income statement tells you whether you made money; the balance sheet tells you what you are worth and whether you can pay your bills. Together with the cash flow statement they form the three financial statements."
  - q: "Why read the margins, not just the totals?"
    a: "Because the margins at each level locate where performance is won or lost. Gross margin after cost of sales, operating margin after operating expenses, and net margin after everything each isolate a different part of the business. A falling net margin with steady gross and operating margins points at interest or tax, not operations. Reading the income statement as a set of margins rather than a stack of numbers turns it from a record into a diagnosis, which is the difference between knowing profit changed and knowing why."
  - q: "How does Power BI improve the income statement?"
    a: "By making it interactive and consistent. A static income statement is a set of totals you cannot interrogate. In a governed Power BI model the P&L is built from the general ledger, each line defined once, so you can drill from any line into the accounts and transactions behind it, slice it by entity, department, or product, and compare it to budget and prior year in the same view. Because the lines are defined once in the model, the income statement agrees with the board pack, the budget-vs-actual report, and the other statements, instead of each being assembled separately and disagreeing."
---

The income statement is the financial statement most people read first, and the one most often read shallowly, as a stack of totals ending in net income. Read properly it is a walk from revenue to profit that shows, at each step, where the money went. A governed Power BI model turns that walk from a static statement into something you can drill, slice, and compare, while keeping it consistent with every other report.

## What it shows

The income statement, or P&L, reports performance over a period. Revenue, less cost of sales to gross profit, less operating expenses to operating income, less interest and tax to [net income](/blog/net-income-in-power-bi). It covers a span of time, unlike the [balance sheet](/blog/balance-sheet-in-power-bi) snapshot, and it is one of [the three financial statements](/blog/the-three-financial-statements-in-power-bi).

## Read the margins

The story is in the margins at each level: [gross margin](/blog/gross-margin-analysis-in-power-bi), [operating margin](/blog/operating-margin-in-power-bi), and net margin. A falling net margin with steady gross and operating margins points at interest or tax, not operations. The margins turn the statement from a record into a diagnosis.

## Making it interactive in a governed model

A static P&L cannot be interrogated. In a governed Power BI model the income statement is built from the general ledger, each line defined once, so you drill from any line into the transactions, slice by entity, department, or product, and compare to budget and prior year. Because the lines are defined once, the P&L agrees with the [board pack](/blog/the-board-pack-in-power-bi) and [budget vs actual](/blog/budget-vs-actual-reporting-in-power-bi) rather than being assembled separately.

This is part of what we build in [Power BI for finance](/power-bi-for-finance). A short [Power BI assessment](/pricing/power-bi-assessment) builds a first governed model on your own data in about two weeks.
