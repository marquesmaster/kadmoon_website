---
title: "Contribution margin: the number pricing and mix decisions turn on"
description: "Contribution margin strips out variable cost to show what each sale contributes to fixed costs and profit. How it differs from gross margin, why it drives pricing and mix decisions, and how a governed Power BI model keeps it consistent."
category: "Power BI"
primaryKeyword: "contribution margin"
date: "2026-12-05"
tags: ["contribution margin", "gross margin", "pricing", "finance", "Power BI"]
takeaways:
  - "Contribution margin is revenue minus variable costs: what each sale contributes toward covering fixed costs and then profit."
  - "It differs from gross margin because it is built on the fixed-versus-variable split, not the direct-versus-indirect split, so the two can tell different stories."
  - "It is the number behind pricing, discounting, and product-mix decisions, because it shows what an extra unit actually adds once variable cost is covered."
  - "Getting it right depends on classifying costs as fixed or variable consistently, which is exactly the kind of rule a governed model should hold once rather than per spreadsheet."
faqs:
  - q: "What is the difference between contribution margin and gross margin?"
    a: "They look similar but rest on different cost splits. Gross margin is revenue minus cost of goods sold, which uses the direct-versus-indirect distinction: it subtracts the direct cost of producing what you sold. Contribution margin is revenue minus variable costs, using the fixed-versus-variable distinction: it subtracts only costs that change with volume, which may include some costs that sit outside COGS, like variable selling costs, and may exclude some fixed costs that sit inside COGS, like factory rent. So the same product can show a healthy gross margin and a thinner contribution margin, or the reverse, and the two answer different questions. Gross margin is about production profitability; contribution margin is about what an extra sale adds."
  - q: "Why does contribution margin drive pricing and mix decisions?"
    a: "Because it shows what each additional unit actually contributes once its variable cost is covered. When you are deciding whether to take a discounted order, which products to push, or whether a line is worth keeping, the relevant number is not the fully loaded profit but the contribution: revenue minus the variable cost that the sale actually incurs. A product with a lower headline margin but high contribution can be more valuable than it looks, because it helps cover fixed costs. This is why contribution margin, not gross or net margin, is the right lens for pricing, discounting, and product-mix calls."
  - q: "How does Power BI help with contribution margin reporting?"
    a: "By holding the fixed-versus-variable cost classification once and applying it consistently. The hard part of contribution margin is not the subtraction; it is deciding which costs are variable and keeping that consistent across products and periods. In a governed Power BI model, that classification lives in one place, contribution margin is a defined measure, and you can see it by product, customer, and channel, and drill into the variable costs behind it. That turns it from a one-off analysis someone builds for a pricing meeting into a standing view the team can use for every mix and pricing decision."
---

Contribution margin is the number that pricing and product-mix decisions actually turn on, and it is often confused with gross margin, which leads teams to make the wrong call. Contribution margin is revenue minus variable costs: what each sale contributes toward covering fixed costs and, after those are covered, toward profit. The distinction from gross margin is not academic; it changes which products look worth pushing and which orders look worth taking.

## What it is, and how it differs from gross margin

Gross margin subtracts cost of goods sold, using the direct-versus-indirect split. Contribution margin subtracts variable costs, using the fixed-versus-variable split. Those are different lines. Some variable costs sit outside COGS, like variable selling expense; some fixed costs sit inside COGS, like factory rent. So a product can show a solid [gross margin](/blog/gross-margin-analysis-in-power-bi) and a thinner contribution margin, or the reverse, and each answers a different question: gross margin is about production profitability, contribution margin is about what one more sale adds.

## Why it drives decisions

When you decide whether to accept a discounted order, which lines to promote, or whether a product earns its place, the number that matters is the contribution, not the fully loaded profit. A line with a modest headline margin but high contribution can be more valuable than it looks, because it helps cover fixed costs that exist either way. Pricing, discounting, and mix are contribution-margin decisions. Using gross or net margin for them leads to dropping products that were actually helping.

## Keeping it consistent in a governed model

The real difficulty is the cost classification: which costs are variable, applied the same way across products and periods. In a governed Power BI model, that rule lives in one place, contribution margin is a defined measure, and you see it by product, customer, and channel, with the variable costs one drill away. It stops being a spreadsheet someone rebuilds for each pricing meeting and becomes a standing view, consistent with the [income statement](/blog/net-income-in-power-bi) and the rest of the margin picture.

This is part of what we build in [Power BI for finance](/power-bi-for-finance). A short [Power BI assessment](/pricing/power-bi-assessment) builds a first governed model on your own data in about two weeks, with the cost split settled.
