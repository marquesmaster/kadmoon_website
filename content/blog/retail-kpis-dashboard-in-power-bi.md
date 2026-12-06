---
title: "Retail KPIs: the dashboard that connects sales, inventory, and margin"
description: "Retail runs on a handful of KPIs that only make sense together: sales, same-store growth, sell-through, GMROI, and margin. How a governed Power BI model puts them on one foundation, by store and channel."
category: "Power BI"
primaryKeyword: "retail kpis"
date: "2026-12-06"
tags: ["retail kpis", "retail dashboard", "same store sales", "GMROI", "Power BI"]
takeaways:
  - "The core retail KPIs span sales (comparable or same-store sales, sales per square foot), inventory (sell-through, weeks of supply, GMROI), and margin."
  - "They only tell the truth together: sales growth funded by margin-destroying markdowns is a different story from healthy growth."
  - "Same-store (comparable) sales isolate organic growth by excluding new and closed locations, which is why they are the number investors watch."
  - "A governed Power BI model joins POS, inventory, and finance data so retail KPIs reconcile across store, channel, and period."
faqs:
  - q: "What are the most important retail KPIs?"
    a: "They fall into three groups that must be read together. Sales: total sales, comparable (same-store) sales growth, sales per square foot, and conversion rate. Inventory: sell-through rate, weeks of supply, inventory turnover, and GMROI. Margin: gross margin and markdown rate. Many retailers also track average transaction value and units per transaction. The principle is that no single group is sufficient: strong sales growth means little if it came from markdowns that gutted margin, and high margin means little if inventory is not turning. A good retail dashboard shows sales, inventory, and margin in relation, so you see not just what sold but whether it sold profitably."
  - q: "What are same-store or comparable sales?"
    a: "Same-store sales, also called comparable or comp sales, measure sales growth from locations that have been open for a comparable period, typically at least a year, excluding newly opened and recently closed stores. The point is to isolate organic growth from growth that simply comes from adding locations. A retailer can grow total sales by opening stores while its existing stores decline, which is a warning sign the headline hides. That is why comparable sales are the number investors and operators watch most closely for retail health, and why a retail dashboard should show both total and comparable sales, not just the top line."
  - q: "How do retail KPIs connect to each other?"
    a: "Tightly, which is the whole reason to put them in one model. Sell-through drives reorder and markdown decisions; markdowns show up in margin and markdown rate; margin and inventory together give GMROI; inventory levels drive weeks of supply and turnover. A markdown taken to clear slow sell-through improves inventory health but costs margin, so the KPIs move against each other and the trade-off is only visible when they sit together. Reading them in separate reports hides these links; reading them in one dashboard lets you see, for example, that a strong comp-sales month was actually driven by discounting that pulled GMROI down."
  - q: "How does Power BI help build a retail dashboard?"
    a: "By joining point-of-sale, inventory, and finance data into one governed model so the KPIs are defined once and reconcile across store, channel, and period. Retail data is notoriously fragmented, POS in one system, inventory in another, finance in the ERP, so KPIs built separately disagree. A governed Power BI model brings them together, defines comparable sales, sell-through, GMROI, margin, and the rest consistently, and presents them layered: a chain-level view for leadership and store- or SKU-level drill-downs for operators. Because it is one model, a sales number ties to the margin and inventory behind it, and omnichannel sales reconcile across stores and ecommerce."
---

Retail lives or dies on a handful of KPIs, and their defining feature is that none of them means anything alone. Sales growth funded by margin-destroying markdowns is not the same as healthy growth; high margin on inventory that will not turn is not health either. A retail dashboard worth building is the one place sales, inventory, and margin sit together and reconcile, so the trade-offs between them are visible rather than hidden across separate reports.

## The core KPIs

Three groups, read together. Sales: total and comparable (same-store) sales, sales per square foot, conversion. Inventory: [sell-through](/blog/sell-through-rate-in-power-bi), weeks of supply, [turnover](/blog/inventory-turnover-in-power-bi), [GMROI](/blog/gmroi-in-power-bi). Margin: [gross margin](/blog/gross-margin-analysis-in-power-bi) and markdown rate. No group is sufficient alone, which is why the dashboard shows them in relation.

## Same-store sales

Comparable sales measure growth from locations open a comparable period, excluding new and closed stores, to isolate organic growth. A retailer can grow total sales by opening stores while existing stores decline, a warning the headline hides. It is the number investors watch, so the dashboard shows both total and comparable.

## The KPIs move against each other

Sell-through drives markdowns; markdowns hit margin; margin and inventory give GMROI; inventory drives weeks of supply. A markdown to clear slow sell-through helps inventory but costs margin, so the trade-off is only visible when the KPIs sit together. A strong comp-sales month can turn out to be discounting that pulled GMROI down, which separate reports would hide.

## Building it in a governed model

Retail data is fragmented, POS, inventory, and ERP in different systems, so separately built KPIs disagree. A governed Power BI model joins them, defines comparable sales, sell-through, GMROI, and margin once, and presents a chain-level view with store- and SKU-level drill-downs. One model means a sales number ties to the margin and inventory behind it, and omnichannel reconciles across stores and ecommerce.

This is what we build for [retail and ecommerce](/blog/power-bi-for-retail-and-ecommerce) in [Power BI for finance](/power-bi-for-finance) and operations. A short [Power BI assessment](/pricing/power-bi-assessment) builds a first governed model on your own data in about two weeks.
