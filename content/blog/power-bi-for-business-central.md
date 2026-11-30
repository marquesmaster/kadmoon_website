---
title: "Power BI for Business Central: the finance reports beyond the built-in ones"
description: "How to connect Power BI to Dynamics 365 Business Central and build the board pack, budget vs actual, and cash reports the built-in content does not cover, on one governed model in your own Microsoft tenant."
category: "Power BI"
primaryKeyword: "power bi business central"
date: "2026-11-30"
tags: ["Power BI", "Business Central", "Dynamics 365", "finance", "dashboards"]
takeaways:
  - "Business Central ships built-in Power BI reports, but they stop at the standard views; the board pack, budget vs actual by dimension, and consolidated cash are where finance needs more."
  - "Because Business Central is Microsoft, the connection is native: API and OData web services for direct reads, and the link to Microsoft Fabric for data at scale."
  - "The connection is the easy part. The value is the governed model on top, where revenue, margin, and cash are defined once and agree across every report."
  - "The reports finance builds first are the monthly board pack, budget versus actual by dimension and department, and cash, AR aging, and the working-capital cycle."
  - "Everything runs in your own Microsoft tenant, on Business Central data you already own, with row-level security that travels with the model."
faqs:
  - q: "How does Power BI connect to Business Central?"
    a: "Because both are Microsoft, there are clean native paths. Business Central exposes its data through API pages and OData web services, which Power BI reads directly, and it ships built-in Power BI reports you can connect to your environment with little setup. For more history and faster refreshes, the link to Microsoft Fabric replicates Business Central data into a lakehouse that Power BI reads from, which keeps the live environment responsive. On-premises Business Central can also be read from its SQL database directly. The right path depends on data volume, how much history you need, and whether you are on the cloud or on-premises version."
  - q: "Business Central already has Power BI reports built in. Why build more?"
    a: "The built-in reports are a good start for standard views inside one area, and they are genuinely useful. They are not the consolidated board pack. The moment you need revenue and margin next to cash across companies, by dimension, against budget and last year, with the variances explained, you are past what the built-in content covers. A governed model reads Business Central once, defines each number in one place, and lets every report agree, which is the part the standard content is not built to do."
  - q: "Can Power BI report across multiple Business Central companies?"
    a: "Yes, and this is one of the main reasons to build a governed model rather than rely on per-company reports. The model consolidates the companies you choose, aligns the chart of accounts and dimensions, and defines the measures once so a consolidated board pack reads the same way for every entity. Row-level security then controls who sees which company or dimension. Doing this in one model is far more reliable than merging per-company exports by hand each month."
  - q: "What reports do Business Central finance teams build first?"
    a: "The three that come up most are the monthly board pack (revenue, margin, EBITDA, and cash in one governed view, by company and dimension), budget versus actual by dimension and department tied back to the Business Central general ledger, and cash with AR aging and the working-capital cycle. These are the reports that are slow to assemble from the standard views and Excel, and they are where a governed Power BI model pays for itself first."
---

Dynamics 365 Business Central ships with Power BI reports built in, and they are a fair start. But when the CFO asks for the consolidated board pack, by company and dimension, against budget and last year, the built-in content runs out and the work goes back to exports and Excel. Business Central being a Microsoft product makes the connection to Power BI clean. What takes the time, and what delivers the value, is the model you build on top. This is one of our [Power BI for your ERP](/blog/power-bi-for-your-erp) guides.

## Where the built-in content runs out

The standard Business Central Power BI reports answer standard questions inside one area: sales, finance, inventory. They are useful and worth turning on. They are not the board pack. The moment finance needs revenue and margin next to cash, consolidated across companies, sliced by dimension, against budget and the prior year, the built-in content cannot get there. Each company reports on its own, the consolidation is manual, and the dimensions that matter to your business are not lined up across entities.

This is not a Business Central shortcoming. Operational ERP reporting and a governed board pack are different jobs. The fix is a model that reads Business Central once and defines each number in one place.

## How Power BI connects to Business Central

Because both are Microsoft, the paths are native and the connection is rarely the hard part.

**API and OData web services.** Business Central exposes its data through API pages and OData, which Power BI reads directly. For many finance models, reading through the API on a scheduled refresh is enough.

**The link to Microsoft Fabric.** Once you need years of history, faster refreshes, or you do not want reporting queries on the live environment, the Business Central link to Microsoft Fabric replicates data into a lakehouse that Power BI reads from. This keeps Business Central responsive for the people working in it and gives the model a clean, fast source.

**SQL, for on-premises.** On-premises Business Central can be read from its SQL database directly, which suits teams that still run the server edition.

A week into most projects the data is flowing. The work that matters comes next.

## What finance builds on top

On Business Central data, the reports that pay for themselves first are the ones finance assembles by hand today:

- **The board pack.** Revenue, gross margin, EBITDA, and cash in one governed view, consolidated across companies and dimensions, against budget and last year.
- **Budget versus actual.** Budget, actual, and a rolling forecast by dimension and department, tied back to the Business Central general ledger, with the drivers of each gap ranked rather than hunted for.
- **Cash and working capital.** Cash position, AR and AP aging, and the DSO, DPO, and cash conversion cycle, read from the same Business Central data that runs billing and collections.

These are the use cases behind [Power BI for finance](/power-bi-for-finance), and they are what a Business Central finance team opens every morning once the model is in place.

## One governed model, in your own tenant

The reason these reports agree with each other is that they all read one governed semantic model, where revenue, margin, and cash are each defined once as a measure. Build that model on Business Central data and every report that uses it gets the same definition. Row-level security in the model controls who sees which company or dimension, and because the rule lives in the model, every report inherits it.

All of it runs in your own Microsoft tenant, on Business Central data you already own. Being Microsoft to Microsoft, the whole path, from Business Central through Fabric to Power BI, stays inside one stack you already license and control.

## Where to start

The honest way to start is small and fixed. A short [Power BI assessment](/pricing/power-bi-assessment) connects to your Business Central data, builds a first governed model and a working set of finance dashboards, and gives you a fixed quote for the full build before you commit. You see the dashboards on your own Business Central numbers in about two weeks, and you decide from there.

If Business Central runs your business and the consolidated board pack still takes a week of exports, that is the gap [Power BI consulting](/services/power-bi) is meant to close. The data is already yours, inside Microsoft. What is missing is the one governed model that turns it into reports finance trusts.
