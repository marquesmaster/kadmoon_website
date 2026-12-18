---
title: "CRM ERP integration: which records to sync and which system owns them"
description: "A practical guide to CRM ERP integration: the records to synchronize, ownership rules for customers, prices and orders, sync methods and common failures."
category: "CRM"
primaryKeyword: "crm erp integration"
tags: ["crm erp integration", "crm integration", "integration with crm", "order to cash"]
takeaways:
  - "The integration follows the quote to cash process, and each record in it (customer, product, price, order, invoice, payment) needs one system that owns it."
  - "Customer matching is the hardest part, because the CRM and the ERP usually describe the same company with different structures and identifiers."
  - "Start with a few one-way flows that remove retyping, and add two-way synchronization only where a clear conflict rule exists."
faqs:
  - q: "What is CRM ERP integration?"
    a: "It is the connection that lets the sales system and the operations and finance system share customers, products, prices, orders, invoices and payment status, so that each record is entered once."
  - q: "Which system should be the master for customer data?"
    a: "A common split gives the CRM ownership of contacts, prospects and relationship data, and the ERP ownership of billing details, tax data, credit terms and anything that affects an invoice. The rule should be set per field."
  - q: "Should the sync be real time?"
    a: "Only where a delay causes a problem, such as stock availability during quoting or a credit hold. Product catalogs, invoices and payment status usually work well on a schedule."
  - q: "Do we need middleware?"
    a: "It depends on the number of flows and their complexity. Two or three simple flows can use a native connector. Flows with matching and transformation rules need an integration platform or custom integration code."
---

CRM ERP integration connects the system where sales are made with the system where orders are fulfilled and invoiced. Without it, a salesperson closes a deal and someone else retypes the order, and neither side can see what the other knows. This article covers the records that move in a CRM ERP integration, who should own each one, the direction and timing of each flow, and the points where these projects usually go wrong. General integration methods are described in the article on [ERP integration](/blog/erp-integration). This one deals with the specific pair.

## The process the integration serves

The two systems meet along the path from quote to cash:

1. A salesperson quotes products and prices to a customer.
2. The deal is won and becomes a sales order.
3. Operations fulfils the order.
4. Finance issues the invoice and collects payment.
5. Sales sees the result and manages the account.

Steps 1 and 5 happen in the CRM. Steps 2 to 4 happen in the ERP. Each transition between them is a flow in the integration.

## What each side needs from the other

**Sales needs from the ERP:**

- The current product catalog and price lists, including customer-specific pricing.
- Stock availability or lead times, when quoting physical goods.
- Credit status, so an order is not promised to an account on hold.
- Order status, shipment tracking and delivery dates.
- Invoices, open balances and payment history.

**Operations and finance need from the CRM:**

- New customers, with the data required to bill them.
- Won deals as orders, with lines, quantities, prices and terms.
- Changes to contacts, such as the person who receives invoices.
- Forecast information for purchasing and production planning, in some companies.

## Ownership rules by record

Every record needs one system that is the authority. The table shows a common arrangement. The right answer for a given company depends on where the data is maintained today.

| Record | Owner | Flow | Timing |
| --- | --- | --- | --- |
| Prospects and contacts | CRM | Not sent until the first order | On conversion |
| Customer billing, tax and credit data | ERP | ERP to CRM | Scheduled or on change |
| Products and price lists | ERP | ERP to CRM | Scheduled |
| Stock availability | ERP | ERP to CRM | On demand or frequent |
| Quotes | CRM | Stay in the CRM | Not synchronized |
| Sales orders | ERP after creation | CRM to ERP, status back | On deal won |
| Invoices and payments | ERP | ERP to CRM, read-only | Scheduled |

Ownership should be decided per field where needed. A customer's phone number may belong to the CRM while the billing address belongs to the ERP. Fields owned by the other system should be read-only in the receiving one. If both systems allow edits to the same field, the last update wins and errors spread.

## The customer matching problem

The CRM and the ERP rarely agree on what a customer is. The CRM has an account for a company with many contacts and perhaps a parent organization. The ERP has a customer with a bill-to address and several ship-to addresses, and sometimes a separate customer number for each legal entity or location.

Before any synchronization runs, the existing records have to be matched: which CRM account corresponds to which ERP customer. This is done with a combination of tax identifiers, names, addresses and manual review of the uncertain cases. The result is a cross-reference that stores each system's identifier on the other's record.

After that, a rule is needed for new customers. A common approach creates the customer in the ERP when the first order is placed, after a check for an existing match, and writes the ERP number back to the CRM. Skipping this step is the usual cause of duplicate customers.

## Sync methods and timing

The practical options are a native connector supplied by one of the vendors, an integration platform with configurable flows, or custom integration code. Native connectors are worth checking first, particularly when the CRM and the ERP come from the same vendor. They cover standard objects and are limited when either system has been customized.

Timing should follow the business need:

- **Event-based.** A deal marked as won creates the order immediately.
- **On demand.** The salesperson requests stock or a price while quoting.
- **Scheduled.** Catalogs, invoices and payments are updated hourly or nightly.

Real-time synchronization everywhere adds cost and fragility without benefit. A broader view of connecting a CRM to other systems is in [CRM integration](/blog/crm-integration).

## Where these projects fail

- **Quotes that cannot become orders.** The CRM allows free-text products or prices that the ERP rejects. The quote has to be built from the ERP's catalog.
- **Units, currencies and taxes.** The two systems round differently or hold different tax logic, and totals disagree by small amounts.
- **Order changes after the sync.** The customer changes a quantity, the ERP is updated and the CRM still shows the original deal.
- **Custom fields.** A field added to one system is never mapped.
- **Rejected records with no notice.** The ERP refuses an order because of a missing field, and nobody is told.
- **Volume and limits.** A full catalog reload exceeds API limits and stops partway.

The protections in a CRM ERP integration are a mapping document for every field, validation in the CRM before sending, a log of every transfer, automatic retries and an alert to a named person when a record is rejected.

## A sensible order of work

1. Clean and match the customer records.
2. Send products and prices from the ERP to the CRM.
3. Create orders in the ERP from won deals.
4. Return order status, invoices and payment status to the CRM.
5. Add availability and credit checks during quoting.

Each step delivers value on its own, and each can be verified before the next begins.

## When one system is the simpler answer

Some companies find that the integration is carrying more logic than either product: configured quotes, pricing rules, approval steps and order changes moving back and forth. That is a sign that the boundary between sales and operations in that company does not match the boundary between the two products. The relationship between the two categories is discussed in [ERP and customer relationship management](/blog/erp-and-customer-relationship-management).

In that situation, an alternative is a single system that holds the customer, the quote, the order and the fulfilment status as one set of records, integrated with the accounting package for the ledger. Kadmoon builds a [custom CRM](/services/crm) or a [custom ERP](/services/erp) on a proven base, roughly half already built, and includes the required integrations in the scope. Advanced AI does the heavy lifting and senior engineers review every step. The scope is fixed in writing, with delivery in up to two months. Each system has an implementation fee and then a monthly subscription, hosted by Kadmoon, as explained on the [pricing](/pricing) page.

Kadmoon also builds the integration alone when both products are staying. In either case the flows, owners and failure handling are documented before the proposal is agreed, as described on the [process](/method) page.

If orders are being retyped between sales and operations, [book a 30-minute call](/contact). We will map the flows and tell you which a connector can handle and which need custom work.
