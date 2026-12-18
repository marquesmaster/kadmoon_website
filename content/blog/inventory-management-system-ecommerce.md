---
title: "Inventory management system for ecommerce: stock across channels"
description: "What an inventory management system ecommerce sellers rely on must do: available-to-sell stock, channel sync, bundles, returns, preorders and 3PL connections."
category: "ERP"
primaryKeyword: "inventory management system ecommerce"
tags: ["inventory management system ecommerce", "inventory management system", "overselling", "multi-channel inventory"]
takeaways:
  - "Online selling depends on the available-to-sell quantity, which is stock on hand minus reservations and buffers, and not on the physical count alone."
  - "Overselling is caused by delay between a sale on one channel and the stock update on the others, so the frequency and reliability of synchronization are the main things to evaluate."
  - "A single-store seller can rely on the platform's own inventory, and a seller with several channels, warehouses or special product rules needs a central system of record."
faqs:
  - q: "Why do online stores oversell?"
    a: "Each sales channel holds its own copy of the stock quantity. When an item sells on one channel, the others still show the old number until they are updated. If the update is slow or fails, the same unit can be sold twice."
  - q: "Do I need separate inventory software if I only sell on one online store?"
    a: "Usually not. The inventory functions of the store platform are enough for one store shipping from one location. Separate software becomes useful with a second channel, a second warehouse, bundles, or purchasing that needs planning."
  - q: "How should bundles and kits be handled?"
    a: "A bundle should not have its own stock. Its availability is calculated from its components, and selling it reduces the component quantities. This keeps the same components available for individual sale without double counting."
  - q: "How does a third-party warehouse fit into the system?"
    a: "The warehouse runs its own system and reports receipts, shipments and stock levels. The seller's inventory system sends it orders and expected deliveries and takes back confirmations, then reconciles its own records with the warehouse figures."
  - q: "What is the best way to manage inventory for a small business?"
    a: "Keep one record of stock that every sales channel reads from, and update it at each receipt, sale, return and adjustment. Set reorder points for the items that sell regularly, count a few items each week instead of counting everything once a year, and review slow sellers. A spreadsheet can do this at low volume, and software becomes necessary once orders arrive from more than one channel."
  - q: "What is the order management system in eCommerce?"
    a: "An order management system (OMS) is the software that takes orders from all sales channels and follows each one through payment, stock allocation, picking, shipping and returns. It decides which warehouse or supplier fulfills an order and sends status updates to the store and the customer. It works closely with the inventory system, and some products combine both."
  - q: "What is FIFO, LIFO, and JIT?"
    a: "They are three inventory terms. FIFO (first in, first out) ships or values the oldest units first. LIFO (last in, first out) ships or values the newest units first, and whether it may be used for costing should be confirmed with the company's accountant. JIT (just in time) means ordering stock to arrive shortly before it is needed, which lowers storage cost and raises the risk of stockouts if a supplier is late."
---

An inventory management system ecommerce companies can depend on has one central task: showing each sales channel a quantity that is safe to sell, and updating it quickly when anything changes. The physical side (receiving, storing, picking) matters, but the specific difficulty of online selling is that stock is promised by software, at any hour, on several sites at once. This article explains the calculations and flows involved, the product options, and the cases in which a seller needs a system built for its own rules.

## Available to sell is not on hand

A warehouse count gives the quantity on hand. A store needs the quantity available to sell, which is calculated.

- **On hand.** Units physically in the warehouse.
- **Reserved.** Units belonging to orders that are paid but not yet shipped.
- **Unavailable.** Units that are damaged, in quality hold or being returned to the supplier.
- **Buffer.** A safety quantity withheld from sale to absorb count errors and update delays.
- **Inbound.** Units on a purchase order, relevant for preorders and backorders.

Available to sell equals on hand minus reserved, unavailable and buffer. When a seller publishes on-hand quantity directly to the store, orders are accepted for units that already belong to someone else.

## Synchronizing the channels

A seller with its own store, one or more marketplaces and perhaps a wholesale portal has several places that each display a stock number. The inventory system is the single owner of that number and pushes it to every channel.

Three design points decide how well this works.

