---
date: "2026-12-16"
title: "Quantity takeoff: how to measure a job from the plans"
description: "What a quantity takeoff is, the four measurement types, scale and calibration on PDF plans, waste factors, turning quantities into estimate lines and common errors."
category: "Project Platforms"
primaryKeyword: "quantity takeoff"
tags: ["quantity takeoff", "construction takeoff", "material takeoff", "quantity takeoff software"]
takeaways:
  - "A quantity takeoff measures the work shown on the drawings as lengths, areas, counts and volumes, and it carries no prices until those quantities are attached to estimate lines."
  - "On PDF plans every measurement depends on the scale, so each sheet and each detail has to be calibrated against a known dimension before anything is measured."
  - "Waste factors belong to the item and should be visible in the estimate, because a net quantity and an order quantity answer different questions."
faqs:
  - q: "What is a quantity takeoff?"
    a: "A quantity takeoff is the process of measuring the drawings and specifications of a project to list how much of each item the job requires: lengths of wall, areas of flooring, counts of doors, volumes of concrete. It is the first step of an estimate and the basis for every price that follows."
  - q: "What is the difference between a quantity takeoff and a material takeoff?"
    a: "The terms overlap and are often used as synonyms. Where a distinction is made, a quantity takeoff measures the work, such as square feet of wall, and a material takeoff converts that measurement into the materials to buy, such as sheets of drywall, studs and fasteners."
  - q: "What is the difference between a takeoff and an estimate?"
    a: "The takeoff gives quantities. The estimate applies unit costs for material, labor, equipment and subcontractors to those quantities, then adds indirect costs, overhead, profit, contingency and tax. A takeoff with no prices tells the contractor how much work there is and nothing about what it costs."
  - q: "Can a quantity takeoff be done from PDF plans?"
    a: "Yes. Takeoff software lets the estimator set the scale of each sheet and then measure lengths, areas and counts directly on the PDF. The accuracy depends on the scale being correct, which is why calibrating against a dimension printed on the drawing is the first step on every sheet."
  - q: "How accurate does a takeoff need to be?"
    a: "Accurate enough that the remaining error is smaller than the other uncertainties in the estimate, such as labor productivity and price changes. In practice that means measuring high-cost items carefully and with a second check, and accepting reasonable approximations on low-cost items."
  - q: "Who does the quantity takeoff?"
    a: "Usually the estimator. In larger companies a junior estimator or a takeoff technician measures and a senior estimator reviews and prices. Subcontractors take off their own trade, and general contractors often take off the same trades in less detail to check the bids they receive."
---

A quantity takeoff is the measurement of everything a construction job requires, taken from the drawings and specifications before any price is applied. The term comes from taking quantities off the plans. It answers one question: how much of each thing has to be built or installed. The estimate, the material order, the labor hours and the schedule are all derived from that answer, so an error in the takeoff carries through to every later figure. This article explains the types of measurement, how scale works on PDF plans, how waste is handled, how quantities become estimate lines and which mistakes are most common.

## What a takeoff produces

The output of a takeoff is a list. Each entry has a description, a quantity, a unit and a reference to where on the drawings it was measured. A short extract might read: 420 linear feet of interior partition, 3,780 square feet of gypsum board, 14 interior doors, 18 cubic yards of footing concrete.

Two things are absent from that list. There are no prices, which come from the cost database when the quantities are attached to items. And there are no decisions about means and methods, such as how many crews or which equipment. The takeoff describes the building, and the estimate describes what it costs this contractor to build it.

The location reference is easy to neglect and valuable later. When a reviewer questions a quantity, or an addendum changes one room, the estimator needs to see which measurement on which sheet produced the number.

## The four types of measurement

Every item on a drawing is measured in one of four ways.

| Type | Unit | Typical items | How it is measured |
| --- | --- | --- | --- |
| Count | Each | Doors, windows, fixtures, receptacles, footings | Clicking or tallying each symbol |
| Linear | Linear foot | Walls, pipe, conduit, trim, curbs, fencing | Tracing the run from end to end |
| Area | Square foot or square yard | Flooring, roofing, drywall, paint, paving | Tracing the perimeter of a surface |
| Volume | Cubic yard or cubic foot | Concrete, excavation, backfill, gravel | Area multiplied by depth or thickness |

Many quantities are derived from another one. A wall is measured as a length on the floor plan. Its area is that length multiplied by the wall height taken from the sections. The area in turn gives sheets of drywall, gallons of paint and pounds of joint compound. A slab is measured as an area, and its volume is the area multiplied by the thickness. This is why takeoff software lets a measurement carry extra dimensions, such as height or depth, and why assemblies can calculate several quantities from one traced line.

Some items are measured by weight, such as structural steel and reinforcing bar. In practice these start as lengths or counts that are converted using the weight per foot of the section or bar size.

## Scale and calibration on PDF plans

A paper drawing is measured with a scale ruler. A PDF is measured on screen, and the software has to be told how many feet one unit of drawing represents. Everything that follows depends on that setting.

There are two ways to set it:

1. **Enter the stated scale.** The title block or the note under each view gives the scale, for example one quarter inch to one foot. This works only if the PDF was produced at the original sheet size.
2. **Calibrate against a known dimension.** The estimator clicks the two ends of a dimension printed on the drawing, such as a grid line spacing or a dimensioned wall, and types its real length. The software computes the scale from that.

