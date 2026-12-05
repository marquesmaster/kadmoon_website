---
title: "Cost of goods sold (COGS): what it includes and how to report it"
description: "COGS is the direct cost of what you sold, and getting the line right is what makes gross margin trustworthy. What belongs in it, what does not, and how a governed Power BI model keeps it consistent across products and periods."
category: "Power BI"
primaryKeyword: "cost of goods sold"
date: "2026-12-05"
tags: ["COGS", "cost of goods sold", "gross margin", "finance", "Power BI"]
takeaways:
  - "COGS is the direct cost of the goods or services you actually sold in a period: materials, direct labor, and the overhead tied to production, not the whole cost base."
  - "What you leave out matters as much as what you include; selling, general, and administrative costs are not COGS, and mixing them in quietly distorts gross margin."
  - "The usual formula is beginning inventory plus purchases minus ending inventory, which ties COGS to inventory accounting and makes inventory accuracy a reporting problem, not just an operations one."
  - "COGS is the line gross margin is built on, so defining it once in a governed model is what makes margin by product, customer, and period comparable instead of argued over."
faqs:
  - q: "What is included in cost of goods sold?"
    a: "The direct costs of producing or acquiring what you sold in the period. For a product business that means the materials, the direct labor that makes the product, and the manufacturing overhead tied to production, such as factory utilities and equipment depreciation. For a reseller it is mainly the purchase cost of the goods sold, plus freight-in. The key word is direct: COGS captures the cost of the things that actually left as sales, not the general cost of running the business. Getting the boundary right is what separates a trustworthy gross margin from a misleading one."
  - q: "What is not part of COGS?"
    a: "Selling, general, and administrative costs (SG&A) are the big exclusion: sales salaries and commissions, marketing, office rent, executive pay, and general administration are operating expenses, not cost of goods sold. Interest and taxes are not COGS either. The common mistake is letting some overhead or labor that is really general drift into COGS, which understates gross margin, or the reverse, parking production costs below the line, which overstates it. Because COGS sets the gross margin, a sloppy boundary does not just misstate one number; it distorts the margin analysis built on top of it."
  - q: "How is COGS calculated?"
    a: "The standard formula is beginning inventory plus purchases during the period minus ending inventory, which equals the cost of what was sold. This ties COGS directly to inventory accounting, which is why inventory accuracy is a reporting issue and not only an operations one: if the inventory count or valuation is off, COGS and gross margin are off with it. The method of valuing inventory (FIFO, weighted average, and so on) affects the number too, especially when costs are moving. For a services business the idea is the same but the inputs are direct labor and direct costs of delivery rather than physical inventory."
  - q: "How does Power BI help with COGS and margin reporting?"
    a: "By defining COGS once and applying it consistently across every cut of the data. The value of a governed model is that COGS, and the gross margin built from it, are calculated the same way whether you are looking at the whole company, one product line, one customer, or one period. That ends the common situation where product margin in one report disagrees with the consolidated margin in another because they drew or allocated costs differently. In a Power BI model, COGS is a defined measure, margin drills down to the products and transactions behind it, and the allocation rules live in one place instead of in each analyst's spreadsheet."
---

Cost of goods sold looks like a simple line, and it is the line that quietly decides whether your gross margin can be trusted. COGS is the direct cost of what you actually sold. Get its boundary right and margin analysis is solid. Get it wrong, by letting the wrong costs drift in or out, and every margin number built on top inherits the error. For most finance teams the difficulty is not the definition but keeping it consistent across products, customers, and periods, which is a modeling problem more than an accounting one.

## What COGS is

COGS is the direct cost of producing or acquiring the goods and services you sold in a period. For a product maker that is materials, the direct labor that builds the product, and the production overhead tied to it. For a reseller it is mostly the purchase cost of what was sold, plus freight to get it in. The defining word is direct: it is the cost of the things that left as sales, not the cost of running the business in general.

Subtract COGS from revenue and you get gross profit; divide that by revenue and you get [gross margin](/blog/gross-margin-analysis-in-power-bi). So COGS is the foundation the whole margin story stands on.

## What does not belong in it

The main exclusion is SG&A: sales commissions, marketing, rent, administration, and executive pay are operating expenses, not COGS. Interest and taxes are out too. The quiet failure is drift across that boundary. Let some general overhead slip into COGS and gross margin looks worse than it is; park production cost below the line and margin looks better than it is. Because margin is built on COGS, a fuzzy boundary distorts everything downstream, not just one figure.

## How it is calculated

The standard formula is beginning inventory plus purchases minus ending inventory. That ties COGS to inventory accounting, which means inventory accuracy is a reporting problem, not only a warehouse one: a bad count or valuation moves COGS and margin with it. The inventory valuation method matters too when costs are shifting. For a services business the shape is the same, with direct labor and direct delivery costs in place of physical stock.

## Where it goes wrong across reports

The common mess is that COGS is calculated differently in different places. One report allocates overhead one way, another another way, a third pulls from a slightly different source. Product-level margin then disagrees with the consolidated margin, and meetings turn into arguments about whose number is right instead of what the margin is telling you.

## Keeping it consistent in a governed model

A governed Power BI model fixes the cause by defining COGS once, as a measure, with the allocation rules in one place. Every view, whole company, product line, customer, period, uses that single definition, so the numbers agree and margin drills down to the products and transactions behind it. The allocation logic lives in the model, not in each analyst's spreadsheet, which is what makes margin analysis something the team acts on rather than debates.

That is part of what we build in [Power BI for finance](/power-bi-for-finance): COGS and margin defined once, consistent across every cut. A short [Power BI assessment](/pricing/power-bi-assessment) stands up a first governed model on your own data in about two weeks, with the cost boundary settled.