1. **Speed.** An update triggered immediately by each sale leaves a short window for overselling. An update that runs on a schedule leaves a window as long as the schedule.
2. **Failure handling.** Channel interfaces reject requests, limit how many can be sent and have outages. The system must retry, log each failure and alert someone when a channel is out of date.
3. **Allocation.** A seller may choose not to offer all stock everywhere. Rules such as reserving a share for its own store, or withholding slow-shipping items from a marketplace with strict delivery commitments, are set in the inventory system.

The related questions for sellers on several sites are covered in [multi-channel inventory management system](/blog/multi-channel-inventory-management-system).

## Product structures that complicate stock

| Structure | What it requires |
| --- | --- |
| Variants (size, color) | Stock per variant, each with its own identifier on every channel |
| Bundles and kits | Availability derived from components, with component stock reduced at sale |
| Multipacks | One item sold in several pack sizes drawing from the same stock |
| Preorders | Sales accepted against an inbound purchase order with an expected date |
| Made to order or personalized | No finished stock, with availability based on materials and capacity |
| Perishable or dated goods | Lot and expiration tracking, with oldest stock shipped first |
| Drop-shipped items | Availability taken from the supplier's feed, with no stock on hand |

Identifiers deserve particular care. The same product often has a different listing code on each channel. The inventory system needs a mapping from every channel code to one internal item, and gaps in that mapping are a frequent cause of stock that never updates.

## Returns

Online sellers receive a steady flow of returns, and each one raises a stock question. A returned unit is inspected and then goes back to sellable stock, to a secondary grade sold at a discount, to the supplier or to disposal. Until inspection is complete, it should not count as available.

A system that adds returned items to stock when the return is authorized, before the goods arrive, inflates availability. The stock change should happen at inspection, with the outcome recorded.

## Warehouses and fulfillment partners

Many sellers do not run their own warehouse. A third-party logistics provider (3PL) stores and ships the goods using its own system. The seller's inventory system then sends orders and inbound shipment notices to the provider, receives shipment confirmations with tracking numbers, and compares its stock records with the provider's figures on a regular schedule.

With more than one fulfillment location, the system also routes orders. The rule may be the location closest to the customer, the one that holds every line of the order, or the one with the oldest stock. Order routing and the wider order flow are described in [ecommerce order management system](/blog/ecommerce-order-management-system).

## Purchasing

Selling out is lost revenue, and overstock ties up cash, so replenishment is part of inventory management. At minimum the system should show sales rate by item, days of stock remaining, supplier lead time and a suggested order. Sellers with seasonal products or long import lead times need to adjust suggestions by hand, and the system should make the underlying data visible so those adjustments are informed.

## Choosing among the options

The search for an inventory management system ecommerce teams can run day to day usually ends in one of three places.

- **The store platform alone.** Correct for one store, one location and simple products.
- **Multi-channel inventory and order management products.** These connect to the common store platforms, marketplaces, shipping tools and accounting packages. For most sellers with two or more channels, this category is the right choice.
- **ERP with ecommerce connectors.** Suited to companies that also wholesale, manufacture or operate several entities. See [ERP for ecommerce](/blog/erp-for-ecommerce).

For any inventory management system ecommerce operations depend on, the questions to ask are how often stock is pushed to each channel, what happens when a push fails, how bundles are calculated, and whether your specific channels and 3PL have maintained connectors.

## When a built system fits

Packaged products cover the common patterns. A custom system is the better option when the seller's rules fall outside them, for example:

- Personalized or configured products, where availability depends on materials and production capacity.
- Subscription boxes assembled from changing components each cycle.
- Refurbished or graded goods, where each unit has its own condition and price.
- Allocation rules across wholesale and retail customers that change by season.
- A channel, supplier feed or warehouse that no product connects to.

Kadmoon builds this as a [custom ERP](/services/erp) for inventory and orders, with the channel, shipping and accounting connections included in scope. The approach to those connections is described in [ERP integration](/blog/erp-integration). Each build starts from a proven base, roughly half already built. Advanced AI does the heavy lifting and senior engineers review every step. Scope is fixed before work starts, and delivery follows our [process](/method) and takes up to two months. Each system has an implementation fee and then a monthly subscription, hosted by Kadmoon, as explained on the [pricing](/pricing) page. The client owns its data.

If overselling or manual stock updates take up staff time every week, [book a 30-minute call](/contact). We will review your channels and product rules and say whether a packaged product would resolve it.
