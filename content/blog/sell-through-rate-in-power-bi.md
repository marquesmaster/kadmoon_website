---
title: "Sell-through rate: how fast inventory moves, and how to track it"
description: "Sell-through rate shows what percentage of received inventory you sold in a period. How it is calculated, why it drives buying and markdown decisions, and how a governed Power BI model tracks it by product and store."
category: "Power BI"
primaryKeyword: "sell through rate"
date: "2026-12-06"
tags: ["sell through rate", "retail", "inventory", "merchandising", "Power BI"]
takeaways:
  - "Sell-through rate is units sold divided by units received, over a period, expressed as a percentage: how much of what you brought in actually sold."
  - "It drives the two decisions that make or break retail margin: what to reorder and what to mark down."
  - "A healthy rate is relative to the product and the time window; the trend and the breakdown by SKU and store matter more than a single number."
  - "A governed Power BI model computes sell-through by product, category, and location from sales and receiving data, so slow movers surface early."
faqs:
  - q: "How is sell-through rate calculated?"
    a: "Sell-through rate is units sold divided by units received, over a defined period, times 100. If you received 500 units and sold 350 in the period, sell-through is 70%. The period matters: a 4-week sell-through and a season-long sell-through answer different questions, so the window should be stated. It is distinct from inventory turnover, which compares sales to average inventory over a longer horizon; sell-through focuses on how a specific receipt or buy is performing, which makes it the natural metric for merchandising and buying decisions rather than for financial inventory efficiency."
  - q: "Why does sell-through rate matter in retail?"
    a: "Because it drives the two decisions that determine retail margin: reordering and markdowns. A high early sell-through signals demand and a reorder opportunity before you stock out and lose sales. A low sell-through signals a product that is not moving, which, left alone, ties up cash and ends in deep markdowns that destroy margin. Watching sell-through early lets you reorder winners and mark down slow movers while the markdown can still be shallow. The cost of reacting late, stockouts on one side, heavy clearance on the other, is exactly what the metric is meant to prevent."
  - q: "What is a good sell-through rate?"
    a: "It depends on the product category, price point, and the time window, so there is no universal target. Fast-fashion or seasonal goods aim for high sell-through within a short window because the product has a short selling life; staple products can carry a lower weekly sell-through sustainably. The useful comparison is against plan and against similar products, not against an absolute benchmark. What matters operationally is spotting which items are tracking well ahead of or behind their expected curve early enough to act, which is why the per-product trend is more useful than a store-wide average."
  - q: "How does Power BI help track sell-through?"
    a: "By computing it from sales and receiving data at the product and store level, and trending it against plan. A store-wide or category average hides the individual winners and slow movers that the buying team needs to see. A governed Power BI model joins point-of-sale data to receiving and inventory, defines sell-through once, and shows it by SKU, category, store, and week, flagging items ahead of or behind their expected curve. Because it is current rather than a weekly spreadsheet, buyers can reorder and merchandisers can mark down while the decision still has value, and the metric reconciles with the inventory and margin reporting in the same model."
---

Sell-through rate is the retail metric that sits closest to the two decisions that decide whether a season makes money: what to reorder and what to mark down. It measures how much of the inventory you received actually sold in a period. React to it early and you reorder winners and clear slow movers cheaply; react late and you lose sales to stockouts on one side and margin to deep markdowns on the other. A governed model is what makes sell-through current and granular enough to act on.

## What it measures

Sell-through is units sold divided by units received, over a period, as a percentage. Receive 500, sell 350, and sell-through is 70%. The window matters, a 4-week and a season-long figure answer different questions. It differs from [inventory turnover](/blog/inventory-turnover-in-power-bi): turnover is financial inventory efficiency over a long horizon, sell-through is how a specific buy is performing, which makes it the merchandising metric.

## Why it drives margin

A high early sell-through signals demand and a reorder opportunity before you stock out. A low one signals a product not moving, which ties up cash and ends in deep markdowns. Seeing it early lets you reorder winners and mark down slow movers while the markdown is still shallow. Late reactions, stockouts and heavy clearance, are exactly what it prevents.

## No universal target

It depends on category, price point, and window. Fast-fashion aims high within a short window; staples sustain a lower weekly rate. The useful comparison is against plan and against similar products, and the per-product trend beats a store-wide average.

## Tracking it in a governed model

A store-wide average hides the winners and slow movers buyers need. A governed Power BI model joins point-of-sale to receiving and inventory, defines sell-through once, and shows it by SKU, category, store, and week against plan, flagging items off their curve. Current rather than a weekly spreadsheet, it lets buyers reorder and merchandisers mark down while it still matters, reconciled with the [gross margin](/blog/gross-margin-analysis-in-power-bi) reporting in the same model.

This is part of what we build for [retail and ecommerce](/blog/power-bi-for-retail-and-ecommerce) in [Power BI for finance](/power-bi-for-finance) and operations. A short [Power BI assessment](/pricing/power-bi-assessment) builds a first governed model on your own sales data in about two weeks.
