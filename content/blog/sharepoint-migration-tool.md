---
title: "SharePoint migration tool: the options and how to choose one"
description: "How to choose a SharePoint migration tool: what Microsoft provides, what third-party tools add, what no tool moves cleanly, and how to plan the cutover."
category: "Microsoft"
primaryKeyword: "sharepoint migration tool"
tags: ["sharepoint migration tool", "migration tools for sharepoint", "sharepoint to sharepoint migration tool", "sharepoint data migration tool"]
takeaways:
  - "The right tool depends on the source: file shares and SharePoint Server are covered by Microsoft's own tools, while moves between tenants or between sites usually need something else."
  - "Every tool copies files and most metadata. Classic workflows, InfoPath forms, custom server code and broken permission models have to be rebuilt, not moved."
  - "An inventory and a pilot on real content reveal the problems that decide the schedule, such as long paths, unmapped users and oversized libraries."
faqs:
  - q: "Does Microsoft provide a SharePoint migration tool?"
    a: "Yes. Microsoft publishes a desktop application called the SharePoint Migration Tool, and a service called Migration Manager in the SharePoint admin center. Both move content into SharePoint, OneDrive and Teams in Microsoft 365. Check the current Microsoft documentation for the sources each one supports."
  - q: "Can the Microsoft tools move content from one SharePoint Online site to another?"
    a: "They are designed mainly to bring content into Microsoft 365 from outside it. Restructuring inside a tenant is usually done with the built-in move and copy features, scripts, or a third-party product. Moves between two tenants have their own Microsoft process with separate prerequisites."
  - q: "Will a migration keep version history and the original dates?"
    a: "Most tools can preserve version history, authors and created and modified dates when the settings are chosen for it and the users exist in the destination. Confirm this in a pilot, because the result depends on the source, the tool settings and user mapping."
  - q: "What happens to old SharePoint workflows and InfoPath forms?"
    a: "They do not carry over as working features in modern SharePoint. Workflows are usually rebuilt in Power Automate and forms in Power Apps or the list form editor. This is redesign work and should be planned separately from the content move."
  - q: "How do I migrate a SharePoint site?"
    a: "Start by inventorying the site: libraries, lists, permissions, workflows and customizations. Choose a tool that supports the source and destination, run a test migration of a sample, correct the errors it reports, then migrate in scheduled batches and verify the content and permissions with the site owners before retiring the old site."
  - q: "How long does Microsoft migration take?"
    a: "It depends on the volume of data, the number and size of files, network speed, and the throttling Microsoft 365 applies to migration traffic. The transfer itself is usually the shorter part. Inventory, cleanup, permission mapping, test runs and user communication take most of the project time, so planning should start with a scan of the source."
  - q: "Is the SharePoint Migration Tool free?"
    a: "Yes. Microsoft provides the SharePoint Migration Tool as a free download for organizations with a Microsoft 365 subscription, and Migration Manager is available in the SharePoint admin center at no additional license cost. The project cost comes from the planning, cleanup, testing and staff time, and from third-party tools where the Microsoft ones do not cover the scenario."
---

A SharePoint migration tool copies files, lists and their metadata from a source system into SharePoint in Microsoft 365, and reports what failed along the way. Choosing a SharePoint migration tool is mostly a matter of knowing your source, your volume and how much of the old structure you want to keep. This article describes the tools Microsoft provides, what third-party products add, what no tool moves cleanly, and how to plan the work.

## What a migration tool has to do

Copying files is the easy part. A tool earns its place through the following:

- **Preserving metadata.** Created and modified dates, authors, column values and version history should arrive with the file.
- **Mapping users and permissions.** Accounts in the source have to be matched to accounts in Microsoft 365. Where a user no longer exists, the tool needs a rule for what to do.
- **Scanning before moving.** A pre-migration scan lists the items that will fail: paths that are too long, characters that are not allowed, blocked file types and files that are checked out.
- **Running incrementally.** The first pass copies everything. Later passes copy only what changed, so users can keep working until the cutover.
- **Reporting.** Every item that failed or was skipped should be in a log that someone reviews.

## The tools Microsoft provides

Microsoft offers two tools for moving content into Microsoft 365. Their names and supported sources have changed over time, so confirm the current scope in the Microsoft documentation before planning around them.

The first is the SharePoint Migration Tool, a desktop application installed on a Windows computer that can reach the source. It is aimed at on-premises SharePoint Server sites and network file shares. It can run a single task or a bulk job defined in a file, and it produces scan and result reports.

