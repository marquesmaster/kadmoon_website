---
title: "Data migration: a step-by-step plan for moving business data"
description: "Data migration moves records from an old system to a new one. This guide covers inventory, mapping, cleaning, trial loads, reconciliation and the cutover plan."
category: "Custom Software"
primaryKeyword: "data migration"
tags: ["data migration", "migration data", "data migration framework", "data of migration"]
takeaways:
  - "Most of the effort goes into understanding and cleaning the source data, and far less into the transfer itself."
  - "A migration is proven by reconciliation: counts, totals and sampled records compared between the old system and the new one."
  - "Trial loads repeated until they run cleanly turn the cutover into a rehearsed procedure with a known duration."
faqs:
  - q: "What is data migration?"
    a: "It is the process of moving data from one system or storage format to another, usually when a company replaces a system. It includes extracting the data, transforming it to fit the new structure, loading it and verifying that the result is complete and correct."
  - q: "How much history should be migrated?"
    a: "Migrate what the business will work with: open transactions, active master records and the history needed for daily operation and reporting. Older history can often be kept in a read-only archive, subject to the retention rules confirmed with the company's legal and accounting advisers."
  - q: "What is the difference between a big bang and a phased migration?"
    a: "In a big bang, all data moves at one cutover and the old system stops. In a phased migration, data moves by module, business unit or location over a period, and the two systems run side by side for a time. The first is simpler to reason about. The second limits the impact of a problem."
  - q: "Who should be responsible for data cleaning?"
    a: "The people who use the data. A technical team can detect duplicates and invalid values, but deciding which of two customer records is correct, or whether an old product should be kept, is a business decision."
  - q: "What are the four types of data migration?"
    a: "A common classification lists storage migration, which moves data to different storage hardware or media; database migration, which moves it to another database engine or version; application migration, which moves it to a new business application with a different data model; and cloud migration, which moves data and systems to a cloud provider. A single project often combines more than one type."
---

Data migration is the transfer of records from one system to another, most often because a company is replacing software. It is the part of a system change that users notice first: if their customers, balances and open orders are wrong on the first day, confidence in the new system falls quickly. This article presents a data migration plan in seven steps, the choice between cutover strategies, and the errors that cause the most trouble.

## Why it is harder than copying

Two systems rarely organize information the same way. The old one may keep a customer's addresses in the customer record, and the new one in a separate table with a type for each address. Codes differ, mandatory fields differ, and rules that the old system never enforced are enforced by the new one. Years of use also leave duplicates, abandoned records and fields used for purposes nobody documented.

The work is therefore mostly analysis and decision-making. The transfer itself is usually a small part of it.

## The seven steps

**Step 1: inventory the sources.** List every place where data to be migrated lives. The main system is the obvious one. The less obvious ones are spreadsheets kept beside it, attachments on a shared drive, and information that exists only in free-text notes. For each source, record what it contains, the approximate volume, who owns it and how it can be extracted.

**Step 2: decide what moves.** Not everything deserves to move. Classify the data:

- **Master data**: customers, suppliers, products, employees, price lists.
- **Open transactions**: quotes, orders, invoices and tickets still in progress.
- **Balances**: stock on hand, receivables, payables, account balances at the cutover date.
- **History**: closed transactions from previous periods.
- **Documents**: contracts, drawings, images and other files.

For each class, decide whether it is migrated in full, migrated in part (for example, customers active in recent years), summarized, or archived outside the new system. Reducing the volume reduces cost and risk.

**Step 3: map source to target.** The mapping is a table with one row per target field. It states the source field, the transformation rule, the default when the source is empty and the action when the value is invalid. Typical rules include splitting or joining fields, converting codes through a lookup table, converting units and date formats, and assigning new identifiers while keeping the old one for reference.

Keep the old identifier in the new system. It allows any migrated record to be traced back, which is needed for checking and for answering questions months later.

**Step 4: profile and clean.** Profiling means measuring the data before trusting it: how many records have no tax ID, how many emails are malformed, how many customers share a name and address, which status codes actually occur. The results usually surprise the people who use the system daily.

Cleaning follows. Some of it can be automated, such as trimming spaces and standardizing formats. The rest requires decisions by the business: which duplicate survives, which products are obsolete. Cleaning should happen in the source system where possible, so that each trial load starts from better data. If it happens only in transformation scripts, the rules must be written down and approved.

**Step 5: build the pipeline and run trial loads.** The extract, transform and load steps should be scripted, so that the whole run can be repeated without manual work. Then run it into a test copy of the new system. The first trial load always fails in places: records rejected by validation, references to parents that were not loaded, text too long for the target field. Each failure leads to a correction in the mapping, the cleaning or the script.

Repeat until a load completes with a short, understood list of exceptions. Record how long each run takes, because that determines the cutover window. A company that expects to migrate repeatedly, for example when rolling out to several branches, benefits from turning these scripts and checks into a reusable data migration framework. For a single move, well-organized scripts are sufficient. The software options are compared in [data migration tools](/blog/data-migration-tools).

**Step 6: reconcile.** Reconciliation is the evidence that the migration is correct. Use three levels.

- **Counts.** The number of active customers in the source equals the number loaded plus the documented exclusions.
- **Totals.** The sum of open receivables by customer matches between systems.
- **Samples.** A set of records, chosen by the users, is compared field by field.

The users should perform the sample check themselves and sign off. They recognize errors that pass every automated test, such as a correct address attached to the wrong branch.

**Step 7: plan the cutover.** The cutover plan is a timed list of tasks with an owner for each: freeze entries in the old system, take the final extract, run the load, reconcile, release the new system to users. It also defines the point of no return and the fallback if reconciliation fails. Open questions need answers in advance, for example how orders received during the freeze are handled.

## Choosing a cutover strategy

The plan depends on how the move is staged. Three strategies are common.

| Strategy | Advantage | Cost |
|---|---|---|
| Big bang | One date, no double entry | All risk concentrated in one event |
| Phased | Problems affect one group at a time | Two systems in use, temporary interfaces |
| Parallel run | Results can be compared in live use | Double work for the users |

## Frequent errors

- Leaving migration to the final weeks of the project.
- Estimating from record counts without profiling the content.
- Migrating all history by default.
- Performing manual fixes during a trial load and not adding them to the script.
- Reconciling counts only, without totals and samples.
- Switching off the old system before read access to the archive is settled.

## Migration as part of a new system

Migration is one stream within a system replacement, and the broader plan is described in [migrating off a legacy system](/blog/migrating-off-a-legacy-system). Companies that prefer to hand the work to a specialist can read about [data migration services](/blog/data-migration-services).

When Kadmoon builds a system, the migration into it is part of the fixed scope: the sources, the classes of data, the volume assumed and the number of trial loads are written down before the proposal is issued. Because each build starts from a proven base that is roughly half already built, the target structure is known early, and mapping can begin in the first weeks. This applies to a CRM, an ERP or an [internal tool](/services/internal-tools) replacing spreadsheets. Each system has an implementation fee and then a monthly subscription (see [pricing](/pricing)), and projects are delivered in up to two months, following the steps on the [process](/method) page.

To discuss a system replacement and the data that has to move with it, [book a 30-minute call](/contact).
