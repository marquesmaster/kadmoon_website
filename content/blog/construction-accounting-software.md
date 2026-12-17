---
date: "2026-12-17"
title: "Construction accounting software: job cost, billing and WIP"
description: "How construction accounting software works: job cost by cost code, change orders, progress billing with retainage, the WIP report and when to build your own."
category: "ERP"
primaryKeyword: "construction accounting software"
tags: ["construction accounting software", "job costing software for construction", "work in progress report", "progress billing and retainage"]
takeaways:
  - "Construction accounting software is organized by job and cost code, and its main question is what each job will cost when it is finished, not only what has been spent so far."
  - "The work in progress report compares billings with earned revenue on every open job, and the over or under billing it shows is both a balance sheet entry and an early warning on cash and margin."
  - "A custom build fits when a contractor's billing rules, cost structure or reporting do not match a packaged product, and it should start with job cost and the WIP report before anything else."
faqs:
  - q: "What is construction accounting software?"
    a: "It is accounting software organized around jobs. Every cost is coded to a project and a cost code, revenue is usually recognized as work progresses, and billing follows the contract, often as monthly progress billing with retainage. Its central reports are job cost and work in progress."
  - q: "How is construction accounting different from regular accounting?"
    a: "A typical business sells and invoices a product or service in the same period. A contractor works on long contracts, bills in installments that rarely match the work performed, holds and pays retainage, and has to estimate the final cost of each job to report revenue and profit correctly."
  - q: "What is overbilling and underbilling in construction?"
    a: "Overbilling means a job has been billed for more than the revenue earned by the work performed. Underbilling means the work performed has earned more than what has been billed. Both are measured on the work in progress report and recorded on the balance sheet."
  - q: "How is percent complete calculated in construction accounting?"
    a: "The most common method is cost to cost: cost to date divided by the current estimate of total cost. A job with $750,000 spent out of an estimated $1,000,000 is 75 percent complete. Other methods exist, and the method used should be agreed with the company's CPA."
  - q: "Does a contractor need separate software for job costing?"
    a: "Not always. Some general accounting packages offer job or class tracking, which works for small jobs. Contractors with committed subcontracts, change orders, progress billing and a monthly WIP review usually need a system built around jobs, either a construction accounting product or a custom one connected to their ledger."
  - q: "What is certified payroll?"
    a: "Certified payroll is a weekly payroll report, signed by the contractor, that shows each worker's classification, hours and wages on a public project covered by prevailing wage law. Federal requirements come from the Davis-Bacon Act and related acts, and many states have their own rules."
---

Construction accounting software keeps the books of a contracting business by job. Every cost lands on a project and a cost code, every billing follows a contract, and the main reports answer two questions a general ledger cannot: what will this job cost when it is done, and have we billed ahead of the work or behind it. This article covers the modules such a system needs, walks through an example of a custom build screen by screen, explains the data model and integrations, compares packaged products with a custom system, and ends with how to scope a first version and the mistakes to avoid.

## What construction accounting software is and who uses it

General contractors, specialty subcontractors, civil and heavy contractors, and home builders all run long jobs with contracts that are billed in installments. The work performed in a month rarely matches what was billed in that month, costs are committed months before they are invoiced, and the final margin is only known at the end. A standard accounting package records transactions by account. A contractor needs them by job, cost code and cost type, with the committed and projected figures next to the actual ones.

Inside a construction company, several people work in the same system from different angles:

- **The controller or CFO** owns the month-end close, the work in progress (WIP) report, revenue recognition and the bonding and bank reporting that depends on it.
- **Project managers** own the budget, the change orders and the estimate of cost to complete on their jobs.
- **Accounts payable and receivable staff** enter subcontractor and supplier invoices against commitments, and prepare and send pay applications.
- **Payroll** posts labor cost by job and cost code, and produces certified payroll on public work.
- **Owners and executives** read the projected margin across all jobs and the cash position.

## The core modules

### Job cost by cost code

The budget for each job comes from the winning estimate, organized by cost code (concrete, structural steel, electrical) and cost type (labor, material, equipment, subcontract, other). If the estimate and the job cost system use the same codes, the budget can be loaded without retyping, which is also how actual costs flow back to improve future bids. Our article on [software for construction estimating](/blog/software-for-construction-estimating) covers that feedback loop from the estimating side.

For each code the system shows four figures: budget, committed cost, actual cost to date and projected cost at completion. Projected cost is actual cost plus the project manager's estimate of cost to complete. The variance that matters is budget minus projected cost, because it shows a problem while there is still time to act on it.

### Committed costs and change orders

A subcontract for $850,000 signed in March is a cost the job will carry, even if the first invoice arrives in June. Committed cost tracking records each subcontract and purchase order against its cost code, then reduces the open commitment as invoices are approved. A commitment that exceeds the code budget is a buyout variance, and it should be visible the day the subcontract is signed.

