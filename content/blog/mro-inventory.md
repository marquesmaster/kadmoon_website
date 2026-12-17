---
date: "2026-12-16"
title: "MRO inventory: what it is and how to control it"
description: "MRO inventory explained: what it covers, why it behaves differently from production stock, how to set minimums by criticality and which storeroom rules work."
category: "Internal Tools"
primaryKeyword: "mro inventory"
tags: ["mro inventory", "mro inventory management", "spare parts inventory", "maintenance storeroom"]
takeaways:
  - "MRO inventory is the stock of spare parts, consumables and supplies used to maintain equipment and buildings. It does not become part of the product a company sells."
  - "Demand for spare parts is irregular, so stock levels are set part by part from criticality, lead time and usage, and not from a sales forecast."
  - "The storeroom stays accurate only when every part leaves against a work order. That link is also what produces cost by asset and real usage figures."
faqs:
  - q: "What does MRO stand for?"
    a: "Maintenance, repair and operations. Some sources expand the last word as operating supplies or overhaul. In every version it refers to the items a company consumes to keep its facilities and equipment running, as opposed to the materials that go into its products."
  - q: "What is included in MRO inventory?"
    a: "Spare parts for equipment (bearings, belts, motors, seals, filters, sensors), maintenance consumables (lubricants, fasteners, adhesives, welding supplies), tools, safety equipment, and supplies for the building such as lamps, plumbing parts and cleaning materials."
  - q: "How is MRO inventory different from production inventory?"
    a: "Production inventory follows the sales and production plan and turns over quickly. MRO inventory follows equipment failures and maintenance schedules. Many parts move rarely, some are held only as insurance against a long shutdown, and the cost of not having one is measured in downtime."
  - q: "How do you set minimum and maximum levels for spare parts?"
    a: "For parts with regular use, the reorder point is the usage during the supplier's lead time plus a safety quantity, and the maximum adds an economical order quantity. For rarely used critical parts, the decision is whether to hold one or two units at all, based on lead time and the cost of downtime."
  - q: "What is a critical spare?"
    a: "A part whose absence would stop important equipment for an unacceptable time, usually because the lead time is long and the equipment has no backup. Critical spares are held even if they are never used for years, and they are inspected and preserved while in storage."
  - q: "How often should MRO inventory be counted?"
    a: "Most storerooms use cycle counting, where a few items are counted every day or week and the whole stock is covered over a period, with high-value and critical parts counted more often. A full annual count is the alternative for small storerooms."
---

MRO inventory is the stock of parts and supplies a company keeps to maintain, repair and operate its equipment and facilities. The letters stand for maintenance, repair and operations. A bearing for a conveyor, a filter for an air handler, a drum of hydraulic oil and a box of safety gloves are all MRO items. None of them ends up in the product the company sells, which is why this inventory is often managed with less attention than raw materials, and why it causes trouble. This article explains what MRO inventory covers, why it behaves differently from other stock and how to control it.

## What counts as MRO inventory

| Category | Examples |
| --- | --- |
| Spare parts | Bearings, belts, seals, motors, gearboxes, valves, sensors, contactors, filters |
| Maintenance consumables | Lubricants, fasteners, gaskets, adhesives, wire, welding rod, cleaning solvents |
| Tools and equipment | Hand tools, power tools, test instruments, ladders |
| Safety supplies | Gloves, eye and hearing protection, lockout devices, respirator cartridges |
| Facility supplies | Lamps, plumbing parts, ceiling tiles, paint, janitorial materials |

Raw materials, components, work in process and finished goods are not MRO. They belong to production inventory, which is planned from sales demand.

## Why MRO inventory behaves differently

Methods that work for production stock fail in a maintenance storeroom, for four reasons.

**Demand is irregular.** A product sells every week. A gearbox may be needed once in six years. Averages mean little for parts that move that rarely.

**The cost of a stockout is downtime.** The price of a missing part is not the price of the part. It is the hours a line stands still while the part is found, ordered and shipped.

**There are many items and most move slowly.** A plant can hold thousands of different parts with only a small share issued in a given month.

**Parts belong to equipment.** A part is useful only for certain assets. When the asset is retired, the parts held for it become dead stock unless someone removes them.

The result, when nobody manages the storeroom, is familiar. Money sits on shelves in parts nobody needs, and the part that is needed today is missing. Technicians respond by keeping private stocks in lockers and toolboxes, which makes the records worse.

## Classify parts before setting stock levels

Not every part deserves the same attention. Two classifications, used together, sort the list.

**By criticality.** What happens if this part is not available?

| Class | Meaning | Stock policy |
| --- | --- | --- |
| Critical | The asset stops, there is no backup and the lead time is long | Hold it, even if it never moves |
| Important | The asset stops or degrades, but the part can be obtained within an acceptable time | Hold a minimum based on usage and lead time |
| Standard | Common items available locally | Hold little, or buy on demand |

**By usage and value.** An ABC analysis ranks parts by annual spend, which is the quantity used multiplied by the unit cost. A small number of A items account for most of the money and get tight control and frequent counts. The many C items, such as fasteners, get simple rules and bulk replenishment.

