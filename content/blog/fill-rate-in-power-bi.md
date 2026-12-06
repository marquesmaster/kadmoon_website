---
title: "Fill rate: whether you deliver what customers ordered, in full"
description: "Fill rate measures how much of demand you actually fulfilled from stock. How order, line, and unit fill rate differ, why it trades off against inventory cost, and how a governed Power BI model tracks it to the order line."
category: "Power BI"
primaryKeyword: "fill rate"
date: "2026-12-06"
tags: ["fill rate", "supply chain", "fulfillment", "inventory", "Power BI"]
takeaways:
  - "Fill rate is the share of customer demand you fulfilled from available stock, and it is a direct measure of service level."
  - "It is measured three ways, by order, by line, and by unit, and they can differ a lot, so the definition has to be stated."
  - "Fill rate trades off against inventory cost: higher service usually means more safety stock, so the target is a business decision, not a maximum."
  - "A governed Power BI model computes fill rate from orders and shipments down to the line, so shortfalls trace to the products and causes behind them."
faqs:
  - q: "How is fill rate calculated?"
    a: "Fill rate is the amount of demand fulfilled divided by the total demand, over a period, expressed as a percentage. The nuance is what you count. Unit fill rate is units shipped divided by units ordered. Line fill rate is order lines filled completely divided by total lines. Order fill rate is orders shipped complete divided by total orders, the strictest measure, because a single missing item fails the whole order. The same performance can look like a 98% unit fill rate but an 85% order fill rate, since partial shortfalls spread across many orders. That is why the measure, unit, line, or order, has to be stated, and why order fill rate is the one closest to the customer's actual experience."
  - q: "What is a good fill rate?"
    a: "It depends on the industry and the service promise, so there is no universal number, but the important point is that higher is not automatically better. Pushing fill rate toward 100% requires holding more safety stock, which ties up cash and raises carrying and obsolescence costs. So the right target balances the cost of a stockout, lost sales, penalties, unhappy customers, against the cost of the inventory needed to prevent it. For critical items or contractual service levels the target is high; for long-tail items it may be deliberately lower. The useful work is setting the target per product segment and then tracking against it, not chasing a single company-wide maximum."
  - q: "How does fill rate relate to inventory metrics?"
    a: "They are two sides of the same trade-off. Fill rate measures service; inventory turnover and days of inventory measure how much cash is tied up delivering that service. Raising fill rate by adding safety stock lowers turnover and raises days of inventory; running lean to boost turnover risks stockouts and lower fill rate. Managing the two together, by product segment, is the core of inventory planning: you want high fill rate on the items that matter with the least inventory that achieves it. Looking at fill rate alone can justify over-stocking; looking at turnover alone can justify under-serving. The balance is the point."
  - q: "How does Power BI help track fill rate?"
    a: "By computing it from order and shipment data down to the line level, so shortfalls are traceable rather than just a headline percentage. A single fill-rate number tells you there is a service problem; it does not tell you which products, customers, or causes. A governed Power BI model joins orders, shipments, and inventory, defines unit, line, and order fill rate consistently, and lets you drill from a low fill rate into the specific items short, the orders affected, and whether the cause was stockout, supplier delay, or demand spike. Because it reconciles with the inventory metrics in the same model, you can see the service-versus-cost trade-off in one place."
---

Fill rate is the supply chain metric that speaks directly to the customer's experience: did they get what they ordered, in full, on time. It measures the share of demand you fulfilled from stock, and its deceptive simplicity hides a definitional choice, order, line, or unit, that changes the number a lot. It also sits on the other end of a trade-off with inventory cost, so the goal is the right target, not the maximum. A governed model is what makes it traceable to the cause.

## Three ways to measure it

Unit fill rate is units shipped over units ordered. Line fill rate is lines filled completely over total lines. Order fill rate is orders shipped complete over total orders, the strictest, since one missing item fails the order. The same operation can show 98% unit fill and 85% order fill, so the measure must be stated. Order fill rate is closest to what the customer feels.

## Higher is not free

Pushing toward 100% means more safety stock, which ties up cash and raises carrying and obsolescence cost. The target balances the cost of a stockout against the cost of the inventory to prevent it, set per product segment, high for critical items, deliberately lower for the long tail.

## The inventory trade-off

Fill rate is service; [inventory turnover](/blog/inventory-turnover-in-power-bi) and [days of inventory](/blog/days-inventory-outstanding-in-power-bi) are the cash behind it. Adding safety stock raises fill rate and lowers turnover; running lean does the reverse. Managed together by segment, you get high fill rate on what matters with the least inventory that achieves it. Either metric alone misleads.

## Tracking it in a governed model

A single percentage hides which products and causes. A governed Power BI model joins orders, shipments, and inventory, defines the three fill rates once, and drills from a low number into the items short, the orders affected, and the cause, stockout, supplier delay, demand spike, reconciled with the inventory metrics in one model.

This is part of what we build for [supply chain](/blog/power-bi-for-supply-chain-planning) teams in [Power BI for finance](/power-bi-for-finance) and operations. A short [Power BI assessment](/pricing/power-bi-assessment) builds a first governed model on your own data in about two weeks.
