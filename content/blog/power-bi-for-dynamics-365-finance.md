---
title: "Power BI for Dynamics 365 Finance: the board pack beyond the standard reports"
description: "How to connect Power BI to Dynamics 365 Finance (Finance & Operations) and build the board pack, budget vs actual, and cash reporting beyond the built-in analytics, on one governed model in your own Microsoft tenant."
category: "Power BI"
primaryKeyword: "power bi dynamics 365"
date: "2026-11-30"
tags: ["Power BI", "Dynamics 365", "Finance and Operations", "ERP", "finance"]
takeaways:
  - "Dynamics 365 Finance is the enterprise ERP (Finance & Operations), distinct from Business Central; both run on Power BI, and the connection is native because both are Microsoft."
  - "The built-in analytics and workspaces are a start, but the consolidated board pack, budget vs actual across legal entities, and cross-entity cash reporting are where they run out."
  - "The modern path is the link from Dataverse to Microsoft Fabric or Synapse, which lands Finance data in a lakehouse that Power BI reads from; OData entities and BYOD are the alternatives."
  - "The connection is the easy part. The value is the governed model on top, where revenue, margin, and cash are defined once and agree across every report and legal entity."
  - "Everything runs in your own Microsoft tenant, on Dynamics 365 data you already own, with row-level security that travels with the model."
faqs:
  - q: "Is this the same as Power BI for Business Central?"
    a: "No, though both are Dynamics 365 and both are Microsoft. Dynamics 365 Finance, part of the Finance & Operations apps, is the enterprise ERP for larger, multi-entity organizations. Business Central is the ERP for small and mid-sized businesses. They store data differently and connect to Power BI through different paths, so the guides are separate. If you run Business Central, the companion guide covers it; this one is for Dynamics 365 Finance and Operations."
  - q: "How does Power BI connect to Dynamics 365 Finance?"
    a: "The modern, recommended path is the link from Dataverse to Microsoft Fabric, or Azure Synapse Link, which replicates Finance & Operations data into a lakehouse on a schedule, and Power BI reads from there. This keeps reporting queries off the live ERP and gives the model history and scale. For smaller or more targeted needs, OData data entities expose Finance data to Power BI directly, and Bring Your Own Database (BYOD) can export entities to an Azure SQL database the model reads. The right path depends on data volume, how much history you need, and how current the reporting has to be."
  - q: "Can it consolidate across legal entities?"
    a: "Yes, and for a multi-entity Dynamics 365 Finance deployment this is usually the main reason to build a governed model. Finance keeps each legal entity separate, and a consolidated board pack means aligning the chart of accounts and defining the measures once so every entity reads the same way. The model does that consolidation, and row-level security controls who sees which entity. This is far more reliable than consolidating entity-by-entity exports each month, and it is work the standard workspaces are not built to do across entities."
  - q: "We already have the Finance workspaces and analytics. Why build more?"
    a: "The built-in workspaces and embedded analytics are useful for standard operational views inside Finance, and worth using. They are not the consolidated board pack with revenue, margin, and cash next to each other, across legal entities, against budget and last year, with the variances explained. A governed Power BI model reads Finance once, defines each number in one place, and lets every report agree, which is the part the standard analytics is not designed for, especially across entities."
---

Dynamics 365 Finance runs the enterprise, and it ships workspaces and embedded analytics to go with it. But when the CFO asks for the consolidated board pack, across legal entities, against budget and last year, the standard analytics runs out and the work goes to exports and Excel. Being Microsoft, Finance connects to Power BI natively. What takes the time, and delivers the value, is the governed model you build on top. This is one of our [Power BI for your ERP](/blog/power-bi-for-your-erp) guides.

## First, which Dynamics 365 is this

Dynamics 365 Finance, part of the Finance & Operations apps, is the enterprise ERP for larger, multi-entity organizations. It is not the same product as Business Central, the ERP for small and mid-sized businesses, and the two connect to Power BI differently. If you run the smaller product, the Business Central guide covers it. This guide is for Dynamics 365 Finance and Operations.

## Where the standard analytics runs out

The Finance workspaces and embedded reports answer standard operational questions inside one area and one entity. They are not the consolidated board pack. The moment finance needs revenue and margin next to cash, across legal entities, against budget and the prior year with the variances explained, the standard analytics cannot get there. Each entity reports on its own, consolidation is manual, and the account structures have to be aligned by hand.

This is not a Dynamics shortcoming. Operational ERP analytics and a governed board pack are different jobs. The fix is a model that reads Finance once and defines each number in one place.

## How Power BI connects to Dynamics 365 Finance

Because Finance is Microsoft, the paths are native.

**Link to Microsoft Fabric, or Synapse Link.** The modern, recommended path replicates Finance & Operations data from Dataverse into a Microsoft Fabric lakehouse (or Azure Synapse) on a schedule, and Power BI reads from there. This keeps reporting off the live ERP and gives the model history and scale.

**OData data entities.** For smaller or targeted needs, Finance exposes data entities over OData that Power BI reads directly.

**Bring Your Own Database (BYOD).** Finance can export entities to an Azure SQL database that the model reads, where a dedicated reporting store is preferred.

A week into most projects the data is flowing. The work that matters comes next.

## What finance builds on top

On Dynamics 365 Finance data, the reports that pay for themselves first are the ones finance assembles by hand today, and they are the use cases behind [Power BI for finance](/power-bi-for-finance):

- **The board pack:** revenue, gross margin, EBITDA, and cash in one governed view, consolidated across legal entities, against budget and last year.
- **Budget versus actual:** budget, actual, and a rolling forecast by dimension and department, tied to the Finance general ledger, with the drivers of each gap ranked.
- **Cash and working capital:** cash position, AR and AP aging, and the DSO, DPO, and cash conversion cycle, across entities.

## One governed model, in your own tenant

The reason these reports agree is that they all read one governed semantic model, where revenue, margin, and cash are each defined once as a measure. Build that model on Dynamics 365 Finance data, with the legal entities and financial dimensions carried through, and every report gets the same definition. Row-level security in the model controls who sees which entity, and because the rule lives in the model, every report inherits it.

Being Microsoft to Microsoft, the whole path, from Finance through Dataverse and Fabric to Power BI, stays in one stack you already license and own.

## Where to start

A short [Power BI assessment](/pricing/power-bi-assessment) connects to your Dynamics 365 Finance data, builds a first governed model and a working set of finance dashboards, and gives you a fixed quote for the full build before you commit. You see the dashboards on your own data in about two weeks. If the consolidated board pack still takes a week of exports across entities, that is the gap [Power BI consulting](/services/power-bi) is meant to close.
