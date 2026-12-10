---
title: "SharePoint data migration: planning, mapping and verification"
description: "How to run a SharePoint data migration: inventory, cleanup, structure and metadata mapping, permissions, pilot runs, cutover and final verification."
category: "Microsoft"
primaryKeyword: "sharepoint data migration"
tags: ["sharepoint data migration", "sharepoint migration tool", "migration tools for sharepoint", "sharepoint to sharepoint migration tool"]
takeaways:
  - "Most of the effort in a migration is spent before any file moves: inventory, cleanup, and deciding the target structure, metadata and permissions."
  - "Tools copy files and lists. They do not decide what should be left behind, and they do not carry over classic workflows, custom forms or solutions without separate work."
  - "A migration is finished when it has been verified against the source by counts, sampled content and user testing, and when the old location has been made read-only."
faqs:
  - q: "What is the difference between migrating files and migrating data?"
    a: "File migration moves documents and their properties into libraries. Data migration also covers structured records, such as rows from spreadsheets, Access databases or old lists, which have to be mapped into list columns with the correct types and relationships."
  - q: "Does a migration keep version history and the original dates?"
    a: "Migration tools generally can preserve created and modified dates, authors and, depending on the source and settings, version history. Confirm this in a pilot run on your own content, because behavior varies by source and tool."
  - q: "Can the company keep working during the migration?"
    a: "Yes. The normal method is an initial full copy while people continue to work in the source, followed by one or more incremental passes that copy only what changed, and then a short cutover when the source is set to read-only."
  - q: "Do workflows and forms move with the content?"
    a: "Usually not. Classic workflows, InfoPath forms and custom solutions depend on technology that the modern service does not run. They are rebuilt, commonly with Power Automate and Power Apps, as a separate part of the project."
---

A SharePoint data migration moves files, lists and their metadata from a source such as a file server, an older SharePoint farm, another tenant or another cloud storage service into SharePoint Online. The copy itself is handled by tools. The outcome depends on the decisions made around the copy. This article describes the phases of a migration, what has to be mapped, the problems that appear in almost every project, and how to confirm the result.

## Sources and what makes each one different

- **File shares.** Deep folder trees, long paths, no metadata and permissions granted over many years. The main work is restructuring and cleanup.
- **SharePoint Server on premises.** Sites, lists and libraries with metadata already in place, plus classic workflows, custom forms and farm solutions that will not run in the cloud as they are.
- **Another Microsoft 365 tenant.** Common after a merger or a split. Identity mapping between the two directories is the central problem. See [Microsoft 365 tenant to tenant migration](/blog/microsoft-365-tenant-to-tenant-migration).
- **Other cloud storage.** Different sharing models and file formats that need conversion or special handling.
- **Structured data.** Spreadsheets, Access databases and line-of-business exports that are meant to become lists.

## Phase 1: inventory and assessment

Start by measuring what exists: total volume, number of files, largest files, file types, deepest paths, oldest and newest modification dates, and owners. Scanning tools report items that will fail, such as unsupported characters in names, paths that exceed the length limit and blocked file types. The current restrictions are listed in the Microsoft documentation and should be checked there.

The inventory also shows what should not be moved. Content untouched for many years, duplicates and personal files are candidates to archive or delete. This decision belongs to the business owners of the content, and where retention obligations may apply, it should be confirmed with the company's legal or compliance advisers.

## Phase 2: design the target

Copying a file server folder by folder into one large library reproduces the old problems in a new place. The target design answers four questions.

1. **Which sites and libraries.** Content is divided by team or function into sites, and inside each site into libraries by document type or process. Splitting content this way also keeps each library at a manageable size.
2. **Which metadata.** Information that used to be encoded in folder names, such as client, year or document type, can become columns. Decide which columns exist, their types, and how the values will be derived from the old path during migration.
3. **Which permissions.** Decide whether to carry over source permissions or to apply a new, simpler model based on site membership. Carrying over years of individual grants is rarely worth it.
4. **Which structured data.** For records going into lists, define column types, required fields and lookups. The article on [SharePoint lists](/blog/sharepoint-lists) covers the design choices.

