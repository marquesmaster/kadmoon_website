---
title: "SharePoint development: current methods, tools and when to use them"
description: "SharePoint development today: configuration, list formatting, the SharePoint Framework, Microsoft Graph and Power Platform, legacy models and when to use code."
category: "Microsoft"
primaryKeyword: "sharepoint development"
tags: ["sharepoint development", "sharepoint", "microsoft sharepoint", "sharepoint software"]
takeaways:
  - "Modern SharePoint development is a ladder of options, from configuration and JSON formatting to SharePoint Framework components and external applications that use Microsoft Graph."
  - "Server-side code, add-ins and legacy workflow engines are not the way to build for SharePoint Online, and existing customizations on those models need a replacement plan."
  - "The lowest rung that meets the requirement is usually the right one, because every custom component must be maintained as Microsoft updates the platform."
faqs:
  - q: "What is SharePoint development?"
    a: "It is the work of extending SharePoint beyond its standard features. It ranges from configuring lists and pages, through formatting and automation, to writing custom components with the SharePoint Framework and building applications that read and write SharePoint data through APIs."
  - q: "What programming language is used for SharePoint development?"
    a: "For SharePoint Online, custom components are written in TypeScript or JavaScript with the SharePoint Framework, commonly with React. Scripts for administration often use PowerShell. Server-side C# code applies to on-premises SharePoint Server, not to SharePoint Online."
  - q: "What is the SharePoint Framework?"
    a: "It is Microsoft's supported model for client-side customization. Developers build web parts, extensions and cards that run in the browser inside SharePoint pages, and administrators deploy them through the app catalog."
  - q: "Do I need a developer to customize SharePoint?"
    a: "Not for most needs. Site owners can configure lists, views, pages and permissions, and power users can add formatting, Power Apps forms and flows. A developer is needed for custom components, integrations through APIs and structured deployment."
---

SharePoint development is the work of making SharePoint do something its standard features do not. The meaning has changed considerably since the product moved to the cloud, and much of what older articles describe as SharePoint development no longer applies to SharePoint Online. This article lays out the current methods in order of complexity, the legacy models to move away from, the tools and skills involved, and how to decide whether a requirement needs code at all.

## The ladder of options

A useful way to think about extending Microsoft SharePoint is as a ladder. Each rung adds capability and maintenance cost.

| Rung | Method | Who does it |
| --- | --- | --- |
| 1 | Configuration: lists, columns, views, pages, permissions | Site owner |
| 2 | Column, view and form formatting with JSON | Power user |
| 3 | Power Apps forms and Power Automate flows | Maker |
| 4 | Site templates and provisioning scripts | Administrator or developer |
| 5 | SharePoint Framework components | Developer |
| 6 | External applications using Microsoft Graph or the SharePoint REST API | Developer |

Good practice is to stop at the lowest rung that meets the requirement.

## Configuration, formatting and the Power Platform

A large part of what users ask for is solved on the first two rungs. A status column shown as a colored label, a view laid out as cards, a progress bar or a button that starts a flow can all be done with formatting. Formatting is a JSON definition applied to a column or view. It changes how data is displayed and does not change the data.

Formatting is safe to use because it cannot break the page or access anything the user could not already see. Its limit is that it only displays. It cannot validate input, call a service or hold logic beyond simple expressions.

The third rung covers forms and processes. A list form can be replaced with a Power Apps form that shows fields conditionally and validates input. A flow can start when an item changes and run an approval or update other lists. Calculated columns and lookups handle simple derived values.

This is low-code work, and it has its own engineering concerns, such as delegation in apps and error handling in flows. The process side is covered in [SharePoint workflow](/blog/sharepoint-workflow).

## Provisioning

When a company needs many sites with the same structure, such as a site per project or per client, creating them by hand produces inconsistencies. Site templates built from site scripts, and community-maintained provisioning tools driven from PowerShell, create sites with the same lists, columns, content types, navigation and permissions every time. A flow or a small application can run the provisioning when a new project is registered.

