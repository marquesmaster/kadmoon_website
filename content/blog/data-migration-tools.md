---
title: "Data migration tools: categories, selection and limits"
description: "A practical guide to data migration tools: the main categories, what each one handles, how to choose, and the parts of a migration that no tool does for you."
category: "Custom Software"
primaryKeyword: "data migration tools"
tags: ["data migration tools", "data migration", "data migration framework", "sharepoint data migration tool"]
takeaways:
  - "Migration tools fall into distinct categories (vendor importers, ETL platforms, database replication, file and content movers, custom scripts), and each one solves a different part of the problem."
  - "A tool moves records, but the mapping rules, the cleanup decisions and the reconciliation against the old system are decisions the company has to make and document."
  - "A migration should be rehearsed at least once on a full copy of the data, with counts and totals compared, before the real cutover is scheduled."
faqs:
  - q: "What are data migration tools?"
    a: "They are programs that extract data from a source system, transform it to fit a destination, and load it there. The category includes built-in importers, ETL platforms, database replication services, content migration utilities and scripts written for one specific move."
  - q: "Can a migration be done with spreadsheets and CSV imports?"
    a: "For small volumes and simple records, yes. It becomes unreliable when records reference each other, such as contacts linked to accounts and invoices linked to orders, because the import order and the identifiers have to be controlled precisely."
  - q: "How is a migration verified?"
    a: "By reconciliation. Record counts per table, financial totals per period, and a sample of individual records are compared between the old and the new system. Differences are explained or fixed before the old system is retired."
  - q: "Is a disk cloning utility a data migration tool?"
    a: "It carries the same name but it is a different job. A cloning utility copies a whole drive to another drive. Business data migration moves structured records between two applications that store them differently."
  - q: "What are the four types of data migration?"
    a: "Data migration is commonly divided into four types: storage migration, which moves data between storage systems; database migration, which moves it between database engines or versions; application migration, which moves it to a new application with a different data model; and cloud migration, which moves data and workloads to a cloud provider."
  - q: "What are the 7 migration strategies?"
    a: "The seven strategies, often called the 7 Rs, describe options for moving a system to the cloud: rehost, relocate, replatform, refactor, repurchase, retire and retain. They range from moving a system unchanged to rewriting it, replacing it with a product, shutting it down, or leaving it where it is."
---

Data migration tools move records from one system to another, and the term covers several kinds of software that are not interchangeable. A company replacing a CRM, consolidating two ERPs or retiring a legacy database will usually need more than one of them, plus work that no product performs. This article describes the categories of data migration tools, what each one is suited for, how to choose, and what remains a human responsibility in every migration.

## What a migration has to accomplish

A data migration has three technical stages and one control stage.

- **Extract.** Data is read from the source, through an API, a database connection, an export file or a backup.
- **Transform.** Records are reshaped to fit the destination. Fields are renamed, codes are translated, duplicates are merged, dates and currencies are normalized.
- **Load.** Records are written to the destination in an order that respects their relationships. A customer has to exist before the invoice that references it.
- **Reconcile.** Counts and totals in the destination are compared with the source, and differences are investigated.

Any tool under evaluation should be judged by which of these stages it covers. Many cover the first and the third well and leave the second and fourth to the team.

## The main categories

**Built-in importers.** Most business applications include an import function that accepts CSV or spreadsheet files and maps columns to fields. They are suited to flat records in modest volumes. They are weak with relationships, attachments, history and anything that needs logic.

**Vendor migration utilities.** Some vendors publish a tool for moving into their own product from a common source. A sharepoint data migration tool that moves file shares into document libraries is an example of this category. These utilities know the destination very well and usually preserve metadata such as authors and dates. They only go in one direction, toward the vendor.

**ETL and integration platforms.** These are general products for extracting, transforming and loading data between many systems. They offer connectors, a visual or scripted transformation layer, scheduling and logging. They are designed for recurring data flows and can also run a one-time migration. They require someone who knows the platform.

