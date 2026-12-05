---
title: "EBITDA explained: how to calculate it, read it, and track it"
description: "EBITDA strips out financing and accounting choices to show operating profitability, which is why lenders and boards lean on it. How it is calculated, where it misleads, and how a governed Power BI model keeps it consistent across every report."
category: "Power BI"
primaryKeyword: "ebitda"
date: "2026-12-05"
tags: ["EBITDA", "finance", "profitability", "Power BI", "board reporting"]
takeaways:
  - "EBITDA is earnings before interest, taxes, depreciation, and amortization: a view of operating profitability before financing and accounting choices, which is why lenders and investors use it to compare businesses."
  - "There are two common ways to build it, up from net income or down from operating income plus depreciation and amortization, and both should land on the same number if the model is consistent."
  - "EBITDA is not cash flow: it ignores capital spending, working capital swings, interest, and taxes, so a healthy EBITDA can sit next to a real cash squeeze."
  - "Adjusted EBITDA is where comparability quietly breaks, because each add-back is a judgment; defining EBITDA and its adjustments once in a governed model keeps the number honest across reports."
faqs:
  - q: "How do you calculate EBITDA?"
    a: "Two ways that should agree. Building up from the bottom: start with net income, then add back interest, taxes, depreciation, and amortization. Building down from the top: start with operating income (EBIT), then add back depreciation and amortization. Both routes remove the effects of how the business is financed (interest), where it is taxed (taxes), and how it spreads the cost of its assets (depreciation and amortization), leaving a measure of operating profitability. If the two methods do not match, something in the model is inconsistent, usually where operating income is drawn or what is classified as operating versus non-operating, and that is worth fixing before anyone relies on the number."
  - q: "Why do lenders and investors care about EBITDA?"
    a: "Because it lets them compare the operating performance of businesses without the noise of different capital structures and tax situations. Two companies can earn the same operating profit but show very different net income because one carries more debt or sits in a higher-tax jurisdiction. Stripping interest and taxes makes the underlying operations comparable, and removing depreciation and amortization removes the effect of past investment decisions and accounting methods. That is also why debt covenants and valuations are often expressed as multiples of EBITDA. It is a useful lens, as long as everyone remembers what it leaves out."
  - q: "What is the difference between EBITDA and cash flow?"
    a: "EBITDA is often treated as a proxy for cash generation, and that is where people get burned. EBITDA ignores four things that cash flow does not: capital spending, changes in working capital, interest, and taxes. A business can show strong EBITDA while cash is draining into new equipment, into receivables that are not being collected, or out to lenders and tax authorities. The cash flow statement is what actually tracks cash. EBITDA is a profitability measure, not a cash measure, and the honest way to use it is alongside cash flow and working capital, not as a stand-in for them."
  - q: "What is adjusted EBITDA, and why be careful with it?"
    a: "Adjusted EBITDA takes EBITDA and adds back items management considers one-off or non-operating: restructuring costs, legal settlements, stock compensation, and so on. Used well, it gives a cleaner view of ongoing operations. Used loosely, it becomes a way to make results look better, because every add-back is a judgment and the adjustments are not standardized. The risk is that each report defines its adjustments slightly differently, and the number stops being comparable even inside the same company. The fix is governance: define EBITDA and each adjustment once, in one model, so the adjusted figure means the same thing everywhere it appears."
---

EBITDA is one of the most used and most misunderstood numbers in finance. It is simple to define and easy to misuse, and the gap between the two is where boards and lenders get misled. Understanding what it shows, and just as importantly what it hides, is the difference between a useful metric and a flattering one. For a finance team, the harder part is usually not the formula but keeping the number consistent across every report, which is where the model matters more than the math.

## What EBITDA is

EBITDA is earnings before interest, taxes, depreciation, and amortization. It takes profit and removes four things: the cost of how the business is financed (interest), where it is taxed (taxes), and how it accounts for the cost of its assets over time (depreciation and amortization). What is left is a view of operating profitability that is comparable across businesses with different debt loads, tax positions, and asset histories.

That comparability is the whole point. It is why lenders write covenants as multiples of EBITDA and why buyers value companies on it. It answers a specific question: how profitable are the core operations, before the effects of financing and accounting.

## The two ways to build it

There are two routes, and they should agree. Up from the bottom: net income plus interest, taxes, depreciation, and amortization. Down from the top: operating income plus depreciation and amortization. If they do not match, the model has an inconsistency, usually in what counts as operating versus non-operating, and that is a modeling problem to settle before the number is trusted.

## What it hides

EBITDA's strength, that it removes things, is also its danger. It ignores capital spending, so a business pouring cash into equipment looks the same as one that is not. It ignores working capital, so receivables piling up uncollected do not dent it. And it ignores interest and taxes, which are real cash out the door. A company can post healthy EBITDA while cash is draining away. That is why EBITDA belongs next to the [cash flow statement](/blog/statement-of-cash-flows-in-power-bi) and [working capital](/blog/working-capital-in-power-bi), not in place of them.

## Adjusted EBITDA, and where comparability breaks

Adjusted EBITDA adds back items management calls one-off: restructuring, legal settlements, stock compensation. Done carefully it clarifies ongoing performance. Done loosely it flatters, because each add-back is a judgment and nothing standardizes them. The quiet failure is that two reports define the adjustments differently and the number stops meaning the same thing. This is a governance problem, not a math problem.

## Keeping it honest in a governed model

The reason EBITDA drifts between reports is the same reason most finance numbers drift: it is recalculated in different places by different people. In a governed Power BI model, EBITDA and each adjustment are defined once, as measures, and every report that shows EBITDA reads that single definition. The board pack, the lender package, and the FP&A working file all agree, because they are the same calculation on the same data. You can show it by entity and segment, trend it, and drill from it to the lines that make it up, without anyone rebuilding it in a spreadsheet.

That consistency is part of what we build in [Power BI for finance](/power-bi-for-finance), and EBITDA usually lands first in the consolidated [board pack](/blog/the-board-pack-in-power-bi). A short [Power BI assessment](/pricing/power-bi-assessment) builds a first governed model on your own data, with EBITDA defined once, in about two weeks.