Criticality should be decided with the people who know the equipment. A structured method such as [FMEA](/blog/fmea) helps to identify which failures would stop an asset and which parts those failures require.

## Setting minimum, maximum and reorder point

For parts with reasonably regular use, the classic formula applies.

**Reorder point = (average daily usage × lead time in days) + safety stock**

A worked example, with illustrative figures:

- A filter element is used at an average of 2 per week, or about 0.3 per day.
- The supplier delivers in 14 days.
- Usage during the lead time is 0.3 × 14, about 4 units.
- The team adds a safety stock of 2 units to cover a late delivery or a busy week.
- The reorder point is 6 units.
- The order quantity is 8 units, about a month of use. The maximum is therefore 14.

When the quantity on hand falls to 6, a purchase is triggered for 8.

For slow-moving critical parts the formula is of little use, because average usage is close to zero. The question becomes whether to hold one unit, two or none. The inputs are the lead time, the cost of downtime while waiting, whether the supplier or a nearby plant holds the part, and whether the part can be repaired. Some companies agree with a supplier that the supplier will hold the unit.

Preventive maintenance changes the picture for the better. Parts needed for scheduled tasks are known in advance, so they can be ordered to arrive before the job instead of being held all year.

## Running the storeroom

Stock levels on paper are worth nothing if the physical storeroom does not match the records. A few rules do most of the work.

- **One record per part.** Each item has a single part number, a clear description, a unit of measure and a manufacturer reference. Duplicates, where the same bearing exists under three descriptions, are the most common cause of excess stock.
- **A location for every part.** Aisle, shelf and bin, labeled, with a barcode or QR code where possible.
- **Every issue goes against a work order.** This is the rule that matters most. It keeps the count correct, charges the cost to the right asset and builds the usage history that the reorder calculation needs. See our article on [what a work order is](/blog/what-is-a-work-order).
- **Returns are recorded.** Parts taken and not used go back to the shelf and back into the count.
- **Access is controlled.** An open storeroom on the night shift is the usual source of count errors. Where the storeroom cannot be staffed, a simple self-service record at the door is better than nothing.
- **Receiving is checked.** Quantity and part number are compared with the purchase order before the stock is added. See our article on the [purchase order system](/blog/purchase-order-system).
- **Stored parts are preserved.** Large motors have their shafts rotated, bearings stay sealed, rubber parts are kept away from heat and light, and shelf-life items carry a date.
- **Counts are routine.** Cycle counting covers a few bins each day and corrects errors while their cause can still be found.

## Stock items and non-stock items

Not every part needs a shelf. A stock item is held in the storeroom with a minimum and a maximum. A non-stock item is bought for a specific job and charged directly to its work order when it arrives. Parts that are used rarely, are not critical and can be delivered within a few days are good candidates for non-stock. The decision should be recorded on the part record, so that nobody reorders a leftover unit simply because the shelf is empty.

## Kitting for planned work

For planned jobs, the parts can be picked in advance and staged as a kit with the work order number on it. The technician collects one box instead of searching the shelves, and a missing part is discovered days before the job instead of at the machine. Kitting depends on jobs being planned ahead, which is the work of the [maintenance planner](/blog/maintenance-planner), and it is one of the most direct ways to raise [wrench time](/blog/wrench-time).

## Dealing with obsolete and excess stock

Every storeroom accumulates parts for equipment that no longer exists. A yearly review handles it.

1. List the parts with no movement in the past two or three years.
2. Remove from the list the parts classified as critical spares for assets still in service.
3. For the rest, check whether any asset in service uses them.
4. Return, sell, transfer or scrap what has no use, following the company's accounting rules.

The link between parts and assets makes this review quick. Without it, nobody dares to throw anything away.

## What to measure

| Measure | What it shows |
| --- | --- |
| Stockouts | How often a requested stocked part was not available |
| Inventory accuracy | Share of counted bins where the physical quantity matched the record |
| Inventory value | Money held in the storeroom, by category |
| Turnover | Annual issues divided by average stock value. It is normally low for MRO, and the trend matters more than the number |
| Inactive stock | Value of parts with no movement in a defined period |
| Emergency purchases | Orders placed with rush freight, a sign of weak planning or wrong minimums |

Stockouts and inventory value pull in opposite directions. Reporting both together prevents a team from improving one by ruining the other.

## Kadmoon CMMS

Kadmoon CMMS is Kadmoon's maintenance management software. Its spare parts inventory is organized in storerooms with a minimum stock for each part, and it includes purchase orders. Parts are recorded on work orders together with checklists and labor, so usage and cost follow the asset. The product also covers locations and assets with QR codes, a public request portal by link or QR code with no login, preventive plans by calendar and by meter, failure codes, reports for MTTR, MTBF and PM compliance, and a mobile app for technicians that works offline. It is sold per seat, with a free plan and paid plans, and requesters are free. The product is in early access. See the [spare parts inventory management software](/products/cmms-software/spare-parts-inventory-management-software) page.

To go through how your storeroom is run today, [book a 30-minute call](/contact).
