---
date: "2026-12-16"
title: "Construction estimate template: what it must contain"
description: "What a construction estimate template needs: sections, line columns, markup, overhead, profit, contingency, tax, inclusions and exclusions, with a sample layout."
category: "Project Platforms"
primaryKeyword: "construction estimate template"
tags: ["construction estimate template", "construction estimate template excel", "contractor estimate template", "construction cost estimate template"]
takeaways:
  - "A usable template separates the cost lines from the summary, so overhead, profit, contingency and tax are each applied once, in a fixed order, on a base the estimator can see."
  - "Each line needs a quantity, a unit, a unit cost and a cost type, because markup and tax rules usually differ between materials, labor, equipment and subcontractors."
  - "Templates in spreadsheets work for one estimator and simple jobs, and they break through overwritten formulas, copied files and prices that nobody refreshes."
faqs:
  - q: "What should a construction estimate template include?"
    a: "A header with the project and client, cost lines grouped by section, a summary that applies overhead, profit, contingency and tax, a list of inclusions and exclusions, and terms such as validity and payment schedule. Each cost line should carry a description, quantity, unit, unit cost and cost type."
  - q: "Is Excel good enough for a construction estimate template?"
    a: "For a contractor with one estimator and repeat work, a carefully built spreadsheet is a reasonable tool. The limits appear when several people price jobs, when prices and formulas change often, or when the estimate has to become a proposal, a budget and a set of change orders without retyping."
  - q: "What is the difference between an estimate and a proposal?"
    a: "The estimate is the contractor's internal calculation of cost and price, with every line, rate and markup visible. The proposal is the document the client receives. It shows the scope, the price, inclusions, exclusions and terms, and it normally hides unit costs and markups."
  - q: "How much contingency should an estimate carry?"
    a: "There is no single correct figure. Contingency depends on how complete the drawings are, how well the site conditions are known and how much of the price comes from firm quotes. A fully designed job priced from supplier and subcontractor quotes needs less than a renovation priced from a walkthrough."
  - q: "Should overhead and profit be shown as separate lines?"
    a: "Inside the estimate, yes. Keeping them separate lets the contractor check that overhead recovers the cost of running the company and that profit is a deliberate decision. On the client proposal, many contractors fold both into the line prices unless the contract requires them to be shown."
  - q: "Should a template price by section or by line item?"
    a: "Both. Line items are where the cost is calculated, and sections group those lines into totals a client or project manager can read. Sections usually follow the sequence of the work or a standard division list, and the same section codes should be reused on every job so that estimates can be compared."
---

A construction estimate template is a fixed structure for pricing a job: the same sections, the same columns and the same order of calculation on every estimate. Its purpose is consistency. Two estimators using the same template should produce estimates that can be reviewed and compared, and the same estimator should not have to remember, on each job, where the permit cost goes or whether profit is applied before or after contingency. This article describes what a template has to contain, shows a sample layout, and explains where a spreadsheet version stops being reliable.

## What a template is for

Contractors usually arrive at a template after a pricing mistake. A line was left out, tax was applied twice, or the markup cell in a copied file still held the percentage from the previous client. A template reduces those errors by fixing three things in advance:

- **Structure.** The sections that every job is checked against, so that a forgotten item shows up as an empty section.
- **Columns.** The information each line must carry before it can be priced.
- **Order of calculation.** The sequence in which overhead, profit, contingency and tax are applied, and the base each one is applied to.

The template is an internal working document. The client sees a proposal produced from it, which is a shorter document with a different purpose.

## The header

The header identifies the estimate and records the conditions under which the price was calculated. It should contain:

- Project name, site address and client.
- Estimate number and revision number.
- Date of the estimate and the date until which the price is valid.
- The estimator and the person who reviewed it.
- The drawings and specifications the estimate is based on, with their dates or revision marks.

The last item matters more than it seems. When the design changes after the estimate is sent, the drawing dates in the header are the evidence of what was priced. Without them, a change order discussion starts from memory.

## Sections

Sections group the cost lines. A residential remodeler might use the sequence of the work: demolition, framing, mechanical rough-in, insulation, drywall, finishes. A commercial contractor often uses a standard division list such as CSI MasterFormat, because specifications and subcontractor bids are organized the same way.

Whichever list is chosen, two rules help:

1. Use the same sections and codes on every job. Consistent codes allow one estimate to be compared with another, and later allow estimated cost to be compared with actual cost.
2. Keep a section for general conditions. Supervision, temporary facilities, dumpsters, permits, insurance and cleanup are real costs that depend on the duration of the job. If they have no section of their own, they tend to be covered by a guess inside the markup.

## The line columns

Each line in a section is one priced item. The columns below are the minimum for a line that can be reviewed.

| Column | Purpose |
| --- | --- |
| Code | Section or cost code, for grouping and for later comparison with job cost |
| Description | What the item is, specific enough for someone else to buy or build it |
| Quantity | The measured amount, taken from the takeoff |
| Unit | Each, linear foot, square foot, cubic yard, hour, lump sum |
| Cost type | Material, labor, equipment or subcontractor |
| Unit cost | Cost per unit before any markup |
| Waste | Percentage added to the quantity for cuts, breakage and overage, where it applies |
| Extended cost | Quantity, adjusted for waste, multiplied by unit cost |
| Notes | Source of the price, such as a supplier quote and its date |

The cost type column is often missing from simple templates, and it is the one that makes the summary work. Sales tax commonly applies to materials and not to labor. Many contractors mark up their own labor at a different rate from subcontractor quotes. Without a cost type on each line, those rules cannot be applied correctly, and the estimator falls back on one blended percentage.

