---
title: "Manufacturing resource planning system: what MRP II is and does"
description: "What a manufacturing resource planning system is, how MRP II differs from material requirements planning and ERP, how the logic works and what it needs."
category: "ERP"
primaryKeyword: "manufacturing resource planning system"
tags: ["manufacturing resource planning system", "manufacturing resource planning", "what is manufacturing resource planning", "manufacturing resource planning software", "custom erp"]
takeaways:
  - "Manufacturing resource planning (MRP II) extends material requirements planning by adding capacity, shop floor control and the financial view of the production plan."
  - "The planning chain runs from the sales and operations plan to the master schedule, then to material and capacity requirements, and finally to purchase orders and work orders."
  - "The calculation depends on accurate bills of materials, routings, inventory records and lead times, and it produces unusable results when any of them is wrong."
faqs:
  - q: "What is manufacturing resource planning?"
    a: "It is a method and a type of software for planning all the resources of a manufacturing company: materials, machine and labor capacity, and the money tied to them. It is usually abbreviated MRP II."
  - q: "What is the difference between MRP and MRP II?"
    a: "Material requirements planning (MRP) calculates what materials are needed and when. Manufacturing resource planning (MRP II) adds capacity planning, shop floor control and financial figures, so the plan is checked against what the plant can actually produce."
  - q: "Is MRP II the same as ERP?"
    a: "No. ERP grew out of MRP II by adding the functions of the rest of the company, such as accounting, sales, purchasing and human resources. Most manufacturing ERP products today contain MRP II logic as their planning core."
  - q: "Can a small manufacturer use this kind of planning?"
    a: "Yes, when it has multi-level products, long lead times or limited capacity. A shop with simple products and short lead times may be well served by reorder points and a visual schedule."
  - q: "Is SAP a MRP or ERP?"
    a: "SAP is a software company, and its main products are ERP systems. MRP is one function inside those systems: the production planning area of the ERP includes a material requirements planning run, alongside finance, sales, purchasing and other modules. So the accurate description is an ERP that contains MRP."
  - q: "What is an example of an MRP system?"
    a: "Take a manufacturer with an order for 100 bicycles. The MRP calculation reads the bill of materials, finds that 200 wheels are needed, subtracts the wheels in stock and already on order, and proposes purchase or production orders dated according to lead times. In practice this function is found in the planning module of most ERP products for manufacturers."
---

A manufacturing resource planning system is software that plans the materials, capacity and money a factory needs to meet its production schedule. The method behind it is known as MRP II, to distinguish it from the earlier material requirements planning (MRP). A manufacturing resource planning system answers a chain of questions in order: what will be sold, what must be made, what materials and capacity that requires, and what it will cost. This article explains the meaning of the term, how the logic works, what data it depends on and how it is found in software today.

## From MRP to MRP II to ERP

The three terms describe one line of development.

| Term | Scope | Main question answered |
| --- | --- | --- |
| Material requirements planning (MRP) | Materials | What components are needed, in what quantity, and when |
| Manufacturing resource planning (MRP II) | Materials, capacity, shop floor, financial figures of production | Can the plant execute the plan, and what does it cost |
| Enterprise resource planning (ERP) | The whole company | The same, plus accounting, sales, purchasing, human resources and other functions in one database |

MRP was a calculation: take the demand for finished products, explode it through the bill of materials, subtract stock and open orders, and offset by lead time. It assumed the plant could always produce what the calculation asked for. MRP II added the check against capacity and connected the plan to the shop floor and to financial planning. ERP then extended the single database to the rest of the company.

For anyone searching the manufacturing resource planning meaning, the short version is this: it is planning that covers every resource of the factory, and it sits between the material calculation and the company-wide system.

## How the planning chain works

MRP II is a closed loop. Each level produces a plan, checks it against capacity and passes it down.

**Sales and operations planning.** Management agrees on volumes by product family for the coming months, balancing the sales forecast against the plant's overall capacity and the inventory it is willing to hold.

**Master production schedule.** The family volumes are broken into specific products and dates. The master schedule states what the plant commits to build. A rough capacity check is made against critical work centers.

