---
date: "2026-12-16"
title: "Concrete estimating software: volume, rebar, formwork and labor"
description: "What concrete estimating software has to do: volume takeoff, rebar, formwork, waste, pumping and labor, with a worked volume example and how to compare options."
category: "Project Platforms"
primaryKeyword: "concrete estimating software"
tags: ["concrete estimating software", "concrete takeoff software", "concrete contractor estimating software", "concrete estimating"]
takeaways:
  - "Concrete itself is often the easiest part of the estimate, while formwork, reinforcing, placement and finishing labor carry most of the cost and most of the risk."
  - "Each element should be measured once and drive every dependent quantity through an assembly: volume, form contact area, reinforcing, base material and finishing area."
  - "Waste, minimum load charges, pumping and weather protection are separate lines, and leaving them inside a single price per cubic yard hides the items most likely to go wrong."
faqs:
  - q: "What does concrete estimating software do?"
    a: "It measures footings, walls, slabs and other elements from the drawings, calculates concrete volume, formwork area and reinforcing quantities from those measurements, and prices material, labor, equipment and subcontractors. It then adds overhead and profit and produces a bid or proposal."
  - q: "How do you calculate concrete volume in cubic yards?"
    a: "Multiply length by width by thickness, all in feet, to get cubic feet, then divide by 27. A slab 30 feet by 40 feet and 4 inches thick is 1,200 square feet multiplied by 0.333 feet, which is 400 cubic feet, or about 14.8 cubic yards before waste."
  - q: "How much waste should be added to a concrete order?"
    a: "It depends on the element and the conditions. Slabs placed on an uneven subgrade and concrete placed by pump lose more than walls placed in tight forms. Contractors set their own percentages by element type from experience, and the estimate should show the net volume and the order volume separately."
  - q: "How is rebar estimated?"
    a: "Bars are measured in linear feet by size, from the spacing and dimensions on the structural drawings, with additions for laps, hooks and dowels. The lengths are converted to weight using the standard weight per foot of each bar size, since reinforcing steel is bought and often installed by weight."
  - q: "Is formwork priced by area or by volume?"
    a: "By contact area: the square feet of form surface in contact with the concrete. Edge forms for slabs are usually measured by linear foot. The cost depends on the form system, the height and the number of times the forms can be reused on the job."
  - q: "Can general construction estimating software be used for concrete?"
    a: "Yes, if it supports area, linear and count takeoff with extra dimensions such as depth and height, and assemblies with formulas. The concrete-specific knowledge is in the assemblies and production rates, which the contractor sets up once and reuses."
---

Concrete estimating software measures the footings, walls, slabs and flatwork on a set of drawings and turns them into cubic yards, square feet of formwork, pounds of reinforcing, crew hours and a price. The volume calculation is simple arithmetic. The difficulty in concrete estimating is that one element generates several quantities with different units, and that the costly parts of the work are the ones around the concrete: forming, reinforcing, placing, finishing and curing. This article explains how a concrete estimate is built, what the software has to do, the types available and how to compare them.

## How a concrete estimate is built

A concrete estimator separates the work by element, because each is formed, reinforced and placed differently: footings, grade beams, foundation walls, piers and columns, slabs on grade, elevated slabs, stairs, curbs, sidewalks and paving.

For each element, the estimate needs the quantities below.

| Quantity | Unit | Derived from |
| --- | --- | --- |
| Concrete | Cubic yard | Length, width and depth, or area and thickness |
| Formwork | Square foot of contact area, or linear foot of edge form | Perimeter and height of the element |
| Reinforcing bar | Pound or ton, by bar size | Bar spacing, element dimensions, laps and hooks |
| Welded wire reinforcement | Square foot | Slab area plus laps |
| Base and vapor barrier | Cubic yard or ton of gravel, square foot of barrier | Slab area and base thickness |
| Finishing | Square foot | Slab surface area, by finish type |
| Joints and curing | Linear foot of joint, square foot cured | Joint layout, slab area |
| Embedded items | Each | Anchor bolts, sleeves, embeds counted from the drawings |

