---
title: "Order management system: what it does from capture to cash"
description: "What an order management system does at each step from order capture to payment, the order states it tracks, how it relates to ERP and how to choose."
category: "ERP"
primaryKeyword: "order management system"
tags: ["order management system", "order management system software", "software for order management system", "order system management", "custom erp"]
takeaways:
  - "An order management system holds the single record of each customer order and moves it through defined states: captured, validated, allocated, fulfilled, invoiced and paid."
  - "The hard part is exceptions such as partial shipments, backorders, changes after confirmation, returns and credit holds, and a system should be judged on how it handles them."
  - "Companies with standard e-commerce orders are well served by packaged products, while companies with negotiated pricing, approvals or configured orders often need the order logic built."
faqs:
  - q: "What is the difference between an order management system and an ERP?"
    a: "An ERP covers the whole company, including finance, purchasing and inventory. An order management system concentrates on the customer order across channels. Many ERPs include order management, and dedicated systems are used when order volume or channel complexity exceeds what the ERP handles."
  - q: "Is a work order the same as a sales order?"
    a: "No. A sales order is a customer's request to buy. A work order is an internal instruction to perform a job, such as producing an item or carrying out a repair. Work order management is a separate category of software, although a sales order can generate work orders."
  - q: "Does a business-to-business company need an order management system?"
    a: "It needs the function. Whether that is a module of its ERP, a dedicated product or a built system depends on how orders arrive, how prices are set and how many exceptions occur."
  - q: "What should be integrated with an order management system?"
    a: "The sales channels where orders originate, inventory, the warehouse or fulfillment provider, shipping carriers, payment and accounting. Customer service also needs access to order status."
  - q: "What is the purpose of OMS?"
    a: "The purpose of an order management system is to keep one authoritative record of every customer order from capture to payment. It receives orders from all channels, validates them, allocates stock, directs fulfillment and tracks status, so that sales, the warehouse, finance and the customer see the same information."
  - q: "What does order management system mean?"
    a: "It means the software that handles the life of a customer order. The system receives the order, checks price, credit and stock, assigns inventory, sends instructions to the warehouse or supplier, and follows the order through shipment, invoicing and returns. The term is abbreviated as OMS."
  - q: "How much does an order management system cost?"
    a: "The cost depends on order volume, the number of sales channels and warehouses, the integrations required with the store, ERP, carriers and accounting, and whether the system is a subscription product or a custom build. Subscription products charge recurring fees that usually scale with volume or users. A custom system has a project or implementation cost plus recurring fees for hosting and maintenance, as set by the contract."
---

An order management system (OMS) is the software that receives customer orders from every channel, checks them, assigns stock, directs fulfillment, and follows each order until it is delivered, invoiced and paid. The purpose of an order management system is to keep one authoritative record of every order, so that sales, the warehouse, finance and the customer all see the same status. This article follows an order through its life, describes the exceptions that test a system, explains how an OMS relates to other software and gives a method for choosing.

## The life of an order

**Capture.** Orders arrive from an online store, a marketplace, a sales representative, a customer portal, email or electronic data interchange. The system brings them into one list in one format.

**Validation.** The order is checked: the customer exists and is in good standing, the items are valid, the price matches the applicable price list or contract, the address is complete, and tax and shipping charges are calculated. Orders that fail a check are held for review.

**Credit and payment.** A consumer order is authorized against a card. A business order is checked against the customer's credit limit and overdue balance.

**Allocation.** The system reserves stock for the order and decides where it will be fulfilled from: a warehouse, a store, a supplier shipping direct, or a combination.

**Fulfillment.** The order is released to the warehouse or the fulfillment provider. Picking, packing and shipping happen there, and confirmation and tracking numbers return.

**Invoicing.** The invoice is generated for what was actually shipped, which may differ from what was ordered.

**Payment and closing.** Payment is captured or received and matched to the invoice. The order is closed.

**After the sale.** Returns, exchanges, credits and warranty claims refer back to the original order.

## Order states

Each order, and each line within it, should be in exactly one state at any time. A typical set is the following.

