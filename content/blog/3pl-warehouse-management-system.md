---
title: "3PL warehouse management system: what it must handle"
description: "What a 3PL warehouse management system needs beyond a standard WMS: multi-client inventory, activity billing, client portals, integrations and how to choose."
category: "ERP"
primaryKeyword: "3pl warehouse management system"
tags: ["3pl warehouse management system", "warehouse management system", "software warehouse management system", "3pl billing", "ERP"]
takeaways:
  - "A 3PL stores goods it does not own for many clients, so every record in the system must carry a client owner and every client must have its own rules."
  - "Billing is the function that most separates 3PL software from a standard warehouse system, because revenue comes from storage, handling and extra services that must be captured as they happen."
  - "A packaged 3PL product suits standard fulfillment, while a built system suits operators whose billing agreements or value-added services do not fit a rate table."
faqs:
  - q: "How is a 3PL warehouse management system different from a regular WMS?"
    a: "A regular WMS assumes one owner of the inventory. A 3PL system separates inventory, rules, documents and reports by client, and it captures billable activity so the 3PL can invoice each client for storage, handling and other services."
  - q: "What integrations does a 3PL system need?"
    a: "Typically order feeds from each client (ecommerce platforms, marketplaces, EDI or a client ERP), parcel and freight carriers for rating and labels, and the 3PL's accounting system for invoices."
  - q: "How do 3PLs bill for storage?"
    a: "Agreements vary. Common bases include pallet positions, bins, cubic or square footage, and unit counts, measured daily, weekly or monthly, sometimes with a minimum charge. The system has to take the snapshot that matches each client's agreement."
  - q: "Can a 3PL use a custom-built system instead of a packaged WMS?"
    a: "Yes, when the scope is defined around its actual services and billing. Kadmoon builds have a fixed scope and are delivered in up to two months. Each system has an implementation fee and then a monthly subscription, hosted by Kadmoon, and the 3PL owns its data."
---

A 3PL warehouse management system runs a warehouse where the goods belong to other companies. That single difference changes the requirements compared with a warehouse management system for a company storing its own stock. This article covers what a 3PL warehouse management system has to handle, how billing works inside it, which integrations matter, and how to decide between a packaged product and a system built around your service agreements.

## How a 3PL differs from an owner-operated warehouse

A company that stores its own products has one item master, one set of rules and no need to invoice itself. A third-party logistics provider has a different situation in each of these areas.

- **Many owners.** Two clients can use the same SKU code for different products. Every item, lot, location assignment, order and report must be scoped to a client.
- **Rules per client.** One client ships first-expired-first-out by lot. Another requires serial number capture. A third wants a specific packing slip and branded inserts.
- **Revenue from activity.** The 3PL earns money from storage, receiving, picking, packing and special projects. If an activity is not recorded, it is not billed.
- **External visibility.** Clients expect to see their stock and orders without calling the warehouse.
- **Onboarding as a routine.** A 3PL adds new clients regularly, each with an item list, an order source and a rate agreement to set up.

## Core warehouse functions

The base is the same as any software warehouse management system, and it has to work well before the 3PL-specific layers matter.

- **Receiving** against an advance notice from the client, with discrepancies recorded and reported to the client.
- **Putaway and locations**, with the ability to store several clients in the same zone while keeping stock separate.
- **Inventory control**: lots, expiration dates, serial numbers, holds, cycle counts.
- **Picking** by order, batch or wave, guided by handheld scanners.
- **Packing and shipping** with carrier rate selection, labels and tracking numbers.
- **Returns**, including inspection and a disposition decided by the client's rules: restock, refurbish, quarantine or dispose.

General selection criteria for these functions are covered in [warehouse management system software](/blog/warehouse-management-system-software). The rest of this article concentrates on what is specific to 3PL.

## Billing: the function that defines 3PL software

Each client has an agreement, and agreements differ. The system has to capture charges automatically from warehouse activity and apply the correct rate.

