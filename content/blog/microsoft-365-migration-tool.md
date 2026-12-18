---
title: "Microsoft 365 migration tool: how to choose one for each workload"
description: "How to choose a Microsoft 365 migration tool for mail, files and SharePoint content: what Microsoft provides, where other tools help and what no tool moves."
category: "Microsoft"
primaryKeyword: "microsoft 365 migration tool"
tags: ["microsoft 365 migration tool", "microsoft 365 migration tools", "microsoft sharepoint migration tool", "microsoft 365 migration services"]
takeaways:
  - "There is no single tool for a whole migration, because mail, files, SharePoint content and applications each move by a different method."
  - "Microsoft's own tools cover the common sources, and third-party tools are worth evaluating for unusual sources, detailed reporting or complex permission mapping."
  - "No migration tool converts legacy workflows, custom forms or database applications, which have to be rebuilt on the new platform."
faqs:
  - q: "Does Microsoft provide its own Microsoft 365 migration tool?"
    a: "Microsoft provides several tools as part of the service, including the SharePoint Migration Tool, Migration Manager in the SharePoint admin center and the mailbox migration options in the Exchange admin center. Check Microsoft's current documentation for what your subscription includes."
  - q: "What is the difference between the SharePoint Migration Tool and Migration Manager?"
    a: "The SharePoint Migration Tool is a desktop application that moves content from file shares and on-premises SharePoint. Migration Manager is run from the SharePoint admin center, uses agents for file shares and also connects to cloud storage services. Both write to SharePoint, OneDrive and Teams."
  - q: "When is a third-party migration tool worth paying for?"
    a: "When the source is not supported by Microsoft's tools, when the migration needs detailed pre-migration analysis and reporting, when permissions and metadata must be remapped in complex ways, or when Teams content has to move between tenants."
  - q: "Can a migration tool move our workflows and custom applications?"
    a: "Generally not. Tools move content: mail, files, list items and their metadata. Legacy workflows, custom forms, scripts and database applications are logic, and they have to be redesigned and rebuilt for the new platform."
---

Choosing a Microsoft 365 migration tool starts with listing what has to move, because each kind of content travels by a different route. No single Microsoft 365 migration tool covers mail, files, SharePoint sites, Teams and business applications together. This article describes the tools by workload, how to evaluate them, the mistakes that delay migrations, and the part of the work that no tool performs.

## Start with an inventory

Before comparing products, write down the sources.

- **Mail.** Which system holds the mailboxes today, how many there are, and how large the biggest ones are. Include shared mailboxes, archives and distribution lists.
- **Files.** File servers, network drives and cloud storage. Record the total size, the number of files and the depth of the folder trees.
- **SharePoint content.** On-premises farms, their version, the number of site collections and how much has been customized.
- **Applications.** Access databases, workflows, custom forms, intranet pages with scripts, and spreadsheets with macros that the business depends on.
- **Identities.** Where user accounts live and how they will be matched to accounts in Microsoft 365.

The inventory tells you which tools you need and which items no tool will handle.

## The tools by workload

| Workload | Microsoft's option | When to look further |
| --- | --- | --- |
| Mailboxes from Exchange | Migration methods in the Exchange admin center (cutover, staged, hybrid) | Complex coexistence or unusual source versions |
| Mailboxes from other mail systems | IMAP migration, and a dedicated path for Google Workspace | Calendars and contacts from systems IMAP does not cover |
| File shares | SharePoint Migration Tool or Migration Manager | Heavy restructuring or metadata tagging during the move |
| Cloud storage services | Migration Manager | Sources it does not list |
| On-premises SharePoint | SharePoint Migration Tool | Customized sites, complex permission mapping |
| Another Microsoft 365 tenant | Native cross-tenant options for some workloads | Teams content and consolidated reporting |

Microsoft adds and retires options regularly. Treat this table as a starting map and confirm the supported sources and versions in the current documentation.

### Mail

Exchange offers several methods. A cutover migration moves all mailboxes at once and suits small organizations. A staged migration moves them in batches. A hybrid configuration connects the on-premises servers and the cloud for a period, so mailboxes can move gradually while users in both places still see each other's calendars. For other mail systems, IMAP migration copies messages, and it does not carry calendars or contacts, which matters when planning.

