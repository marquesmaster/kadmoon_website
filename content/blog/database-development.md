---
title: "Database development: the stages, the roles and the decisions"
description: "What database development is, the stages from requirements to maintenance, how developer and DBA roles differ, and the costliest design mistakes."
category: "Custom Software"
primaryKeyword: "database development"
tags: ["database development", "custom software development company", "custom software development firm", "database design", "sql"]
takeaways:
  - "Database development covers requirements, data modeling, physical design, implementation, testing and maintenance, and the modeling stage determines most of the later cost."
  - "SQL and the relational model remain the standard for business records, because orders, invoices and customers are structured data with relationships that must stay consistent."
  - "A database is rarely useful alone, so in most business projects it is developed together with the application, the permissions and the integrations that use it."
faqs:
  - q: "What is database development?"
    a: "It is the process of designing, building and maintaining a database for a specific purpose. It includes gathering requirements, modeling the data, creating tables and constraints, writing queries and procedures, loading existing data, testing, and adjusting the design as the business changes."
  - q: "Is SQL still relevant in 2026?"
    a: "Yes. SQL is the query language of relational databases, which hold most business records. Newer database types exist for specific needs, and many of them offer SQL or a similar query language. For a business system, SQL remains the default skill."
  - q: "Do DBA jobs require coding?"
    a: "A database administrator writes SQL daily and usually writes scripts to automate backups, monitoring and deployments. The role involves less application programming than a developer role, but it is not a job without code."
  - q: "Is DBA a hard job?"
    a: "It carries responsibility more than constant difficulty. The administrator answers for availability, backups, recovery and performance, and problems tend to appear at inconvenient times. The technical skills can be learned, and managed cloud databases have removed part of the routine work."
---

Database development is the process of designing, building and maintaining a database that serves a defined purpose, such as holding the orders, customers and inventory of a company. In a business setting, database development almost always happens together with the application that reads and writes the data. This article explains the stages of the work, the difference between the developer and the administrator, why SQL is still the standard, the design mistakes that are expensive to correct, and how the work is contracted.

## The stages

The work follows a sequence, and each stage produces something that can be reviewed.

1. **Requirements.** What information the business needs to store, who uses it, what questions it must answer, how long records are kept, and what volume is expected.
2. **Conceptual model.** The entities (customer, order, product, shipment) and the relationships between them, written in business terms. An order belongs to one customer. An order has many lines. A product can have several suppliers.
3. **Logical design.** The entities become tables with columns, keys and data types. Normalization is applied so that each fact is stored once.
4. **Physical design.** Decisions for a specific database product: indexes, partitioning, storage and how large tables will be queried.
5. **Implementation.** Creating the schema, constraints, views, stored procedures and the scripts that load existing data.
6. **Testing.** Verifying that constraints reject bad data, that queries return correct results, and that performance holds at realistic volume.
7. **Maintenance.** Schema changes as the business changes, performance tuning, backups and recovery tests.

Published descriptions of the approaches vary in the number of steps, but they describe the same progression from business meaning to physical storage.

## Design objectives

A database design is judged against a small set of objectives.

- **Integrity.** The database itself refuses invalid states. An order line cannot reference a product that does not exist. A payment cannot exceed a defined precision.
- **No redundancy that can diverge.** A customer address stored in three tables will eventually have three values.
- **Query performance for the real workload.** The design supports the screens and reports that are actually used, at the volume expected in a few years.
- **Security.** Access is limited by role, and sensitive fields are protected.
- **Recoverability.** Backups exist, and restoring them has been tested.
- **Ability to change.** New fields and new entities can be added without rewriting everything.

These objectives sometimes conflict. A reporting table may duplicate data deliberately for speed. The point is that such a decision is made consciously and documented.

## Developer and administrator

Two roles work on a database, and small companies often expect one person or one supplier to do both.

| | Database developer | Database administrator (DBA) |
| --- | --- | --- |
| Main concern | Structure and logic of the data | Operation of the database server |
| Typical work | Modeling, schema, queries, procedures, migrations | Installation, backups, monitoring, tuning, access control |
| Works closest with | Application developers and business users | Infrastructure and security |
| Code written | SQL and application-side data code | SQL and automation scripts |

The administrator role does involve code. SQL is used daily, and scripting is the normal way to automate backups, checks and deployments. The role is demanding mainly because of what it answers for: availability and recovery. Managed database services from cloud providers now handle patching, backups and failover, which reduces the routine workload and is the reason many small companies run production databases without a full-time administrator.

## Why SQL remains the standard

Relational databases and SQL have held their position because business records fit the model. Orders, invoices, payments and inventory movements are structured, related to each other, and must be consistent after every transaction. Relational databases were designed for exactly that.

Other database types serve specific needs: document stores for flexible content, key-value stores for caching, search engines for text, and vector stores for AI retrieval. In a typical business system these are additions around a relational core, not replacements for it. A person learning the field in 2026 still starts with SQL.

## Mistakes that cost the most later

Design errors are quick to fix on a diagram and expensive to fix with two years of data.

- **One wide table copied from a spreadsheet.** Repeating groups such as contact1, contact2 and contact3 make every query and report harder.
- **Free text where a reference belongs.** If the product name is typed on each order, the same product appears under several spellings and sales by product cannot be trusted.
- **No constraints.** Rules enforced only in the application are bypassed by the first import script.
- **Deleting instead of recording.** Overwriting a price or deleting a cancelled order removes history that accounting and customer service will need.
- **No migration scripts.** When schema changes are made by hand, nobody can reproduce the database or know what changed.
- **Untested backups.** A backup that has never been restored is an assumption.

Several of these are the reason companies outgrow spreadsheets and desktop databases, as described in [replace spreadsheets with internal tools](/blog/replace-spreadsheets-with-internal-tools) and in our article on a [Microsoft Access alternative](/blog/microsoft-access-alternative).

## A database or a system

A request for a database is usually a request for a system. Users do not write SQL. They need screens to enter data, rules that validate it, permissions by role, reports, and connections to other software. The database is the foundation and the smallest visible part.

For that reason, database work for a business is normally contracted as part of an application project, with a [custom software development company](/blog/custom-software-development-company) or an internal team, and the data model is the first deliverable reviewed with the client. The article on [custom database software](/blog/custom-database-software) describes what the finished product looks like. Standalone database development makes sense for specific tasks: tuning a slow system, consolidating several data sources, or migrating from one database product to another.

When evaluating a custom software development firm for this work, ask to see the data model before the screens, ask how schema changes are versioned, and ask who owns the database and the code at the end.

## How Kadmoon handles it

Kadmoon does database development as part of building business systems, in which the database is designed for the client's records and rules: [internal tools](/services/internal-tools), CRM, ERP and web applications. Each build starts from a proven base, roughly half already built, which includes the tables and logic that every system needs, such as users, roles and audit history. The client-specific model is designed on top and reviewed with the people who use the data. Advanced AI does the heavy lifting and senior engineers review every step, including the schema and the migration of existing data.

Scope is fixed before work starts, and delivery takes up to two months. Each system has an implementation fee and then a monthly subscription, hosted by Kadmoon (see [pricing](/pricing)). The client owns its data and can export it whenever it asks. The steps are in [how we work](/method).

If your data lives in spreadsheets or in a database that no longer fits the operation, [book a 30-minute call](/contact) and we will review the structure with you.
