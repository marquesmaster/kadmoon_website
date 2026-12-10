---
title: "Data migration services: what providers do and how to hire one"
description: "What data migration services include, the deliverables to require, how providers price the work, what stays with the client and how to compare proposals."
category: "Custom Software"
primaryKeyword: "data migration services"
tags: ["data migration services", "data migration service", "data migration tools", "data migration"]
takeaways:
  - "A migration provider supplies method, scripts and verification. Decisions about which data is correct remain with the client."
  - "The price depends on the number of sources, the condition of the data and the number of trial loads, so a provider should examine a sample before quoting."
  - "The deliverable that proves the work is a reconciliation report approved by the business users, and it should be named in the contract."
faqs:
  - q: "What do data migration services include?"
    a: "Assessment of the source data, mapping to the target system, cleaning and transformation rules, extraction and load scripts, trial loads, reconciliation, the cutover itself and support in the first days afterward. Some providers also set up an archive for data that is not migrated."
  - q: "How are these services priced?"
    a: "By fixed price for a defined set of sources and objects, by time and materials, or as part of a larger system implementation. A fixed price is reasonable once the provider has profiled the data and the scope of objects and history is agreed."
  - q: "Can we do the migration ourselves with a tool?"
    a: "Often, yes. When moving between two common products with a supported import path, moderate volume and clean data, the vendor's import functions or a migration tool are enough. Outside help is worth paying for when structures differ greatly, data quality is poor or the cutover window is short."
  - q: "What must our own team do during a migration?"
    a: "Provide access to the sources, explain what fields mean in practice, decide how duplicates and invalid records are resolved, validate samples after each trial load and approve the final reconciliation."
  - q: "How much does a data migration cost?"
    a: "The cost depends on the number of source systems and objects, the volume and quality of the data, how much history is moved, the complexity of the transformations and the number of trial loads and validations required. Data that needs heavy cleaning costs more than clean data. A provider can only give a reliable price after profiling the data."
  - q: "What are the four types of data migration?"
    a: "A common classification lists four types. Storage migration moves data to new storage hardware or media. Database migration moves data to a new database engine or version. Application migration moves data from one business application to another. Cloud migration moves data and systems from local servers to a cloud provider, or between cloud providers."
---

Data migration services are offered by firms that move a company's records from one system to another and take responsibility for the method and the verification. Companies usually look for data migration services when they are replacing a system and lack the people or the experience to move years of records without losing or corrupting them. This article describes what a provider does, the deliverables to require, how the work is priced, what remains the client's job, and how to compare proposals.

## What a provider actually does

The work divides into stages, and a provider should be able to describe each one.

- **Assessment.** The provider examines the source systems and files, measures volumes and profiles the content: empty fields, invalid formats, duplicates, codes in use.
- **Scope definition.** Together with the client, it decides which objects move (customers, products, open orders, balances, documents), how much history, and what is archived.
- **Mapping.** Each target field receives a source and a transformation rule.
- **Cleaning rules.** Automatic corrections are defined, and records needing a human decision are listed for the client.
- **Build.** Extraction, transformation and load scripts are written so that the whole run is repeatable.
- **Trial loads.** The run is executed into a test environment, errors are analyzed and the scripts corrected, several times.
- **Reconciliation.** Counts, totals and samples are compared between source and target.
- **Cutover.** The final run is executed in the agreed window, following a rehearsed plan.
- **Early support.** Issues found by users in the first days are investigated and corrected.

The method itself is explained step by step in [data migration](/blog/data-migration). The subject here is buying it as a service.

## Types of provider

Migration is sold by different kinds of firm, and the right one depends on the situation.

| Provider | Typical case | Point to check |
|---|---|---|
| The vendor of the new product | Moving into a packaged product from another common product | Often limited to standard objects and formats |
| An implementation partner | Migration as part of installing a product | Whether migration is priced separately or assumed |
| A data specialist | Large volumes, many sources, poor quality | Knowledge of your particular target system |
| The company building a custom system | Migration into a system built for the client | Whether it is inside the fixed scope |
| Platform-specific services | Email, files and collaboration content between office suites | Covers content, not business records |