| State | Meaning |
| --- | --- |
| Pending | Received and awaiting validation |
| On hold | Stopped for credit, price, address or fraud review |
| Confirmed | Accepted and acknowledged to the customer |
| Allocated | Stock reserved at a specific location |
| Backordered | No stock available, waiting for supply |
| Released | Sent to the warehouse for picking |
| Shipped | Left the building, tracking number recorded |
| Invoiced | Billing document issued |
| Closed | Paid and complete |
| Cancelled or returned | Reversed in whole or in part |

States must apply at the line level. An order with five lines can have three shipped, one backordered and one cancelled. A system that tracks status only at the order level cannot describe that situation, and customer service ends up explaining it from notes.

## Exceptions are the real test

Standard orders work in every product. The differences appear in the exceptions:

- **Partial shipment.** Ship what is available now, or wait until the order is complete. The rule may vary by customer.
- **Split fulfillment.** One order shipped from two locations, with two shipments and one invoice or two.
- **Change after confirmation.** The customer adds a line, changes a quantity or changes the address after the order has been released to the warehouse.
- **Substitution.** An equivalent item is offered when the ordered one is unavailable.
- **Price dispute.** The customer's purchase order shows a different price from the system.
- **Return.** Goods come back with or without the original packaging, and a credit or replacement follows.
- **Drop shipment.** The supplier ships directly to the customer, and the system still has to track status and invoice.

During an evaluation, ask the vendor to process each of these with your data.

## How it relates to other systems

- **ERP.** Holds finance, purchasing and item data. Many ERPs include order management. The article on [ERP modules](/blog/erp-modules) shows where it sits.
- **Warehouse management system.** Executes picking and shipping. The OMS tells it what to ship and receives confirmation.
- **Inventory.** Supplies available quantities and receives reservations.
- **CRM.** Holds the customer relationship and, in business sales, the quote that becomes the order.
- **Purchasing.** Receives demand for backordered and drop-shipped items. See [purchase order system](/blog/purchase-order-system).

The term also causes confusion with work order management software, which schedules and tracks internal jobs such as maintenance or field service. The two connect when a sales order creates a job, and they are different systems.

## Types of product

Order management system software is available in several forms:

- **Order functions of an e-commerce platform.** Enough for a single online store with one stock location.
- **Dedicated multi-channel products.** Bring together orders from stores and marketplaces and route them to fulfillment. See [ecommerce order management system](/blog/ecommerce-order-management-system).
- **The sales order module of an ERP.** Suited to business-to-business orders tied closely to inventory and finance.
- **A system built for the company.** For order processes the products do not model.

## How to choose

1. Count orders and lines per day, at normal and peak periods, by channel.
2. List the ways orders arrive, including email and phone, which are often forgotten.
3. Write down the pricing rules: lists, contracts, volume breaks, promotions.
4. Describe the fulfillment network: own warehouses, stores, providers, suppliers shipping direct.
5. List the ten most frequent exceptions and how they are resolved today.
6. Identify who needs to see order status, including customers.
7. Run the candidates against that list with real orders.

## When to build the order logic

A packaged product is the right choice when orders are standard: catalog items, published prices, shipment from stock. Online retail in particular is well covered by mature products, and building would duplicate them.

A build fits business-to-business companies whose orders carry their own rules. Common cases are prices negotiated per customer and per contract, orders that require approval by margin or credit exposure, items configured or made to order, blanket orders released in scheduled deliveries, and customers who expect a portal to place repeat orders and see documents. In these companies the order is usually managed in email and spreadsheets and typed into the ERP at the end. The reasoning is covered in [custom ERP vs off-the-shelf](/blog/custom-erp-vs-off-the-shelf).

Kadmoon builds order management as part of a [custom ERP](/services/erp), integrated with the accounting, warehouse and shipping tools the company already uses. The build starts from a proven base with roughly half already built (customers, items, price lists, orders, inventory reservations, users, reporting) and is tailored to the company's pricing, approvals and exceptions. Advanced AI does the heavy lifting and senior engineers review every step. The scope is fixed in advance, with delivery in up to two months. Each system has an implementation fee and then a monthly subscription, hosted by Kadmoon, as explained on the [pricing](/pricing) page. The client owns its data.

If orders in your company are tracked in more than one place, [book a 30-minute call](/contact). We will map your order flow and its exceptions and tell you which option fits. The delivery steps are in [how we work](/method).