One element therefore produces six or more lines. A continuous footing measured as a length, with its width and depth entered, gives volume, form area on two sides, longitudinal bar length and the count of transverse bars or dowels. This is the reason assemblies matter so much in this trade.

## Volume takeoff

Volume is area multiplied by thickness, or length multiplied by cross-section, converted to cubic yards by dividing cubic feet by 27.

A worked example: a slab on grade 30 feet by 40 feet, 4 inches thick.

- Area: 30 multiplied by 40 is 1,200 square feet.
- Thickness: 4 inches is 0.333 feet.
- Volume: 1,200 multiplied by 0.333 is 400 cubic feet.
- Cubic yards: 400 divided by 27 is 14.8.

With a waste allowance of 5 percent, used here as an illustration, the order quantity is 15.6 cubic yards, which rounds up to 16.

Points where volume takeoffs go wrong:

- **Units.** Thickness is given in inches and the plan dimensions in feet. Software should accept the thickness in inches and convert it.
- **Thickened edges and depressions.** A slab with thickened edges, turndowns or recessed areas contains more concrete than area multiplied by nominal thickness.
- **Sloped and stepped elements.** Stepped footings, sloped slabs and stairs need their real cross-section.
- **Overlaps.** Where a wall sits on a footing or a column passes through a slab, the volume at the intersection should be counted once.
- **Deductions.** Large openings and blockouts reduce the volume. Small ones are usually ignored.
- **Mix by element.** Footings, walls and slabs may be specified with different strengths or admixtures, each with its own price, so volumes have to be totaled by mix and not only overall.

## Waste and the order quantity

The net volume is what the drawings contain. The order quantity is higher, for reasons specific to concrete:

- Subgrade is never perfectly level, so a slab is slightly thicker on average than its nominal dimension.
- Forms deflect and trenches for footings are cut wider than drawn.
- Some concrete stays in the pump hopper and line and in the truck chute.
- Running short during a placement is far more expensive than a small surplus, because a cold joint or a delayed short load disrupts the whole pour.

The waste percentage should be set by element type and placement method, from the contractor's own records of ordered versus calculated volume. The software should store it on the item, apply it on the line and display net and gross quantities together.

Ready-mix supply has its own cost rules that belong in the estimate as separate lines where they apply: charges for loads below a minimum size, waiting time for trucks on site, delivery outside normal hours, and admixtures or heated water for cold weather. These vary by supplier, and the supplier's quote for the job is the source.

## Reinforcing

Reinforcing is taken off from the structural drawings and schedules.

**Bars.** The estimator calculates the number of bars from the spacing and the element dimension, multiplies by bar length, and adds lap splices, hooks, corner bars and dowels. The total length of each bar size is converted to weight using the standard weight per linear foot for that size. Stock lengths affect the number of laps, which is a detail that formulas in an assembly can handle and a quick manual takeoff often misses.

**Welded wire reinforcement.** Measured by slab area, with an addition for the overlap between sheets or rolls.

**Accessories.** Chairs, bolsters, tie wire and bar supports are small in cost and easy to forget. They are commonly carried as an allowance per ton or per square foot.

**Labor.** Placing reinforcing is typically estimated in hours per ton or per pound, varying with bar size and the complexity of the element. Many concrete contractors subcontract fabrication and placing, in which case the line is a subcontractor quote and the takeoff serves to check it.

## Formwork

Formwork frequently costs more than the concrete it contains, and it is the item with the widest spread between a good and a poor estimate.

It is measured by contact area: the surface of the form that touches concrete. A wall 100 feet long and 8 feet high formed on both sides has 1,600 square feet of contact area. Slab edges and curbs are usually measured in linear feet by height.

What decides the cost:

- **The form system.** Job-built lumber and plywood forms, rented modular panels and proprietary systems have different material and labor costs.
- **Reuse.** Form material is bought or rented once and used several times. The estimate needs the number of uses the schedule allows, since that sets how much form material the job must have on site.
- **Height and complexity.** Tall walls, corners, pilasters, blockouts and curved surfaces take more labor per square foot.
- **The full cycle.** Labor includes erecting, bracing, stripping, cleaning and moving the forms, along with form release agent and ties.

