---
title: "Enterprise resource planning modules: what each one does"
description: "A plain guide to enterprise resource planning modules: finance, sales, purchasing, inventory, production and projects, how they connect and where to start."
category: "ERP"
primaryKeyword: "enterprise resource planning modules"
tags: ["enterprise resource planning modules", "enterprise resource planning systems", "enterprise resource planning", "erp modules list"]
takeaways:
  - "An ERP module is a functional area, such as finance or inventory, that works on records shared with the other modules."
  - "The value of the modules comes from the documents that pass between them: a sales order becomes a pick, a shipment, an invoice and a ledger entry without being retyped."
  - "Most companies should start with the modules that carry their core operation and add others later, instead of implementing every module at once."
faqs:
  - q: "What are the main modules of an ERP?"
    a: "Finance and accounting, sales and order management, purchasing, inventory and warehouse, production or manufacturing, project or service management, human resources, and reporting. CRM is included in some products and separate in others."
  - q: "Does a company need every module?"
    a: "No. A distributor has no use for production planning, and a consulting firm has no use for warehouse management. The modules chosen should match what the company does, and unused modules add cost and screens without benefit."
  - q: "Can modules from different vendors be combined?"
    a: "Yes, through integration. A common arrangement is a standard accounting package for the ledger, with operational modules from another product or built for the company. The integration must define which system owns each record."
  - q: "Which module should be implemented first?"
    a: "The one where the most information is being retyped or lost today. For product companies that is usually orders and inventory. For service companies it is usually projects, time and billing. Finance can remain in the existing accounting package at first."
---

Enterprise resource planning modules are the functional areas an ERP is divided into, such as finance, purchasing and inventory. Vendors sell and price them separately, and implementation projects are planned around them. This article describes what each of the main enterprise resource planning modules does, the records it owns, how documents pass from one to another, which modules different kinds of companies need, and how to decide where to start.

## The idea behind a module

A module is not a separate program. It is a set of screens, rules and reports for one function, working on data shared with the rest of the system. The inventory module and the sales module both read the same item record. That sharing is what separates an ERP from a collection of departmental tools.

Two kinds of data sit underneath every module:

- **Master data**: customers, suppliers, items, employees, the chart of accounts. Created once and used everywhere.
- **Transactions**: orders, receipts, invoices, payments, time entries. Each module creates some and consumes others.

## The core modules

**Finance and accounting.** General ledger, accounts receivable, accounts payable, bank reconciliation, fixed assets, budgets and financial statements. Every other module eventually posts here. It owns the chart of accounts and the fiscal calendar.

**Sales and order management.** Quotes, sales orders, pricing and discounts, credit checks, shipping instructions and customer invoices. It owns the customer's commercial terms and the order record.

**Purchasing.** Requisitions, approvals, purchase orders, supplier price lists, receipts and matching of supplier invoices. It owns the supplier record and the commitment to pay.

**Inventory and warehouse.** Stock by item and location, receipts, transfers, picking, counts and adjustments, lots and serial numbers, and stock valuation. It owns the quantity on hand.

**Production.** Bills of materials, routings, work orders, material requirements planning, shop floor reporting and product costing. It is relevant only to companies that make or assemble products.

**Projects and services.** Projects or jobs with budgets, tasks, time and expense entries, progress billing and profitability by project. In service companies this module takes the place that production holds in a manufacturer.

**Human resources.** Employee records, time and attendance, leave, and sometimes payroll. Many companies keep payroll with a specialized provider and integrate the totals.

**CRM.** Leads, opportunities and customer contact history. Some ERP products include it. Many companies run a separate CRM and connect it, as discussed in [ERP and customer relationship management](/blog/erp-and-customer-relationship-management).

**Reporting.** Dashboards and reports across the modules. It owns no transactions and depends on the quality of all of them.

## How documents pass between modules

The clearest way to understand modules is to follow two standard cycles.

**Order to cash.** A quote in sales becomes a sales order. The order reserves stock in inventory. The warehouse picks and ships, which reduces stock and triggers an invoice. The invoice posts revenue and a receivable in finance. The customer's payment clears the receivable.

**Procure to pay.** A requisition in purchasing is approved and becomes a purchase order. Goods are received in inventory, increasing stock. The supplier invoice is matched to the order and the receipt, posting a payable in finance. The payment clears it.

A manufacturer adds a third cycle between them: demand from sales orders creates work orders, which consume components from inventory, add labor and overhead, and produce finished goods.

At each handoff, the next module uses the previous document instead of asking a person to re-enter it. When a module is missing or outside the system, that handoff becomes an integration or a manual step.

## Which modules by type of company

| Type of company | Essential modules | Often added later |
| --- | --- | --- |
| Distributor or wholesaler | Sales, purchasing, inventory, finance | CRM, warehouse scanning, customer portal |
| Manufacturer | Sales, purchasing, inventory, production, finance | Quality, maintenance, planning |
| Professional services firm | Projects, time and expenses, billing, finance | CRM, resource scheduling |
| Construction or field service | Jobs, purchasing, subcontracts, billing, finance | Equipment, field mobile screens |
| Online retailer | Orders, inventory, purchasing, finance | Returns, channel integrations |

The table is a starting point. The real list comes from mapping the company's own processes and noting where information changes hands.

## Modules that standard lists leave out

Most companies have one or two processes that matter greatly to them and appear in no vendor's list of enterprise resource planning modules. Examples are a rental company's tracking of units out with customers, a food producer's lot traceability from ingredient to shipment, a distributor's rebate agreements with suppliers, or a service company's recurring contract renewals. In packaged enterprise resource planning systems these are handled by an industry edition, a third-party add-on, customization or a spreadsheet beside the system.

How well a product covers these company-specific processes is usually a better selection criterion than its standard modules, which most products handle adequately.

## Deciding where to start

Implementing every module at once concentrates risk and demands attention from the whole company at the same time. A staged approach is easier to control:

1. Identify the cycle that carries the core operation, such as order to cash for a distributor.
2. Implement the modules in that cycle together, since they depend on each other.
3. Keep finance in the existing accounting package if it works, connected by integration.
4. Add further modules after the first ones are stable.

The planning of such a project is covered in our article on [ERP implementation](/blog/erp-implementation), and the connection to the accounting package in [ERP integration](/blog/erp-integration).

## Modules in a built ERP

When an ERP is built for a company instead of licensed, the module concept still applies, with one difference: the system contains only the modules the company uses, and the company-specific process is a module like any other, designed as part of the core.

Kadmoon builds [custom ERP systems](/services/erp) this way. The proven base, about half of the finished system, provides the shared master data, document flow, permissions, audit history and reporting. The modules are then tailored to the client's cycles, and the accounting package, payroll provider and other outside tools are connected. Scope is fixed in advance, and delivery takes up to two months. Kadmoon hosts the system for an implementation fee and then a monthly subscription, with a base per system and an amount per active user, and the client owns its data. A packaged product remains the right choice for a company whose processes are standard for its industry, and we say so when that is the case. See [pricing](/pricing) and [how we work](/method).

To go through your processes and identify which modules you need first, [book a 30-minute call](/contact).
