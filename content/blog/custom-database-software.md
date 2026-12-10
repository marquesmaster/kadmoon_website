---
title: "Custom database software: options, design and when to build"
description: "A plain guide to custom database software: what it is, the free and paid ways to get one, how to design the data model, and when to have it built."
category: "Internal Tools"
primaryKeyword: "custom database software"
tags: ["custom database software", "custom database", "custom database development", "custom database software free"]
takeaways:
  - "Custom database software is an application made of a data model designed for the company's own records plus the screens, rules and reports people use to work with them."
  - "The data model decides most of the outcome, so the tables, relationships and required fields should be agreed before any tool is chosen."
  - "Database builder products suit small teams with simple records, while a professionally built system suits records that carry the operation, need integrations or have many users with different permissions."
faqs:
  - q: "What is custom database software?"
    a: "It is an application built around a database designed for one organization's records. It includes the tables that hold the data, forms and screens for entering and finding it, rules that keep it valid, permissions and reports. Users work with the application and do not see the database directly."
  - q: "Is there free custom database software?"
    a: "The database engines themselves are often free. PostgreSQL, the community edition of MySQL and SQLite can all be used without a license fee. What takes effort is the application on top: screens, rules, permissions, hosting, backups and maintenance. Some database builder products also have free plans with limits set by the vendor."
  - q: "When should a spreadsheet be replaced by a database?"
    a: "When several people edit it at once, when the same information is typed in more than one sheet, when rows need to relate to rows in another sheet, when some people should not see some columns, or when errors in the data have started to cause real problems."
  - q: "How long does custom database development take?"
    a: "It depends on the number of record types, screens, rules and integrations. A small tool built in a database builder can take days. A system built by a software team for a core process takes weeks. Kadmoon delivers builds of this kind in up to two months with a fixed scope."
---

Custom database software is an application designed around the specific records a company keeps, such as its jobs, assets, cases, samples or members, with screens and rules made for the people who use them. Companies search for custom database software when a spreadsheet has become unreliable and no packaged product matches what they track. This article explains what such a system consists of, the free and paid ways to obtain one, how to approach the data model, and when to bring in a team to build it.

## What it actually consists of

The phrase suggests that the database is the product. In practice the database is one of five parts.

- **The data model.** Tables for each type of record, the fields on each, and the relationships between them. A customer has many jobs, a job has many visits, a visit uses many parts.
- **The interface.** Forms for entering records, lists with search and filters, and detail pages that show a record with everything related to it.
- **The rules.** Required fields, valid values, calculations, status changes and the checks that prevent bad data.
- **Access control.** Who can see, create, edit and delete each type of record.
- **Outputs.** Reports, exports, documents generated from records, and connections to other systems.

A project that designs only the tables produces something only its author can use. The other four parts are what turn a custom database into a working tool for a team.

## Signs that a spreadsheet is no longer enough

Spreadsheets are a reasonable starting point, and many companies run on them for years. The move to a database is justified when specific symptoms appear.

1. The same customer or item is typed in several places, with different spellings.
2. Two people edit the file at once and one person's work is lost.
3. A row needs to hold a list, such as several contacts for one company, and the sheet grows sideways.
4. Formulas break when someone sorts or inserts a column.
5. Some people should see only part of the data, and the only solution is separate files.
6. Nobody can tell who changed a value or when.

These are structural limits of the spreadsheet model. A longer discussion is in [replacing spreadsheets with internal tools](/blog/replace-spreadsheets-with-internal-tools).

## The options, including the free ones

There are four broad ways to get a database application.

**Desktop database products.** These combine tables, forms and reports in one program installed on a computer. They work for a single user or a small office on one network. Sharing across locations, web access and mobile use are their weak points.

**Online database builders.** These products let a non-programmer define tables, views and simple automations in a browser. They are a real improvement over spreadsheets for small teams. Their limits are set by the vendor's plans, typically on record counts, users, permissions and automation runs, and the data model and logic stay inside the vendor's product.

**Open source engines with a self-built application.** People searching for custom database software free of charge usually arrive here. The engines cost nothing to license. PostgreSQL, the community edition of MySQL and SQLite can all be used without a license fee, and all three are widely used in production. The cost is the work of building and running the application around them, which requires programming skill, hosting, backups and someone responsible for security updates.

**Professional custom database development.** A software team designs the model and builds the application, and the company receives a finished system. This costs more at the start and removes the limits of the other three.

| Option | Suits | Main limit |
| --- | --- | --- |
| Desktop database product | One office, few users | Remote and concurrent access |
| Online database builder | Small teams, simple records | Vendor plan limits, shallow rules and permissions |
| Self-built on an open source engine | Teams with an in-house developer | Depends on one person's time and continuity |
| Professionally built system | Records that run the operation | Higher initial cost and a scoped project |

## Getting the data model right

The model is the part that is hardest to change later, so it deserves time before any tool is opened. A practical method:

1. **List the nouns.** Write down every type of thing the company tracks: clients, contracts, sites, visits, invoices.
2. **Define the relationships.** For each pair, decide whether it is one to many or many to many. A contract belongs to one client. A technician can attend many visits and a visit can have several technicians.
3. **Give each fact one home.** A client's address is stored on the client record and referenced elsewhere. Storing it in two places guarantees that the copies will disagree.
4. **Choose identifiers.** Each record needs a stable identifier that does not change when a name changes.
5. **Decide what history matters.** If you need to know the price at the time of an order, the order has to store it. A reference to the current price list is not enough.
6. **Write the rules.** State which fields are required, and which status changes are allowed and by whom.

Existing data then has to be cleaned and loaded into the new structure. Duplicates, inconsistent formats and missing values surface at this stage, and the work is described in the article on [data migration](/blog/data-migration).

## Common mistakes

The most frequent mistake is copying the spreadsheet as it is, with one wide table and repeated columns. The result is a spreadsheet with a slower interface.

The second is ignoring permissions until the end. Access rules affect the model, and adding them late means rework.

The third is depending on one person. A database built by an employee in their spare time has no documentation and no successor.

The fourth is having no tested backup. A backup that has never been restored cannot be relied on.

## When to have it built, and how Kadmoon does it

A database builder product is the right choice when the team is small, the records are simple and the tool is not connected to money or to customers. It is quick and it can be changed by the people who use it.

A professionally built system is justified when the records run the operation, when many users need different permissions, when rules are complex, when the system has to exchange data with accounting or other software, or when the company wants to own what it depends on. Ownership is discussed in [who owns the code and why it matters](/blog/who-owns-the-code-and-why-it-matters).

Kadmoon builds custom database software as [internal tools](/services/management-tools). The work starts with the data model, agreed with the client in writing. The build then starts from a proven base that already provides users, roles, audit history, search, file storage and notifications, so roughly half of the system exists on day one. Advanced AI does the heavy lifting and senior engineers review every step. The scope and price are fixed before work begins, between $15,000 and $100,000, and the system is delivered in up to two months in the client's environment. The client owns the code and pays no per-seat license. See [pricing](/pricing) and [how we work](/process).

If you have records that have outgrown their spreadsheet, [book a 30-minute call](/contact). We will look at the data with you and say whether a builder product is enough or a built system is warranted.
