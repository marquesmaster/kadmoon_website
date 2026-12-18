---
title: "ERP migration: what it means, the phases and the data work"
description: "ERP migration explained: what moves from the old system to the new one, the project phases, how data is cleaned and verified, and how to plan the cutover."
category: "ERP"
primaryKeyword: "erp migration"
tags: ["erp migration", "erp system migration", "erp data migration", "erp migration services", "data migration in erp"]
takeaways:
  - "An ERP migration moves three things: data, processes and integrations. Data gets the attention, and the other two cause as many problems."
  - "Not all history needs to move. Master data and open transactions are loaded into the new system, and closed history can stay readable in an archive."
  - "A migration is verified by reconciliation: record counts, balances and open documents in the new system must agree with the old one on the cutover date."
faqs:
  - q: "What does ERP migration mean?"
    a: "It is the move from one ERP to another, or from an on-premises version to a cloud version. It includes transferring data, reproducing or redesigning the processes the old system supported, and reconnecting the other systems that exchanged data with it."
  - q: "How much historical data should be migrated?"
    a: "Enough to operate and report. Usually that means all master data, every open transaction, and summarized balances for prior periods. Detailed closed history is often kept in a read-only archive. Retention obligations should be confirmed with your accountant or legal adviser."
  - q: "Should the cutover be all at once or in phases?"
    a: "A single cutover is simpler to reconcile and avoids running two systems that must agree. A phased cutover, by module or by business unit, lowers the risk of each step and requires temporary integrations between old and new. The choice depends on how separable the parts of the business are."
  - q: "How long does an ERP migration take?"
    a: "It varies with the number of modules, the quality of the data and the number of integrations, so a general figure would be misleading. The data cleaning and the trial loads usually take longer than expected and should be started early."
---

ERP migration is the move from the system a company runs today to a different one, including the data, the processes and the connections to other software. It happens when a vendor ends support for a version, when a company moves from an on-premises installation to the cloud, when the business has outgrown the product, or when two companies merge. This article explains what has to move, the phases of the work, how the data is prepared and verified, and how to plan the cutover so that operations continue.

## ERP migration meaning: three things move

The term is often used as if it meant only data transfer. A complete ERP system migration has three parts.

**Data.** Customers, suppliers, items, the chart of accounts, price lists, bills of materials, open orders, open invoices, stock quantities and balances.

**Processes.** The old system encoded how the company works: approval steps, pricing rules, numbering sequences, document layouts, reports that people rely on each month. Some were configured deliberately, and others exist as customizations or habits that nobody documented.

**Integrations.** The online store, the bank feeds, the payroll provider, the shipping tool, the customer portal and the reporting database all read from or write to the ERP. Each connection has to be rebuilt against the new system.

Projects that plan for the first part and discover the other two late are the ones that overrun.

## Phases of the project

1. **Inventory of the current system.** List the modules in use, every customization, every report and every integration. Interview the people who use the system daily, since they know the workarounds.
2. **Decide what moves.** For each process and customization, choose to reproduce it, replace it with the new system's standard behavior, or retire it. For data, decide the scope of history.
3. **Mapping.** For every table and field that will move, define where it goes in the new system and how values are converted.
4. **Cleaning.** Fix the source data before it moves: duplicates, inactive records, inconsistent codes.
5. **Trial migrations.** Load a full copy into a test environment, reconcile it, let users test, fix the mapping, and repeat. Two or three complete trials are normal.
6. **Cutover.** Freeze the old system, run the final load, reconcile, and open the new system for use.
7. **Stabilization.** Support users closely in the first weeks and keep the old system available in read-only mode.

## The data work in detail

ERP data migration divides into categories that are handled differently.

| Category | Examples | Usual treatment |
| --- | --- | --- |
| Master data | Customers, suppliers, items, accounts | Cleaned and migrated in full, minus inactive records |
| Open transactions | Unshipped orders, unpaid invoices, open purchase orders | Migrated in detail so they can be completed in the new system |
| Balances | Ledger balances, stock on hand, customer and supplier balances | Loaded as opening balances on the cutover date |
| Closed history | Paid invoices, shipped orders from prior years | Summarized, or kept in an archive that users can query |
| Documents | Attached contracts, drawings, certificates | Moved with their links, or kept in a document store |

Cleaning is where most of the effort goes. Typical problems are the same customer entered three times with different spellings, items with units of measure that changed over the years, suppliers with outdated tax or payment details, and free-text fields used to store structured information. Data migration in ERP projects fails less often because of the transfer tool than because nobody in the business was assigned to decide which of two conflicting records is correct. Each data domain needs a named owner on the business side.

A good rule is to migrate less. Every record brought across has to be mapped, cleaned and verified. Ten years of closed sales orders are rarely needed inside the new system if they remain readable elsewhere.

## Verifying the result

A migration is accepted through reconciliation, and the checks should be written down before the first trial load.

- **Counts.** The number of active customers, items and open documents matches the source after the agreed exclusions.
- **Financial balances.** The trial balance in the new system equals the old one on the cutover date. Receivables and payables subledgers agree with their control accounts.
- **Stock.** Quantity and value by item and location match.
- **Samples.** Users open a set of real records, such as a complex customer or a multi-level bill of materials, and confirm every field.
- **Process tests.** A complete cycle, from order to invoice to payment, is run with migrated data.

## Planning the cutover

Choose a date that reduces open activity, commonly the start of a fiscal period. Before it, agree on a freeze window during which no transactions are entered in the old system, and prepare a way to record urgent transactions on paper or in a simple form for later entry. Define in advance the conditions under which the cutover would be postponed, and who makes that call. Keep the old system available read-only afterward, because questions about past transactions will come up for months.

Parallel running, where both systems are used for the same transactions for a period, gives confidence and doubles the workload. It is practical for a short time on critical processes such as payroll or month-end close, and difficult for high-volume order entry.

## When the destination is a built system

Many companies migrate from one packaged ERP to another. That is the right path when the new product fits the business with standard configuration, and firms that offer ERP migration services for that product will usually handle the transfer.

A migration is also the natural moment to reconsider the destination. If the old system was heavily customized, those customizations show where the business differs from the template, and they will have to be recreated on any new platform. In that case a system built for the operation can be the simpler target, because the processes are implemented directly. The comparison is covered in [custom ERP vs off-the-shelf](/blog/custom-erp-vs-off-the-shelf), and the wider transition approach in [migrating off a legacy system](/blog/migrating-off-a-legacy-system).

When Kadmoon builds a [custom ERP](/services/erp), the migration is part of the fixed scope. We document the mapping, run trial loads into the new system, reconcile against the source with the client's finance team, and plan the cutover with the old system kept readable. The build starts from a proven base, about half already built, and is delivered in up to two months. Each system has an implementation fee and then a monthly subscription, hosted by Kadmoon, as explained on the [pricing](/pricing) page. The client owns its data. The delivery steps are in [how we work](/method), and the planning of the surrounding project is discussed in [ERP implementation](/blog/erp-implementation).

If you are facing a forced upgrade or a system your company has outgrown, [book a 30-minute call](/contact). We will review what you run today and what would have to move.
