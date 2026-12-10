---
title: "Warehouse management system software: functions and selection"
description: "What warehouse management system software does from receiving to shipping, how it differs from inventory software, the market tiers and how to select."
category: "ERP"
primaryKeyword: "warehouse management system software"
tags: ["warehouse management system software", "warehouse management system", "wms warehouse management system", "software for warehouse management system", "custom erp"]
takeaways:
  - "A warehouse management system directs work inside the building (where to put goods, where to pick them, in what order), while inventory software only records the result."
  - "The functions to compare are receiving, put-away, bin-level inventory, picking methods, packing and shipping, counting, and labor visibility."
  - "Selection should start from the warehouse's own profile: number of items and bins, order lines per day, picking style and special handling such as lots or serial numbers."
faqs:
  - q: "What does WMS stand for?"
    a: "Warehouse management system. It is the software that controls the movement and storage of goods inside a warehouse and directs the tasks of the people working there."
  - q: "Does a small warehouse need a WMS?"
    a: "A warehouse with a few hundred items, one or two workers and fixed shelf positions can work with inventory software and barcode labels. A WMS becomes useful when workers lose time looking for stock, picking errors are frequent or space is used poorly."
  - q: "Is the warehouse module of an ERP enough?"
    a: "For many companies it is. ERP warehouse modules cover bins, scanning and basic picking. Operations with high order volume, many pickers or complex picking methods usually need a dedicated system."
  - q: "What hardware does a WMS require?"
    a: "Handheld scanners or rugged phones, label printers and reliable wireless coverage across the building. Larger operations add fixed scanners, scales, conveyors or other automation."
  - q: "Are WMS and ERP the same?"
    a: "No. An ERP covers company-wide functions such as finance, purchasing, sales orders and inventory quantities. A WMS manages the work inside the warehouse: receiving, putaway, bin locations, picking, packing and shipping. Many ERPs include a warehouse module, and a dedicated WMS is normally integrated with the ERP so that orders and stock quantities stay consistent."
  - q: "What is the cost of WMS?"
    a: "The cost depends on the number of users and warehouses, the functions needed, and how the product is licensed, by subscription or by purchase. Implementation is a large part of the total: configuration, integration with the ERP and carriers, data loading, scanners and label printers, and training. Ask vendors for a quote based on your own processes and volumes."
---

Warehouse management system software controls what happens to goods between the receiving dock and the shipping dock: where each item is stored, which worker picks which order, in what sequence and from which bin. The term is used loosely, and products sold as warehouse management system software range from a barcode add-on for an accounting package to systems that run automated distribution centers. This article explains what the software does at each step, how it differs from inventory software, the tiers on the market and a method for selecting one.

## WMS and inventory software are different things

An inventory system answers what is in stock and in which warehouse. A WMS warehouse management system answers a more detailed set of questions: which bin holds each pallet or carton, where incoming goods should go, which bin an order should be picked from, and who should do each task next.

The practical difference is direction. With inventory software, a worker decides where to put goods and where to pick them, and then records it. With a WMS, the system makes those decisions by rule and sends tasks to a handheld device. The worker confirms each step with a scan.

## Functions, following the flow of goods

**Receiving.** The worker scans the delivery against the purchase order or the supplier's shipping notice. Differences in quantity, damage and items needing inspection are recorded at the dock. Lot numbers, serial numbers and expiry dates are captured here.

**Put-away.** The system proposes a bin according to rules: fast-moving items near the packing area, heavy items at floor level, the same item consolidated, hazardous or temperature-controlled goods in their zones.

**Bin-level inventory.** Every bin has an address and every movement between bins is a transaction. The system knows the quantity in each bin, and which stock is available, reserved, on hold or damaged.

**Replenishment.** Picking positions are refilled from reserve storage when they fall below a minimum, before a picker arrives at an empty bin.

**Picking.** This is where most labor is spent, and where systems differ most.