**Material requirements planning.** The master schedule is exploded through the bills of materials. The result is a list of planned purchase orders and planned work orders with dates.

**Capacity requirements planning.** The planned work orders are loaded onto work centers using the routings. Overloads are identified, and the planner responds by moving dates, adding shifts, subcontracting or changing the master schedule.

**Execution.** Purchase orders are released to suppliers and work orders to the floor. Progress is reported back: receipts, operations completed, quantities produced and scrap.

**Feedback.** Actual results update stock, open orders and capacity. The next planning run starts from the real situation.

The financial side follows the same data. Planned purchases become a cash requirement. Planned production becomes a projection of inventory value and cost of goods.

## A short example

A company makes two models of a steel cabinet. The master schedule calls for a quantity of each model in a given week. The material calculation finds that both models use the same sheet steel and the same hinge, sums the requirement, subtracts the sheets in stock and the open purchase order arriving next week, and proposes a new purchase order timed by the supplier's lead time.

The capacity calculation then loads the cutting, bending and painting operations. It shows that the paint line is over its available hours in that week. The planner has choices: pull part of one model into the previous week, run overtime on the paint line or delay one order. Without the capacity step, the overload would be discovered on the floor in the week it happens.

## The data it depends on

The quality of the output of a manufacturing resource planning system is set by five inputs.

- **Bills of materials.** Every component and quantity, at every level, with the current revision.
- **Routings.** Operations, work centers, setup and run times.
- **Inventory records.** Quantities by item and location that match the physical stock.
- **Lead times.** For purchased items and for each manufacturing step.
- **Work center calendars.** Shifts, available hours and planned downtime.

An error in any of them propagates. A bill of materials missing a component produces a shortage on the day of assembly. A stock record that is too high cancels a purchase that was needed. Companies that are disappointed with planning software usually have a data problem, and the article on a [manufacturing inventory management system](/blog/manufacturing-inventory-management-system) covers the stock side of it.

## Limits of the method

MRP II has known weaknesses that buyers should understand.

- **Fixed lead times.** The calculation treats lead times as constants. In reality they vary with load.
- **Infinite capacity in the first pass.** Material planning runs before capacity is checked, so the first plan may be infeasible and needs adjustment.
- **Nervousness.** Small changes in demand can generate many rescheduling messages. Planners need rules for which messages to act on.
- **Effort to maintain.** The data has to be kept accurate every day.

Finite scheduling tools and demand-driven methods exist to address these points and are often added on top of the basic logic. The article on [planning software for manufacturing](/blog/planning-software-for-manufacturing) compares the approaches.

## Where you find it in software

Manufacturing resource planning software is rarely sold on its own now. It appears in three forms:

- As the planning modules of a manufacturing ERP suite. See [ERP for manufacturing](/blog/erp-for-manufacturing).
- As a standalone planning product for small manufacturers, connected to an accounting package.
- As planning logic inside a system built for a specific plant.

A packaged suite is the right choice for plants with conventional discrete or process production, since the planning logic is mature and well understood by consultants and planners.

## When to build the planning around your plant

A built system fits when the plant's planning rules differ from the standard calculation in ways that matter. Examples include material that is nested or cut from stock with usable remnants, products configured per order so that no fixed bill of materials exists, capacity limited by tooling or by a specific skilled operator, and sequencing rules such as color or alloy changeovers. In these plants the planner typically exports from the ERP and plans in a spreadsheet.

Kadmoon builds this as part of a [custom ERP](/services/erp). The build starts from a proven base, with roughly half already built (items, bills of materials, inventory, orders, purchasing, reporting), and the planning logic is written for the plant's constraints. Advanced AI does the heavy lifting and senior engineers review every step. The scope is fixed before work starts, and delivery takes up to two months. Each system has an implementation fee and then a monthly subscription, hosted by Kadmoon, as explained on the [pricing](/pricing) page. The client owns its data.

If your planners work outside the system you pay for, [book a 30-minute call](/contact). We will review how your plan is produced today and say whether a packaged product or a build is the better fit. The delivery steps are in [how we work](/method).
