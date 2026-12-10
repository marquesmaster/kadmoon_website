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

## When a packaged product fits, and when to build

Packaged ERP systems for manufacturing are the right choice for plants with standard discrete or process production, particularly where the industry has established practices and the company is prepared to adopt them. They also bring planning and costing logic that has been tested in many plants.

A built system is the better option when the plant's advantage sits in rules a product does not model: a quoting calculation based on material, geometry and machine time, a product configurator, scheduling constraints particular to your equipment, or customer-specific documents and portals. In those cases companies commonly keep the packaged system for accounting and inventory and run the specific work in spreadsheets, which is the situation a build is meant to remove.

Kadmoon builds a [custom ERP](/services/erp) around the way the plant works. Each build starts from a proven base with roughly half already built, such as items, inventory movements, orders, purchasing, users and reporting, and the production records are tailored to the production mode. Advanced AI does the heavy lifting and senior engineers review every step. Scope and [price are fixed](/pricing) before work starts, from $15,000 to $100,000, with delivery in up to two months in your environment. You own the code and there is no per-seat license, so every operator can have a login.

If you are deciding between a packaged ERP for manufacturing and a build, [book a 30-minute call](/contact). We will go through your production mode and tell you plainly which path we would take. The delivery steps are in [how we work](/method).
