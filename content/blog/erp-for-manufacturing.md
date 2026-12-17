---
title: "ERP for manufacturing: what it must handle on the shop floor"
description: "What an ERP for manufacturing has to manage: bills of materials, routings, work orders, planning, costing and traceability, by production mode."
category: "ERP"
primaryKeyword: "erp for manufacturing"
tags: ["erp for manufacturing", "erp system for manufacturing", "erp software for manufacturing", "erp for manufacturing industry", "custom erp"]
takeaways:
  - "A manufacturing ERP is defined by the records a general ERP lacks: bills of materials, routings, work orders, lot and serial traceability and production costing."
  - "The production mode (make to stock, make to order, engineer to order, process or job shop) decides which product fits, more than company size does."
  - "A built system is justified when quoting, configuration or scheduling rules are specific to the plant and the packaged product forces them into spreadsheets."
faqs:
  - q: "What is the difference between a general ERP and a manufacturing ERP?"
    a: "A general ERP covers finance, sales, purchasing and inventory. A manufacturing ERP adds the production records: bills of materials, routings, work orders, capacity, material planning, quality checks and the cost of what was produced."
  - q: "Does a small manufacturer need full material requirements planning?"
    a: "It depends on the number of components and lead times. A shop with a few materials and short lead times can plan with reorder points. A manufacturer with multi-level bills of materials and long supplier lead times needs a planning calculation."
  - q: "Can a manufacturing ERP connect to machines?"
    a: "Yes, through a manufacturing execution layer or direct integrations that collect counts, run times and downtime. Many plants start with operators reporting on tablets or scanners and add machine data later."
  - q: "Can Kadmoon build an ERP for a manufacturer?"
    a: "Yes. We build the operational system around the plant's production mode, with a fixed scope and price, and integrate it with the accounting package the company keeps."
  - q: "What is ERP used for in manufacturing?"
    a: "A manufacturer uses an ERP to plan and record production alongside the rest of the business. It holds bills of materials and routings, calculates what to buy and make, tracks inventory and work in process, schedules production orders, collects cost, and posts the results to finance, so that planning, the shop floor and accounting use the same data."
---

An ERP for manufacturing is an ERP that manages production in addition to finance, sales and purchasing. What separates an ERP for manufacturing from a general business system is a set of records that only a plant needs: what each product is made of, how it is made, what is being made now and what it cost. This article describes those records, how the requirements change with the production mode, how to evaluate a product and when a manufacturer is better served by a system built for its own plant.

## The records that define a manufacturing ERP

**Bill of materials.** The list of components and quantities for each product, often in several levels (a finished product contains subassemblies, which contain parts and raw material). The system needs revisions with effective dates, because the product changes while old orders are still open.

**Routing.** The sequence of operations, the work center for each one and the standard setup and run times. Routings are the basis for scheduling and for labor and machine cost.

**Work order.** The instruction to produce a quantity of an item by a date. It reserves or issues material, collects the time reported at each operation and receives the finished quantity into stock, with scrap recorded separately.

**Material planning.** A calculation that compares demand (orders and forecast) with stock, open purchase orders and open work orders, and suggests what to buy and what to make, and when.

**Lot and serial traceability.** The link between a finished lot and the lots of material that went into it. It is used for recalls, customer complaints and regulated products.

**Quality records.** Inspections at receipt, in process and at the end, with nonconformances and their disposition.

**Production costing.** The actual cost of each work order (material issued, labor, machine time, overhead) compared with the standard.

## Requirements change with the production mode

The same checklist does not apply to every plant. The production mode decides which records carry the most weight.

| Production mode | What the system must do well |
| --- | --- |
| Make to stock | Forecast, material planning, finished goods inventory, replenishment |
| Make to order | Order promising, work orders linked to sales orders, capacity view |
| Engineer to order | Quoting, project-style bills of materials that change during the job, cost against estimate |
| Process (batch) | Formulas, units of measure conversions, lot traceability, yield, expiry dates |
| Job shop | Estimating, flexible routings, scheduling by work center, outside processing |

A product designed for repetitive make-to-stock production is a poor fit for a job shop, even when both are sold as ERP software for manufacturing. The first question in any selection is which mode describes most of your revenue.

## What happens on the shop floor

The planning records only help if reporting from the floor is accurate and close to real time. The practical points are:

- **How operators report.** Barcode scans or a tablet at the work center work better than paper travelers typed in the next day. The screen has to be simple enough to use with gloves on.
- **Material issue.** Material can be issued when picked or deducted automatically when the operation is reported (backflush). Each method suits different materials.
- **Scrap and rework.** These need their own transactions with reason codes. Otherwise they disappear into inventory adjustments.
- **Outside processing.** Parts sent to a subcontractor for plating or heat treatment must remain visible as work in process.
- **Schedule visibility.** Supervisors need to see the queue at each work center and the effect of a late job on the ones behind it.

Inventory accuracy is the foundation. Planning suggestions are only as good as the stock records, which is why the article on a [manufacturing inventory management system](/blog/manufacturing-inventory-management-system) is worth reading with this one.

## Integrations a plant usually needs

- **Design data.** Bills of materials originate in engineering tools, and retyping them introduces errors.
- **Accounting.** Inventory value, work in process and cost of goods sold must agree with the ledger.
- **Sales and quoting.** The estimate, the order and the work order should be one chain of records. See [quoting software for manufacturing](/blog/quoting-software-for-manufacturing).
- **Shipping and customer documents.** Packing lists, certificates of conformance and labels in each customer's format.
- **Electronic orders.** Large customers often send orders and forecasts electronically and expect shipping notices back.