Change orders change both sides of the job. An approved owner change order raises the contract value, usually adds budget to one or more cost codes, and often creates a matching change to a subcontract. Pending change orders are tracked separately, because work may already be under way before the price is agreed. The article [what is a change order in construction](/blog/what-is-a-change-order-in-construction) explains the document and the approval process in detail.

### Progress billing and retainage

Most commercial contracts are billed monthly against a schedule of values: the contract sum split into lines, each with a scheduled value. Every period the contractor reports work completed and materials stored on site for each line, and the total becomes the basis of the payment request. Many owners require the format of the AIA application and continuation sheet, which has become a common layout for this kind of pay application.

Retainage is a percentage of each payment, often 5 to 10 percent, that the owner holds until substantial completion. The contractor usually holds retainage from its own subcontractors at a similar rate. The system has to track retainage receivable from the owner and retainage payable to each subcontractor, and release both at the right time. For billing methods beyond progress billing, such as time and materials or unit price, see [invoicing software for contractors](/blog/invoicing-software-for-contractors).

### The work in progress report

The WIP report is the monthly review of every open job. For each job it lists the contract value, the current estimate of total cost, the cost to date, the percent complete, the revenue earned and the amount billed. The calculation in its most common form, cost to cost, works like this:

1. Percent complete = cost to date ÷ estimated total cost.
2. Earned revenue = contract value × percent complete.
3. Over or under billing = billed to date − earned revenue.

A worked example, with figures from the sample screen later in this article. A parking deck has a contract value of $4,180,000 and an estimated total cost of $3,762,000. Cost to date is $2,821,500.

- Percent complete: $2,821,500 ÷ $3,762,000 = 75%.
- Earned revenue: $4,180,000 × 0.75 = $3,135,000.
- Billed to date: $3,010,000.
- Over or under billing: $3,010,000 − $3,135,000 = −$125,000. The job is underbilled by $125,000.

An elementary school addition shows the opposite. Contract value $3,240,000, estimated cost $2,948,400, cost to date $884,520. Percent complete is $884,520 ÷ $2,948,400 = 30%, earned revenue is $3,240,000 × 0.30 = $972,000, and billings of $1,134,000 put the job $162,000 overbilled.

Overbilling is recorded as a liability (billings in excess of costs and estimated earnings) and underbilling as an asset (costs and estimated earnings in excess of billings). Underbilling deserves attention: it can mean the company is financing the owner, or that the cost estimate is too low and the job is losing margin. Which recognition method applies, and how the figures post, is something to settle with the company's CPA.

### Payroll by job and certified payroll

Labor is usually the most variable cost. Hours have to reach the right job and cost code, ideally from field time entry, which is covered in [construction time tracking](/blog/construction-time-tracking). Labor burden (payroll taxes, insurance, benefits) is added to the wage to show the true cost by code.

Public projects covered by prevailing wage law add another requirement. Federally funded construction under the Davis-Bacon Act and related acts requires weekly certified payroll reports, and many states have their own prevailing wage rules. The system can produce these reports from payroll by job. The exact requirements for each contract are defined with the contractor and its counsel.

## What a custom build looks like

The three screens below come from an example system for a fictional general contractor, Halvorsen Builders. The example uses sample data: the company, the jobs and the figures are invented.

The first screen is the job cost view for one job, the Larkin Medical Office Building. The KPIs at the top show the revised contract of $6,692,400 (the original $6,480,000 plus $212,400 of approved change orders), cost to date of $3,412,600, open commitments of $2,094,700 and a projected margin of 10.6 percent, or $711,200, against a budgeted 11 percent. The table lists cost codes with budget, committed, actual, projected cost, variance and a bar for the share spent. Structural steel stands out: a budget of $924,000 against a projected cost of $948,200, a variance of $24,200 shown in parentheses. On the right, the change order panel shows two approved and two pending changes, and the cost alerts flag the steel overrun and an HVAC subcontract signed $15,000 above its code budget. A project manager uses this view to update cost to complete each month, and the controller uses it to question the numbers before they reach the WIP report.

[[screen:construction-accounting-software]]

The second screen is the WIP report for all nine open jobs as of October 31. Each row shows contract, estimated cost, cost to date, percent complete, earned revenue, billings and the over or under billing, colored amber when overbilled and red when underbilled. The parking deck from the worked example, Pruitt Street Parking Deck, shows ($125,000), and Eastbrook Elementary Addition shows $162,000 overbilled. Across the nine jobs, overbillings total $361,000 and underbillings $417,278, a net underbilling of $56,278. The right panel turns those totals into the month-end balance sheet entry, lists four jobs that need review (for example, Okemah Water Plant Upgrade is underbilled at 60 percent complete with its next pay application not yet issued) and holds a short checklist ending with the controller's sign-off. This is the screen for the monthly WIP meeting between the controller and the project managers.

[[screen:construction-accounting-software-wip]]

