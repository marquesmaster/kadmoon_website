---
title: "Net income: the bottom line, and what actually moves it"
description: "Net income is the bottom line, but the number on its own tells you little. How the income statement walks from revenue to net income, where it differs from EBITDA and operating income, and how a governed Power BI model makes each step readable."
category: "Power BI"
primaryKeyword: "net income"
date: "2026-12-05"
tags: ["net income", "income statement", "profitability", "finance", "Power BI"]
takeaways:
  - "Net income is what remains after every cost, including interest and taxes, so it reflects the whole business, not just operations."
  - "The number alone is not useful; the value is in the walk from revenue down to net income, where you can see which layer, cost of sales, operating expenses, financing, or tax, moved it."
  - "Net income differs from operating income and EBITDA because it includes financing and tax, which is why a profitable operation can still post a weak bottom line, and the reverse."
  - "A governed model that holds the full income statement lets you read net income as a path you can drill, not a single figure handed down at month-end."
faqs:
  - q: "What is the difference between net income, operating income, and EBITDA?"
    a: "They are three points on the same walk down the income statement. Operating income (EBIT) is profit from core operations, after cost of sales and operating expenses but before interest and taxes. EBITDA goes one step further back by adding depreciation and amortization to operating income, to show operating profitability before those accounting charges. Net income is the end of the walk: operating income minus interest, taxes, and any non-operating items. So a business can have healthy operating income and EBITDA but weak net income because of heavy interest or a large tax charge, or the reverse. Reading all three together tells you where profit is made and where it is lost."
  - q: "Why is net income on its own not very useful?"
    a: "Because it compresses the whole business into one figure and hides what moved it. A bottom line that fell could mean sales dropped, costs rose, margins compressed, interest jumped, or a one-time charge landed, and the single number cannot tell you which. The useful view is the income statement walk: revenue, then cost of sales to gross profit, then operating expenses to operating income, then interest and tax to net income. Seeing the layers shows where the change actually happened, which is the difference between knowing profit fell and knowing why."
  - q: "Is net income the same as cash?"
    a: "No, and treating it as cash is a common mistake. Net income is an accounting measure built on accrual rules: it records revenue when earned and costs when incurred, not when cash moves. It includes non-cash charges like depreciation and excludes cash events like loan repayments and capital spending. A business can report solid net income while cash is tight, or post a loss while cash is fine. That is exactly why the cash flow statement exists as a separate report, and why net income and cash flow belong side by side rather than one standing in for the other."
  - q: "How does Power BI help with net income reporting?"
    a: "By holding the full income statement as a governed model, so net income is the readable end of a walk rather than a figure dropped in at month-end. Each layer, revenue, cost of sales, operating expenses, financing, tax, is defined once and consistent across reports, and you can drill from net income down into the line that moved it, and from there to the transactions. You can also show it by entity and segment, and compare it to budget and prior year in the same view. That turns the bottom line from a number people receive into one they can interrogate without pulling a separate report."
---

Net income is the number everyone asks for and the one that explains itself the least. It is the bottom line, what remains after every cost, including interest and taxes. That makes it a true measure of what the business kept, and a poor one for understanding why. The figure on its own compresses the entire business into a single result. The value is in the walk that produces it, and that walk is where a governed model earns its place.

## What net income is

Net income is profit after everything: cost of sales, operating expenses, interest, taxes, and any non-operating items. Because it includes financing and tax, it reflects the whole business and not only operations, which is both its strength and its limit. It is the end of the income statement, the figure that flows into retained earnings.

## Read the walk, not the number

A bottom line that moved could be sales, cost of sales, operating expenses, interest, tax, or a one-off, and the single figure cannot say which. The income statement walk can: revenue, less cost of sales to gross profit, less operating expenses to operating income, less interest and tax to net income. Seeing the layers is the difference between knowing profit fell and knowing where. This is why net income belongs next to [operating income and EBITDA](/blog/ebitda-explained-and-in-power-bi), which are earlier points on the same walk.

## Net income is not cash

Net income is accrual accounting: revenue when earned, costs when incurred, including non-cash charges like depreciation and excluding cash events like loan repayments and capital spending. A business can show solid net income while cash is tight. That is why the [statement of cash flows](/blog/statement-of-cash-flows-in-power-bi) is a separate report and why the two belong together.

## Making it readable in a governed model

Net income drifts and surprises when it arrives as a single figure at close with no path behind it. In a governed Power BI model, the full income statement is defined once: each layer is a measure, consistent across reports, and net income drills down into the line that moved it and on to the transactions. You show it by entity and segment, against budget and last year, in one view. The bottom line becomes something the team can interrogate rather than simply receive.

That income statement model is core to [Power BI for finance](/power-bi-for-finance), and it is usually where the first [board pack](/blog/the-board-pack-in-power-bi) starts. A short [Power BI assessment](/pricing/power-bi-assessment) builds it on your own data in about two weeks.
