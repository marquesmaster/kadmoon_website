---
title: "Dataverse for Teams: what it includes and when to upgrade"
description: "What Dataverse for Teams is, how it differs from Microsoft Dataverse, what you can build with it inside Microsoft Teams, its limits and the upgrade path."
category: "Microsoft"
primaryKeyword: "dataverse for teams"
tags: ["dataverse for teams", "microsoft dataverse", "dataverse", "microsoft teams app"]
takeaways:
  - "Dataverse for Teams is a relational data store tied to a single team, used by apps and flows that run inside Microsoft Teams."
  - "It suits small team apps with related tables. It does not suit apps used outside Teams, large data volumes or integrations with other systems."
  - "An environment can be upgraded to full Dataverse, but the upgrade cannot be reversed and changes the licensing users need."
faqs:
  - q: "What is the difference between Dataverse for Teams and Dataverse?"
    a: "The Teams version is a reduced edition that is created for one team and used by apps inside Teams. Full Microsoft Dataverse is a standalone data platform with more capacity, finer security, more table features and access from outside Teams, and it requires Power Apps or Dynamics 365 licensing."
  - q: "Do users need an extra license?"
    a: "It is included with many Microsoft 365 plans that include Teams, for apps used inside Teams. The list of eligible plans changes, so check the current Microsoft licensing documentation."
  - q: "Can an app built this way be used outside Microsoft Teams?"
    a: "No. Apps are opened as a tab or a personal app inside Teams, on the desktop, web and mobile clients. Running the app on its own, outside Teams, requires upgrading the environment to full Dataverse."
  - q: "Is it better than a SharePoint list for a Teams app?"
    a: "It is better when the data has several related tables, needs relationships enforced, or needs images and files stored with records. A SharePoint list is simpler and is enough for a single flat table that people also want to open and edit directly."
---

Dataverse for Teams is a data platform built into Microsoft Teams that lets a team store structured data and build apps, flows and chatbots on it without leaving Teams. It is a reduced edition of Microsoft Dataverse, and the differences between the two decide whether it is the right place for a given app. This article explains what it includes, how to start, its limits and when to upgrade.

## What it is

Microsoft Dataverse is the relational data store behind the Power Platform and Dynamics 365. It holds data in tables with typed columns, relationships between tables, security and business logic. Our article [what is Dataverse](/blog/what-is-dataverse) covers the full product.

The Teams edition gives a team a private environment with the main features of that store:

- tables with columns of many types, including choice, lookup, currency, image and file
- relationships between tables
- a visual table editor inside Teams
- apps built with Power Apps, flows built with Power Automate and bots, all stored in the same environment

Each environment belongs to exactly one team. Access follows the roles of the team: owners, members and guests receive different rights to the data.

## How it is created

There is no separate setup step in an admin portal. The environment is created the first time someone builds an app in a team.

1. In Teams, add the Power Apps app from the app store.
2. Open it and choose to create an app, then select the team that will own it.
3. Teams creates the environment for that team. This takes a short while the first time.
4. Power Apps Studio opens inside Teams. From there you create a table, define its columns and enter a few rows.
5. Add the table to the app as a data source, build the screens and save.
6. Publish the app and pin it as a tab in a channel of the team.

Microsoft also provides sample apps that install into a team and create their own tables, which is a quick way to see what a finished solution looks like. The names of menus and buttons change between Teams releases, so follow the current Microsoft instructions if what you see differs.

## What you can build with it

The fit is a small app for one team with data that has some structure. Examples:

- an equipment register with items, assignments and maintenance records
- an issue log for a project, with issues linked to areas and owners
- an onboarding tracker with employees, tasks and task templates
- an inspection app used on a phone through the Teams mobile client

Each of these is a Microsoft Teams app in the practical sense: the people who use it are members of the team, and they open it where they already work.

## Limits

The limits are what separate this edition from the full product.

- **Use inside Teams only.** Apps run in the Teams desktop, web and mobile clients. They cannot be opened as standalone apps.
- **One team per environment.** Data is not shared across teams. An app meant for the whole company does not fit, unless the whole company is in one team.
- **Capacity.** Each environment has a storage cap and a tenant has a cap on the number of these environments. Check the current Microsoft documentation for the values.
- **Security model.** Access is tied to team roles. The detailed security of full Dataverse, with custom roles, business units and field-level security, is not available.
- **Canvas apps only.** Model-driven apps are a feature of full Dataverse.
- **Reduced table features.** Some advanced column types, table types and server-side logic are not offered.
- **Limited integration.** Using the data from outside systems through the API, and using premium connectors, belongs to the full product.
- **Lifecycle.** An environment is tied to its team. If the team is deleted, the environment goes with it. Environments that are not used for a long period can be disabled and later removed, after notices to the owners.

## Compared with a SharePoint list

Many Teams apps store their data in a SharePoint list instead, and that is often the better choice.

| Question | SharePoint list | Dataverse for Teams |
|---|---|---|
| Data shape | One table, or a few with simple lookups | Several related tables |
| Direct editing by users | Yes, in the list itself | Through the app or the table editor |
| Use outside Teams | Yes | No |
| Files and images in records | Attachments | File and image columns |
| Relationships enforced | Limited | Yes |

If people also need to open the data in a browser, export it or share it with another department, a list is more flexible. The differences between list types are covered in [Microsoft Lists vs SharePoint lists](/blog/microsoft-lists-vs-sharepoint-lists).

## Upgrading to full Dataverse

An environment can be upgraded to full Dataverse by a tenant administrator in the Power Platform admin center. The upgrade keeps the tables and apps and removes the restrictions listed above. Two consequences have to be understood before doing it:

- The upgrade cannot be undone.
- After the upgrade, the apps need Power Apps licensing for their users, and the environment consumes Dataverse capacity from the tenant. The Microsoft 365 licenses that covered the Teams edition no longer cover it.

For that reason, decide early whether an app is likely to outgrow Teams. If it will be used across the company, integrate with other systems or hold a large volume of records, starting in full Dataverse or in another store avoids a forced move later.

## Common mistakes

- Building a company-wide app in one team's environment, then discovering that only team members can use it.
- Creating many small environments without tracking them, until the tenant reaches its limit.
- Letting a team be deleted without checking whether an app and its data live in it.
- Treating it as a free version of full Dataverse and designing for features it does not have.

## When the platform is enough and when custom code is better

Dataverse for Teams is enough for a team-sized app with related data, used inside Teams, where the alternative would be a spreadsheet. On eligible Microsoft 365 plans it needs no additional license for use inside Teams.

A larger system needs a different foundation: full Dataverse where the Microsoft platform fits, or a custom application with its own database where the requirements go past it, such as customer-facing access, heavy integrations, complex calculations or high volume. A custom application can still appear as a tab in Teams and sign users in with their Microsoft 365 accounts.

We build on both sides of that line in our [Microsoft solutions](/services/microsoft-solutions) work, in the client's own tenant, with a fixed scope. The commercial model is explained on the [pricing](/pricing) page. If you are deciding where a new app should store its data, [book a 30-minute call](/contact) and we will go through the options with you.
