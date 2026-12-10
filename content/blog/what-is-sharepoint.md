---
title: "What is SharePoint? A plain explanation for business teams"
description: "What is SharePoint, explained in plain terms: sites, document libraries, lists and pages, how it relates to Teams and OneDrive, and where its limits are."
category: "Microsoft"
primaryKeyword: "what is sharepoint"
tags: ["what is sharepoint", "microsoft sharepoint", "sharepoint software", "sharepoint"]
takeaways:
  - "SharePoint is a web platform made of sites, and each site holds document libraries, lists and pages with their own permissions."
  - "Files shared in a Teams channel are stored in a SharePoint site, and OneDrive uses the same storage technology for personal files."
  - "SharePoint handles documents, simple records and intranet pages well, and it reaches its limit with heavy relational data and complex transactions."
faqs:
  - q: "Is SharePoint included in Microsoft 365?"
    a: "SharePoint is part of most Microsoft 365 business and enterprise plans. The features and storage available depend on the plan, so confirm the details in the current Microsoft documentation for your subscription."
  - q: "What is the difference between SharePoint and OneDrive?"
    a: "OneDrive is the personal file space of one user. SharePoint is shared space that belongs to a team, a department or the company. Both use the same underlying storage, but ownership and permissions work differently."
  - q: "Is SharePoint a database?"
    a: "Not in the usual sense. SharePoint lists store rows and columns and can relate to each other through lookup columns, which is enough for many tracking needs. They are not a replacement for a relational database when the data model is large or the rules are complex."
  - q: "Do you need a developer to use SharePoint?"
    a: "No. Creating sites, libraries, lists and pages is done in the browser by site owners. A developer or consultant becomes useful when the company wants a planned structure, custom forms, automation or integration with other systems."
  - q: "Does Microsoft have SharePoint?"
    a: "Yes. SharePoint is a Microsoft product. The cloud version is part of Microsoft 365 and is the one most companies use today, and Microsoft also publishes a server edition that a company installs and runs on its own infrastructure. Both are built around sites, document libraries, lists and pages."
  - q: "What is the SharePoint app?"
    a: "SharePoint is used mainly in a web browser, where it appears as one of the apps in the Microsoft 365 app launcher. Microsoft also publishes a SharePoint mobile app for phones, which gives access to sites, news and files. In both cases the content is the same, because it is stored in the company's SharePoint sites."
  - q: "Is SharePoint the same as Excel?"
    a: "No. Excel is a spreadsheet program that produces workbook files. SharePoint is a platform that stores files, including Excel workbooks, and also holds lists and pages. A SharePoint list looks similar to a spreadsheet because it has rows and columns, but each column has a defined type and the data is stored in the site, not in a file."
---

People who ask what is SharePoint usually already have it, because it is included in most Microsoft 365 business plans and runs behind Teams whether or not anyone opens it directly. In short, Microsoft SharePoint is a web platform where a company stores documents, tracks structured information and publishes internal pages, with permissions controlling who sees each part. This article explains the building blocks, how SharePoint relates to Teams and OneDrive, what it is commonly used for, and where it stops being the right tool.

## The building blocks

Everything in SharePoint lives inside a site. A site is a container with its own address, its own members and its own content. A company typically has many sites: one per department, per project, per client or per topic.

Inside a site there are four kinds of content.

- **Document libraries.** A library stores files. It adds version history, co-authoring in Office files, columns of metadata (for example document type, client or status) and views that filter and group by those columns.
- **Lists.** A list stores rows of data with typed columns: text, number, date, choice, person, lookup to another list. Lists are used for issue logs, asset registers, requests and similar records. The Microsoft Lists app is another way to reach the same lists.
- **Pages.** A page is a web page assembled from web parts: text, images, news, embedded libraries and lists, links, calendars. Pages are how an intranet home or a department landing page is built.
- **Permissions.** Each site has owners, members and visitors. Permissions can also be set on a single library, folder or item, although doing that often makes the site hard to administer.

There are two common site types. A team site is for collaboration among a group of people and is usually connected to a Microsoft 365 group. A communication site is for publishing to a wider audience that mostly reads. Sites can be associated with a hub so that they share navigation and search.

