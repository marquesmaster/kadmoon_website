---
title: "Database for CRM: how the data model should be designed"
description: "How to design a database for CRM: core tables, relationships, activity history, custom fields, permissions and the choices that decide whether reports work."
category: "CRM"
primaryKeyword: "database for crm"
tags: ["database for crm", "crm database design", "crm data model", "custom crm"]
takeaways:
  - "A CRM is a relational data problem, and a relational database such as PostgreSQL is the usual choice because the value lies in the links between people, companies, deals and activities."
  - "The decisions that determine long-term quality are how contacts relate to companies, how activities and stage changes are stored as history, and how duplicates are prevented."
  - "Whoever controls the database controls reporting and integration, which is one of the practical differences between a packaged CRM and one the company owns."
faqs:
  - q: "What type of database is best for a CRM?"
    a: "A relational database. CRM data consists of entities with many relationships and the reports depend on joining them. PostgreSQL, MySQL and SQL Server are all used. Search and analytics components can be added beside it when volume requires."
  - q: "What tables does a CRM database need?"
    a: "At minimum: accounts, contacts, a link between them, leads, opportunities, pipeline stages, activities, users and an audit or history table. Most real systems add products, quotes, attachments, tags and custom field definitions."
  - q: "Can a spreadsheet serve as a CRM database?"
    a: "For one person with a short list, yes. A spreadsheet has no relationships, no history of changes and weak control over concurrent edits, so it fails once several people work on the same customers."
  - q: "How should custom fields be stored?"
    a: "Fields that are central to the business should be real columns. Occasional or user-defined fields can go in a JSON column or a separate attribute table. The choice affects query speed and reporting."
---

Every customer relationship system sits on a database, and the design of the database for CRM decides what the system can report, how it integrates and how well it ages. This article explains what a database for CRM contains, the modeling decisions that matter, the mistakes that appear a year later, and how the question changes between a packaged product and a system the company owns. It is written for people specifying or building a CRM, and for managers who want to understand why some systems cannot answer simple questions.

## Why a relational database is the default

CRM data is made of things connected to other things. A person works at a company, takes part in a deal, receives an email, attends a meeting, opens a support request. Useful questions cross those links: which customers with an open renewal have had no contact from us in sixty days, for example.

Relational databases are built for this. They enforce the links with foreign keys, they keep related changes consistent through transactions, and SQL expresses the cross-entity questions directly. PostgreSQL is a common choice for new systems, and MySQL and SQL Server are equally valid.

Other storage types have supporting roles. A search index helps with full-text search across notes and emails. A data warehouse helps with heavy analysis over years of history. They complement the relational store and do not replace it.

## The core tables

| Table | Holds | Notes |
| --- | --- | --- |
| accounts | Companies or households | May need a parent link for groups and subsidiaries |
| contacts | People | Not owned by a single account |
| account_contacts | The link between a person and an account | Carries role, title, start and end dates |
| leads | Unqualified inquiries | Converted into contact, account and opportunity |
| opportunities | Potential sales | Amount, expected close, owner, current stage |
| stages | Pipeline definitions | Stored as data so pipelines can change |
| activities | Calls, emails, meetings, notes, tasks | Linked to several records |
| users and teams | Staff and their groups | Basis for ownership and permissions |
| history | Changes to records | Who changed what, from which value to which |

## Decisions that shape everything else

**Contacts and accounts are many to many.** The simplest model puts a company ID on the contact. It breaks when a consultant serves three clients, when a person changes employer, or when a buyer sits on two boards. A link table with a role and dates handles all of these and preserves the past.

**Activities attach to more than one record.** A meeting involves two contacts, one account and one opportunity. If the activity table has a single related-record column, the meeting shows on one timeline and is missing from the others. A link table between activities and records avoids that.

**Stage changes are events.** Storing only the current stage of an opportunity makes it impossible to measure how long deals spend in each stage or where they are lost. Each change should insert a row with the old stage, the new stage, the user and the timestamp. The reports described in [analytics for CRM](/blog/analytics-for-crm) depend on that table.

**Pipelines and stages are data.** Hard-coding stages into the application means a developer is needed for every process change. A stage table per pipeline lets an administrator adjust them.

**Custom fields need a deliberate approach.** There are three patterns. Real columns are fast and easy to report on, and require a schema change to add. A JSON column is flexible and reasonably queryable in modern databases. An attribute table with one row per value is the most flexible and the slowest to query. A sound design uses real columns for the fields that define the business and one of the flexible patterns for the remainder.

**Identifiers should be stable.** Every record needs an internal key that never changes, plus a place for the IDs used by other systems. Integrations rely on this mapping.

## Data quality rules belong in the database

Rules enforced only in the user interface are bypassed by imports and integrations. The database should carry:

- Normalized email addresses and phone numbers, stored in a consistent format.
- Uniqueness constraints or matching rules to block duplicates at entry.
- Required fields defined per stage.
- Soft deletion, so a mistaken delete can be reversed and history stays intact.
- Timestamps and user references for creation and last change on every row.

Duplicate handling deserves a written rule: what counts as the same person or company, and how a merge combines the activities and history of both records.

## Permissions, audit and performance

Access control is partly a data design question. If reps may see only their own accounts, or a team only its territory, every query must filter by ownership. That requires owner and team columns that are indexed and consistently filled. Field-level restrictions, such as hiding contract values from some roles, need to be planned and are hard to add afterward.

Regulated sectors need an audit trail of reads as well as writes in some cases. The requirement should come from the company's compliance advisers.

Performance problems in CRMs usually come from three places: activity tables that grow without indexes on record and date, list views that load every column, and reports run against the live transactional tables. Indexes on foreign keys, pagination and a reporting replica or summary tables solve most of them.

## Packaged CRM and owned database

With a packaged CRM, the vendor owns the schema. The company configures objects and fields through the vendor's tools and reaches the data through an API or scheduled exports. This is convenient and sufficient for many businesses. Its limits are the objects the product permits, API rate constraints, and reporting restricted to what the product's report builder can express.

With a system the company owns, the schema is designed around the business, and reporting tools or other applications can query the database directly. The cost is that someone has to design it well. The trade-off is examined in [custom CRM development](/blog/custom-crm-development), and the general case for a purpose-built database is in [custom database software](/blog/custom-database-software).

A common mistake at this point is to treat a spreadsheet or a no-code table as the database for CRM. That works for a small list and fails for the reasons given above: no relationships, no history, no control over simultaneous edits.

## How Kadmoon designs the data layer

Kadmoon builds a [custom CRM](/services/crm) from a proven base in which the core schema already exists: accounts, contacts with dated relationships, activities linked to multiple records, stage history, permissions and audit. That base is roughly half of a typical system. The tailored half adds the entities specific to the client, such as properties, policies, vehicles or projects, and the integrations. Advanced AI does the heavy lifting and senior engineers review every step, including the schema and the migration of existing data, which follows the practice described in [data migration](/blog/data-migration).

The build has a fixed scope and ships in up to two months. Each system has an implementation fee and then a monthly subscription, hosted by Kadmoon, as explained on the [pricing](/pricing) page. The client owns its data and can export it whenever it asks.

If you are specifying a CRM and want the data model reviewed, [book a 30-minute call](/contact).
