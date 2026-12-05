---
title: "Variance analysis in Power BI: from the number to the reason"
description: "Variance analysis is only useful when it explains itself. How a governed Power BI model turns variances into a bridge you can read and drill, with price, volume, and mix separated instead of lumped into one gap."
category: "Power BI"
primaryKeyword: "variance analysis"
date: "2026-12-05"
tags: ["Power BI", "variance analysis", "FP&A", "finance", "variance bridge"]
takeaways:
  - "A variance is only useful when it carries its reason; a single over-budget number without a cause starts another round of digging rather than ending one."
  - "The variance bridge is the format finance leaders read fastest: it walks from last period or budget to this one, one driver at a time, so the movement is explained as it is shown."
  - "Lumping price, volume, and mix into one gap hides the real story; a governed model separates them so a flat revenue line that is actually a price gain offset by a volume loss reads as two facts, not one."
  - "Defining each variance once in the model keeps every report in agreement, and drillthrough lets the reader follow any gap down to the transactions behind it in the same place."
faqs:
  - q: "What is the difference between variance analysis and budget vs actual?"
    a: "Budget vs actual is the comparison; variance analysis is what you do with it. Budget vs actual lines up the plan against the result and shows the gap, and we cover how to build that reliably in the guide on budget vs actual reporting. Variance analysis is the next step: explaining why the gap exists. That means separating the gap into its drivers, such as price, volume, and mix for revenue, or rate and efficiency for labor, and following each one down to the activity behind it. A report that stops at the gap tells you something is off. Variance analysis tells you what moved and by how much, which is the part a finance leader can act on."
  - q: "What is a variance bridge, and why does it read better than a table?"
    a: "A variance bridge, often drawn as a waterfall, starts at one figure, last period or budget, and steps across to the current figure one driver at a time, with each step labeled and sized. Instead of a table of numbers the reader has to interpret, it shows the path: revenue was up this much on price, down this much on volume, up this much on a new product line, landing here. The eye follows the movement and the explanation arrives with it. In Power BI the waterfall is a native visual, and when it is built on a governed model the steps are measures, so the same bridge is reproducible every period rather than rebuilt by hand."
  - q: "How does Power BI separate price, volume, and mix in a revenue variance?"
    a: "By holding the components as data and defining each effect as its own measure. Revenue is price times quantity across a product and customer mix, so a change in total revenue is some combination of price moving, quantity moving, and the mix shifting toward higher or lower value lines. In a governed model these are calculated the same way every time from the underlying transactions, so the price effect, volume effect, and mix effect are each a number you can show and trust. The value is that a flat revenue total, which looks like nothing happened, can be revealed as a price gain cancelling a volume loss, which is two things happening that need different responses."
  - q: "Can the reader see the transactions behind a variance?"
    a: "Yes, and that is what separates analysis from a static report. In a Power BI model, drillthrough lets the reader move from a variance on a summary line down to the detail that makes it up, the accounts, cost centers, products, or individual transactions behind the gap. So when a line is unfavorable, the next question, which part of the business, is answered in the same report rather than in a separate pull from the accounting system. The explanation and the number live in one place, which is the point of doing the analysis in a model rather than in a spreadsheet exported once a month."
---

Most variance reports answer the wrong question. They show that actuals came in over or under, by how much, and in what account. That tells a finance leader something is off, which they usually already knew. The question that matters is why, and a variance that does not carry its reason just starts another round of digging. Variance analysis done well closes that gap: it shows the movement and the cause together, in a form that reads in seconds. A governed Power BI model is well suited to this, because the analysis stops being a monthly hand exercise and becomes something the model produces the same way every time.

## The bridge, not the table

The format that finance leaders read fastest is the variance bridge, usually drawn as a waterfall. It starts at one number, last quarter, budget, prior year, and walks across to the current number one driver at a time. Each step is labeled and sized, so the reader sees revenue rise on price, fall on volume, rise again on a new product line, and land where it landed. The explanation arrives with the picture instead of after it.

A table of variances makes the reader do that work in their head. A bridge does it for them. In Power BI the waterfall is a native visual, and on a governed model each step is a measure rather than a cell someone typed, so the same bridge rebuilds itself every period on current data. That is the difference between a chart you make once for a board meeting and a view the team opens whenever a number moves.

## Separating the drivers

The weakest variance reports lump everything into one gap. Revenue is down $180,000 against plan, and that single line hides the real story. Revenue is price times quantity across a changing mix of products and customers, so a move in the total is almost always several moves at once. Price went up, volume went down, the mix shifted toward lower margin lines. Shown as one number, those cancel and confuse. Shown as three, they point at three different owners and three different actions.

A governed model separates them because the components are held as data and each effect is defined as its own measure, calculated the same way every period. A flat revenue total, which looks like a quiet month, can then be revealed as a price gain offsetting a volume loss, which is not quiet at all. The same applies below the line: a labor variance splits into rate and efficiency, a material variance into price and usage. The method is standard finance; the model is what makes it repeatable and current instead of a special analysis someone builds by hand when leadership asks.

## Define it once, agree everywhere

The reason variances turn into arguments is that different reports calculate them differently. One analyst nets out intercompany, another does not. One uses the original budget, another the reforecast. When the variance is defined once in the semantic model, with the budget version and the sign convention set there, every report that shows variance uses the same definition. The number on the board pack and the number in the FP&A team's working file agree, because they come from the same measure. That is less glamorous than the visual, and it is where most of the trust comes from.

## Following the gap down

A bridge tells you a line moved on volume. The next question is which part of the business, and in a static report that means a separate pull from the accounting system. In a Power BI model, drillthrough lets the reader move from the variance on a summary line down to the transactions behind it: the products, cost centers, or entries that make up the gap. The explanation and the number stay in one place, and the person reading the report can follow any variance to its cause without asking anyone to extract more data. This is the part that is hard to reproduce in a spreadsheet and easy in a model, and it is what turns a report people receive into one they use.

## Where it fits

Variance analysis is one piece of the finance reporting a governed model makes reliable, alongside [budget vs actual](/blog/budget-vs-actual-reporting-in-power-bi) and the consolidated [board pack](/blog/the-board-pack-in-power-bi). It is a core part of what we build in [Power BI for finance](/power-bi-for-finance): the model where revenue, margin, and their drivers are each defined once, and the reports read from it in agreement.

A short [Power BI assessment](/pricing/power-bi-assessment) connects to your accounting system, builds a first governed model, and produces a working variance view on your own data in about two weeks, so you can see the bridge on your own numbers before committing to the full build.
