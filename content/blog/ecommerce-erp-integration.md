---
title: "Ecommerce ERP integration: the data flows and how to design them"
description: "How ecommerce ERP integration works flow by flow: products, stock, prices, orders, shipments, refunds and payouts, with design choices and failure handling."
category: "ERP"
primaryKeyword: "ecommerce erp integration"
tags: ["ecommerce erp integration", "erp integration", "erp integration system", "erp and ecommerce integration"]
takeaways:
  - "An ecommerce ERP integration consists of about seven separate data flows, each with its own direction, timing and owner, and they should be designed one by one."
  - "The ERP normally owns items, stock, prices and financial documents, while the store owns the storefront content, the cart and the customer's order as placed."
  - "Refunds, taxes, discounts and payment provider payouts are the flows that most often leave the accounts out of agreement, so they deserve as much design time as orders."
faqs:
  - q: "What is ecommerce ERP integration?"
    a: "It is the automated exchange of data between an online store and an ERP: product and price data and stock levels going to the store, orders and customers coming to the ERP, and shipment, tracking and refund information moving between them."
  - q: "Should the integration be real time?"
    a: "Only where it matters. Stock updates and new orders benefit from near real-time transfer. Product descriptions, price lists and financial summaries can run on a schedule. Mixing both is normal and keeps the integration simpler."
  - q: "Should every online order become an individual order in the ERP?"
    a: "It depends on volume and on how fulfillment works. Companies that pick and ship from the ERP need individual orders. Companies with very high volumes of small orders fulfilled elsewhere sometimes post daily summaries to the ERP and keep the detail in the store or order system."
  - q: "Can a prebuilt connector do this?"
    a: "Often, for standard flows between popular store platforms and popular ERPs. A custom integration is needed when products are structured differently in the two systems, when pricing or tax rules are specific, or when one system has no maintained connector."
---

Ecommerce ERP integration connects the online store, where customers buy, to the ERP, where the company records stock, purchasing and accounting. Without it, staff export orders from the store and type them into the ERP, then copy stock levels back by hand. This article breaks the integration into its individual data flows, states which system should own each record, covers the flows that cause accounting differences, and explains how to choose between a connector and a built integration. For the general principles that apply to any ERP connection, see our article on [ERP integration](/blog/erp-integration).

## The seven flows

| Flow | Direction | Typical timing |
| --- | --- | --- |
| Products and attributes | ERP to store | Scheduled, or on change |
| Prices and promotions | ERP to store (or managed in store) | Scheduled, or on change |
| Stock availability | ERP to store | Near real time |
| Orders and customers | Store to ERP | Near real time |
| Shipment and tracking | ERP to store | On shipment |
| Returns and refunds | Both directions | On event |
| Payments and payouts | Payment provider to ERP | Daily |

In an ecommerce ERP integration, each row is a small project with its own mapping and its own failure cases. Treating the integration as one undivided task is the usual reason estimates are wrong.

## Products: two different models of the same thing

The ERP describes a product for operations: a stock code, a unit of measure, a cost, a supplier. The store describes it for selling: a title, images, descriptions, a parent product with variants for size and color, categories and search attributes.

The integration has to map one model to the other. Common decisions are:

- The ERP owns the stock code, the barcode, weight and dimensions, and the base price.
- The store, or a product information tool, owns images and marketing text.
- Variants in the store correspond to individual items in the ERP, linked by stock code.
- Bundles sold as one product online are mapped to their component items so that stock and cost are correct.

If stock codes do not match exactly between the two systems, everything downstream fails. A cleanup of identifiers is usually the first task.

## Stock and prices

The store should show the quantity available to sell, which is stock on hand minus units already reserved for orders, and not the raw physical quantity. The calculation belongs in the ERP or in an order system next to it. Updates should be pushed when the figure changes, with a scheduled full comparison to correct anything missed.

Prices raise an ownership question. If the ERP holds customer-specific price lists, as in business-to-business selling, the store must read them from the ERP. If promotions are created by the marketing team in the store, the ERP must accept the discounted price on the order line and record the discount correctly. Both situations often exist in one company, and the rule for each price type has to be written down.

## Orders: what the ERP needs to receive

An order arriving in the ERP needs more than item and quantity.

- The customer, matched to an existing record or created by a rule. Many companies post consumer orders to a single generic customer account and keep the individual buyer's details on the order.
- Each line with stock code, quantity, unit price, discount and tax.
- Shipping charge as its own line, with its tax treatment.
- The payment method and the payment provider's reference, needed later for reconciliation.
- The shipping method, mapped to a carrier service in the ERP.

Order changes are the hard part. A customer cancels after the order has been transferred, or the store edits an address. The integration needs a rule for each state: which changes are passed through automatically and which are sent to a person.

## The flows that unbalance the accounts

**Tax.** The store or a tax service calculates sales tax at checkout. The ERP should record the tax that was charged, not recalculate it, or small differences accumulate. How sales tax must be handled for your business should be confirmed with your tax adviser.

**Discounts and gift cards.** An order-level discount has to be distributed across lines or posted to a discount account. A gift card purchase is a liability and its use is a payment method, not a discount.

**Refunds.** A refund may be full or partial, may or may not include shipping, and may or may not involve goods coming back. The ERP needs a credit note that matches the amount refunded, and a stock receipt only if items were returned and accepted.

**Payouts.** The payment provider deposits money in batches, net of its fees, and the deposit rarely equals one day's sales. The integration should bring the payout detail into the ERP so each deposit can be matched to the orders, refunds and fees it contains.

These flows are often postponed to a later phase and then handled manually for years. Including them from the start is what lets finance close the month without a separate reconciliation spreadsheet.

## Failure handling

Every transfer can fail: an item is missing in the ERP, an address is rejected, an API is unavailable. A sound ERP integration system records each message, retries temporary errors automatically, places permanent errors in a queue that a person reviews, and alerts someone when the queue is not empty. Transfers must also be safe to repeat, so that a retry does not create a duplicate order. A daily report comparing order counts and totals between the store and the ERP catches what the alerts miss.

## Connector or built integration

Prebuilt connectors for ecommerce ERP integration exist for many combinations of store platform and ERP, and integration platforms offer configurable recipes. For a company with a simple catalog, standard pricing and a mainstream ERP, a connector is the right choice and costs less than custom work.

A built integration is justified when the mapping contains business rules: configurable or bundled products, customer-specific pricing, several warehouses with allocation rules, multiple stores feeding one ERP, or an ERP with no maintained connector. It is also justified when a connector has been in place and staff still correct orders by hand every day.

Sometimes the examination shows that the ERP itself is the constraint, and the company is integrating around a system that does not model its business. In that situation the options described in [ERP for ecommerce](/blog/erp-for-ecommerce) are worth reviewing before investing in more integration.

## How Kadmoon scopes this work

We build integrations as part of a [custom ERP](/services/erp) or as a defined piece of work around the systems a client keeps. For each of the seven flows we document the owner, direction, timing, mapping and error handling, and we check each system's API before committing to a scope. Monitoring, retries, the error queue and the daily comparison report are included. Our builds start from a proven base, with AI doing the heavy lifting and senior engineers reviewing every step.

The scope is fixed before work starts, and complete systems are delivered in up to two months. Each system has an implementation fee and then a monthly subscription, hosted by Kadmoon, and the client owns its data. See [pricing](/pricing) and [how we work](/method). The order-handling side of the same problem is covered in [ecommerce order management system](/blog/ecommerce-order-management-system).

If orders are being retyped or the store and the ERP disagree on stock or revenue, [book a 30-minute call](/contact). We will go through the flows with you and identify which ones a connector can handle.
