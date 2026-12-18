---
title: "Model driven app in Power Apps: what it is and how it is built"
description: "What a model driven app is in Power Apps, the parts it is made of, how one is built on Dataverse, where it fits well, and the limits to know before choosing it."
category: "Microsoft"
primaryKeyword: "model driven app"
tags: ["model driven app", "model driven power apps", "model driven app vs canvas app", "dataverse"]
takeaways:
  - "In this app type the data model comes first. The interface is generated from tables, forms and views, so the builder controls structure and not pixel layout."
  - "It fits record-heavy business processes with many related tables, role-based security and staged workflows, such as case handling or account management."
  - "It requires Dataverse and the licensing that goes with it, and it gives limited control over the user interface compared with a canvas app or custom code."
faqs:
  - q: "What is a model-driven app in Power Apps?"
    a: "It is an app built on Microsoft Dataverse in which the screens are generated from the data model. The builder defines tables, relationships, forms, views and navigation, and Power Apps produces a consistent, responsive interface from those definitions."
  - q: "What is the difference between a model-driven app and a canvas app?"
    a: "A canvas app starts from a blank screen where the builder places every control and can connect to many data sources. A model-driven app starts from the Dataverse data model and generates the interface. Canvas gives design freedom, and model-driven gives structure and speed for data-centric processes."
  - q: "Does a model-driven app need a premium license?"
    a: "It runs on Dataverse, which is outside what standard Microsoft 365 plans include for general use. Users normally need a Power Apps or Dynamics 365 license. Check the current Microsoft licensing documentation for the options."
  - q: "Can a model-driven app be customized with code?"
    a: "Yes. Forms accept JavaScript for client-side logic, custom controls can be built with the component framework, and server-side logic can be written as plug-ins. These extend the app, but the overall layout stays within what the platform provides."
---

A model driven app is one of the two main kinds of app in Power Apps, and it is built from the data model outward. The builder defines the tables, their relationships and the forms and views over them, and the platform generates the interface. This article explains the parts of a model driven app, how one is built, where it fits, and its limits. Microsoft writes the name with a hyphen, model-driven, and the rest of this article follows that spelling.

## The idea behind it

In a canvas app, the builder draws each screen. In model-driven Power Apps, the builder describes the business data and the platform draws the screens. A table called Case with columns, a form and a few views automatically gets a list page, a record page, search, filtering, sorting, export and a mobile layout.

The consequence is consistency. Every table behaves the same way, users learn the pattern once, and adding a new table to the app is a matter of configuration. The cost is that the layout follows the platform's rules. The comparison is covered in full in [model driven app vs canvas app](/blog/model-driven-app-vs-canvas-app).

All of this sits on Microsoft Dataverse. There is no model-driven option over SharePoint lists or other sources. See [what is Dataverse](/blog/what-is-dataverse) for the data platform itself.

## The components

- **Tables and columns.** The data model. Dataverse includes standard tables such as Account and Contact, and custom tables are added for the business.
- **Relationships.** One-to-many and many-to-many links between tables. They drive lookups, related lists on forms and cascading behavior.
- **Forms.** The layout of a single record: tabs, sections, fields and embedded lists of related records. A table can have several forms for different roles.
- **Views.** Saved lists of records with chosen columns, filters and sort order, such as My Open Cases.
- **Charts and dashboards.** Summaries over views, assembled into pages.
- **Navigation.** The menu of the app, organized into areas and groups, which determines the tables and pages users reach.
- **Business rules.** Declarative logic on a form or table, such as making a field required when another has a certain value.
- **Business process flows.** A bar across the top of a record that guides the user through stages, each with fields to complete.
- **Security roles.** Sets of privileges per table (create, read, write, delete and others) at levels such as own records, business unit or organization.

## How one is built

1. **Model the data.** List the entities of the process, their fields and how they relate. This step decides the quality of everything after it. Reuse the standard tables where they fit.
2. **Create a solution.** A solution is the container that holds the tables, the app and the other components, and it is how the work is moved from a development environment to test and production.
3. **Create tables, columns and relationships** in Dataverse.
4. **Design forms and views** for each table. Decide which fields appear, in which order, and which views each role needs.
5. **Create the app** in the app designer, add the tables to its navigation and group them into areas.
6. **Add logic.** Start with business rules and business process flows. Use Power Automate for automation that runs in the background.
7. **Define security roles** and assign them to users or teams.
8. **Test with each role,** then publish and share the app.

The designers and their labels change between releases, so rely on the current Microsoft instructions for where each command lives.

## Where this app type fits

It is the stronger choice when most of the following are true:

- the process is about records and their status, with many related tables
- users work at a desk for long sessions and need lists, search and bulk actions
- different roles must see and edit different records
- the process has stages that should be followed in order
- an audit history of changes is needed

Typical cases are case and request handling, account and contact management, asset and contract registers, grant or application processing, and back-office administration. Dynamics 365 applications are themselves built this way.

## Limits to know first

- **Licensing.** Dataverse and model-driven apps require Power Apps or Dynamics 365 licensing for users, and Dataverse storage is a tenant capacity that is consumed and can be extended at a cost. This is the most common reason a project chooses another route.
- **Interface control.** The layout is the platform's. A specific visual design, an unusual screen flow or a simple one-task screen for field staff is hard to achieve. Custom pages and embedded canvas apps help in places.
- **External users.** The app is for licensed internal users. People outside the organization are served through Power Pages or a custom portal, as discussed in [Power Pages vs Power Apps](/blog/power-pages-vs-power-apps).
- **Complex logic.** Business rules cover simple conditions. Beyond that, logic moves to JavaScript on forms and plug-ins on the server, which need a developer and proper source control.
- **Performance of heavy forms.** Forms with many tabs, embedded lists and scripts load slowly. Design them per role and keep them short.

## Common mistakes

- **Starting with screens.** Teams used to canvas apps try to design the interface first. Here the data model is the design.
- **Building everything as custom tables.** Ignoring the standard tables loses built-in behavior and complicates later integration.
- **Working outside solutions.** Changes made directly in the default environment cannot be moved or rolled back cleanly.
- **One wide security role.** Giving everyone organization-level access removes the main advantage of the platform.
- **Too much script.** If most forms need extensive custom code to behave as required, the process may not suit this app type.

## When the platform is enough and when custom code is better

A model-driven app is enough, and often the fastest route, when the company already has or accepts Dataverse licensing and the process is internal, record-based and well served by standard forms and views. Configuration replaces most of what would otherwise be programmed.

Custom code is the better choice when the per-user licensing does not make sense for the number or type of users, when customers or partners must use the system, when the interface has to be designed for a specific task, or when the logic and integrations are heavy enough that most of the work would be code anyway. A custom application built on its own database can reproduce the record, view and role structure without a per-seat platform license.

We build on both paths in our [Microsoft solutions](/services/microsoft-solutions) line, inside the client's tenant, for a fixed scope. The commercial model is explained on the [pricing](/pricing) page. The steps we follow are in [how we work](/method). If you are deciding between app types for a process, [book a 30-minute call](/contact) and we will compare them against your requirements.
