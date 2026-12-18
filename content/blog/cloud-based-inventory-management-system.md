---
title: "Cloud based inventory management system: what to look for"
description: "How a cloud based inventory management system works, what it should record, how it behaves with scanners and weak connectivity, and how to compare the options."
category: "ERP"
primaryKeyword: "cloud based inventory management system"
tags: ["cloud based inventory management system", "inventory management system cloud", "cloud-based inventory management system", "warehouse management system cloud-based", "custom erp"]
takeaways:
  - "The value of a cloud inventory system is one stock record shared by every location and sales channel, updated at the moment each movement happens."
  - "Connectivity at the point of work, scanner support and the quality of the integrations with sales and accounting decide whether the system works in daily use."
  - "A standalone product suits standard stock handling, and a built system suits companies whose units, kits, allocations or locations follow their own rules."
faqs:
  - q: "What is the difference between cloud inventory software and a spreadsheet stored online?"
    a: "A shared spreadsheet stores quantities that people overwrite. An inventory system stores movements (receipts, transfers, picks, adjustments), calculates the quantity from them and keeps a history of who did what and when."
  - q: "Does a cloud inventory system work if the internet connection drops?"
    a: "It depends on the product. Some mobile apps keep scans on the device and send them when the connection returns. Others stop working. This should be tested in the actual warehouse before a decision."
  - q: "Is a cloud inventory system the same as a warehouse management system?"
    a: "No. An inventory system records what is in stock and where. A warehouse management system also directs the work: where to put goods away, which bin to pick from, in what sequence and by whom."
  - q: "Can inventory software be hosted in our own cloud account?"
    a: "Yes, when the software is built for you or licensed for self-hosting. A Kadmoon build is different: Kadmoon hosts and operates it under a monthly subscription, and the client owns its data and can export it whenever it asks."
  - q: "What is cloud-based inventory management?"
    a: "It is the tracking of stock in software that runs on remote servers and is used through a browser or mobile app, instead of software installed on the company's own machines. Quantities, locations, receipts, shipments and adjustments are recorded in one shared database, so every user and connected system sees the same figures. The provider or the company's cloud account handles servers, backups and updates."
  - q: "What is FIFO, LIFO, and JIT?"
    a: "FIFO (first in, first out) means the oldest stock is used or sold first, and LIFO (last in, first out) means the newest stock is used first. Both terms also name inventory costing methods, and which costing methods are permitted should be confirmed with the company's accountant. JIT (just in time) is a replenishment approach in which goods arrive close to the moment they are needed, so that little stock is held."
---

A cloud based inventory management system keeps the stock records of a company on hosted infrastructure, so that the warehouse, the store, the office and the online channels all read and write the same quantities through a browser or a mobile app. The practical reason to adopt a cloud based inventory management system is that stock usually sits in more than one place and is sold through more than one channel, and a file on one computer cannot keep up with that. This article covers what such a system records, what cloud delivery changes, the points that fail in daily use and how to choose.

## What the system records

Every inventory system, hosted or not, is built on a small number of record types:

- **Items.** Each product or material with its code, description, unit of measure, and attributes such as size, lot or expiry where they apply.
- **Locations.** Warehouses, stores, vehicles, and within them zones, shelves or bins.
- **Movements.** Receipts from suppliers, transfers between locations, picks for orders, returns, adjustments and counts. The quantity on hand is the sum of movements.
- **Reservations.** Stock promised to an open order and no longer available to sell, even though it is still on the shelf.
- **Replenishment rules.** Minimum levels, reorder quantities and lead times per item and location.
- **Valuation.** The cost assigned to stock, by the method the accountant uses.

The distinction between quantity on hand and quantity available is the one most often missing from spreadsheets, and it is the cause of most overselling.

## What cloud delivery changes

Hosting the system changes how it is used more than what it does.

