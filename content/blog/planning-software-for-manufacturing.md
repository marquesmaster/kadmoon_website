---
title: "Planning software for manufacturing: MRP, capacity and scheduling"
description: "Planning software for manufacturing explained by level: demand, master schedule, material requirements, capacity and shop scheduling, and how to choose one."
category: "ERP"
primaryKeyword: "planning software for manufacturing"
tags: ["planning software for manufacturing", "manufacturing resource planning", "production planning software for manufacturing", "manufacturing resource planning software", "ERP"]
takeaways:
  - "Manufacturing planning works in levels, from demand and the master schedule down to material requirements, capacity and the daily sequence on each machine."
  - "Planning output is only as reliable as its inputs: bills of materials, routings, lead times, stock figures and open orders."
  - "Standard MRP assumes fixed lead times and unlimited capacity, so plants with real constraints need finite scheduling or planning logic built around those constraints."
faqs:
  - q: "What is the difference between MRP and production scheduling?"
    a: "MRP calculates what materials and production orders are needed and by when, working back from demand. Scheduling decides the order in which jobs run on specific machines or work centers, taking capacity into account. MRP answers what and when, scheduling answers in what sequence."
  - q: "What is the difference between MRP and MRP II?"
    a: "MRP stands for material requirements planning and deals with materials. MRP II stands for manufacturing resource planning and extends the same logic to capacity, labor and financial planning."
  - q: "Can a small manufacturer plan in spreadsheets?"
    a: "Yes, while the number of items, orders and machines is small enough for one planner to keep in view. The limit is reached when a change in one order requires updating several sheets by hand, or when the plan depends on one person."
  - q: "What data is needed before planning software can work?"
    a: "Accurate bills of materials, routings with setup and run times, supplier and production lead times, current stock, and all open sales, purchase and production orders."
  - q: "Can AI do production scheduling?"
    a: "Partly. Optimization algorithms have sequenced jobs against machine and labor constraints for a long time, and newer machine learning methods are used for demand forecasting and for estimating run times. The result depends on accurate routings, capacities and inventory records, and a planner still reviews the schedule and handles exceptions such as breakdowns and rush orders."
  - q: "What is production planning software?"
    a: "Production planning software decides what to make, in what quantity and when, and what materials and capacity that requires. It takes demand and the master schedule, calculates material requirements from bills of materials and stock, checks capacity, and produces production and purchase orders. Detailed sequencing on each machine is handled by the scheduling level."
---

Planning software for manufacturing answers three questions every plant faces each day: what to make, what to buy, and in what order to run the work. Different products answer different parts of that, which makes the category confusing. This article breaks planning into its levels, explains what planning software for manufacturing does at each one, lists the data it depends on, and describes how to choose between the planning module of an ERP, a specialized scheduler and planning logic built for the plant.

## The levels of planning

Planning is done over several horizons, and each has its own tool.

| Level | Question | Horizon | Output |
| --- | --- | --- | --- |
| Demand and sales and operations planning | How much will we need to supply, by product family | Months to a year or more | Agreed volume plan |
| Master production schedule | Which end items, in what quantities, in which weeks | Weeks to months | Planned production of finished items |
| Material requirements planning | Which components and subassemblies, and when to order or make them | Days to weeks | Suggested purchase and production orders |
| Capacity planning | Do the work centers have the hours for this plan | Days to weeks | Load by work center, overloads flagged |
| Shop floor scheduling | Which job runs on which machine, in what sequence | Hours to days | Dispatch list per machine |

A plant does not need software at every level. A small make-to-order shop may only need the last two. A make-to-stock producer with a deep bill of materials depends heavily on the middle one. The top level is discussed separately in [sales and operations planning software](/blog/sales-and-operations-planning-software).

## How material planning works

Material requirements planning starts from demand for finished items, which is the master schedule plus firm customer orders. For each item it explodes the bill of materials to find the components needed. It subtracts stock on hand and quantities already on order. For the remaining net requirement it proposes an order, offset backward by the lead time so that it arrives when needed. It repeats this down every level of the BOM.

The result is a list of suggestions: release this purchase order, release this production order, move this order earlier, cancel that one. A planner reviews the messages and acts on them.