## The SharePoint Framework

The SharePoint Framework, or SPFx, is the supported way to run custom code inside SharePoint pages. Components are written in TypeScript, often with React, and run in the browser under the signed-in user's permissions. The component types are:

- **Web parts**, which authors place on pages and configure through a property pane.
- **Application customizers**, which add elements such as a header, footer or banner across a site.
- **Field customizers and command sets**, which change how a column is rendered or add commands to a list toolbar.
- **Form customizers**, which replace a list form with a coded one.
- **Adaptive card extensions**, which add cards to a Viva Connections dashboard.

A developer builds a package and an administrator uploads it to the tenant's app catalog. If the component calls Microsoft Graph or another protected API, an administrator must approve those permissions. Because the code runs in the browser, secrets cannot be stored in it, and any logic that must be trusted belongs in a server-side service the component calls.

The framework's tooling has changed more than once. Confirm the currently supported toolchain and runtime versions in Microsoft's documentation before starting or upgrading a project.

## Applications outside SharePoint

The sixth rung is software that lives elsewhere and uses SharePoint as a service. A custom web application can store its documents in a library, read list data, or create sites through Microsoft Graph and the SharePoint REST API. Background services can react to changes through webhooks.

This design is common when the application has needs SharePoint does not serve well, such as a relational database or external users, and the company still wants documents to stay in SharePoint with its permissions, versioning and retention.

## Legacy models to move away from

Companies with a long SharePoint history often carry customizations built on older models:

- **Farm solutions and server-side code.** These run only on SharePoint Server on premises and have no equivalent in SharePoint Online.
- **Sandboxed code solutions.** No longer supported in SharePoint Online.
- **Add-ins.** Microsoft has announced the retirement of the add-in model in SharePoint Online. Check the current documentation for the timeline.
- **Legacy workflows.** The workflow engines associated with SharePoint Designer have been retired or are being retired in SharePoint Online, with Power Automate as the replacement.
- **Script injected into classic pages.** It does not carry over to modern pages.

An inventory of these is the first task in any migration. Each item is replaced by a standard feature, a flow, an SPFx component, or removed because nobody uses it. Migration planning is discussed in [SharePoint data migration](/blog/sharepoint-data-migration).

## Skills, tools and good practice

A SharePoint developer working on current projects needs TypeScript and React, an understanding of the SharePoint data model (sites, lists, content types, permissions), Microsoft Graph, authentication with Microsoft Entra ID, PowerShell for administration, and enough Power Platform knowledge to know when it is the better tool.

Practices that keep customizations maintainable:

- Keep source code in a repository the company controls.
- Use a separate tenant or site for development and testing.
- Request the minimum API permissions a component needs.
- Document what each package does and where it is used.
- Review customizations when Microsoft announces changes to the platform.

Companies that outsource this work can find evaluation criteria in [SharePoint development services](/blog/sharepoint-development-services).

## When the platform is enough and when custom code is better

For most SharePoint software requirements, the first three rungs are enough: a well-designed list, formatted views, a Power Apps form and a flow. Choosing these keeps the solution maintainable by people already in the company.

Code inside SharePoint is the better choice when users need an interaction on a page that standard web parts cannot give, when many sites must be created consistently, or when data from other systems must appear in the intranet. Code outside SharePoint is the better choice when the application is transactional, relational or used by people outside the company. In that case SharePoint becomes the document and collaboration layer of a larger system.

Kadmoon builds [business software on Microsoft 365](/services/microsoft-solutions) in the client's own tenant, using each rung where it fits and custom code where the platform reaches its limit. Scope and [price are fixed](/pricing) before work starts, from $15,000 to $100,000, with delivery in up to two months. The client owns the code, and Microsoft licensing is separate. To review a requirement and find the right rung for it, [book a 30-minute call](/contact).
