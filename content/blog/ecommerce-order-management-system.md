---
title: "Ecommerce order management system: what happens after checkout"
description: "What an ecommerce order management system does from checkout to delivery and returns, the order states it must track, how to evaluate one, and when to build it."
category: "ERP"
primaryKeyword: "ecommerce order management system"
tags: ["ecommerce order management system", "order management system for ecommerce", "order management system software", "order management system"]
takeaways:
  - "An order management system is defined by its order states and the rules for moving between them, from payment review through picking, shipping, delivery and return."
  - "The store platform's built-in order screen is enough while one location ships simple orders. Split shipments, backorders, several warehouses and custom products are what outgrow it."
  - "Exceptions such as address problems, partial stock, payment review and returns take most of the staff time, so the system should be judged on how it handles them."
faqs:
  - q: "What is an ecommerce order management system?"
    a: "It is the software that takes an order after checkout and controls everything that follows: payment confirmation, stock reservation, choice of fulfillment location, picking and packing, shipping label, tracking, delivery, and any return or refund."
  - q: "Is the order screen in my store platform an order management system?"
    a: "It is a basic one. It records orders and lets you mark them as fulfilled. It becomes insufficient when orders must be split, routed between locations, held for stock, or combined with orders from other channels."
  - q: "How does an order management system connect to the warehouse?"
    a: "It sends released orders to the warehouse as pick requests and receives confirmations of what was packed and shipped, with tracking numbers. The warehouse may use its own warehouse management system, a logistics provider's system, or screens inside the order system."
  - q: "Can order management be built without replacing the online store?"
    a: "Yes. The store keeps handling the catalog, cart and checkout. The order system reads new orders through the store's API and writes back status and tracking. Customers see no change at the front."
---

An ecommerce order management system takes over at the moment a customer completes checkout. The store platform has done its part, and from that point the order has to be paid, allocated, picked, packed, shipped, delivered and sometimes returned. This article walks through those stages in order, describes the states and rules the system must hold, explains how to judge the options, and covers when it makes sense to build the system around your own fulfillment process.

## The life of an order, stage by stage

**Capture.** The order arrives from the store, with its lines, prices, discounts, taxes, shipping method and addresses. If the company sells on several channels, orders from all of them arrive in one queue with a common structure.

**Payment and review.** The payment is authorized or captured by the payment provider. Some orders are held for manual review, for example when the provider flags a risk or when the billing and shipping details look inconsistent.

**Allocation.** Stock is reserved for each line. If the company has more than one location, the system chooses where each line ships from, using rules such as proximity to the customer, stock level or shipping cost.

**Release to fulfillment.** The order becomes a pick request. Orders may be released one by one or in batches grouped by carrier, zone or product type.

**Pick, pack and ship.** Items are picked, checked, packed, and a carrier label is produced. The tracking number is recorded.

**Notification.** The customer receives shipping confirmation, and the store shows the updated status.

**Delivery and after.** Carrier events update the order to delivered. If the customer asks for a return, a return authorization is created, the goods are received and inspected, and a refund or exchange is issued.

Each stage is a state. An ecommerce order management system is, at its center, a list of states and the rules that allow an order to move from one to the next.

## The states that cause trouble

A straightforward order moves through the stages without attention. The staff time goes to the orders that do not.

- **Partially available.** Three of four lines are in stock. The rule may be to ship what is available, hold the whole order, or ask the customer. The system must support the rule you choose and apply it consistently.
- **Split shipment.** Lines ship from two locations. The customer needs two tracking numbers, and shipping revenue and cost must be divided.
- **Backorder and pre-order.** Stock is reserved against an incoming purchase order, with an expected date that changes when the supplier slips.
- **Address problems.** The carrier rejects an address. The order waits in a queue for someone to contact the customer.
- **Changes after checkout.** The customer wants to change an item, the address or cancel. What is allowed depends on the state the order has reached.
- **Made-to-order items.** Personalized or configured products need a production step before picking.
- **Returns and exchanges.** Refund amounts must account for discounts, shipping charges and items that come back damaged.

When you compare order management system software, ask each vendor to show these cases, using your own products.

## When the store's own order screen is enough

Store platforms include order handling, and for a company shipping from one location with stocked products it is sufficient. Adding a separate system at that stage adds cost and another integration to maintain. A packaged product or the built-in screen is the right choice while these conditions hold:

- one stock location, or a single logistics provider that handles everything;
- products shipped as sold, with no assembly or personalization;
- one main sales channel;
- order volume that staff can review on one screen.

The need for a dedicated order management system for ecommerce appears when one of these changes: a second warehouse, a marketplace channel, a wholesale portal, drop shipping from suppliers, or products that need a production step.

## How to evaluate a product

| Question | Why it matters |
| --- | --- |
| Which channels and carriers have maintained connectors? | Missing connectors become manual work or custom integration. |
| Can routing rules be configured to match how you decide today? | Fixed routing logic forces manual overrides. |
| How are partial shipments, backorders and splits handled? | These are the daily exceptions. |
| What does the returns flow record? | Refund accuracy and stock recovery depend on it. |
| How does stock stay in agreement with the store and the ERP? | A delay here causes overselling. |
| Can every order event be exported? | Finance and reporting need the full history. |

Packaged products in this category are generally sold by subscription, often priced by order volume. Check how the price changes at your expected volume in two years, since order systems are hard to replace once the warehouse works around them.

## When a built system fits better

An ecommerce order management system built for the company is the better option when fulfillment itself is what distinguishes the business or what makes it complicated. Examples are a company that personalizes products and needs a production queue between payment and packing, a seller that fulfills partly from its own stock and partly through suppliers who ship directly, a subscription business that generates recurring orders with their own rules, and a company whose orders must post to an existing ERP in a specific format.

In these situations a packaged product handles the standard flow and leaves the special flow to spreadsheets. Building the order system means the special flow becomes the standard one. The general reasoning is in our article on [build vs buy software](/blog/build-vs-buy-software).

## How Kadmoon would build it

We deliver order management as part of a [custom ERP](/services/erp). The online store stays as it is. The system reads orders through the store's API, and the proven base we start from, about half of the finished system, already provides the order and stock structures, user permissions, audit history and reporting. The tailored work covers your states and transition rules, the routing logic, the exception queues, the warehouse screens or the link to your logistics provider, carrier labels, and the accounting connection.

Payment processing stays with your provider, and the system stores no card data. Each connection is specified the way we describe in [ecommerce ERP integration](/blog/ecommerce-erp-integration), with an owner for every record and defined handling for failed transfers.

The work is done at a fixed scope and delivered in up to two months. The system has an implementation fee and then a monthly subscription, hosted and operated by Kadmoon, and you own your data. The [pricing](/pricing) page and [how we work](/method) explain the terms. For the stock side of the same problem, see the [multi channel inventory management system](/blog/multi-channel-inventory-management-system) guide.

If orders are being managed through exports, spreadsheets and manual status updates, [book a 30-minute call](/contact). We will map your order states with you and say whether a packaged product would cover them.