Software for this trade should let formwork be an assembly with its own formulas, tied to the same measurement that produced the volume.

## Placement, pumping and finishing

**Placement method.** Concrete can be placed directly from the truck chute, by pump, by crane and bucket, by conveyor or by buggy. The method depends on access and on the height and reach required, which is often decided at the site visit. A pump is priced from the pumping company's quote, which commonly combines a charge for time on site with a charge per cubic yard, plus travel and setup.

**Placing labor.** Crew size multiplied by the duration of the pour. Production depends on the element and the delivery rate, so rates should be held by element type.

**Finishing.** Measured by area and by finish: broom, trowel, exposed aggregate, stamped. Hard trowel finishes take much longer than a broom finish, and finishing time also depends on weather, which controls how fast the slab sets.

**Joints, curing and protection.** Sawcut control joints by linear foot, curing compound or wet curing by area, and blankets or enclosures in cold weather.

**Equipment.** Screeds, power trowels, vibrators, saws and, on larger slabs, laser screeds.

**Testing.** Cylinder sampling and testing may be by the owner or by the contractor, according to the specification.

## What the software has to do

- **Takeoff with extra dimensions.** Trace an area or a length on the plan and enter thickness, width, depth or height, with unit conversion handled automatically. See [takeoff software](/products/construction-estimating-software/takeoff-software).
- **Assemblies with formulas.** One measurement per element producing concrete, forms, reinforcing, base, finishing and labor.
- **Waste by item.** Stored as a default, editable per line, with net and gross shown.
- **Totals by mix and by pour.** For ordering and for scheduling trucks and pumps.
- **Labor by production rate.** Hours per unit by element type and operation, using the contractor's rates.
- **Supplier and subcontractor quotes.** Ready-mix, reinforcing and pumping quotes recorded with date and exclusions.
- **Breakdowns and alternates.** Price by building, by phase or by element.
- **Change orders.** Added footings and revised slab thickness priced from the same assemblies.

## Types of software on the market

Concrete contractors choose between spreadsheets, standalone takeoff tools, trade-specific estimating applications and general construction estimating software with assemblies. Spreadsheets handle the arithmetic and lose the link to the drawings. Takeoff tools measure well and leave pricing to another file. Trade-specific products arrive with concrete items and formulas already defined, which saves setup and limits how far the contractor can change the method. General estimating software requires the contractor to build its assemblies once and then covers every kind of work the company takes on. The comparison of these types in general is covered in [software for construction estimating](/blog/software-for-construction-estimating).

To compare candidates, re-estimate a completed job in each one and check the ordered volume and the forming and finishing hours against what actually happened.

## Common mistakes

- Pricing the job by cubic yard only, with forming and finishing buried in the rate.
- Missing thickened edges, turndowns and stepped footings.
- Forgetting laps, hooks and accessories in the reinforcing.
- Assuming more form reuses than the schedule allows.
- Omitting the pump, minimum load charges and cold weather measures.
- Ordering from the net volume.

## Kadmoon Estimating for concrete contractors

Kadmoon Estimating is Kadmoon's [construction estimating software](/products/construction-estimating-software). It is a general estimating product with the structure concrete work needs: takeoff on PDF plans linked to estimate lines, and assemblies with formulas that calculate volume, form area, reinforcing and labor from one measurement. Items for materials, labor, equipment and subcontractors are kept in a [cost database](/products/construction-estimating-software/construction-cost-database). Estimates apply markup by cost type, overhead, profit, contingency and tax. Proposals are sent by link with electronic acceptance, and the product also covers change orders and subcontractor bid packages with bid leveling.

It is sold per user, with a free plan and paid plans. See the [pricing page](/products/construction-estimating-software/pricing).

If your concrete bids come from a spreadsheet with a single rate per yard, [book a 30-minute call](/contact) and we will look at how you take off and price your work.