Calibration is the safer method, because PDFs are often not at their stated scale. A set printed to fit a smaller page and then scanned, or exported with a reduction, keeps the scale note in the title block and no longer matches it. The measurements will look plausible and be wrong by a constant factor, which on an area is squared.

Points to check on every set:

- **Calibrate each sheet.** Plans, elevations and site plans in the same set commonly use different scales.
- **Calibrate details separately.** An enlarged detail on the same sheet as a plan has its own scale.
- **Check both directions.** A scanned sheet can be stretched slightly more in one direction than the other. Calibrating against a horizontal and a vertical dimension shows whether that happened.
- **Verify with a second dimension.** After calibrating, measure a different printed dimension. If the result matches, the scale is right.
- **Respect "not to scale" notes.** Diagrams and some details are marked that way, and their quantities have to come from the written dimensions.

Written dimensions always take precedence over scaled measurements. Where the drawing gives the number, use the number.

## Waste factors

The quantity measured on the drawing is the net quantity: what ends up in the building. The quantity bought is larger. Sheets are cut and the offcuts are not all reusable, tile breaks, concrete is lost in the pump line, and material comes in standard lengths and package sizes.

A waste factor is the percentage added to the net quantity to cover this. It depends on the material, the geometry of the job and the crew. A rectangular room with a floor laid straight wastes less than the same floor laid on a diagonal in a room full of corners. For that reason the factors should come from the contractor's own experience with each material and be adjusted for the job, and published figures should be treated as starting points.

Three practices keep waste under control in the estimate:

- **Store the factor on the item.** Each material has a default waste percentage in the cost database, which the estimator can override on a line for a particular job.
- **Keep net and gross visible.** The estimate should show the measured quantity and the quantity with waste. If a line shows only one number, nobody can tell whether waste was added, and it is sometimes added twice.
- **Round to purchase units last.** Convert to sheets, boxes or bundles after applying waste, and round up.

Waste applies to material. Labor is usually priced on the net quantity installed, with productivity already reflecting the handling and cutting.

## From takeoff to estimate lines

A quantity becomes cost when it is attached to an item with a unit cost. There are two ways this happens.

**Item by item.** The estimator measures 3,780 square feet of gypsum board and enters that quantity on a line for the board, another for the finishing labor, another for fasteners and compound. Each line is separate and each quantity is typed or copied.

**By assembly.** The estimator traces 420 linear feet of partition and assigns it to a partition assembly with a height of 9 feet. The assembly contains formulas: studs at a given spacing, top and bottom track equal to the length, board on both sides equal to length multiplied by height multiplied by two, plus insulation, fasteners, finishing and the labor for each. One measurement produces every line.

The assembly method is faster and, more importantly, harder to get wrong, because the relationships between quantities are defined once and reused. It also keeps the link between drawing and estimate. When the measurement changes after an addendum, every dependent line recalculates.

When takeoff and estimating happen in separate tools, the quantities are exported or retyped. That step is where transcription errors enter, and where the trace from a line back to the drawing is lost. [Takeoff software](/products/construction-estimating-software/takeoff-software) that writes directly into the estimate removes the step.

## Common errors

Most takeoff errors belong to a short list.

- **Wrong scale.** A sheet measured at the scale of the previous sheet, or at a stated scale the PDF no longer matches.
- **Missed sheets or areas.** A floor that was skipped, a wing shown on a separate sheet, work shown only in a detail or a schedule.
- **Double counting.** The same wall measured on the floor plan and again on an enlarged plan, or an item included in two assemblies.
- **Outdated drawings.** Measuring a superseded sheet after an addendum has been issued.
- **Unit confusion.** Square feet entered where the item is priced by the square yard, or cubic feet where the supplier sells cubic yards.
- **Openings.** Deducting, or failing to deduct, doors and windows from wall areas in a way that does not match how the item is priced.
- **Ignoring the specifications.** Quantities are on the drawings, and requirements that change the item, such as a thicker board or a closer stud spacing, are often only in the written specifications.
- **Waste forgotten or doubled.** Added in the takeoff and again in the estimate, or not at all.

Checks that catch them: color each measured area so that unmeasured areas stand out on the sheet, compare totals against a rough figure such as gross floor area, have a second person review the high-cost items, and keep a list of the sheets with the revision date of each one measured.

## Manual, digital and automated takeoff

Takeoff from paper with a scale ruler and a highlighter still works and is slow to revise. On-screen takeoff from PDFs is the common method today: faster, traceable and easy to update. Model-based takeoff reads quantities from a 3D model where the design team provides one of sufficient quality. Automated recognition of symbols and rooms by AI shortens counting on clean drawings, and its output needs review by an estimator, as discussed in [AI estimating software](/blog/ai-estimating-software).

## Takeoff in Kadmoon Estimating

Kadmoon Estimating is Kadmoon's [construction estimating software](/products/construction-estimating-software). Takeoff is done on PDF plans inside the product: the estimator calibrates the sheet, measures lengths, areas and counts, and each measurement is linked to an estimate line. Items for materials, labor, equipment and subcontractors come from a [cost database](/products/construction-estimating-software/construction-cost-database), and assemblies with formulas turn one measurement into the full set of lines. The estimate then applies markup by cost type, overhead, profit, contingency and tax, and goes out as a proposal by link with electronic acceptance. Change orders and subcontractor bid packages with bid leveling use the same data.

The product is sold per user, with a free plan and paid plans. See the [pricing page](/products/construction-estimating-software/pricing).

If your quantities are measured in one tool and retyped into another, [book a 30-minute call](/contact) and we will look at the steps between your plans and your price.
