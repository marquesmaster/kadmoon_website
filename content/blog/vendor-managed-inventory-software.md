---
title: "Vendor managed inventory software: how VMI systems work"
description: "How vendor managed inventory software works for suppliers and customers: data feeds, replenishment rules, consignment, exception alerts and ERP integration."
category: "Internal Tools"
primaryKeyword: "vendor managed inventory software"
tags: ["vendor managed inventory software", "vmi", "replenishment planning", "consignment inventory", "inventory management"]
takeaways:
  - "In vendor managed inventory the supplier decides when and how much to replenish, using stock and demand data sent by the customer, within limits both sides have agreed."
  - "A VMI system needs four components: a reliable data feed per customer location, replenishment rules per item, order generation into the supplier's ERP, and exception alerts."
  - "Most VMI programs fail on data quality and unclear agreements, so the item mapping and the minimum and maximum levels must be settled before software is selected."
faqs:
  - q: "What is vendor managed inventory software?"
    a: "It is software that lets a supplier monitor the stock of its products at each customer location and create replenishment orders on the customer's behalf. It receives stock and consumption data, applies agreed rules, proposes or creates orders and reports on service levels."
  - q: "Who runs the software, the supplier or the customer?"
    a: "Usually the supplier, because the supplier makes the replenishment decision. The customer provides the data, either through an electronic feed from its own system or through counts and scans. Large customers sometimes impose their own portal on suppliers."
  - q: "How does the supplier get stock data from the customer?"
    a: "Through EDI messages, an API connection, scheduled file transfers, barcode scans at the customer site, sensors or scales on bins, or counts by a supplier representative. Many programs combine methods, because customers differ in technical capacity."
  - q: "Is VMI the same as consignment?"
    a: "No. VMI defines who decides replenishment. Consignment defines who owns the stock until it is used or sold. The two are often combined, and when they are, the system must also record consumption as the event that triggers invoicing."
---

Vendor managed inventory software lets a supplier see how much of its product each customer holds and replenish it without waiting for a purchase order. Interest in vendor managed inventory software usually comes from a supplier whose large customer has asked for a VMI program, or from a distributor that wants to secure accounts by taking the ordering work off the customer's hands. This article explains how the arrangement works, what the software has to do, how the data moves, where programs fail and how to choose between a packaged module and a system built for the supplier's own program.

## How vendor managed inventory works

In a conventional relationship the customer watches its stock, decides when to reorder and sends a purchase order. In a VMI relationship that decision moves to the supplier. The customer shares its stock levels and consumption. The supplier is responsible for keeping each item between an agreed minimum and maximum at each location.

The customer gains fewer stockouts and less purchasing work. The supplier gains visibility of real demand, which helps production and transport planning, and a closer relationship with the account. The arrangement depends on a written agreement that sets the items covered, the minimum and maximum levels, the delivery frequency, the ownership of the stock and the performance measures.

A common variant is consignment, in which the supplier owns the stock at the customer site until it is consumed. Another is the supplier-run stockroom or bin program used for fasteners, maintenance parts and medical supplies, where a representative or a scanning device records what was used.

## What the software has to do

**Receive and normalize data.** Each customer sends data in its own format and with its own item codes. The system maps the customer's item numbers and units of measure to the supplier's, and it rejects or flags records that do not map.

**Hold the replenishment parameters.** For each item at each location: minimum, maximum, pack size, lead time, delivery days and any seasonal adjustment. Parameters need an owner and a change history, because they are part of the commercial agreement.

**Calculate replenishment.** On each run the system compares stock on hand, stock in transit and expected consumption with the parameters and proposes quantities, rounded to pack sizes and consolidated into shipments that respect truck or minimum order constraints.

**Create orders.** Proposed orders are reviewed by a planner or released automatically within tolerances, and they are created as sales orders in the supplier's ERP. The customer receives an advance notice of what will arrive.

