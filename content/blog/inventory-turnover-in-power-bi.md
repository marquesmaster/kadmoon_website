---
title: "Inventory turnover: how fast stock becomes sales, and how to track it"
description: "Inventory turnover shows how many times you sell and replace stock in a period, and it ties directly to the cash trapped in inventory. How it is calculated, what a healthy ratio depends on, and how a governed Power BI model trends it by product."
category: "Power BI"
primaryKeyword: "inventory turnover"
date: "2026-12-05"
tags: ["inventory turnover", "working capital", "operations", "finance", "Power BI"]
takeaways:
  - "Inventory turnover is cost of goods sold divided by average inventory: how many times you sold and replaced stock in the period."
  - "It converts to days inventory outstanding, the days stock sits before selling, which is a component of the cash conversion cycle."
  - "A healthy ratio is relative: too low ties up cash and risks obsolescence, too high can mean stockouts and lost sales, and the right level is specific to the business."
  - "A governed Power BI model trends turnover by product and location and surfaces the slow-moving stock dragging the average down."
faqs:
  - q: "How is inventory turnover calculated?"
    a: "Inventory turnover is cost of goods sold divided by average inventory for the period. Average inventory is usually beginning plus ending inventory divided by two. If COGS for the year was $6M and average inventory was $1M, turnover is 6, meaning you sold and replaced your stock six times. Some people use revenue instead of COGS in the numerator, but COGS is the more consistent choice because inventory is carried at cost, so both sides of the ratio are on the same basis. The ratio can be computed for the whole business or for any product, category, or location."
  - q: "What is the relationship between inventory turnover and days inventory outstanding?"
    a: "They are the same information in two forms. Inventory turnover is a count of how many times stock cycles in a period; days inventory outstanding (DIO) is how many days, on average, stock sits before it sells. You convert between them by dividing the days in the period by the turnover: a turnover of 6 over a year is roughly 365 divided by 6, about 61 days. DIO is often the more intuitive form for operations, because days are easier to act on than a ratio, and it is one of the three parts of the cash conversion cycle, alongside days sales outstanding and days payable outstanding."
  - q: "What is a good inventory turnover ratio?"
    a: "It depends on the business, so the honest answer is that there is no universal good number. A grocer turns inventory many times a year; a maker of heavy equipment turns it a few. What matters is the trend and the comparison to similar operations: turnover falling over time means cash is increasingly tied up in stock and obsolescence risk is rising, while turnover that is very high relative to peers can signal stockouts and lost sales from running too lean. The useful question is not whether the ratio hits some benchmark but whether it is moving in the right direction and whether specific products are dragging it."
  - q: "How does Power BI help with inventory turnover?"
    a: "By trending it over time and breaking it down to where the problem is. A company-wide turnover ratio hides slow-moving and dead stock inside the average. A governed Power BI model computes turnover and days inventory outstanding by product, category, and location, trends them, and surfaces the items sitting longest, so the conversation moves from a single ratio to the specific SKUs tying up cash. Because inventory feeds the cash conversion cycle, the same model connects turnover to working capital and cash, so the operational metric and its financial effect are in one place."
---

Inventory turnover is an operations number with a direct line to the finance statements, because the cash tied up in stock is cash not in the bank. It measures how many times you sell and replace inventory in a period, and its real value is as a signal: turnover slipping means cash is increasingly trapped in stock and obsolescence risk is climbing. Like most ratios, the single company-wide figure hides the story, and the story is in the products behind it.

## What it is

Inventory turnover is cost of goods sold divided by average inventory. Turnover of 6 means you cycled your stock six times in the period. Using [COGS](/blog/cost-of-goods-sold-cogs-in-power-bi) rather than revenue keeps both sides of the ratio at cost, which is the consistent way to build it.

## Turnover and days

Turnover converts to days inventory outstanding: days in the period divided by turnover, so a turnover of 6 is about 61 days of stock on hand. Days are usually easier for operations to act on, and DIO is one of the three parts of the cash conversion cycle, with [days sales outstanding](/blog/dso-days-sales-outstanding-in-power-bi) and days payable outstanding, which together drive [working capital](/blog/working-capital-in-power-bi).

## There is no universal "good" number

A grocer turns stock many times a year; a heavy-equipment maker a few. What matters is the trend and the peer comparison. Falling turnover means cash tying up and obsolescence rising; turnover very high relative to peers can mean running too lean and losing sales to stockouts. The question is direction and which products move it, not a fixed benchmark.

## Tracking it in a governed model

A single turnover ratio hides slow and dead stock in the average. A governed Power BI model computes turnover and DIO by product, category, and location, trends them, and surfaces the longest-sitting items, so the conversation moves from one ratio to the specific SKUs tying up cash. Because inventory feeds the cash cycle, the same model links turnover to [working capital](/blog/working-capital-in-power-bi), putting the operational metric and its financial effect together.

This is part of the operations and working capital reporting we build in [Power BI for finance](/power-bi-for-finance). A short [Power BI assessment](/pricing/power-bi-assessment) builds a first governed model on your own data in about two weeks.
