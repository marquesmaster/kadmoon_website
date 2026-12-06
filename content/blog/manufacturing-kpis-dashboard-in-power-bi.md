---
title: "Manufacturing KPIs: the dashboard a plant and finance can share"
description: "Manufacturing runs on operational KPIs; finance runs on cost and margin. A governed Power BI model puts OEE, scrap, throughput, and cost per unit on one foundation, so the plant and the CFO are reading the same numbers."
category: "Power BI"
primaryKeyword: "manufacturing kpis"
date: "2026-12-06"
tags: ["manufacturing kpis", "manufacturing dashboard", "OEE", "operations", "Power BI"]
takeaways:
  - "The core manufacturing KPIs span output (throughput, OEE), quality (scrap, rework, first-pass yield), and cost (cost per unit, cost of goods manufactured)."
  - "The usual gap is that the plant tracks operational KPIs and finance tracks cost, in separate systems, so the two never reconcile."
  - "A governed Power BI model joins production data to cost data, so operational performance and its financial effect sit in one view."
  - "The result is a dashboard the plant uses hourly and finance trusts monthly, because both come from the same model."
faqs:
  - q: "What are the most important manufacturing KPIs?"
    a: "They fall into three groups. Output: throughput (units per period), OEE (overall equipment effectiveness), and capacity utilization. Quality: scrap rate, rework rate, and first-pass yield. Cost: cost per unit, cost of goods manufactured, and material and labor variances against standard. Many plants also track safety and on-time delivery. The right set depends on the operation, but the principle is to cover output, quality, and cost together, because optimizing one in isolation, pushing throughput at the expense of quality, for example, usually just moves the problem. A good manufacturing dashboard shows the three in relation to each other rather than as separate scorecards."
  - q: "Why do plant KPIs and finance numbers so often disagree?"
    a: "Because they live in different systems and are built for different audiences. The plant tracks operational KPIs, OEE, throughput, scrap, often in machine systems or spreadsheets updated by shift. Finance tracks cost and margin in the ERP, updated at close. The two are rarely connected, so the plant's view of a good month and finance's view of the cost can tell different stories, and nobody can trace a cost variance back to the operational cause. The disconnect is structural, not a reporting mistake, and it is exactly what a governed model that spans both production and cost data is built to fix."
  - q: "How do operational KPIs connect to financial results?"
    a: "Directly, once the data is joined. Scrap and rework drive up cost of goods manufactured and pull down gross margin. Downtime, captured in OEE availability, reduces throughput and raises cost per unit as fixed costs spread over fewer units. Material usage variance ties shop-floor consumption to the purchase-price and usage effects in the margin bridge. When production and cost data sit in one model, these links are explicit: you can drill from a margin miss into the operational KPI that caused it, or forward from a scrap problem into its cost. That is the difference between a plant dashboard and a dashboard the CFO also trusts."
  - q: "How does Power BI help build a manufacturing dashboard?"
    a: "By joining the production systems and the ERP into one governed model, so operational and financial KPIs are defined once and reconcile. A governed Power BI model pulls machine and production data alongside cost and inventory data, defines OEE, scrap, throughput, cost per unit, and cost of goods manufactured consistently, and presents them layered: a near-real-time operational view for the plant and a cost-and-margin view for finance, from the same numbers. The plant can act within the shift; finance can reconcile at close; and either can drill from a KPI into the detail, because it is one model rather than two disconnected systems."
---

Manufacturing has no shortage of KPIs; what it usually lacks is one place where the plant's operational numbers and finance's cost numbers agree. The plant watches OEE, throughput, and scrap; finance watches cost per unit and margin; and the two live in separate systems that never reconcile. A manufacturing dashboard worth building is not another scorecard, it is the governed model that joins production to cost so both sides read the same numbers.

## The core KPIs

Three groups, read together. Output: throughput, [OEE](/blog/oee-overall-equipment-effectiveness-in-power-bi), capacity utilization. Quality: scrap rate, rework, first-pass yield. Cost: cost per unit, [cost of goods manufactured](/blog/cost-of-goods-manufactured-in-power-bi), and variances against standard. Optimizing one in isolation, throughput at the expense of quality, usually just moves the problem, so the dashboard shows them in relation.

## Why the two sides disagree

Plant KPIs live in machine systems and shift spreadsheets; finance cost lives in the ERP at close. Unconnected, the plant's good month and finance's cost view tell different stories, and no one can trace a cost variance to its operational cause. The disconnect is structural, which is what a model spanning both is built to fix.

## Operational KPIs are financial results

Scrap and rework raise [COGM](/blog/cost-of-goods-manufactured-in-power-bi) and cut [gross margin](/blog/gross-margin-analysis-in-power-bi). Downtime cuts throughput and raises cost per unit as fixed costs spread over fewer units. Material usage ties the shop floor to the [variance](/blog/variance-analysis-in-power-bi) bridge. Joined in one model, you drill from a margin miss into the operational cause, or forward from scrap into its cost.

## Building it in a governed model

A governed Power BI model pulls production systems and the ERP together, defines the operational and financial KPIs once, and presents them layered: a near-real-time plant view and a cost-and-margin view for finance, from the same numbers. The plant acts within the shift; finance reconciles at close; either drills into the detail.

This is what we build for [manufacturers](/blog/power-bi-for-manufacturing) in [Power BI for finance](/power-bi-for-finance) and operations. A short [Power BI assessment](/pricing/power-bi-assessment) builds a first governed model on your own data in about two weeks.
