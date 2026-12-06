---
title: "The balance sheet, explained and built in Power BI"
description: "The balance sheet is a snapshot of what a business owns, owes, and is worth. How the accounting equation holds it together, what it reveals that the P&L cannot, and how a governed Power BI model keeps it current and drillable."
category: "Power BI"
primaryKeyword: "balance sheet"
date: "2026-12-06"
tags: ["balance sheet", "financial statements", "working capital", "finance", "Power BI"]
takeaways:
  - "The balance sheet is a point-in-time snapshot of assets, liabilities, and equity, held together by assets equals liabilities plus equity."
  - "It shows position, not performance: what the business owns and owes now, which the income statement cannot tell you."
  - "The working capital, liquidity, and leverage that live on the balance sheet are where solvency and cash risk show up first."
  - "A governed Power BI model builds the balance sheet from the ledger so it is current, drillable, and reconciled with the other statements."
faqs:
  - q: "What is on a balance sheet?"
    a: "The balance sheet has three sections. Assets: what the business owns, split into current (cash, receivables, inventory) and non-current (property, equipment, intangibles). Liabilities: what it owes, split into current (payables, short-term debt) and non-current (long-term debt). Equity: the owners' residual interest, including contributed capital and retained earnings. It is a snapshot at a single date, not a period, and it always balances because of the accounting equation: assets equal liabilities plus equity. Every transaction affects at least two accounts to keep that equation true, which is the basis of double-entry accounting."
  - q: "What does the balance sheet show that the income statement does not?"
    a: "Position rather than performance. The income statement tells you whether you made a profit over a period; the balance sheet tells you what you own and owe at a moment, and therefore whether you can pay your obligations and how you are financed. A business can be profitable on the income statement while the balance sheet shows a cash crunch, mounting receivables, or dangerous leverage. Solvency and liquidity questions, can we pay our bills, how much debt are we carrying, how much cash is tied up in working capital, are balance-sheet questions. That is why the two statements are read together, not one instead of the other."
  - q: "What do you look for on a balance sheet?"
    a: "A few things. Liquidity: can current assets cover current liabilities (the current and quick ratios). Working capital: how much cash is tied up in receivables and inventory, net of payables. Leverage: how much debt relative to equity, and whether the business can service it. Trends in these over time matter more than any single reading. The balance sheet is also where you check the quality of what the income statement reports, for instance, whether rising profit is accompanied by rising receivables that are not being collected, which the balance sheet reveals and the P&L hides."
  - q: "How does Power BI help with the balance sheet?"
    a: "By building it from the general ledger in a governed model so it is current, drillable, and consistent with the other statements. A balance sheet in a spreadsheet is a point-in-time export that goes stale immediately and cannot be interrogated. In a governed Power BI model, the balance sheet is defined once, refreshes with the data, and lets you drill from a line into the accounts and transactions behind it, trend any item over time, and compute the liquidity, working capital, and leverage ratios from the same figures. Because net income flows from the income statement into retained earnings here, the model keeps the statements reconciled."
---

The balance sheet is the financial statement that answers the questions the income statement cannot: not whether you made money, but what you own, what you owe, and whether you can pay. It is a snapshot at a single moment, held together by the accounting equation, and it is where solvency, liquidity, and leverage show up first. A governed model turns it from a stale export into a current, drillable view reconciled with the rest of the statements.

## What it shows

Three sections: assets (what you own, current and non-current), liabilities (what you owe, current and non-current), and equity (the owners' residual). It always balances, assets equal liabilities plus equity, because of double-entry accounting. It is a point-in-time snapshot, unlike the [income statement](/blog/income-statement-in-power-bi) period, and one of [the three financial statements](/blog/the-three-financial-statements-in-power-bi).

## Position, not performance

The balance sheet shows whether you can meet obligations and how you are financed. A business can be profitable while the balance sheet shows a cash crunch or dangerous leverage. Solvency and liquidity are balance-sheet questions, which is why it is read with the P&L, not instead of it.

## What to look for

Liquidity (the [current and quick ratios](/blog/liquidity-ratios-current-and-quick-in-power-bi)), [working capital](/blog/working-capital-in-power-bi) tied up in receivables and inventory, and leverage. Trends matter more than single readings. The balance sheet also checks the quality of reported profit, rising profit alongside uncollected [receivables](/blog/dso-days-sales-outstanding-in-power-bi) is visible here and hidden on the P&L.

## Building it in a governed model

A governed Power BI model defines the balance sheet once from the ledger, refreshes it with the data, drills from any line into the transactions, trends items over time, and computes the ratios from the same figures. Net income flows into retained earnings here, keeping the statements reconciled.

This is part of what we build in [Power BI for finance](/power-bi-for-finance). A short [Power BI assessment](/pricing/power-bi-assessment) builds a first governed model on your own data in about two weeks.
