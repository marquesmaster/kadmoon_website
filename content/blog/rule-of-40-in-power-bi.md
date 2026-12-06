---
title: "The Rule of 40: balancing SaaS growth against profitability"
description: "The Rule of 40 says a healthy software business should have growth rate plus profit margin of at least 40%. What it captures, where it misleads, and how a governed Power BI model tracks it with the inputs behind it."
category: "Power BI"
primaryKeyword: "rule of 40"
date: "2026-12-06"
tags: ["rule of 40", "SaaS metrics", "growth", "profitability", "Power BI"]
takeaways:
  - "The Rule of 40 says a software company's revenue growth rate plus its profit margin should be at least 40%."
  - "It captures the trade-off between growth and profitability: you can grow fast and burn, or grow slower and profit, but the sum should clear the bar."
  - "The margin you use matters: EBITDA, free cash flow, or operating margin give different readings, so the definition has to be stated."
  - "A governed Power BI model computes the Rule of 40 from consistent growth and margin inputs, and shows the two components, not just the sum."
faqs:
  - q: "How is the Rule of 40 calculated?"
    a: "You add your revenue growth rate to your profit margin, and the result should be at least 40%. For example, a company growing revenue 30% a year with a 10% profit margin scores 40 and clears the bar; one growing 15% with a 25% margin also scores 40. The idea is that growth and profitability are both valuable and partly substitutable, so a healthy software business can trade one for the other as long as the combination stays strong. The metric is most associated with SaaS because subscription businesses often choose to sacrifice near-term profit for growth, and the Rule of 40 is a quick test of whether that trade is paying off."
  - q: "Which growth rate and which margin should you use?"
    a: "This is where the metric needs definition, because different inputs give different scores. Growth is usually year-over-year recurring revenue growth, ARR or revenue, but you should be consistent about which. For margin, the common choices are EBITDA margin, free cash flow margin, or operating margin, and they can differ a lot for the same company, especially where capital spending or stock compensation is significant. Free cash flow margin is often considered the most honest because it reflects actual cash, while EBITDA can flatter. The Rule of 40 is only comparable if everyone uses the same definitions, so stating which growth and which margin you mean is part of using it properly."
  - q: "What are the limitations of the Rule of 40?"
    a: "It is a rule of thumb, not a law, and it hides as much as it reveals in a single number. A score of 40 from 40% growth and 0% margin is a very different business from 40 from 10% growth and 30% margin, even though both clear the bar, so the components matter as much as the sum. It also suits scaled businesses better than very early-stage ones, where high growth off a small base can produce misleading scores. And it says nothing about retention or unit economics underneath. It is a useful headline balance check, best read with the growth and margin shown separately and alongside the other SaaS metrics."
  - q: "How does Power BI help track the Rule of 40?"
    a: "By computing it from consistent, defined inputs and showing the two components over time. The risk with the Rule of 40 is that growth and margin get pulled from different places with different definitions, so the score is not comparable period to period. A governed Power BI model defines the growth rate and the chosen margin once, computes the score automatically, and trends it alongside its two inputs, so you can see whether a steady score is coming from stable growth and margin or from one rising as the other falls. Because it reads from the same model as ARR, retention, and the rest, the inputs agree with every other metric."
---

The Rule of 40 is the quick test investors apply to software businesses: revenue growth rate plus profit margin should be at least 40%. It captures a real trade-off, growth and profitability are both valuable and partly interchangeable, and it is a useful headline balance check. It is also easy to misread, because the same score can describe very different businesses, and because the margin you choose changes the answer. A governed model keeps the inputs consistent and shows the components, not just the sum.

## What it says

Add revenue growth to profit margin; aim for 40 or more. 30% growth with a 10% margin scores 40; so does 15% growth with a 25% margin. The point is that a healthy business can trade growth for profit or the reverse, as long as the combination stays strong. It is most associated with SaaS because subscription businesses often spend near-term profit to grow.

## Which inputs

The score depends on definitions. Growth is usually year-over-year recurring revenue ([ARR](/blog/arr-annual-recurring-revenue-in-power-bi) or revenue) growth. Margin can be [EBITDA](/blog/ebitda-explained-and-in-power-bi), free cash flow, or [operating margin](/blog/operating-margin-in-power-bi), and these differ, sometimes a lot, for the same company. Free cash flow margin is often the most honest. The Rule of 40 is only comparable when everyone uses the same inputs, so stating them is part of using it.

## What it hides

A 40 from 40% growth and 0% margin is not the same business as a 40 from 10% growth and 30% margin, so the components matter as much as the sum. It suits scaled businesses more than early-stage ones, and it says nothing about [retention](/blog/net-revenue-retention-in-power-bi) or unit economics underneath. It is a headline check, not a verdict.

## Tracking it in a governed model

The risk is that growth and margin come from different places with different definitions, so the score is not comparable over time. A governed Power BI model defines the growth rate and chosen margin once, computes the score automatically, and trends it with its two components, so you can see whether a steady score reflects stable inputs or one rising as the other falls, all from the same model as the rest of the [SaaS metrics](/blog/saas-metrics-dashboard-in-power-bi).

This is part of what we build for [SaaS and subscription businesses](/blog/power-bi-for-saas-and-subscription-businesses) in [Power BI for finance](/power-bi-for-finance). A short [Power BI assessment](/pricing/power-bi-assessment) builds a first governed model on your own data in about two weeks.