The second is Migration Manager, which runs from the SharePoint admin center. For file shares, agents are installed on computers near the source and the jobs are managed centrally, which suits larger volumes. It also connects to several other cloud storage services so their content can be brought into OneDrive and SharePoint.

For many small and mid-sized companies, these are sufficient. A file server with a reasonable folder structure, moving to a handful of document libraries, does not require a paid product.

## Where third-party tools fit

Commercial migration tools for SharePoint exist because the Microsoft tools are designed mainly for inbound moves. Companies look at paid products in these cases:

- **Restructuring inside Microsoft 365.** Splitting one large site into several, merging sites, or promoting a subsite to its own site. A SharePoint to SharePoint migration tool handles this as a routine task.
- **Moves between tenants** after a merger or divestiture, where sites, permissions and users all have to be remapped. Microsoft also has its own cross-tenant process with specific prerequisites, covered in our article on [Microsoft 365 tenant to tenant migration](/blog/microsoft-365-tenant-to-tenant-migration).
- **Detailed transformation rules,** such as turning folder names into metadata columns or changing content types during the copy.
- **Richer inventory and reporting** across a large estate with many site collections.

Scripts are a third option. Administrators with PowerShell skills can automate moves and restructuring, at the cost of writing and testing the scripts themselves.

## Choosing by source

| Source | Usual starting point |
|---|---|
| Network file shares | Microsoft's tools |
| SharePoint Server on premises | Microsoft's tools, with a third-party tool for complex sites |
| Another cloud storage service | Migration Manager where the service is supported |
| SharePoint Online site to site, same tenant | Built-in move and copy, scripts or a third-party tool |
| One Microsoft 365 tenant to another | Microsoft's cross-tenant process or a third-party tool |

Volume matters as well. Microsoft 365 limits how fast content can be loaded, so large migrations are scheduled over days or weeks, often outside working hours. Check the current Microsoft guidance on migration speed before promising a date.

## What no tool migrates cleanly

Some things arrive broken or do not arrive at all, whichever product is used:

- **Classic workflows.** Workflows built in SharePoint Designer or on the older workflow engines do not run in modern SharePoint. They are rebuilt in Power Automate, as described in [SharePoint workflow](/blog/sharepoint-workflow).
- **InfoPath forms.** These are replaced with Power Apps or the modern list form.
- **Custom server code.** Farm solutions, custom web parts and master page changes from on-premises SharePoint have no direct equivalent.
- **Deep folder structures.** Paths that exceed the length SharePoint accepts fail to copy. The fix is to flatten the structure before moving.
- **Permission sprawl.** Years of unique permissions on individual folders can be copied, but the result is as hard to manage as it was before.
- **Links inside documents.** A spreadsheet that references another file by its old path will point to nothing after the move.

A SharePoint data migration tool moves content. It does not redesign the information architecture, and that redesign is where most of the value of a migration comes from.

## A sequence that works

1. **Inventory.** List the sources, their size, owners and last use. Decide what will be archived or deleted and not moved.
2. **Design the destination.** Sites, libraries, metadata columns and permission groups are defined before any copy runs.
3. **Scan.** Run the tool's assessment and fix the reported problems in the source.
4. **Pilot.** Move one department with real content. Have the users open their files and confirm permissions, versions and links.
5. **Migrate in waves.** Run the first full pass, then incremental passes.
6. **Cut over.** Set the source to read-only, run the last incremental pass, and redirect users.
7. **Verify.** Compare counts and review the failure log before the source is retired.

Our article on [SharePoint data migration](/blog/sharepoint-data-migration) covers the planning side in more detail.

## When the tool is enough and when custom work is needed

For documents and simple lists, a standard SharePoint migration tool and a careful plan are enough, and paying for custom development would be wasted. Custom work is justified when the source is a business application and not a file store: a legacy database, an Access application, or a SharePoint Server site with forms and workflows that run a process. In those cases the data has to be transformed, validated and loaded into a new structure, and the process itself has to be rebuilt in Power Apps, Power Automate or custom code.

This is the work we do in our [Microsoft solutions](/services/microsoft-solutions) line. We build the replacement application in the client's own tenant, write the migration scripts for the data the standard tools cannot handle, and verify the result against the source. The scope and the [price](/pricing) are fixed before work starts, and the steps are described in [how we work](/method).

If you are planning a migration that includes more than files, [book a 30-minute call](/contact). We will review the sources with you and say which parts a standard tool covers and which need to be rebuilt.