The last row is a separate market. A search for a data migration service returns many offers for moving mailboxes and shared drives between productivity suites. That is a legitimate need, but it has little in common with moving customers, orders and balances between business systems.

## Deliverables to require

A proposal should name what the client will hold at the end. The useful list is:

1. a data assessment report with volumes and quality findings;
2. the scope of objects and history, with exclusions;
3. the mapping document, approved by the client;
4. the list of cleaning rules and of records requiring a decision;
5. the scripts or tool configurations, handed over to the client;
6. a log and exception list for each trial load;
7. the reconciliation report, signed by business users;
8. the cutover plan with timings and a fallback;
9. access to an archive of the data that was not migrated, if agreed.

Items 5 and 7 are the ones proposals most often leave out. The scripts matter if the migration has to be repeated or audited. The signed reconciliation is the evidence that the data in the new system is right.

## What stays with the client

No provider can make certain decisions, and a proposal that claims otherwise deserves caution.

- **Meaning.** Only the users know that a field labeled fax has held the purchasing contact's mobile number for years.
- **Truth.** When two customer records conflict, someone in the business decides which is correct.
- **Relevance.** Which products, customers and suppliers are obsolete is a business judgment.
- **Retention.** How long records must be kept is determined with the company's legal and accounting advisers.
- **Acceptance.** The users who will work with the data must check samples and approve.

The client should plan the hours for this. A migration that stalls usually stalls waiting for these answers.

## How the work is priced

The effort is driven by a few variables:

- the number of source systems and files;
- the number of object types and the complexity of their relationships;
- the condition of the data found in profiling;
- the amount of history to move;
- the number of trial loads planned;
- the length of the cutover window and whether the business can stop entries during it;
- security conditions, such as masking personal data in test environments.

A provider that quotes a fixed price without having seen the data is either adding a large margin for uncertainty or planning to revise the price later. A sensible sequence is a short paid or unpaid assessment, followed by a fixed price for a defined scope.

## Comparing proposals

Questions that distinguish providers of data migration services:

- What did you find in our sample, and how does it affect the plan?
- How many trial loads are included, and what happens if more are needed?
- How will reconciliation be done, and who signs it?
- Which tools will you use, and do we keep the configurations? (The options are reviewed in [data migration tools](/blog/data-migration-tools).)
- How is our data protected while it is in your hands, and where is it stored?
- What is the fallback if the final load fails reconciliation?
- Who from your side will be present during the cutover?

Where the data includes health, payment or other regulated information, the handling requirements should be confirmed with the company's compliance or legal advisers and written into the contract.

## When a separate service is unnecessary

Paid data migration services are not always justified. If the new product has a supported import from the old one, the volume is moderate and the data is in reasonable condition, the company's own staff can complete the move with the vendor's import functions and a careful check. Small companies leaving spreadsheets often need a few well-prepared files and nothing more. Paying for a specialist makes sense as the number of sources, the structural differences and the consequences of an error increase.

## Migration inside a Kadmoon build

Kadmoon does not sell migration as a standalone service. It migrates data into the systems it builds, and that work is part of the fixed scope: the sources, objects, history, assumed volume and number of trial loads are written down before the price is set. Cleaning decisions remain with the client, and the reconciliation is approved by the client's users before the old system is retired.

Because each build starts from a proven base that is roughly half already built, the target data structure is known from the first weeks, so mapping and the first trial load can begin early in the project. This applies to a [custom CRM](/services/crm), an ERP, an internal tool or a platform. Projects cost between $15,000 and $100,000, depending on scope (see [pricing](/pricing)), and are delivered in up to two months, following the steps on the [process](/method) page. The overall plan for leaving an old system is in [migrating off a legacy system](/blog/migrating-off-a-legacy-system).

If you are replacing a system and want to know what moving its data would involve, [book a 30-minute call](/contact).