**Handle exceptions.** The system alerts a planner when a feed did not arrive, when stock fell below minimum, when consumption is far outside the normal pattern, or when reported stock is impossible (for example, negative).

**Record consumption and invoicing events.** In consignment programs, consumption reported by the customer triggers the invoice, and periodic counts reconcile the supplier's records with physical stock.

**Report performance.** Stockouts, days of stock, inventory turns per location, feed reliability and order fill, shared with the customer in periodic reviews.

## Data exchange methods

The data feed is the foundation, and the method depends on what each customer can support.

| Method | Typical use | Point of attention |
| --- | --- | --- |
| EDI messages | Large retailers and manufacturers with established EDI | Setup per trading partner, strict formats |
| API connection | Customers with modern systems | Requires technical cooperation on both sides |
| Scheduled file transfer | Mid-sized customers that can export a report | File layouts change without notice |
| Barcode scanning on site | Bin and stockroom programs | Depends on someone scanning consistently |
| Sensors or scales | High-value or high-turn items | Hardware cost and maintenance |
| Manual counts by a representative | Small accounts | Infrequent and labor intensive |

A supplier with many customers will run several of these at once. The software must treat them as equivalent inputs to the same calculation. The engineering principles for these connections are described in our article on [ERP integration](/blog/erp-integration).

## Where VMI programs fail

Bad item mapping is the most common cause. If the customer's code for a case of twelve is mapped to the supplier's code for a single unit, every calculation is wrong by a factor of twelve, and the error may go unnoticed until a truck arrives with the wrong quantity.

Stale or missing feeds come next. A customer's export job fails for three days, the system keeps using the last known stock level, and the location runs out. Feed monitoring with an alert on the first missed transmission is a basic requirement.

Parameters that are never revisited cause slow damage. Minimum and maximum levels set at the start of the program no longer suit demand a year later, and the result is either excess stock or frequent emergencies.

Unclear responsibility for discrepancies creates disputes. When a physical count differs from the system, the agreement must already say who absorbs the difference.

Promotions and planned events that the customer does not communicate lead to stockouts that the supplier is then blamed for. The process needs a channel for the customer to announce demand changes.

## Options for the software

Vendor managed inventory software is available in several forms. Many ERP products include a VMI or replenishment planning module, and using it is the natural first choice when the supplier's ERP has one and the program is standard. Dedicated VMI and supply chain collaboration platforms exist for companies with large programs and many trading partners. Suppliers serving big retailers often have no choice, because the retailer requires the use of its own portal.

Building vendor managed inventory software is appropriate in a narrower set of cases. The supplier's program has features the modules do not handle, such as bin-level scanning by its own field representatives, mixed consignment and owned stock at the same site, or replenishment logic tied to the supplier's production schedule. The supplier's ERP has no usable module and replacing the ERP is out of the question. Or the supplier wants to offer customers a branded portal showing their stock, deliveries and consumption, as described in [vendor portal software](/blog/vendor-portal-software). The underlying calculation has much in common with what is covered in [automated inventory management system](/blog/automated-inventory-management-system), applied across locations the supplier does not control.

## How Kadmoon builds a VMI system

Kadmoon builds operational systems of this kind as [custom ERP](/services/erp) work, starting from a proven base, roughly half already built, with items, locations, stock movements, orders, users, permissions and audit logs. The tailored part is the supplier's program: the feed connectors per customer, the mapping tables, the replenishment rules, the planner review screen, the exception alerts, the consignment and invoicing logic, and the integration that creates orders in the existing ERP. Advanced AI does the heavy lifting and senior engineers review every step.

Each project has a fixed scope and a fixed price, from $15,000 to $100,000, and is delivered in up to two months in the client's environment. The client owns the code and pays no per-seat license, which matters when customer contacts and field representatives all need access. See [pricing](/pricing) and [our process](/process).

If a customer has asked you for a VMI program, or your current program runs on spreadsheets, [book a 30-minute call](/contact). We will look at your data sources and tell you whether your ERP's own module would be sufficient.