The extended form, manufacturing resource planning, applies the same time-phased logic to capacity and labor and links the plan to financial figures. The concepts and their history are covered in [manufacturing resource planning system](/blog/manufacturing-resource-planning-system).

Two assumptions in standard MRP are worth understanding. Lead times are fixed values on the item record, regardless of how busy the plant is. And capacity is treated as unlimited during the calculation, with overloads reported afterward. A plan can therefore be valid for materials and impossible for the machines.

## Capacity and scheduling

Capacity planning converts the production orders into hours per work center using the routing, which lists each operation with its setup and run times. Comparing the load with available hours shows where the plan does not fit.

Finite scheduling goes further and builds a sequence that respects capacity. It takes into account machine calendars, which machines can run which jobs, tooling, operator skills and setup times that depend on the previous job. In a paint line, running light colors before dark ones reduces cleaning. In a molding shop, grouping jobs by tool or material avoids changeovers. A scheduler that understands these rules produces a sequence the floor can follow.

Production planning software for manufacturing sold as a standalone product usually sits here. It reads orders, routings and stock from the ERP, schedules them and returns dates.

## The data that planning depends on

Planning systems fail more often on data than on logic. Before selecting anything, check the state of these inputs.

- **Bills of materials** that match what is built on the floor.
- **Routings** with realistic setup and run times.
- **Lead times** for purchased items that reflect current supplier performance.
- **Stock figures** that match the shelves. The requirements for this are covered in [manufacturing inventory management system](/blog/manufacturing-inventory-management-system).
- **Open orders** that are current, with completed ones closed and dead ones cancelled.
- **Reported progress** from the floor, so the plan knows what is finished.

If planners keep a private spreadsheet because the system's suggestions cannot be trusted, the cause is nearly always in this list.

## Choosing by production type

- **Make to stock, repetitive.** The MRP module of a manufacturing ERP fits well. Demand is forecast, BOMs are stable, and the main task is material timing.
- **Make to order, job shop.** Scheduling matters more than MRP. Each job has its own routing and the question is the due date that can be promised.
- **Engineer to order.** Planning looks like project management with long-lead purchases, and the BOM is not complete when the order starts.
- **Process and batch.** Tanks, ovens and lines impose batch sizes, sequences and cleaning rules, and shelf life limits how early anything can be made.
- **Mixed mode.** Many plants combine these, which is where single-method products strain.

For plants with standard patterns, the planning functions of a packaged manufacturing ERP are the right choice. They are mature, and the effort is better spent on data quality. A general view of what these suites cover is in [ERP for manufacturing](/blog/erp-for-manufacturing).

## When planning logic should be built for the plant

Some constraints do not fit a generic planning engine.

- The bottleneck is a shared resource with rules the product cannot express, such as an oven that holds mixed loads limited by temperature profile and rack space.
- Sequence-dependent setups dominate capacity, and the planner's real work is grouping jobs.
- Material is nested or cut from stock, so the plan depends on which orders are combined on a sheet or coil.
- Promise dates must be calculated at quote time from current load, and sales needs that answer on its own screen.

In these plants the schedule usually lives in a spreadsheet or on a whiteboard maintained by one experienced person. A built planning tool encodes that person's rules, reads orders and stock from the existing system, and gives the result to the floor and to sales.

Kadmoon builds this as part of a [custom ERP](/services/erp) or as a planning module connected to the system already in place. The build starts from a proven base, roughly half already built, and the tailoring is the planning rules and the integration. Advanced AI does the heavy lifting and senior engineers review every step. Scope is fixed, with delivery in up to two months. Each system has an implementation fee and then a monthly subscription, hosted by Kadmoon, and the client owns its data. See [pricing](/pricing) and [process](/method).

## Implementation advice

1. Fix the data for one product family first and plan only that family in the new tool.
2. Run the system's plan next to the current method for a few weeks and investigate every difference.
3. Have the floor report completions daily, at minimum.
4. Measure the plan by schedule adherence and by the number of expedited orders, and review both with the planner.

If your schedule depends on rules that only one person knows, [book a 30-minute call](/contact). We will go through how that person plans and tell you whether a packaged module can handle it or a build is the better option.
