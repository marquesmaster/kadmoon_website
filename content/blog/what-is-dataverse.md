---
title: "What is Dataverse? Microsoft's business data platform explained"
description: "What is Dataverse: how Microsoft's data platform stores business records, how tables, relationships and security work, and when to choose it over SharePoint."
category: "Microsoft"
primaryKeyword: "what is dataverse"
tags: ["what is dataverse", "microsoft dataverse", "dataverse tables", "dataverse for teams", "what is microsoft dataverse"]
takeaways:
  - "Dataverse is the managed relational data platform behind the Power Platform and Dynamics 365, with tables, relationships, business logic and security built in."
  - "It handles relational data and record-level security far better than SharePoint lists, and it requires premium licensing and storage capacity that must be planned."
  - "The decision to use Dataverse should be made at the start of a project, because moving an app from lists to Dataverse later means rebuilding much of it."
faqs:
  - q: "What is Microsoft Dataverse in simple terms?"
    a: "It is a cloud database managed by Microsoft and designed for business applications. You define tables and relationships in a browser, and the platform provides security, forms, auditing and an API without you running a database server."
  - q: "Is Dataverse the same as the Harvard Dataverse?"
    a: "No. The Harvard Dataverse is a repository for sharing research data, built on open source software that is also called Dataverse. It has no connection to the Microsoft product beyond the name."
  - q: "Is Dataverse included in Microsoft 365?"
    a: "Full Dataverse is not part of the standard Microsoft 365 usage rights. Apps that use it generally need a Power Apps or Dynamics 365 license. A limited edition, Dataverse for Teams, is available with many plans that include Teams. Confirm against your own plan."
  - q: "When should I use Dataverse and not SharePoint lists?"
    a: "Use Dataverse when the data has many related tables, when different people must see different records, when the volume will be large, or when you want a model-driven app. Use lists for simple registers with moderate volume."
  - q: "Is there a free version of Dataverse?"
    a: "There are two ways to use Dataverse without buying a separate license. Dataverse for Teams is a limited edition available with many Microsoft 365 plans that include Teams. Microsoft also offers a developer plan for Power Apps, intended for learning and testing, not production use. Confirm the current terms in the Microsoft documentation."
  - q: "What is Microsoft Dataverse vs Excel?"
    a: "Excel is a spreadsheet stored as a file, suited to calculations and analysis by one person or a small group. Dataverse is a database with typed columns, relationships between tables, security by role and an API. It is meant to hold the data of business applications that many users change at the same time."
  - q: "What does Dataverse for Teams do?"
    a: "Dataverse for Teams provides a reduced edition of Dataverse inside Microsoft Teams. It lets a team build apps and flows on structured tables without a separate Dataverse license. Each environment is tied to one team, has less capacity and fewer features than the full product, and can be upgraded to full Dataverse later."
---

The practical answer to what is Dataverse is that it is the database service Microsoft provides for business applications built on the Power Platform and Dynamics 365. It stores records in tables, relates them to each other, applies security and business rules, and exposes everything through an API, without the customer managing a server. This article explains the main concepts, the limited edition for Teams, how licensing and capacity work in general terms, and how to choose between Dataverse, SharePoint lists and a custom database.

One note on the name. A search for what is Dataverse also returns the Harvard Dataverse, a research data repository. That is unrelated open source software. This article is about Microsoft Dataverse, which was previously called the Common Data Service.

## What Dataverse stores and how

Dataverse is organized around a few concepts:

- **Tables.** A table holds one kind of record, such as accounts, contacts, work orders or inspections. Dataverse tables come in two groups: standard tables that Microsoft provides, such as account and contact, and custom tables you create.
- **Columns.** Each column has a data type: text, number, currency, date, choice, lookup, file, image and others. Types are enforced, so a currency column cannot receive free text.
- **Relationships.** One-to-many and many-to-many relationships connect tables. A customer has many orders, and an order has many lines. The platform understands these links and uses them in forms, views and security.
- **Environments.** Each Dataverse database lives in an environment. Companies usually keep separate environments for development, testing and production.

Underneath, Microsoft runs the storage on its own infrastructure. The customer works with tables through a browser and never administers the database engine directly.

## What it adds beyond storage

A plain database stores rows. A complete answer to what is Dataverse has to include the layers it adds, which business applications normally have to build themselves.

