---
title: "Days inventory outstanding (DIO): how long stock sits before it sells"
description: "DIO measures the average days inventory sits before it is sold, and it is cash tied up on the shelf. How it relates to inventory turnover, why it drives the cash conversion cycle, and how a governed Power BI model tracks it by product."
category: "Power BI"
primaryKeyword: "days inventory outstanding"
date: "2026-12-06"
tags: ["days inventory outstanding", "DIO", "inventory turnover", "cash conversion cycle", "Power BI"]
takeaways:
  - "Days inventory outstanding is the average number of days stock sits before it is sold: average inventory over cost of goods sold, times the days in the period."
  - "It is the same information as inventory turnover expressed in days, and days are usually easier to act on than a turnover ratio."
  - "A rising DIO means more cash tied up on the shelf and more obsolescence risk; a very low DIO can mean running too lean and risking stockouts."
  - "DIO is the inventory leg of the cash conversion cycle, and a governed Power BI model tracks it by product and location so slow-moving stock surfaces."
faqs:
  - q: "How is days inventory outstanding calculated?"
    a: "DIO is average inventory divided by cost of goods sold, times the number of days in the period. If average inventory is $1M and annual COGS is $6M, DIO is 1,000,000 divided by 6,000,000 times 365, about 61 days. It tells you how long, on average, inventory sits before it sells. It is the same underlying information as inventory turnover, just expressed in days rather than as a count of how many times stock cycles in a period, and you convert between them by dividing the days in the period by the turnover."
  - q: "What is the difference between DIO and inventory turnover?"
    a: "They measure the same thing in two forms. Inventory turnover is how many times you sell and replace stock in a period; DIO is how many days, on average, a unit sits before selling. A turnover of 6 over a year is roughly 61 days of DIO. Turnover is the more common finance ratio, but DIO is often more useful operationally because days are easier to reason about and to compare against lead times and shelf life. Both come from the same inputs, so in a governed model they are two views of one measure rather than separate calculations."
  - q: "What does a rising or falling DIO tell you?"
    a: "A rising DIO means stock is sitting longer, which ties up more cash and raises the risk of obsolescence or write-downs, especially for products with a shelf life or a fashion cycle. A falling DIO means inventory is moving faster, freeing cash, but a DIO that is very low relative to demand can signal that you are running too lean and risking stockouts and lost sales. As with the other cash-cycle metrics, the trend and the breakdown by product matter more than a single target, because a healthy average can hide specific slow-moving lines."
  - q: "How does Power BI help track DIO?"
    a: "By trending it and breaking it down to the products and locations that drive it, alongside DSO and DPO. A single company-wide DIO hides slow-moving and dead stock inside the average, so a governed Power BI model computes DIO by product, category, and location, trends it, and surfaces the longest-sitting items. Because it holds DIO, DSO, and DPO on the same foundation, the model also shows the full cash conversion cycle, connecting the operational inventory metric to its effect on working capital and cash."
---

Days inventory outstanding is the inventory side of the cash conversion cycle, and it is a plain way of saying how much cash is sitting on the shelf. DIO measures the average days a unit of stock sits before it sells. It is the same information as inventory turnover, in a form that is often easier to act on, and like the other cash-cycle metrics its single company-wide number hides the story that lives in the products behind it.

## What it measures

DIO is average inventory divided by [cost of goods sold](/blog/cost-of-goods-sold-cogs-in-power-bi), times the days in the period. A DIO of 61 days means stock sits about two months on average before selling. That is cash committed to inventory and not available for anything else until the stock turns.

## DIO and inventory turnover

DIO and [inventory turnover](/blog/inventory-turnover-in-power-bi) are two forms of one measure: turnover counts how many times stock cycles, DIO counts the days it sits. A turnover of 6 is about 61 days. Turnover is the familiar ratio; DIO is often more useful operationally because days compare naturally against lead times and shelf life.

## What the trend tells you

Rising DIO means cash tied up longer and more obsolescence risk. Falling DIO frees cash, but a DIO very low relative to demand risks stockouts and lost sales. The trend and the per-product breakdown matter more than a target, because a healthy average hides specific slow lines.

## The inventory leg of the cash cycle

DIO is one leg of the [cash conversion cycle](/blog/cash-conversion-cycle-in-power-bi), with [days sales outstanding](/blog/dso-days-sales-outstanding-in-power-bi) and [days payable outstanding](/blog/days-payable-outstanding-in-power-bi). A governed Power BI model computes all three from the same data, trends DIO by product and location, and surfaces the longest-sitting stock, connecting it to [working capital](/blog/working-capital-in-power-bi) and cash.

This is part of what we build in [Power BI for finance](/power-bi-for-finance). A short [Power BI assessment](/pricing/power-bi-assessment) builds a first governed model on your own data in about two weeks.