- **One record for all sites.** A transfer shipped from one warehouse is visible as in transit to the other immediately.
- **Sales channels read live stock.** The online store, the sales team and the point of sale see the same available quantity.
- **Mobile work.** Receiving and counting are done on phones or handheld scanners at the shelf, with no return to a desk to type.
- **No server to maintain.** Updates and backups are handled by the vendor or the cloud provider.
- **Access for outside parties.** A supplier, a customer or a logistics partner can be given a restricted view where it helps.

## Where daily use fails

A product can pass a demonstration and still fail in a warehouse. These are the points to test on site.

**Connectivity at the shelf.** Warehouses have areas with weak wireless signal. Ask how the mobile app behaves without a connection, and walk the building with it.

**Scanning speed.** Receiving a pallet should take a few scans. If each line needs several taps on a small screen, staff will batch the work and enter it later, and the record stops being current.

**Units of measure.** Goods bought by the case, stored by the box and sold by the unit need conversions that are exact. Errors here are common and hard to find afterward.

**Label printing.** Printing barcodes from a browser to a label printer is a frequent source of trouble. Test it with your printer models.

**Counting.** Cycle counts should be possible by zone while the warehouse keeps working, with differences reviewed before they are posted.

The handling of barcodes is covered in more depth in the article on a [barcode scanning inventory management system](/blog/barcode-scanning-inventory-management-system).

## Integrations decide the value

Stock records are only useful when they agree with sales, purchasing and accounting. The connections to confirm are:

- Online store and marketplaces, for orders in and available quantities out. See [multi-channel inventory management system](/blog/multi-channel-inventory-management-system).
- Accounting, for stock value, cost of goods sold and supplier invoices.
- Purchasing, so that receipts are matched to purchase orders.
- Shipping carriers, for labels and tracking numbers.

For each connection, ask how often data moves, what happens when a transfer fails and who is told. A stock level that updates on a delay of an hour is acceptable for some businesses and unacceptable for others.

## Types of product

| Type | Description | Suits |
| --- | --- | --- |
| Inventory module of an accounting package | Basic quantities and values tied to invoices | One location, few items, no scanning |
| Standalone cloud inventory product | Items, locations, scanning, integrations with stores and accounting | Standard stock handling across a few sites or channels |
| Inventory inside a cloud ERP suite | Stock as one module among sales, purchasing and finance | Companies adopting the whole suite |
| Warehouse management system, cloud-based | Directed put-away and picking, labor and slotting | High-volume warehouses with many bins and workers |
| System built for the company | Stock logic written around the company's own rules | Operations the products model poorly |

Standalone products are generally licensed by users, locations or order volume. That is reasonable at small scale and should be projected for the size you expect to reach.

## When a built system is the better option

A packaged product is the right choice when the business handles standard goods in a standard way. Most retail and distribution of finished products fits, and a mature product will be faster to adopt than anything built.

A build is worth considering in cases such as these:

- Stock is consumed by jobs or projects and has to be allocated and costed per job.
- Items are kits or assemblies whose components change by customer.
- Materials are cut, divided or measured (length, weight, area), and the remainder has to be tracked.
- Stock is held on vehicles, at customer sites or on consignment, with rules for each.
- The company needs its own approval steps for adjustments, transfers or write-offs.
- Customers or partners need a portal showing their own stock.

In these situations the packaged system records the simple part and the rest is kept in side files. The general reasoning is in [build vs buy software](/blog/build-vs-buy-software).

Kadmoon builds inventory and operations systems as part of its [custom ERP](/services/erp) work. Each build starts from a proven base with roughly half already built (items, locations, movements, users, permissions, reporting) and is tailored to the company's rules, including mobile screens for scanning. Advanced AI does the heavy lifting and senior engineers review every step. The scope is fixed in advance, and delivery takes up to two months. Kadmoon hosts and operates the system, so it remains an inventory management system cloud users can reach from any site. Each system has an implementation fee and then a monthly subscription, as explained on the [pricing](/pricing) page, and the client owns its data and can export it whenever it asks.

If your stock records and your shelves do not agree and you are comparing a cloud based inventory management system with a build, [book a 30-minute call](/contact). We will look at how stock moves through your company and tell you whether a product or a build fits. The delivery steps are in [how we work](/method).