### Files and SharePoint content

The SharePoint migration tool from Microsoft, usually abbreviated SPMT, is a desktop application. It reads file shares and on-premises SharePoint sites and writes to SharePoint, OneDrive and Teams, keeping metadata such as modified dates and authors where possible. Migration Manager covers similar ground from the SharePoint admin center. It installs agents on machines near the file shares, scans the sources, reports problems before the move and runs tasks centrally. It also connects to several cloud storage services. A closer look is in [SharePoint migration tool](/blog/sharepoint-migration-tool).

### Third-party tools

Independent vendors sell Microsoft 365 migration tools that overlap with Microsoft's and extend them. They are worth evaluating in specific cases: a source Microsoft does not support, a need for detailed discovery reports, complex remapping of users and permissions, restructuring content during the move, or moving Teams data between tenants. They are licensed in different ways, often by user or by data volume, so the cost comparison depends on your numbers.

## How to evaluate a tool

Ask the same questions of every candidate.

1. **Source support.** Does it read your exact source and version?
2. **Fidelity.** What does it keep: versions, metadata, permissions, sharing links, created and modified dates?
3. **Pre-migration scan.** Does it report long paths, unsupported characters, blocked file types and oversized files before the move starts?
4. **Incremental passes.** Can it copy the bulk first and then copy only changes, so the final cutover is short?
5. **Throughput.** Microsoft 365 throttles migration traffic to protect the service. A tool should handle throttling and resume without losing its place.
6. **Reporting.** Is there an item-level log of what moved, what failed and why?
7. **Identity mapping.** Can source users be mapped to destination users, including people who have left?

A pilot with real data answers these questions better than a feature list. Move one department's content and one difficult mailbox, and read the logs.

## Mistakes that delay migrations

**Copying the folder tree unchanged.** A file server with fifteen levels of folders becomes a library that nobody can navigate and that runs into path length limits. Decide the site and library structure first.

**Skipping cleanup.** Migrating everything, including duplicates and files untouched for a decade, extends the project and fills the new environment with clutter.

**Ignoring permissions.** File server permissions set on individual folders over many years rarely map cleanly. Simplifying to group-based access at the site and library level is part of the project.

**One big cutover without rehearsal.** Without a pilot, problems appear on the weekend of the move.

**No user communication.** People need to know when their content moves, where it will be and what to do with links and synced folders.

**Treating applications as content.** This is the most expensive mistake and has its own section below.

## What no tool moves

Migration tools move content. They do not convert logic. Items that need to be rebuilt include workflows built in retired workflow engines, forms built in older form designers, pages customized with scripts, Access databases and spreadsheets with macros that act as applications, and scheduled jobs that read files from fixed network paths.

Each of these needs a decision: retire it, replace it with a standard feature, or rebuild it. Rebuilding is a software project with requirements and testing, and it should be planned alongside the migration, since users will ask for the application on the first day. The approach to moving the records themselves is in [data migration](/blog/data-migration).

## Tool, service or both

A company with standard mailboxes and file shares, and an IT person with time, can complete the move with Microsoft's tools and documentation. Microsoft 365 migration services from a specialist provider make sense when the environment is large, when downtime must be minimal, when there is hybrid coexistence, or when the internal team has no capacity. For those cases a migration specialist is the right choice, and a software builder is not.

Kadmoon's part in a migration is the applications. We rebuild the workflows, forms and database applications that tools leave behind as business software on [Microsoft 365](/services/microsoft-solutions), in the client's own tenant, with a fixed scope. The [pricing](/pricing) page explains how builds are charged.

## When the platform is enough and when custom code is the better choice

For most rebuilt applications, the platform is enough. A request form with an approval becomes a list, a form and a flow. A tracking database with one or two tables becomes a list or a small Power Apps app.

Custom code is the better choice when the legacy application has many related tables, complex calculations, heavy reporting or high transaction volume. In those cases a web application with its own database, signed in through Microsoft 365, does the job better than stretching the platform. If your migration inventory includes applications that need a new home, [book a 30-minute call](/contact) and we will review the list with you.