- **Security.** Access is controlled by security roles. A role can let a user read all records in a table, only records in their business unit, or only records they own. Column-level security can hide specific fields, such as a salary, from most users.
- **Business logic.** Business rules validate data and set values without code. Calculated and rollup columns compute totals. For harder cases, developers write plug-ins that run on the server when records change.
- **Auditing.** The platform can record who changed which field and when.
- **Model-driven apps.** Because Dataverse knows the structure of the data, Power Apps can generate an application with forms, views and navigation from it. This is covered in [model-driven app](/blog/model-driven-app).
- **Integration.** Data is available through a web API and through the Dataverse connector in Power Automate, and virtual tables can show data that lives in another system.

The fact that logic and security live in the data layer is the main architectural point. A rule defined on a table applies whether the record is changed from an app, a flow or an import.

## Dataverse for Teams

Dataverse for Teams is a reduced edition that comes with many Microsoft 365 plans that include Teams. Each environment is tied to one team, and apps built there are used inside Teams by the members of that team.

It is useful for small team applications that need better data structure than a list. It has less capacity and fewer features than the full product, its security model is simpler, and access from outside Teams is restricted. An environment can be upgraded to full Dataverse later, which then requires the corresponding licenses. Our article on [Dataverse for Teams](/blog/dataverse-for-teams) goes through the differences.

## Licensing and capacity in general terms

Two cost elements need attention before a project commits to Dataverse.

The first is user licensing. Apps that use full Dataverse are premium apps, so each user generally needs a Power Apps license or a Dynamics 365 license, in addition to Microsoft 365. Microsoft offers different license models, by user and by app.

The second is storage. A tenant receives an amount of Dataverse capacity based on its licenses, divided into database, file and log storage. Additional capacity is purchased separately. Applications that store many attachments or keep long audit histories consume capacity faster than expected.

We do not state Microsoft's prices or capacity figures because they change. Check the current Microsoft documentation and your agreement, and estimate users and data volume before the build starts.

## Dataverse, SharePoint lists or a custom database

| Criterion | SharePoint lists | Dataverse | Custom database |
| --- | --- | --- | --- |
| Relational data | Limited, through lookup columns | Native | Native |
| Record-level security | Possible but hard to maintain | Built in through roles | Built in code |
| Licensing | Usually within Microsoft 365 | Premium, by user or app | No per-user platform license |
| Large volumes | Delegation and view limits | Designed for it, capacity is paid | Depends on design |
| External users | Awkward | Through Power Pages | Full control |
| Who maintains it | Power users | Power Platform makers and developers | Software developers |

Lists are the right start for simple registers. Dataverse is the right choice when the application is relational and internal and the company accepts premium licensing. A custom database is the right choice when the user count makes per-user licensing expensive, when external users are the main audience, or when the logic exceeds what the platform expresses well.

## Common mistakes

- Starting on lists because they are included, then discovering halfway that the app needs five related tables and row-level security.
- Creating custom tables for customers and contacts when the standard tables already exist and other apps expect them.
- Building everything in the default environment, where every licensed user in the tenant can create things, and then having no path to a controlled production setup.
- Ignoring solutions. Tables, apps and flows should be packaged in solutions so they can move between environments in a controlled way.
- Leaving capacity unmonitored until the tenant reaches its limit.

## When the platform is enough and when custom code is better

Dataverse with a model-driven or canvas app is enough for internal applications where the users are employees, the data is relational, and the screens are mostly forms, lists and simple dashboards. Case tracking, asset registers, inspections and approval-heavy processes fit this well. If a packaged Dynamics 365 application already covers the process, buying it is usually better than rebuilding it.

Custom code is the better choice when hundreds or thousands of occasional users would each need a license, when the application faces customers, when processing is heavy or highly specific, or when the company wants full ownership of the code and data model with no dependence on a licensing model. The reasoning is the same as in any [build vs buy software](/blog/build-vs-buy-software) decision.

Kadmoon builds [business software on Microsoft 365](/services/microsoft-solutions) in the client's own tenant, and custom applications with their own database when that is the better fit. Scope and [price are fixed](/pricing) before work starts, from $15,000 to $100,000, with delivery in up to two months. The client owns the code, and Microsoft licensing is separate and depends on the client's plan. To work out which data layer suits your application, [book a 30-minute call](/contact).