| Picking method | How it works | Suits |
| --- | --- | --- |
| Order picking | One worker picks one order at a time | Low volume, large orders |
| Batch picking | One worker picks several orders in one walk, then sorts | Many small orders with common items |
| Zone picking | Each worker picks within a zone and orders pass between zones | Large buildings, many items |
| Wave picking | Orders are released in groups by carrier, route or deadline | Shipping with fixed truck departure times |

**Packing and shipping.** The system verifies the contents by scan, selects the carton, prints the carrier label and packing list, and records the tracking number against the order.

**Counting.** Cycle counts are scheduled by bin or item, performed during normal work and reconciled with approval for differences.

**Returns.** Returned goods are inspected, graded and returned to stock, sent for repair or written off.

**Labor and performance.** Tasks completed per worker and per hour, open tasks by area and orders at risk of missing a departure.

## Tiers on the market

- **Barcode and bin add-ons for accounting or inventory products.** Scanning, basic bin locations and simple pick lists.
- **Warehouse modules of ERP suites.** Bin management, directed put-away and picking, integrated with purchasing and sales in the same database.
- **Dedicated WMS products.** Advanced picking methods, slotting, labor management, carrier integration and support for automation.
- **Systems for logistics providers.** Multi-client inventory, billing by storage and handling. See [3PL warehouse management system](/blog/3pl-warehouse-management-system).
- **Systems built for one company.** Warehouse logic written around a specific operation.

Moving up the tiers adds capability, cost and implementation effort. Buying above the tier the warehouse needs is a common and expensive mistake.

## How to select

**Profile the warehouse first.** Write down the number of active items, the number of bin positions, order lines picked per day in normal and peak periods, the share of single-line orders, the number of workers per shift, and any lot, serial, expiry or hazardous handling.

**Define the integrations.** The WMS exchanges purchase orders, sales orders, item data and stock levels with the ERP or order system, and labels and tracking with carriers. Ask for the specific connector or API for each. The principles are in [ERP integration](/blog/erp-integration).

**Test with your own flow.** Ask the vendor to receive, put away, pick, pack and ship a real order with your items and labels, on the handheld device your workers would use.

**Check hardware and network.** Confirm supported scanner models and printers, and survey wireless coverage in every aisle.

**Ask about change.** Find out who can add a put-away rule, change a label or create a report after go-live, and at what cost.

**Calculate the total.** Software for a warehouse management system is commonly priced by users, devices or transaction volume. Add hardware, implementation, integration and support.

## Mistakes in WMS projects

- **Starting with inaccurate stock.** The system should go live after a full count, with every bin labeled.
- **Skipping the item master.** Dimensions, weights and units of measure per item are needed for put-away and carton selection, and are often missing.
- **Automating a poor layout.** Reorganizing bin positions before the project gives more benefit than software alone.
- **Too little training on exceptions.** Workers learn the normal flow quickly. Short picks, damaged goods and wrong labels are where they improvise.

## When to build the warehouse system

A packaged product is the right choice for most warehouses. Receiving, bin storage and picking of standard goods are well understood, and the dedicated products are mature. A company with a conventional operation should buy.

A build is worth considering when the warehouse is tightly bound to another process that packaged software does not cover. Examples are a warehouse that stages material by job for field crews, kitting and light assembly with customer-specific instructions, stock owned by customers with their own rules and reports, or handling steps tied to a production line. A build also fits when the company already has a custom order or production system and wants the warehouse inside it, with no interface between two products.

Kadmoon builds warehouse and inventory functions as part of a [custom ERP](/services/erp). Each build starts from a proven base with roughly half already built (items, locations, movements, orders, users, reporting) and adds the scanning screens, rules and labels the operation needs. Advanced AI does the heavy lifting and senior engineers review every step. Scope and [price are fixed](/pricing) before work starts, from $15,000 to $100,000, and delivery takes up to two months in the client's environment. The client owns the code and there is no per-seat license, which matters in a warehouse where every worker on every shift needs a login.

If you are unsure which tier of warehouse management system software your operation needs, [book a 30-minute call](/contact). We will go through your warehouse profile and tell you whether a product or a build fits. The delivery steps are in [how we work](/method).