**Database replication and migration services.** The major cloud providers offer services that copy a database from one engine or location to another, often while the source stays in use. They are the right category when the application stays the same and only the database moves, for example from a local server to a cloud database.

**Custom scripts.** Code written for one migration, normally in SQL or a scripting language. This is the usual answer when the source is a legacy system without a connector, when the transformation rules are specific to the business, or when the destination is a system built for the company.

**Device and disk utilities.** Searches for terms such as samsung data migration refer to software that clones one drive onto another. This is hardware replacement, not application data migration, and it is mentioned here only because the names overlap.

## Comparison by situation

| Situation | Category that usually fits |
| --- | --- |
| A few thousand flat records into a packaged product | Built-in importer |
| Documents and files into a content platform | Vendor migration utility |
| Same application, database moves to the cloud | Database replication service |
| Several sources into one destination, with transformation | ETL platform or custom scripts |
| Legacy system without an API, or a destination built to order | Custom scripts |

## How to choose

Selection among data migration tools should start from the data, not from the product list. Four questions narrow the choice quickly.

1. **How are the records related?** Flat lists can go through an importer. Parent and child records with references need a tool or script that controls identifiers and load order.
2. **How much transformation is needed?** If codes, statuses and categories differ between the systems, the transformation layer is the core of the work. A tool with weak transformation will push that work into spreadsheets.
3. **Can the source be frozen?** If the old system can stop for a weekend, a single load is enough. If it cannot, the tool has to support incremental loads that carry only what changed since the last run.
4. **What has to be preserved besides current values?** History, attachments, audit trails and user ownership are often lost by simple tools. Decide which of these matter before testing anything.

A data migration framework is a useful way to organize the answers. In practice it is a set of documents and repeatable steps: an inventory of sources, a field mapping, cleanup rules, a load sequence, a reconciliation checklist and a rollback plan. The framework matters more than the brand of the tool, because it is what makes the migration repeatable and auditable.

## What no tool does for you

Data migration tools do not decide what the data means. Three tasks stay with the company in every project.

**Mapping decisions.** Someone has to state that status code 7 in the old system means "on credit hold" in the new one, and that two old customer types become a single type with a flag. These rules come from the people who use the data.

**Cleanup.** Duplicates, abandoned records and fields used for the wrong purpose exist in every long-lived system. A migration is the moment to decide what is left behind. Moving everything unchanged transfers the problems to a new place.

**Acceptance.** The finance lead confirms that open receivables match. The sales lead confirms that pipelines are intact. A migration is finished when the owners of the data sign off, not when the load job ends without errors.

## Common mistakes

- Running the migration once, on cutover day, without a rehearsal on a full copy.
- Testing with a small sample that does not include the unusual records, which are the ones that fail.
- Loading without keeping the old identifier on each new record, which makes later tracing impossible.
- Retiring the old system before a full reporting period has been closed in the new one.
- Treating the migration as an afterthought to the software project and scheduling it in the last week.

More detail on sequencing a replacement is in our article on [migrating off a legacy system](/blog/migrating-off-a-legacy-system).

## Migration when the destination is a built system

When a company replaces packaged products or spreadsheets with a system built for it, the migration is written together with the system. The destination data model is known in full, so the scripts can validate every record against the same rules the application enforces. This is a practical advantage over importing into a product whose internal rules are only partly documented.

At Kadmoon, data migration is part of the scope of each [custom ERP](/services/erp), CRM or [internal tool](/services/internal-tools) we deliver. The sources are inventoried during scoping, the mapping is agreed in writing, and at least one rehearsal load with reconciliation happens before go-live. Because migration effort is one of the main drivers of [software development cost](/blog/software-development-cost), it is sized before the scope is agreed. Projects ship in up to two months, as described on the [process](/method) page, and the [pricing](/pricing) page explains how each system is charged. Where the old and new systems must run side by side for a period, the same work extends into [ERP integration](/blog/erp-integration).

If you are planning to move data out of a system that no longer fits, [book a 30-minute call](/contact). We will look at the sources with you and say which parts a standard tool can handle and which need to be written.
