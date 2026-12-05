---
title: "Return on equity and return on assets: reading how well capital works"
description: "ROE and ROA measure how much profit a business earns on the money invested in it. What each one tells you, why the gap between them is about leverage, and how a governed Power BI model trends them honestly."
category: "Power BI"
primaryKeyword: "return on equity"
date: "2026-12-05"
tags: ["return on equity", "return on assets", "ROE", "ROA", "Power BI"]
takeaways:
  - "Return on equity is net income over shareholders' equity: the profit earned on the owners' money. Return on assets is net income over total assets: the profit earned on everything the business uses."
  - "The gap between ROE and ROA is largely about leverage; debt can lift ROE without improving how well the business actually uses its assets."
  - "Both are only meaningful as trends and against peers, not as absolute numbers, and a high ROE driven by heavy debt is not the same as a high ROE from strong operations."
  - "A governed Power BI model trends both from the financial statements and lets you decompose ROE to see whether margin, asset use, or leverage is driving it."
faqs:
  - q: "What is the difference between ROE and ROA?"
    a: "Return on equity (ROE) is net income divided by shareholders' equity: how much profit the business earns on the money the owners have invested. Return on assets (ROA) is net income divided by total assets: how much profit it earns on everything it controls, financed by both equity and debt. ROE answers the owner's question, what return am I getting on my stake; ROA answers the operational question, how well does the business turn its asset base into profit regardless of how it is financed. Because assets are funded by equity plus debt, ROA is always less than or equal to ROE for a profitable business, and the gap between them reflects how much debt is in the mix."
  - q: "Why does the gap between ROE and ROA matter?"
    a: "Because it tells you how much of the return to owners is coming from leverage rather than from the business using its assets well. A company with little debt will have ROE and ROA close together. A company with heavy debt can show a high ROE while its ROA is modest, because borrowed money amplifies the return on the owners' smaller equity base. That is not automatically bad, leverage used well increases returns, but it also increases risk, and an impressive ROE built mostly on debt is a different thing from one built on strong operations. Looking at the two together keeps you from mistaking financial leverage for operational quality."
  - q: "What is a good ROE or ROA?"
    a: "It depends heavily on the industry, so absolute benchmarks mislead. Asset-light businesses can post high ROA because they need few assets to generate profit; asset-heavy businesses like manufacturers or utilities run lower ROA by nature. The same is true across sectors for ROE. What is useful is the trend over time and the comparison to similar businesses: ROE or ROA improving means capital is working harder; declining means the opposite. And a sudden jump in ROE without a matching jump in ROA is worth questioning, because it usually means more leverage, not better performance."
  - q: "How does Power BI help track ROE and ROA?"
    a: "By trending both from the financial statements and letting you break ROE into its drivers. In a governed model, net income, equity, and assets come from the same foundation, so the ratios are consistent and comparable across periods and entities. More usefully, a Power BI model can decompose ROE the way the DuPont analysis does, into profit margin, asset turnover, and leverage, so you can see whether a change came from better margins, more efficient use of assets, or simply more debt. That turns the ratio from a single number into an explanation of what is actually driving the return on capital."
---

Return on equity and return on assets are the two ratios that answer how hard a business's capital is working, and read together they separate real operational quality from the appearance of it. ROE looks impressive on its own and can be inflated by debt, which is exactly why it should never be read without ROA beside it. Both are simple to calculate and easy to misjudge if you treat a high number as automatically good.

## What each one measures

Return on equity is [net income](/blog/net-income-in-power-bi) divided by shareholders' equity: the profit earned on the owners' money. Return on assets is net income divided by total assets: the profit earned on everything the business uses, funded by equity and debt together. ROE is the owner's return; ROA is how well the asset base is turned into profit regardless of financing.

## The gap is leverage

Because assets are equity plus debt, ROA sits at or below ROE, and the gap reflects how much debt is in the mix. Low debt keeps them close. Heavy debt can lift ROE well above ROA, because borrowing amplifies the return on a smaller equity base. That is not automatically bad, but a high ROE built on debt carries more risk than one built on operations, and the two readings together keep you from mistaking leverage for quality.

## Benchmarks mislead; trends do not

Asset-light businesses post high ROA naturally; manufacturers and utilities run lower by design. Absolute targets across industries are a weak guide. The trend over time and the peer comparison are what matter, and a jump in ROE with no matching move in ROA almost always means more leverage, not better performance.

## Decomposing it in a governed model

In a governed Power BI model, net income, equity, and assets come from one foundation, so the ratios are consistent across periods and entities. More useful still, the model can break ROE into profit margin, asset turnover, and leverage, the DuPont decomposition, so you can see whether a change came from [margin](/blog/operating-margin-in-power-bi), from using assets harder, or from debt. The ratio becomes an explanation rather than a number.

This is part of what we build in [Power BI for finance](/power-bi-for-finance). A short [Power BI assessment](/pricing/power-bi-assessment) builds a first governed model on your own data in about two weeks.