| Charge type | What triggers it | Data the system must capture |
| --- | --- | --- |
| Storage | Stock held over a period | Periodic snapshot by pallet, bin, volume or unit |
| Receiving | Inbound shipment processed | Pallets, cartons or units received, containers unloaded |
| Order handling | Outbound order shipped | Order count, lines picked, units picked |
| Packaging materials | Boxes and fill used | Material consumed per shipment |
| Shipping | Label purchased on the 3PL's carrier account | Carrier cost plus any agreed markup |
| Value-added services | Kitting, labeling, inspection, rework | Task type, quantity or labor time |
| Minimums | Monthly activity below an agreed floor | Total charges for the period |

Three points decide whether billing works in practice. First, charges must be created at the moment of the activity, from the same scan that moves the stock. Billing reconstructed from memory at month-end loses revenue. Second, the client should receive an invoice with supporting detail that it can check line by line, which reduces disputes. Third, special projects need a simple way to record labor time or task counts on the warehouse floor.

## Client access and reporting

A client portal reduces the daily email and phone load on the 3PL's staff. A useful portal lets the client see stock on hand by item and lot, track inbound receipts and outbound orders, enter or upload orders, download invoices with backup, and receive alerts for low stock or receiving discrepancies. Each client user sees only that client's data, and this separation should be enforced in the data layer of the system as well as on the screen.

## Integrations

Orders arrive from wherever each client sells. A 3PL system typically needs connections to ecommerce platforms and marketplaces, EDI for clients that ship to large retailers, and file or API connections to client ERP systems. On the outbound side it needs parcel and freight carriers. On the financial side it needs to post invoices to the 3PL's accounting package.

The integration work repeats with every new client. A system that makes a new order source a configuration task keeps onboarding short. A system that needs a development project for every client slows growth. The related order flow is described in [order management system](/blog/order-management-system).

## Packaged product or built system

Packaged products sold as a 3PL warehouse management system exist and are the right choice for many operators. If the business is standard ecommerce fulfillment or pallet storage with a conventional rate card, a packaged product provides the warehouse functions, billing and portal without a build. Hosting models are compared in [cloud warehouse management system](/blog/cloud-warehouse-management-system).

A built system becomes the better option in specific situations.

- **Billing that does not fit a rate table.** Agreements with tiered volumes, shared savings, cost-plus labor or client-specific formulas often end up calculated in spreadsheets outside the WMS.
- **Specialized services.** Kitting with multi-level components, light assembly, quality inspection with recorded results, or handling of regulated goods can be the main business, and packaged products treat them as side features.
- **A client experience that is part of the offer.** Some 3PLs compete on the portal and reporting they give clients and want to control that fully.

Where goods are subject to regulatory requirements, such as food or pharmaceutical storage, the specific obligations must be confirmed with the 3PL's compliance advisers before the system is specified.

## How Kadmoon builds it

We build warehouse and billing systems as a [custom ERP](/services/erp) scoped to the 3PL's services. Each build starts from a proven base, roughly half already built, covering users and roles, multi-tenant data separation, item and location records, and reporting. The tailoring is the client rules, the billing engine for the agreements in use, the portal, and the carrier and accounting integrations. Advanced AI does the heavy lifting and senior engineers review every step.

Scope is fixed before work starts, with delivery in up to two months. Each system has an implementation fee and then a monthly subscription, hosted by Kadmoon, and the 3PL owns its data. The [pricing](/pricing) page explains the model and the [process](/method) page explains the delivery steps. A first build often covers billing and the client portal on top of the existing warehouse operation, since these are the areas where spreadsheets are most common, and extends to floor operations afterward.

## Questions to answer before selecting

Before selecting a 3PL warehouse management system, answer four questions about your own operation.

1. How many distinct billing models are in your current agreements, and which ones are calculated by hand today.
2. Which order sources your clients use and how often a new one appears.
3. Which value-added services you perform and how the labor is recorded.
4. What your clients ask for most often by email, since that is what the portal should show.

If your billing or services do not fit the products you have reviewed, [book a 30-minute call](/contact). We will go through your agreements and tell you whether a packaged product or a build is the better fit.
