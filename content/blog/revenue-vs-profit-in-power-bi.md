---
title: "Revenue vs profit: why the top line and the bottom line disagree"
description: "Revenue is what you sold; profit is what you kept. The gap between them is the whole income statement, and confusing the two leads to bad calls. How they differ, the layers in between, and how a governed Power BI model shows the walk."
category: "Power BI"
primaryKeyword: "revenue vs profit"
date: "2026-12-05"
tags: ["revenue", "profit", "income statement", "finance", "Power BI"]
takeaways:
  - "Revenue is the total value of what you sold; profit is what remains after costs, and there are several kinds of profit, not one."
  - "Growing revenue does not mean growing profit: a business can add sales while profit falls, if the cost of those sales grows faster."
  - "The income statement is the walk from revenue down through gross, operating, and net profit, and each layer answers a different question."
  - "A governed Power BI model shows that walk as one connected view, so revenue growth and profit health can be read together instead of in separate reports."
faqs:
  - q: "What is the difference between revenue and profit?"
    a: "Revenue is the top line: the total value of goods and services you sold in a period, before any costs. Profit is what is left after costs, and there is more than one profit. Gross profit is revenue minus the cost of goods sold. Operating profit is after operating expenses too. Net profit, the bottom line, is after everything, including interest and tax. So revenue is one number and profit is several, each further down the income statement. The common mistake is treating revenue as a measure of success on its own; revenue tells you how much you sold, not how much you kept, and only profit tells you the second."
  - q: "Can revenue grow while profit falls?"
    a: "Yes, and it happens often enough to be worth watching for. If the cost of generating new sales grows faster than the sales themselves, through discounting, rising input costs, or added overhead, revenue can climb while profit shrinks. A company chasing top-line growth can win more customers at thinner and thinner margins until the extra revenue is unprofitable. This is exactly why revenue and profit need to be read together: a rising top line next to a falling bottom line is a signal that growth is costing more than it returns, which the revenue number alone would hide."
  - q: "What are the layers between revenue and net profit?"
    a: "Three main ones, each a step down the income statement. Start at revenue. Subtract cost of goods sold to get gross profit, which shows production profitability. Subtract operating expenses to get operating profit, which shows how efficiently the core business runs. Subtract interest and tax to get net profit, the bottom line. Each layer answers a different question, and the margins at each, gross, operating, and net, show where profitability is strong or under pressure. Reading the layers, rather than just the endpoints, is what turns the income statement from two numbers into an explanation."
  - q: "How does Power BI help read revenue and profit together?"
    a: "By holding the whole income statement as one governed model, so the walk from revenue to net profit is a single connected view rather than figures in separate reports. You can see revenue growth and each profit layer side by side, by segment and period, against budget and prior year, and drill from any profit figure into the costs between it and revenue. That makes it immediate to spot the dangerous pattern, revenue up and profit down, and to see which layer caused it. Instead of celebrating a top-line number in one report while the margin problem hides in another, the two are read together."
---

Revenue and profit are the two numbers everyone quotes and the two most often confused, and the confusion leads to real mistakes, like celebrating a record top line while the bottom line quietly erodes. Revenue is what you sold. Profit is what you kept. The gap between them is the entire income statement, and understanding that gap is the difference between knowing you are busy and knowing you are making money.

## Two numbers, or rather one and several

Revenue is a single figure: the value of what you sold before costs. Profit is not one figure but several, each further down the statement. Gross profit is revenue minus [cost of goods sold](/blog/cost-of-goods-sold-cogs-in-power-bi). Operating profit is after operating expenses. [Net profit](/blog/net-income-in-power-bi), the bottom line, is after interest and tax. Revenue tells you how much you sold; only profit tells you how much you kept.

## Why they diverge

Revenue can grow while profit falls, when the cost of new sales outpaces the sales. Discounting to win volume, rising input costs, or overhead added ahead of return can all lift the top line while thinning the bottom one. A business chasing growth can keep selling at narrower margins until the extra revenue is unprofitable. That pattern, revenue up and profit down, is invisible if you watch revenue alone.

## The walk in between

The income statement is a walk: revenue, less cost of sales to gross profit, less operating expenses to [operating profit](/blog/operating-margin-in-power-bi), less interest and tax to net profit. Each layer answers its own question, and the margins at each show where profitability holds or slips. Reading the layers turns two endpoints into an explanation.

## Reading them together in a governed model

In a governed Power BI model, the whole income statement is one connected view, so revenue growth and each profit layer sit side by side, by segment and period, against budget and prior year, with the costs between them one drill away. The dangerous pattern surfaces immediately, and you can see which layer caused it, rather than celebrating a top-line number in one report while the margin problem hides in another.

This is part of what we build in [Power BI for finance](/power-bi-for-finance), usually landing first in the [board pack](/blog/the-board-pack-in-power-bi). A short [Power BI assessment](/pricing/power-bi-assessment) builds a first governed model on your own data in about two weeks.
