---
title: "CRM migration: a step-by-step plan for moving data without loss"
description: "A practical CRM migration plan: inventory, cleanup, field mapping, load order, test runs, cutover and validation, plus what tools and services can do."
category: "CRM"
primaryKeyword: "crm migration"
tags: ["crm migration", "crm data migration", "crm migration tool", "crm migration services"]
takeaways:
  - "Most of the effort in a migration goes into deciding what to move, cleaning it and mapping it, and the transfer itself is the short part."
  - "Records must be loaded in dependency order with the old identifiers kept, so that relationships between companies, contacts, deals and activities survive."
  - "At least one complete test migration with user review should happen before cutover, and the old system should stay available read-only for a period afterward."
faqs:
  - q: "How long does a CRM migration take?"
    a: "It depends on the number of objects, the amount of customization and the quality of the data. A small CRM with standard objects can move in days. A long-used system with custom objects, attachments and integrations takes weeks of preparation and testing."
  - q: "What data is hardest to migrate?"
    a: "Activity history such as emails, calls and notes, attachments, and custom objects. They are large in volume, their structure differs between products, and export options for them are often limited."
  - q: "Can a migration tool do the whole job?"
    a: "A tool can move standard objects between well-known products. It does not decide what to keep, clean duplicates, translate custom logic or rebuild automations and integrations. Those tasks need people who know the business."
  - q: "Should we migrate everything?"
    a: "Usually not. Moving only records that are active or needed for reporting and legal retention reduces cost and gives users a cleaner system. The rest can be archived in an accessible form."
---

A CRM migration moves customer records, history and configuration from one system to another. The risk is not usually a failed transfer. It is a transfer that completes with relationships broken, history missing or duplicates multiplied, discovered after the team has started working in the new system. This article lays out a plan in order, from inventory to cutover, and explains what tools and services cover.

## Why companies migrate

The common reasons are a product that no longer fits the sales process, license cost growing with headcount, a merger that leaves two CRMs, a vendor retiring a product, or a move from spreadsheets and a legacy database to a proper system. The reason shapes the scope. A company leaving because of fit should not reproduce the old structure in the new system.

## Inventory what exists and decide what moves

List everything the current CRM contains, by object, with record counts:

- Companies, contacts and leads.
- Deals or opportunities, with products and quotes.
- Activities: emails, calls, meetings, tasks, notes.
- Cases or tickets, if support uses the CRM.
- Attachments and documents.
- Custom objects and custom fields.
- Users, teams, territories and ownership.

Then list what is not data: automations, email templates, reports, dashboards, web forms and integrations with other systems. These do not migrate. They are rebuilt, and they are often forgotten in the estimate.

Not everything deserves a place in the new system. For each object, decide with the people who use it:

- The cutoff for history (for example, closed deals from recent years only).
- What happens to contacts with no activity and no deal.
- Which custom fields are still used. Fields that are empty in nearly all records are candidates for removal.
- What must be retained for legal or contractual reasons. Retention obligations should be confirmed with legal advisers.

Records left behind should be exported to an archive that can be searched, so the decision is reversible.

## Clean the data and map the fields

Cleaning in the source system, or in a staging area between the two, takes less effort than cleaning after the load.

- Merge duplicate companies and contacts.
- Standardize values in fields used for reporting, such as country, industry and lead source.
- Fix records with no owner or with owners who have left.
- Validate email formats and remove known invalid addresses.
- Resolve orphan records, such as contacts with no company where one is expected.

After cleanup comes mapping. The mapping document is the specification of the migration. For every field that moves, it states the source field, the target field, the data type and any transformation.

| Mapping issue | Example | Decision needed |
| --- | --- | --- |
| Picklist values differ | Source has twelve deal stages, target has six | Which old stage maps to which new one |
| One field becomes several | A single name field into first and last name | The splitting rule and the exceptions |
| Structure differs | Source allows a contact at several companies, target allows one | Which company is primary and where the others are recorded |
| Type differs | Free text into a date or number | How unparseable values are handled |
| Ownership | Users who no longer exist | The default owner |
| System dates | Created date and close date | Whether the target allows original dates to be set |

The last row is easy to miss. If the target system stamps every record with the migration date, reports by creation date are wrong for years. Check whether the target allows historical dates to be written, or add custom fields for the original dates.

## Load in dependency order

Records refer to each other, so the order matters.

1. Users and teams.
2. Companies.
3. Contacts, linked to companies.
4. Products and price lists.
5. Deals, linked to companies, contacts and owners.
6. Activities and notes, linked to all of the above.
7. Attachments.

Each record should carry its identifier from the old system in a dedicated field. That field is what lets the load connect a contact to its company, lets the team trace any record back to its origin, and allows a load to be repeated without creating duplicates.

Activity history and attachments are the largest volumes and the most constrained by API limits. They may need to be loaded over several days, starting before cutover.

## Test with a full run, then cut over

Run the complete migration into a test environment at least once. Then validate it:

- Record counts by object match the expected totals.
- Totals such as open pipeline value by owner match the source.
- A sample of records, chosen by the users, is compared field by field.
- Relationships are intact: a company shows its contacts, deals and history.
- Reports that the business relies on give the same answers.

Salespeople should review their own accounts. They notice problems that counts do not show, such as a key note missing from a major customer.

For the cutover, choose a date with low activity. Freeze changes in the old system, run the final load, including records changed since the last test, validate, and switch the integrations and web forms to the new system. Set the old system to read-only and keep it available for an agreed period. Define in advance the conditions for rolling back.

## Tools and services

A CRM migration tool automates the transfer of standard objects between popular products and can save time for simple cases. Its limits are custom objects, complex relationships, activity history and anything requiring judgment. Native import functions and spreadsheets work for small volumes with few relationships.

CRM migration services cover the work that tools do not: the inventory, the cleanup rules, the mapping, the scripts for non-standard data, the test runs and the rebuild of automations and integrations. General methods are described in [data migration](/blog/data-migration), and the approach for older systems in [migrating off a legacy system](/blog/migrating-off-a-legacy-system).

## Common mistakes

- Treating the migration as a technical task and leaving sales out of the decisions.
- Copying every field and every record, including the ones nobody uses.
- Skipping the test run because of time pressure.
- Forgetting integrations, forms and email sync until the day of cutover.
- Losing original dates and owners.

## Migrating to a system built for the company

When the reason for leaving is that no packaged product fits, the destination may be a [custom CRM](/services/crm). In that case the migration has an advantage: the target data model is designed with the existing data in view, so mapping problems are resolved in the design and not worked around. The same steps apply, and the wider project is described in [CRM implementation](/blog/crm-implementation).

Kadmoon includes CRM data migration in the fixed scope of each build: extraction from the current system, cleanup rules agreed with the client, a test load, user validation and cutover. The system starts from a proven base, roughly half already built. Advanced AI does the heavy lifting and senior engineers review every step. Delivery takes up to two months. Each system has an implementation fee and then a monthly subscription, hosted by Kadmoon, as explained on the [pricing](/pricing) page. The client owns its data. The steps and their checkpoints are on the [process](/method) page.

If you are planning a move and want an assessment of the data and the effort, [book a 30-minute call](/contact). We will review what you have and tell you what the migration involves, whichever system you are moving to.
