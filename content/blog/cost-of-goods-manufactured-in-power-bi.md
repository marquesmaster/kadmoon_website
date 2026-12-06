---
title: "Cost of goods manufactured (COGM): what it really cost to make the goods"
description: "COGM totals the cost of everything finished in a period: materials, labor, and overhead, adjusted for work in process. How it is built, how it differs from COGS, and how a governed Power BI model keeps it current and traceable."
category: "Power BI"
primaryKeyword: "cost of goods manufactured"
date: "2026-12-06"
tags: ["cost of goods manufactured", "COGM", "manufacturing", "COGS", "Power BI"]
takeaways:
  - "COGM is the total cost of goods completed in a period: direct materials used, direct labor, and manufacturing overhead, adjusted for the change in work-in-process inventory."
  - "It is distinct from COGS: COGM is what you finished making, COGS is what you sold, and the gap flows through finished-goods inventory."
  - "Getting it right depends on tracking materials, labor, and overhead consistently and valuing work in process, which is where manual costing breaks down."
  - "A governed Power BI model builds COGM from the production and cost data so manufacturing cost is current, traceable, and reconciled to the financials."
faqs:
  - q: "How is cost of goods manufactured calculated?"
    a: "COGM starts with the total manufacturing costs incurred in the period, direct materials used, direct labor, and manufacturing overhead, then adjusts for work in process (WIP). The formula is: beginning WIP, plus direct materials used, plus direct labor, plus manufacturing overhead, minus ending WIP. The WIP adjustment matters because not everything you spent on in a period was finished in that period, and some goods finished this period were started last period. Direct materials used is itself beginning raw materials plus purchases minus ending raw materials. The result is the cost of everything that became a finished good during the period, which is the bridge from your production spending to your inventory and, eventually, COGS."
  - q: "What is the difference between COGM and COGS?"
    a: "COGM is what you finished manufacturing in the period; cost of goods sold is what you actually sold. They differ by the change in finished-goods inventory. Goods you made but did not sell stay in finished-goods inventory and are not yet in COGS; goods you sold that were made in a prior period are in COGS but not in this period's COGM. The chain is: manufacturing costs flow into WIP, completed goods move from WIP into finished goods at COGM, and sold goods move from finished goods into COGS. Keeping the two distinct is what makes both the inventory values and the gross margin correct; conflating them misstates one or the other."
  - q: "Why is COGM hard to get right manually?"
    a: "Because it pulls from several places and depends on inventory valuation at two stages. You need materials consumption, labor applied to production, an overhead allocation, and accurate beginning and ending balances for both raw materials and work in process. Each of those lives in a different system or spreadsheet, and the overhead allocation involves judgment. Doing this by hand each month is slow and error-prone, and errors in WIP or overhead quietly distort the manufacturing cost and the margin built on it. It is a classic case where the numbers exist across production and accounting but are painful to assemble consistently."
  - q: "How does Power BI help with COGM?"
    a: "By building COGM from the production and cost data in a governed model, so it is current, consistent, and traceable. Instead of assembling materials, labor, overhead, and WIP by hand each month, a governed Power BI model defines the COGM calculation once, pulls from the ERP and production systems, and produces it on current data, by product line and period. Because it holds the inventory stages, raw materials, WIP, finished goods, on one foundation, it reconciles COGM to inventory movements and on to COGS and gross margin, and lets you drill from the manufacturing cost into the materials, labor, and overhead behind it."
---

Cost of goods manufactured is the number that connects what you spent on production to what ends up in inventory and, eventually, in cost of goods sold. COGM totals the cost of everything finished in a period, materials, labor, and overhead, with a work-in-process adjustment that trips up most manual costing. Getting it right is what makes both inventory values and margin trustworthy, and it is a classic case where the data exists but is painful to assemble consistently.

## How it is built

COGM is beginning work in process, plus direct materials used, plus direct labor, plus manufacturing overhead, minus ending work in process. Direct materials used is itself beginning raw materials plus purchases minus ending raw materials. The WIP adjustment is there because what you spent on in a period is not the same as what you finished in it. The result is the cost of everything that became a finished good.

## COGM versus COGS

COGM is what you finished making; [COGS](/blog/cost-of-goods-sold-cogs-in-power-bi) is what you sold. They differ by the change in finished-goods inventory. Manufacturing costs flow into WIP, completed goods move to finished goods at COGM, sold goods move to COGS. Keeping them distinct is what makes inventory values and [gross margin](/blog/gross-margin-analysis-in-power-bi) correct.

## Why it breaks manually

COGM pulls from materials consumption, labor, an overhead allocation, and accurate balances for raw materials and WIP, each in a different place, with judgment in the overhead. Assembled by hand each month it is slow and error-prone, and a bad WIP or overhead figure quietly distorts manufacturing cost and margin.

## Building it in a governed model

A governed Power BI model defines COGM once, pulls from the ERP and production systems, and produces it on current data by product line and period. Holding raw materials, WIP, and finished goods on one foundation, it reconciles COGM to [inventory](/blog/inventory-turnover-in-power-bi) movements and on to COGS, and drills from manufacturing cost into the materials, labor, and overhead behind it.

This is part of what we build for [manufacturers](/blog/power-bi-for-manufacturing) in [Power BI for finance](/power-bi-for-finance) and operations. A short [Power BI assessment](/pricing/power-bi-assessment) builds a first governed model on your own production data in about two weeks.