## How to evaluate an ERP system for manufacturing

1. Take three real products: a simple one, the most complex one and one that changed during production.
2. Ask the vendor to load their bills of materials and routings, create the work orders, report production with scrap, and show the resulting cost.
3. Run a planning calculation with a late supplier and see what the system recommends.
4. Trace a finished lot back to its raw material lots and forward to the customers who received it.
5. Ask how a change to a screen, a label or a report is made after go-live, and by whom.

The steps the vendor avoids or handles with a workaround show where the gaps are.

## Common mistakes

- **Loading inaccurate bills of materials and routings.** The system then plans and costs with wrong data, and users stop trusting it.
- **Buying a module set larger than the team can run.** Advanced scheduling without accurate reporting from the floor produces schedules nobody follows.
- **Ignoring the people on the floor during selection.** They decide whether transactions are reported on time.
- **Treating the project as an IT purchase.** The decisions are about how the plant will operate.

## What a custom build looks like

The records above are easier to judge on a screen than in a list. The three views below come from a [manufacturing ERP](/services/manufacturing-erp) for a fictional metal fabricator, Tallgrass Precision Manufacturing. The example below uses sample data: the company, the people and the figures are invented.

The first view is the production order list, the screen a production manager or planner keeps open all day. Each row is one order: the order number, the item and its part number, the quantity, the operation it is on now and at which work center, a progress bar, the due date and a status. The statuses are the ones a plant actually uses: planned, released, in progress, waiting material, late and complete. Above the list, four figures summarize the week: 46 open orders with 12 due, on-time completion at 91% over the last 30 days, $284,600 of work in process, and 5 material shortages holding 3 orders. The right side shows which components are short and which purchase order should cover them, the load on each group of work centers (the press brakes are at 77 of 80 hours), and a live feed of what operators have just reported. The decision this screen supports is simple: which order needs attention first, and why.

[[screen:manufacturing-erp]]

The second view opens one order, MO-5127, for 2,400 zinc-plated hinge brackets. The header ties it to the bill of materials revision, the routing revision and the sales order it serves. The routing table lists the six operations from laser cutting to final inspection, each with its work center, standard hours, actual hours, good quantity, scrap and status. Operation 50 is plating at an outside processor, so the order stays visible as work in process while the parts are away. The components table shows what the order requires, what has been issued and what is on hand, and it flags the nylon bushing as short by 1,500.

[[screen:manufacturing-erp-order]]

The cost panel on the right is where the order record pays for itself. The standard cost is $14,560: $9,310 of material, $2,160 of labor, $1,620 of overhead and $1,470 of outside processing. Divided by the 2,400 ordered, that is a standard unit cost of about $6.07. So far $10,643 has been collected against the order. The labor variance box does the same arithmetic for one operation: at 1,519 pieces through the press brake, the standard earns 7.4 hours, the operators reported 7.9, and the note explains that setup ran long on the first bend. A cost accountant sees the variance while the order is still open, not a month after it ships.

The third view is material requirements planning. The planning run takes demand from the 46 open orders and the forecast and projects stock week by week for six weeks. Each row shows the item, whether it is bought or made, the stock on hand, the safety stock, the projected balance for each week and the suggested action. Red cells are shortages and amber cells fall under safety stock.

[[screen:manufacturing-erp-planning]]

The panel on the right explains the first exception in plain numbers, which is what makes planners trust the suggestion. The nylon bushing has 400 on hand and operation 40 of MO-5127 needs 1,500, so the projected balance for the week of September 15 is minus 1,100. Purchase order PO-8841 brings 5,000 on September 26, too late for the operation. The system suggests expediting that order, and it lists the other planned orders the buyer and the planner can release or convert into purchase orders. The steel sheet row shows the softer case: stock stays positive but drops to 126 sheets in the week of October 6, under the safety stock of 150, so the suggestion is to order 500 by September 29.

None of these screens is unusual on its own. What matters in a build is that the statuses, the reason codes, the cost elements and the planning rules are the plant's own, and that the operator's report at the press brake is the same record the planner and the accountant read.

## When a packaged product fits, and when to build

Packaged ERP systems for manufacturing are the right choice for plants with standard discrete or process production, particularly where the industry has established practices and the company is prepared to adopt them. They also bring planning and costing logic that has been tested in many plants.

A built system is the better option when the plant's advantage sits in rules a product does not model: a quoting calculation based on material, geometry and machine time, a product configurator, scheduling constraints particular to your equipment, or customer-specific documents and portals. In those cases companies commonly keep the packaged system for accounting and inventory and run the specific work in spreadsheets, which is the situation a build is meant to remove.

Kadmoon builds a [custom ERP](/services/erp) around the way the plant works. Each build starts from a proven base with roughly half already built, such as items, inventory movements, orders, purchasing, users and reporting, and the production records are tailored to the production mode. Advanced AI does the heavy lifting and senior engineers review every step. Scope and [price are fixed](/pricing) before work starts, from $15,000 to $100,000, with delivery in up to two months in your environment. You own the code and there is no per-seat license, so every operator can have a login.

If you are deciding between a packaged ERP for manufacturing and a build, [book a 30-minute call](/contact). We will go through your production mode and tell you plainly which path we would take. The delivery steps are in [how we work](/method).