## How SharePoint relates to Teams and OneDrive

The three products overlap because they share storage.

When a team is created in Microsoft Teams, a SharePoint site is created with it. The Files tab of a channel is a folder in that site's document library. Opening the same files from Teams or from the site shows the same content.

OneDrive is the personal file area of a single user and is built on the same storage technology. A file in OneDrive belongs to a person. A file in SharePoint belongs to a site, so it stays available when the person who uploaded it leaves the company. The practical rule is to keep working drafts in OneDrive and anything the team depends on in a site. The comparison is covered in more detail in [SharePoint vs OneDrive](/blog/sharepoint-vs-onedrive).

## What is SharePoint used for

The most common uses fall into a few groups.

- **Document management.** Controlled storage for contracts, policies, procedures and project files, with versions, metadata and retention settings.
- **Intranet.** A home site with news, links, department pages and a directory of resources. See [SharePoint intranet](/blog/sharepoint-intranet) for how these are planned.
- **Tracking with lists.** Requests, issues, inventories, onboarding checklists and other records that outgrew a spreadsheet. The article on [SharePoint lists](/blog/sharepoint-lists) covers column types and views.
- **Business applications.** A list or library becomes the data source for a Power Apps form and Power Automate flows, which adds custom screens, approvals and notifications.

## SharePoint Online and SharePoint Server

Anyone researching what is SharePoint will meet two forms of the product. SharePoint Online is the cloud service inside Microsoft 365, maintained and updated by Microsoft. SharePoint Server is installed and operated by the company on its own servers. Most small and mid-sized companies use the online service. Features differ between the two, and guidance written for one does not always apply to the other, which is worth checking when following instructions found online.

Microsoft also changes names and screens in the online service regularly. A menu described in an article from two years ago may have moved. The concepts (site, library, list, page, permission) have stayed stable.

## Where SharePoint works well and where it does not

| Need | Fit |
| --- | --- |
| Shared documents with versions and metadata | Strong |
| Intranet pages and news | Strong |
| Simple records with a few related lists | Good |
| Approvals and notifications through Power Automate | Good |
| Large relational data with many joins | Weak |
| High-volume transactions, such as order processing | Weak |
| Public websites and customer-facing applications | Not the intended use |

Lists are not a relational database. They support lookups between lists, but queries across many lists, complex validation and reporting over large volumes become difficult. Views over very large lists are subject to thresholds, so check the current Microsoft documentation before designing a list expected to grow without bound.

## Common mistakes

- **Recreating the file server.** Copying a deep folder tree into one library loses most of the benefit. Metadata columns and views usually replace several levels of folders.
- **One site for everything.** A single site with dozens of libraries and item-level permissions becomes impossible to audit. Several sites with clear ownership are easier to manage.
- **No owner.** Sites created without a named owner accumulate stale content and broken permissions.
- **Unplanned sharing.** External sharing settings are decided at the tenant and site level. They should be set deliberately, with the company's security and compliance advisers where regulated data is involved.

For practical first steps, see [how to use SharePoint](/blog/how-to-use-sharepoint).

## When the platform is enough and when custom code is better

For documents, intranet pages and tracking lists, SharePoint as configured in the browser is enough, and adding custom development would only add maintenance. When a process needs custom forms and approvals, Power Apps and Power Automate on top of SharePoint usually cover it.

Custom code becomes the better choice when the data model is relational and large, when the rules are too complex for formulas and flows, when external customers need access, or when performance matters at volume. In those cases a system with its own database, connected to Microsoft 365 for sign-in and documents, is a sounder design than forcing lists to behave like tables.

Kadmoon builds both kinds. Our [Microsoft solutions](/services/microsoft-solutions) work is done inside the client's own tenant, with custom code where the platform reaches its limit. Scope and price are fixed before work starts, in a range from $15,000 to $100,000 described on the [pricing](/pricing) page, with delivery in up to two months. Microsoft licensing is separate and depends on your plan. The steps are described in [how we work](/method).

If you are deciding what to build on SharePoint and what to build outside it, [book a 30-minute call](/contact) and we will go through your case.