The third screen is pay application 7 for the Larkin job, with 10 percent retainage. The schedule of values has twelve lines with scheduled value, previous applications, work this period, stored materials, total, percent, balance to finish and retainage. The summary on the right follows the usual pay application arithmetic:

- Total completed and stored to date: $2,882,220 previous + $801,680 this period + $121,900 stored = $3,805,800.
- Retainage at 10%: $380,580.
- Earned less retainage: $3,805,800 − $380,580 = $3,425,220.
- Less previous certificates ($2,882,220 × 0.90): $2,593,998.
- Current payment due: $3,425,220 − $2,593,998 = $831,222.

Below it, the approval track shows project manager and controller review done, with architect certification and owner payment still ahead. The lien waiver list shows seven of nine subcontractor waivers received, with two missing. Billing staff prepare the application here, and the project manager confirms the percentages before it goes out.

[[screen:construction-accounting-software-pay-application]]

A system like this is described on our [construction accounting software](/services/construction-accounting-software) service page. For payables, receivables and invoicing outside construction-specific billing, see our [finance software](/services/finance-software) service.

## Data model and integrations

The records at the center of the system are few, and their relationships matter more than their number:

| Record | Holds | Linked to |
| --- | --- | --- |
| Job | Contract, owner, dates, manager, retainage terms | Cost codes, contracts, pay applications |
| Cost code budget | Budget by cost type, estimate to complete | Job, commitments, cost transactions |
| Commitment | Subcontract or purchase order, retainage rate | Vendor, cost codes, invoices, change orders |
| Change order | Owner or subcontract change, amount, status | Job, cost codes, commitment |
| Cost transaction | Invoice line, payroll line, equipment charge | Cost code, commitment, period |
| Schedule of values line | Scheduled value, completed and stored to date | Pay application, change order |
| WIP snapshot | Month-end figures per job | Job, period, journal entry |

The WIP snapshot is worth calling out. Storing each month's figures, rather than recalculating them, lets the company see how the estimated cost of a job moved over time, which is often the best indicator of a problem.

Integrations usually include the general ledger (most contractors keep their accounting package and post summarized entries to it), payroll, field time entry, the estimating system for budgets, banking for payments, and document storage for contracts, insurance certificates and lien waivers. A broader view of how these pieces fit into a single system is in [ERP system for construction](/blog/erp-system-for-construction).

## Off-the-shelf versus custom

Established construction accounting products, such as Sage 300 Construction and Real Estate, Viewpoint Vista and Foundation, cover job cost, commitments, progress billing, retainage, WIP and certified payroll, and they have long track records with contractors and their CPAs. Smaller contractors often start with a general accounting package and its job tracking. For many companies a packaged product is the right choice, especially when their processes follow the industry's common patterns.

A custom system fits under narrower conditions. The company may bill in ways a product handles poorly, such as unit price contracts with complex measurement rules, or a mix of self-perform divisions and pure management work. It may want job cost, scheduling and field reporting in one system with one set of cost codes. It may already run custom operational software and want accounting functions inside it. Or it may want a WIP and forecasting process that matches how its leadership reviews jobs, without working around a product's report layouts. In those cases a custom system built around the existing ledger can be the better fit. The client owns the code, and the system can grow with the company.

## How to scope a first version

A useful first version is smaller than it sounds:

1. **Jobs, cost codes and budgets.** Agree the cost code structure first, ideally the same one the estimators use.
2. **Commitments and change orders.** These turn job cost from a record of the past into a forecast.
3. **Cost to complete and the WIP report.** The monthly WIP review is the process that justifies the system.
4. **Progress billing with retainage**, on both the owner and the subcontractor side.
5. **Integration with the existing ledger and payroll**, so nothing is entered twice.

Certified payroll, equipment cost allocation, cash forecasting and owner portals can follow once the core is in use. The scoping work should include one closed job rebuilt in the new structure, because the numbers it produces can be checked against what the company already knows.

## Common mistakes

- **Cost codes that differ from the estimate.** If the estimate and the budget use different codes, nobody can compare them, and estimating never learns from actual costs.
- **No committed costs.** Without commitments, a job looks healthy until the invoices arrive.
- **Cost to complete left at the original budget.** A WIP report built on unchanged estimates gives a confident and wrong percent complete.
- **Retainage tracked in a spreadsheet.** Retainage payable to subcontractors and receivable from owners is real money, often for months or years, and it gets lost outside the system.
- **Change orders entered only when approved.** Pending changes affect cost and schedule before they affect the contract, and the WIP review should see them.
- **Recalculating history.** If last month's WIP cannot be reproduced exactly, trend analysis and audit support become difficult. Store the month-end snapshot.

If your WIP report is still rebuilt in a spreadsheet each month, or your job cost and billing live in different places, [book a 30-minute call](/contact) to talk through what a construction accounting system built around your jobs would look like.