The output of this phase is a mapping document: each source location, its target site and library, the metadata rules and the permission model.

## Phase 3: choose the tooling and run a pilot

Microsoft provides a free SharePoint migration tool for file shares and on-premises SharePoint, and a migration service in the SharePoint admin center that handles file shares and several other cloud sources. Names and capabilities change, so check the current documentation. Third-party migration tools for SharePoint add features such as detailed pre-checks, metadata transformation during the copy, scheduling and reporting.

The criteria for choosing are practical: whether the tool supports your source, whether it can apply your metadata mapping, how it reports errors, whether it supports incremental passes, and how it maps users. A comparison of the options is in [SharePoint migration tool](/blog/sharepoint-migration-tool).

For structured data, the tool question is different. Small tables can be imported directly into lists. Larger or relational sets need a scripted load that validates each row, resolves lookups and reports rejects.

### Pilot

Migrate one representative department or site first. The pilot answers questions that planning cannot:

- The real transfer speed, which depends on file sizes, network and service throttling.
- Which items fail and why.
- Whether dates, authors, versions and metadata arrive as expected.
- Whether users can find their content in the new structure.

Adjust the mapping and the settings, then repeat the pilot until the error report is short and understood.

## Phase 4: migrate in waves and cut over

Move content in waves by department or site. For each wave:

1. Run the full copy while users continue to work in the source.
2. Run an incremental pass shortly before the cutover.
3. Set the source to read-only at the agreed time.
4. Run a final incremental pass.
5. Redirect users: update shortcuts, mapped drives, links in documents and bookmarks.

Communication matters as much as the copy. Users need to know the date, the new location and what has changed in how they open and share files.

## Phase 5: verify

Verification compares the target with the source.

- **Counts and sizes.** Files and items per library against the source report.
- **Error logs.** Every skipped or failed item reviewed and either fixed or accepted by the content owner.
- **Sampling.** Opening files of each type, checking metadata values, dates and version history.
- **Permissions.** Testing with real accounts from different groups, including someone who should not have access.
- **Links.** Checking documents and pages that link to other documents, since embedded links to old paths will break.
- **User acceptance.** A named owner in each department confirms the content is complete.

Keep the source read-only for an agreed period before decommissioning it.

## Common mistakes in a SharePoint data migration

- Migrating everything without cleanup.
- Preserving a folder structure many levels deep, which hits path limits and makes sync clients struggle.
- Ignoring linked spreadsheets and Access databases that reference files by path.
- Assuming workflows and forms will move with the content.
- Running a single large cutover with no pilot.
- Declaring completion from the tool's summary without checking the error log.

## When the platform is enough and when custom code is the better choice

For documents, the standard tools and a well-planned structure are enough. Most file and library migrations need planning and discipline, not development.

Custom code is the better choice in two situations. The first is transformation that the tools cannot express: deriving metadata from inconsistent folder names, merging several sources with duplicate detection, or loading relational data with validation. The second is when the source held an application, such as an Access database or a set of classic workflows. Moving its tables into lists does not reproduce its behavior, and it may need to be rebuilt as a proper application. The general method is described in [data migration](/blog/data-migration).

Kadmoon handles migration as part of the systems it builds. In our [Microsoft solutions](/services/microsoft-solutions) work we rebuild legacy forms, workflows and small databases in the client's own tenant, with custom code where the platform reaches its limit, and we include the data load and its verification in the scope. Projects are fixed scope and [fixed price](/pricing), from $15,000 to $100,000, delivered in up to two months, and the client owns the result. Microsoft licensing is separate and depends on the client's plan.

If you are planning a SharePoint data migration that includes more than files, [book a 30-minute call](/contact) and we will review the inventory with you.
