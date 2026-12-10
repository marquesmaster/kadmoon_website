---
title: "SharePoint apps: what the term means and how to build on it"
description: "SharePoint apps explained: lists and libraries, store apps, SPFx solutions and Power Apps. How each is installed and governed, and how to choose between them."
category: "Microsoft"
primaryKeyword: "sharepoint apps"
tags: ["sharepoint apps", "sharepoint", "microsoft sharepoint", "sharepoint software"]
takeaways:
  - "In SharePoint, the word app covers four different things: lists and libraries, apps from the store, SharePoint Framework solutions, and Power Apps connected to SharePoint data."
  - "The older add-in model is being retired in SharePoint Online, so any new development should use the SharePoint Framework or the Power Platform."
  - "The app catalog and its approval process decide what can run in a tenant, and they deserve an owner before the first third-party app is installed."
faqs:
  - q: "What is an app in SharePoint?"
    a: "The term has several meanings. Lists and document libraries are presented as apps when you add them to a site. Packaged extensions from the SharePoint Store or from your own developers are also apps. Many people also use the term for Power Apps that read and write SharePoint lists."
  - q: "How do I add an app to a SharePoint site?"
    a: "A site owner opens the site contents page and chooses to add an app, then selects a list, a library or an app that the organization has made available. Apps from the store usually require approval from a SharePoint administrator before they can be installed."
  - q: "Are SharePoint add-ins still supported?"
    a: "Microsoft has announced the retirement of the add-in model in SharePoint Online. Check the current Microsoft documentation for the dates that apply to your tenant, and plan to replace any add-in you depend on with a SharePoint Framework solution or a Power Platform app."
  - q: "Can I build a business application on SharePoint?"
    a: "Yes, within limits. Lists, forms, Power Apps and Power Automate cover many internal processes. Applications with complex relational data, large volumes or external users often need a database and custom code alongside SharePoint."
  - q: "Can I use SharePoint if I don't have Microsoft 365?"
    a: "SharePoint in the cloud is delivered as part of Microsoft 365 subscriptions, so it requires a plan that includes it. The alternative is SharePoint Server, a separately licensed product that an organization installs and runs on its own servers. Confirm with Microsoft or a licensing reseller which option applies to your case."
  - q: "Is it better to use SharePoint or OneDrive?"
    a: "They serve different purposes. OneDrive is individual storage for a person's own working files. SharePoint is shared storage for a team or department, with libraries, lists, pages and permissions owned by the organization. Files that a team depends on belong in SharePoint, so access does not depend on one person's account."
---

SharePoint apps is a term that confuses people because Microsoft has used it for several different things over the years. Depending on who is speaking, SharePoint apps can mean the lists and libraries on a site, extensions installed from a store, custom components written by developers, or Power Apps that use SharePoint as their data source. This article separates the four meanings, explains how each is installed and governed, and gives criteria for choosing one when you need a business application inside Microsoft SharePoint.

## Meaning one: lists and libraries

When a site owner adds something to a site, the interface offers to add an app. The choices include a custom list, a document library, a calendar, a task list and similar building blocks. In this sense an app is a container for data with views, columns, permissions and version history.

This meaning matters because a large share of what companies call SharePoint software is exactly this: a list with the right columns, a few views and a form. A list that tracks contract renewals, equipment or onboarding steps is an application in practical terms, even though nobody wrote code. The mechanics are covered in [SharePoint lists](/blog/sharepoint-lists).

## Meaning two: apps from the store

The SharePoint Store is a marketplace of packaged extensions from Microsoft and third-party vendors. They add things the platform does not include, such as specialized web parts, organization charts, form tools or connectors to other products.

Installing one is a governed action. In most tenants a site owner requests the app and a SharePoint administrator approves it and adds it to the organization's catalog. Before approving, the administrator should read which permissions the app requests, where it sends data and who supports it.

Many older store apps were built on the SharePoint add-in model. Microsoft has announced the retirement of add-ins in SharePoint Online. If your intranet depends on an add-in, confirm with the vendor that a replacement on the current model exists, and check Microsoft's documentation for the schedule.