## The summary: markup, overhead, profit, contingency and tax

The summary takes the total of the cost lines and turns it into a price. Each step should be a visible line with its percentage and its base.

**Direct cost by type.** The sum of the lines, shown separately for material, labor, equipment and subcontractors.

**Markup by cost type.** Some contractors apply a single markup to all direct cost. Others apply a different rate to each cost type. Either approach works if it is applied the same way on every job.

**Overhead.** The cost of running the company that no single job pays for directly: office rent, estimating and administrative salaries, vehicles, insurance, software. The percentage should come from the company's own annual figures and not from a rule of thumb.

**Profit.** What remains after job cost and overhead are covered. It is a decision made for each job, based on risk, the client and the backlog.

**Contingency.** An allowance for costs that are likely but cannot be identified yet, such as conditions hidden behind finishes. It is separate from profit. A contingency that is not spent becomes profit, and one that was never included comes out of profit.

**Tax.** Sales tax rules vary by state and by type of work. The template should state which lines are taxable and apply the rate only to those.

The order of these steps changes the result. Ten percent overhead followed by ten percent profit on the new subtotal gives a different price from twenty percent applied once to direct cost. The template should fix one order and show the running subtotal after each step. For the arithmetic in detail, see [how to estimate construction costs](/blog/how-to-estimate-construction-costs).

## A sample layout

The layout below shows a small job with the cost lines above and the summary below. The figures are illustrative, chosen only to show how the columns and steps relate.

| Code | Description | Qty | Unit | Type | Unit cost | Extended |
| --- | --- | --- | --- | --- | --- | --- |
| 02 | Remove existing partition | 16 | hour | Labor | $45.00 | $720.00 |
| 06 | Framing lumber and fasteners | 1 | lump sum | Material | $1,150.00 | $1,150.00 |
| 06 | Framing labor | 40 | hour | Labor | $45.00 | $1,800.00 |
| 09 | Drywall, hung and finished | 960 | sq ft | Subcontractor | $2.50 | $2,400.00 |
| 09 | Paint, two coats | 960 | sq ft | Subcontractor | $1.25 | $1,200.00 |
| 01 | Dumpster | 1 | each | Equipment | $480.00 | $480.00 |

| Summary step | Base | Rate | Amount | Running total |
| --- | --- | --- | --- | --- |
| Direct cost | | | $7,750.00 | $7,750.00 |
| Contingency | Direct cost | 5% | $387.50 | $8,137.50 |
| Overhead | Subtotal | 10% | $813.75 | $8,951.25 |
| Profit | Subtotal | 10% | $895.13 | $9,846.38 |
| Sales tax | Material lines, $1,150.00 | 6% | $69.00 | $9,915.38 |

The second table is the part most homemade templates lack. Each step names its base, so a reviewer can confirm in a minute that tax was applied only to material and that profit was calculated after overhead.

## Inclusions, exclusions and terms

The price means nothing without a statement of what it covers. The template should have fixed blocks for:

- **Inclusions.** The scope in plain sentences, section by section.
- **Exclusions.** What is not in the price: permits if the owner pays them, hazardous material removal, work by other trades, repairs to concealed damage.
- **Allowances.** Amounts carried for items the client has not selected yet, with the rule for adjusting the price when the selection is made.
- **Assumptions.** Working hours, site access, who supplies power and water.
- **Terms.** Validity period, payment schedule and how changes are priced.

Keeping a standard list of exclusions in the template, and deleting the ones that do not apply, is safer than writing them from scratch each time. The estimator is prompted to consider each one.

## Where spreadsheets break

A construction estimate template in a spreadsheet is a sound starting point. It costs nothing beyond the office suite and the estimator controls every cell. The problems come with time and with more people.

- **Overwritten formulas.** A typed number replaces a formula in one cell and the total is wrong from then on, with no visible sign.
- **One file per job.** Each estimate is a copy of the last one. A corrected labor rate in one file does not reach the others, and the template itself drifts as people copy from different jobs.
- **No shared prices.** Unit costs live in each file. When a supplier raises a price, nobody can update it in one place.
- **Revisions.** Version three of an estimate is a file name. What changed between versions two and three has to be found by eye.
- **No link to the takeoff.** Quantities are typed in from a separate takeoff, so a transcription error is always possible and the source of a quantity cannot be traced.
- **Retyping downstream.** The proposal, the job budget and later change orders are each rebuilt by hand from the estimate.

Contractors with one estimator can manage these risks with discipline: locked cells, one master template and a price sheet reviewed on a schedule. With several estimators, the usual answer is software that stores items, rates and markup rules in a database and treats each estimate as a record, as described in [software for construction estimating](/blog/software-for-construction-estimating).

## How Kadmoon Estimating handles the template

Kadmoon Estimating is Kadmoon's [construction estimating software](/products/construction-estimating-software). The structure described in this article is built into the product, so it does not have to be kept up in a file. Items for materials, labor, equipment and subcontractors are held in a [cost database](/products/construction-estimating-software/construction-cost-database), and assemblies with formulas price several items from one measurement. Each estimate applies markup by cost type, overhead, profit, contingency and tax in a defined order. Takeoff is done on PDF plans and linked to the estimate lines. The finished estimate becomes a proposal sent by link with electronic acceptance, and the product also covers change orders and subcontractor bid packages with bid leveling.

Kadmoon Estimating is sold per user, with a free plan and paid plans. The plans are listed on the [pricing page](/products/construction-estimating-software/pricing).

If your template has become a set of copied files that only one person trusts, [book a 30-minute call](/contact) and we will look at how you price jobs today.
