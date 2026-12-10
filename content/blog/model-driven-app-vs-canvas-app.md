---
title: "Model-driven app vs canvas app: how to choose in Power Apps"
description: "Model driven app vs canvas app in Power Apps: how each is built, differences in data, interface, security and licensing, and decision criteria with examples."
category: "Microsoft"
primaryKeyword: "model driven app vs canvas app"
tags: ["model driven app vs canvas app", "canvas app vs model driven app", "model driven app", "model driven power app"]
takeaways:
  - "A canvas app is designed screen by screen over almost any data source, while a model-driven app is generated from a data model stored in Dataverse."
  - "Canvas apps suit focused tasks and mobile use, and model-driven apps suit back-office processes with many related records and role-based security."
  - "The two types can be combined, for example with a custom page built like a canvas app inside a model-driven app."
faqs:
  - q: "Does a model-driven app require Dataverse?"
    a: "Yes. A model-driven app is built on tables, forms and views defined in Dataverse. A canvas app can use Dataverse too, but it can also run on SharePoint lists, SQL databases and many other sources."
  - q: "Which type is faster to build?"
    a: "It depends on the shape of the application. For many related tables with standard create, edit and list screens, a model-driven app is faster because the interface is generated. For a small app with a specific layout, a canvas app is faster."
  - q: "Can a canvas app be converted into a model-driven app?"
    a: "There is no conversion. The two types are built differently, so changing type means rebuilding the interface. If the data is already in Dataverse, the tables and security can be reused."
  - q: "Is licensing different for the two types?"
    a: "Model-driven apps depend on Dataverse, which generally requires premium Power Apps licensing. Canvas apps on standard connectors such as SharePoint are covered by many Microsoft 365 plans. Confirm the current terms in the Microsoft licensing documentation."
---

The choice of model driven app vs canvas app is the first design decision in most Power Apps projects, and it is difficult to reverse because the two types are built in different ways. This comparison of model-driven app vs canvas app explains how each works, where they differ in data, interface, security and licensing, and how to decide for a given process. It also covers the case where using both is the correct answer.

## Two different starting points

A canvas app starts from the screen. The maker opens a blank canvas, places controls, and writes Power Fx formulas that connect those controls to data. The data can come from SharePoint, Dataverse, a SQL database or many other connectors, and one app can combine several sources. Nothing appears on screen unless the maker puts it there. The basics are in [what is a canvas app](/blog/what-is-canvas-app).

A model-driven app starts from the data. The maker defines tables, columns and relationships in Dataverse, then defines forms, views, charts and dashboards for each table. The app is a selection of those components with a navigation menu. The interface is generated in a standard layout: lists of records, forms with tabs and sections, related records shown in subgrids, a command bar. See [model-driven app](/blog/model-driven-app) for a fuller description.

## Comparison

| Aspect | Canvas app | Model-driven app |
| --- | --- | --- |
| Starting point | Screen layout | Data model |
| Data source | Many connectors, several per app | Dataverse |
| Layout control | Full | Limited to forms, views and standard components |
| Responsiveness | Designed by the maker | Automatic |
| Logic | Power Fx formulas in the app | Business rules, business process flows, formulas, plug-ins |
| Security | Permissions of each data source | Dataverse security roles, down to record and column level |
| Typical use | Task apps, mobile, kiosk | Back-office and case management |
| Licensing | Depends on connectors used | Generally premium, because of Dataverse |

## What a canvas app does well

A canvas app is the better tool when the screen matters more than the breadth of the data.

- **Focused tasks.** A site inspection with photos, a goods receipt at a warehouse door, a visitor sign-in on a tablet.
- **Mobile and field use.** Large buttons, one question per screen, use of the camera and location.
- **Data outside Dataverse.** A SharePoint list or an existing SQL database can be used directly.
- **A specific look.** Branding and layout are entirely under the maker's control.

The costs are real. Every list, filter and form has to be built by hand, so an app covering fifteen related tables becomes a large amount of screen work. Formulas spread across controls are hard to review. Queries over large data sources are subject to delegation limits, which means that some filters only examine a first portion of the rows unless they are written carefully.

## What a model-driven app does well

A model-driven Power App is the better tool when the application is mainly about records and their relationships.

- **Many related tables.** Accounts, contacts, cases, tasks, contracts and their links are navigable with no screen design.
- **Role-based security.** Dataverse roles control who can create, read, update and delete each table, with rules by ownership and business unit.
- **Guided processes.** Business process flows show the stages of a process across the top of a form and can require fields at each stage.
- **Consistency.** Every table behaves the same way, which reduces training.
- **Auditing and search.** These are provided by Dataverse.

The costs are the fixed layout and the dependency on Dataverse. If users expect a particular screen design, or the data has to stay in SharePoint, a model-driven app is the wrong choice. The licensing also needs to be budgeted for every user.

## Decision criteria

The model-driven app vs canvas app choice can be settled by working through these points in order.

1. **Location of the data.** If it must remain in SharePoint lists or another system and cannot move to Dataverse, the answer is a canvas app.
2. **Number of related tables.** A handful suggests canvas. A dozen or more with relationships suggests model-driven.
3. **Users and devices.** Field staff on phones lean toward canvas. Office staff processing records all day lean toward model-driven.
4. **Security granularity.** Record-level and column-level rules are native to Dataverse.
5. **Importance of a specific layout.** If a particular design is essential, choose canvas or plan custom pages.
6. **Licensing.** Confirm the current requirements, and what the company is prepared to carry for every user, before the design is fixed.

Two examples illustrate the difference. A facilities team that wants technicians to close work orders on a phone, with a photo and a signature, needs a canvas app. A legal operations team that tracks matters, parties, deadlines and documents, with different access for attorneys and assistants, is better served by a model-driven app.

## Using both together

The canvas app vs model driven app decision is not always exclusive. Three combinations are common.

- **Custom pages.** A page designed with the canvas tools can be added inside a model-driven app, for a screen that needs a special layout.
- **Embedded canvas apps.** A canvas app can be placed on a model-driven form to show or collect data in a tailored way.
- **Two apps over the same Dataverse tables.** Office staff use a model-driven app, and field staff use a small canvas app. The data, security and rules are shared.

When external users are involved, neither type is the usual answer, and [Power Pages vs Power Apps](/blog/power-pages-vs-power-apps) covers that comparison.

## Common mistakes

- Choosing canvas for a large relational application because the first screen was quick to build.
- Choosing model-driven and then spending most of the project fighting the standard layout.
- Deciding the app type before deciding where the data will live.
- Putting business rules only in canvas formulas, so they do not apply when data arrives through a flow or another app.

## When the platform is enough and when custom code is better

For internal applications, one of the two types, or a combination, is usually enough. Custom code becomes the better choice when the application needs an interface that neither type supports well, serves a large number of external users, processes high volumes, or when premium licensing for every user outweighs the benefit of staying on the platform.

Kadmoon builds Power Apps solutions in the client's own tenant as part of its [Microsoft solutions](/services/microsoft-solutions) service, and writes custom code where the platform reaches its limit. The scope and the price are fixed before the build starts, as set out on the [pricing](/pricing) page, and delivery follows the steps in [how we work](/method). Microsoft licensing is separate and depends on your plan.

If you are deciding which app type fits a process, [book a 30-minute call](/contact) and we will go through the criteria with your case.
