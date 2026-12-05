---
title: "Working capital: what it is, and how to see it move in Power BI"
description: "Working capital is the cash tied up in running the business day to day, and it is where growth quietly consumes cash. What it measures, how the cash conversion cycle breaks it down, and how a governed Power BI model makes it visible."
category: "Power BI"
primaryKeyword: "working capital"
date: "2026-12-05"
tags: ["working capital", "cash conversion cycle", "cash flow", "finance", "Power BI"]
takeaways:
  - "Working capital is current assets minus current liabilities: the cash tied up in receivables and inventory, net of what suppliers are financing for you."
  - "It is where growth consumes cash quietly, because selling more usually means more receivables and inventory before the cash comes back."
  - "The cash conversion cycle breaks working capital into days: how long inventory sits, how long customers take to pay, and how long you take to pay suppliers."
  - "A governed Power BI model turns working capital from a quarter-end figure into a trend you can drill into by component, customer, and supplier."
faqs:
  - q: "What is working capital and how is it calculated?"
    a: "Working capital is current assets minus current liabilities. In practical terms it is the cash tied up in the day-to-day operating cycle: money owed by customers (receivables) and money sitting in inventory, offset by money you owe suppliers (payables) who are effectively financing part of it. Net working capital focuses on the operating items, receivables plus inventory minus payables. A positive and growing working capital balance means more cash is tied up in operations; the goal for most businesses is to run the operating cycle efficiently so less cash is trapped in it at any time."
  - q: "Why does growth consume cash through working capital?"
    a: "Because selling more usually means funding more before the cash returns. To grow, you often build more inventory and extend more credit to customers, so receivables and inventory rise ahead of the cash coming back in. Suppliers finance some of it through payables, but rarely all. The result is that a fast-growing, profitable business can be starved of cash, because each new sale ties up working capital before it pays out. This is one of the most common reasons a growing company hits a cash wall despite good profit, and it is invisible on the income statement, which is why working capital is tracked separately."
  - q: "What is the cash conversion cycle?"
    a: "The cash conversion cycle expresses working capital in days: how many days of cash are tied up between paying for inputs and collecting from customers. It combines three measures. Days inventory outstanding (DIO): how long inventory sits before it sells. Days sales outstanding (DSO): how long customers take to pay. Days payable outstanding (DPO): how long you take to pay suppliers. The cycle is DIO plus DSO minus DPO. A shorter cycle means cash comes back faster; a longer one means more cash trapped in operations. Breaking working capital into these days shows exactly which lever, inventory, collections, or payment terms, is moving it."
  - q: "How does Power BI help manage working capital?"
    a: "By turning a quarter-end balance into a trend you can act on. A governed model tracks working capital and the cash conversion cycle over time, broken into its components, and lets you drill from the headline into the receivables by customer, the inventory by product, and the payables by supplier that drive it. Instead of learning at quarter-end that working capital crept up, you see which component moved and where, in a current view. That makes it operational: the collections team, the inventory planners, and the people managing supplier terms are working from the same numbers, one click from the detail."
---

Working capital is the cash tied up in running the business day to day, and it is where profit and cash drift apart most often. A business can be profitable and still run short of cash because that cash is trapped in receivables and inventory. Working capital measures exactly that, and the reason it is worth tracking closely is that it tends to move in the background, quietly, especially when a company is growing. Making it visible, and current, is where a governed model helps.

## What it measures

Working capital is current assets minus current liabilities. In operating terms it is the cash sitting in receivables and inventory, offset by the payables your suppliers are financing for you. Net working capital focuses on those operating items. A larger balance means more cash tied up in operations; running the cycle tightly means less cash trapped at any moment.

## Where growth consumes cash

Growth usually means funding more before the cash returns: more inventory to sell, more credit extended to customers, so receivables and inventory rise ahead of collection. Suppliers cover some of it through payables, rarely all. That is why a growing, profitable business can hit a cash wall, and why it is invisible on the income statement. It shows up in working capital and in the [statement of cash flows](/blog/statement-of-cash-flows-in-power-bi).

## The cash conversion cycle

Working capital becomes actionable when expressed in days. The cash conversion cycle combines days inventory outstanding (how long inventory sits), [days sales outstanding](/blog/dso-days-sales-outstanding-in-power-bi) (how long customers take to pay), and days payable outstanding (how long you take to pay suppliers): DIO plus DSO minus DPO. A shorter cycle returns cash faster. Breaking the balance into these days shows which lever, inventory, collections, or payment terms, is actually moving it.

## Seeing it move in a governed model

The failure mode is learning at quarter-end that working capital crept up, with no view of why. A governed Power BI model tracks working capital and the cash conversion cycle over time, split into components, and drills from the headline into receivables by customer, inventory by product, and payables by supplier. For the collections side, the detail connects to [AR aging](/blog/cash-flow-and-ar-aging-in-power-bi). It becomes operational: the people managing collections, inventory, and supplier terms work from one current set of numbers, a click from the detail.

This is part of the cash and working capital reporting we build in [Power BI for finance](/power-bi-for-finance). A short [Power BI assessment](/pricing/power-bi-assessment) builds a first governed model on your own data in about two weeks.