## Meaning three: SharePoint Framework solutions

The SharePoint Framework, usually shortened to SPFx, is the current model for extending SharePoint with code. A developer writes a component in TypeScript, packages it, and an administrator deploys the package to the app catalog. The main component types are:

- **Web parts.** Blocks that page authors place on a page and configure, such as a filtered directory, a dashboard of open requests or a custom search result.
- **Extensions.** Components that change the page around the content: a header or footer on every page, custom rendering for a list column, or an extra command in a list toolbar.
- **Adaptive card extensions.** Small cards for the Viva Connections dashboard that show a number or a quick action.

SPFx components run in the user's browser with the user's permissions. They can read SharePoint data and call Microsoft Graph or other APIs that an administrator has approved. More detail on the development side is in [SharePoint development](/blog/sharepoint-development).

## Meaning four: Power Apps on SharePoint data

The fourth meaning is an application built in Power Apps that stores its data in SharePoint lists. There are two forms. One is a customized list form, where the default new and edit form of a list is replaced by a Power Apps form with conditional fields and validation. The other is a standalone canvas app with its own screens that reads and writes one or more lists, and that can be opened in a browser, on a phone or as a tab in Teams.

This is the most common route for departmental applications because the SharePoint connector is a standard connector, so the app is usually covered by the usage rights in the Microsoft 365 plan. The trade-off is that SharePoint lists are not a relational database. Queries on large lists run into delegation limits, where the app only processes the first set of rows unless the filter can be handed to SharePoint.

## The app catalog and governance

Every tenant can have an app catalog, a special site where administrators upload packages and decide where they are available. A package can be deployed to all sites or made available for site owners to add individually. Site collections can also have their own catalog for components used in one place.

Governance questions to settle early:

- Who approves requests for store apps, and by what criteria.
- Who reviews the API permissions a custom component requests.
- How custom packages are versioned and who can deploy a new version.
- What happens to an app when the employee or vendor who built it is gone.

Without answers, tenants accumulate components that nobody can update or remove with confidence.

## Choosing between the four

| Need | Usual choice |
| --- | --- |
| Track records with columns, views and simple permissions | A list or library |
| A standard capability many companies need | A store app, after review |
| A custom display or interaction inside SharePoint pages | An SPFx component |
| A form or small application for a department | Power Apps on lists |

Most SharePoint apps that last are the simple ones, so start with the simplest option that meets the requirement. A list with good columns and views is easier to maintain than a custom app. Move to Power Apps when the form needs logic the list form cannot express. Move to SPFx when the experience has to live inside SharePoint pages and behave in ways the standard web parts do not. A broader introduction to the platform is in [what is SharePoint](/blog/what-is-sharepoint).

## Common mistakes

- Treating a list as a database and creating many lookup relationships between large lists, which leads to slow views and threshold errors.
- Installing a store app without checking how it is licensed or whether it still uses the add-in model.
- Building a Power App on lists for a process that already has tens of thousands of rows and will keep growing.
- Deploying a custom web part to every site when it is used on one page.
- Leaving a business-critical app owned by a single person's account.

## When the platform is enough and when custom code is better

The platform is enough for internal processes with a moderate amount of data, users who all have Microsoft 365 accounts, and rules that fit in forms, views and flows. Most request tracking, document control and departmental registers fall in this group, and a packaged store app is the right choice when it already does the job.

Custom code is the better choice when the data is relational and large, when customers or suppliers need to sign in, when the interface has to do things web parts and canvas apps do poorly, or when the application must integrate with systems outside Microsoft 365 under strict rules. A common design keeps documents and collaboration in SharePoint and moves the transactional core to a custom application with its own database.

Kadmoon builds [business software on Microsoft 365](/services/microsoft-solutions) in the client's tenant, using lists, Power Apps, Power Automate and SPFx where they fit, and custom code where the platform reaches its limit. The scope and [price are fixed](/pricing) before work starts, between $15,000 and $100,000, with delivery in up to two months and the client owning the code. Microsoft licensing is separate. To decide which kind of app your process needs, [book a 30-minute call](/contact).
