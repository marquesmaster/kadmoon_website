---
title: "Sales and operations planning software: what it needs to do"
description: "A guide to sales and operations planning software: the monthly cycle it supports, the data it needs, the options and when a custom tool fits."
category: "Internal Tools"
primaryKeyword: "sales and operations planning software"
tags: ["sales and operations planning software", "sales operations software", "demand planning", "supply planning"]
takeaways:
  - "Sales and operations planning is a monthly management cycle that reconciles the demand plan, the supply plan and the financial plan into one set of numbers."
  - "The software's value lies in holding a single version of those numbers at product family level, showing the gaps and recording the decisions and assumptions."
  - "The process must exist before the software, since a tool cannot create the cross-functional agreement that S&OP depends on."
faqs:
  - q: "What is sales and operations planning software?"
    a: "It is software that supports the S&OP cycle. It brings together the sales forecast, production and purchasing capacity, inventory and the financial plan, lets planners compare scenarios, highlights gaps between demand and supply, and records the plan that management approves."
  - q: "Can S&OP be run in spreadsheets?"
    a: "Yes, and many companies start that way. Spreadsheets work while the number of product families is small and one person consolidates the inputs. They become a problem when versions multiply, when consolidation takes most of the cycle and when nobody can trace how a number was produced."
  - q: "How is S&OP different from the planning inside an ERP?"
    a: "ERP planning is detailed and short term. It calculates what to buy and make for specific items and dates. S&OP is aggregated and medium term. It works with product families and months, and its purpose is a management decision about volume, capacity and inventory."
  - q: "Is S&OP software the same as sales operations software?"
    a: "No. Sales operations software supports the sales team with territories, quotas, pipeline reporting and commissions. S&OP software supports a cross-functional planning process between sales, operations and finance. The names are similar and the purposes differ."
---

Sales and operations planning software supports the monthly cycle in which a company agrees on one plan for demand, supply and money. The process is known as S&OP. Its purpose is to make sales, operations and finance work from the same numbers and to bring imbalances to management while there is still time to act. This article describes the cycle, what the software has to do at each step, the data it depends on, the options available and the conditions under which a custom planning tool is justified.

## The cycle the software supports

S&OP follows a fixed monthly sequence. The names of the steps vary between companies and the structure is consistent.

1. **Data gathering.** Actual sales, production, inventory and backlog for the closed month are collected, and forecast accuracy is measured.
2. **Demand review.** Sales and marketing update the forecast for the coming months, over a horizon long enough to change capacity, often a year or more, including promotions, new products and known customer changes. The output is an unconstrained demand plan.
3. **Supply review.** Operations checks the demand plan against capacity, materials, labor and suppliers, and identifies where demand cannot be met or where capacity will sit idle.
4. **Reconciliation.** A cross-functional group reviews the gaps, prepares options with their costs, and translates the plan into revenue, margin and inventory value for finance.
5. **Executive review.** Management decides on the open issues and approves one plan, which then guides purchasing, production and hiring.

The work is done at the level of product families and months. Item-level and day-level planning belongs to the ERP and to scheduling.

## What the software has to do

At each step, sales and operations planning software has a specific job.

- **Hold one version of the numbers.** The demand plan, the supply plan and the financial view share the same data. A change to the forecast is visible to everyone.
- **Aggregate and disaggregate.** Planners work with families and regions. The system rolls item history up to families and breaks family plans down again using defined proportions.
- **Convert units.** The same plan has to be shown in units for operations, in hours for capacity and in dollars for finance.
- **Compare demand with capacity.** A rough-cut check by resource and month shows overloads and gaps. It does not need the precision of detailed scheduling.
- **Project inventory.** Opening stock plus planned supply minus planned demand gives the projected inventory per family and month, compared with a target.
- **Support scenarios.** Planners copy the plan, change an assumption such as a large order or an added shift, and compare the outcomes side by side.
- **Record assumptions and decisions.** The reason a forecast was raised and the decision taken in the executive review are stored with the plan.
- **Measure.** Forecast accuracy and bias, plan attainment and inventory against target are calculated each cycle.

The last two items are the ones spreadsheets handle worst and that give the process its memory.

## The data it depends on

A planning tool reads from other systems. Sales history, open orders, inventory, bills of material and routings come from the ERP. Opportunities with a probability come from the CRM. Budgets come from finance. Capacity data may exist only in the heads of plant managers and has to be written down.

Data quality determines the result. Common problems include items without a product family, units of measure that differ between systems, history distorted by stockouts and one-time orders left in the baseline. Cleaning these is part of the project. The connection work follows the principles in the article on [ERP integration](/blog/erp-integration), and the planning concepts at the item level are covered in [planning software for manufacturing](/blog/planning-software-for-manufacturing).

## The options

| Option | Fits | Limit |
| --- | --- | --- |
| Spreadsheets | First cycles, few families, one planner | Manual consolidation, version conflicts, no audit of changes |
| Planning module of the ERP | Companies whose ERP includes adequate aggregate planning | Depends on the vendor's design and data structure |
| Dedicated planning suite | Large product ranges, several plants, statistical forecasting needs | Significant license and implementation effort |
| Custom planning tool | A defined process with company-specific units, rules and views | A scoped build, without advanced optimization engines |

Starting in spreadsheets is reasonable. It lets the company establish the meetings, the calendar and the roles before investing. The signal to move on is when the planner spends most of the cycle assembling files and little of it analyzing.

Dedicated planning suites are the right choice for companies with complex supply networks, large numbers of items and a need for statistical forecasting and optimization. Their vendors have invested for years in those engines, and reproducing them in a custom build would not be sensible.

## Common mistakes

Buying software to create the process is the most frequent mistake. S&OP is an agreement between functions, led by management. If sales does not own the forecast and executives do not attend the review, a tool changes nothing.

Planning in too much detail is the second. A plan built item by item over the full horizon cannot be reviewed by people. The aggregate level exists so that a management team can read the plan in one meeting.

The third is allowing two sets of numbers. If finance keeps a separate forecast, the S&OP plan is a parallel exercise and decisions are taken elsewhere.

The fourth is hiding bias. A forecast that is consistently high or low should be visible by family and by owner, so it can be corrected.

## When a custom tool fits

A mid-sized company often sits between the options. Spreadsheets no longer hold, and a planning suite is larger than the need. The company has a few dozen product families, one or two plants and a process that already works. It needs a shared place for the numbers, automatic loading of actuals, unit conversion, a capacity check, scenarios and a record of decisions.

That scope suits a custom build. Kadmoon delivers it as an [internal tool](/services/internal-tools) or as part of a [custom ERP](/services/erp): the planning data model, loading of history from the existing systems, the demand and supply views, inventory projection, scenario comparison, the measures and an approval step for the final plan. The build starts from a proven base, roughly half already built, and is tailored to the company's families, units and calendar. Advanced AI does the heavy lifting and senior engineers review every step. The scope is fixed before work starts, and delivery takes up to two months. Each system has an implementation fee and then a monthly subscription, hosted by Kadmoon. The client owns its data. See [pricing](/pricing) and the article on [replacing spreadsheets with internal tools](/blog/replace-spreadsheets-with-internal-tools).

If you are considering sales and operations planning software and your process already runs in spreadsheets, [book a 30-minute call](/contact). We will review the cycle with you and say whether a suite or a focused build is appropriate.
