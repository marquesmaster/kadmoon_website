---
title: "What is a canvas app in Power Apps: how it works and when to use one"
description: "What is canvas app in Power Apps: how screens, controls, formulas and connectors fit together, what canvas apps are good for, their limits, and common mistakes."
category: "Microsoft"
primaryKeyword: "what is canvas app"
tags: ["what is canvas app", "canvas app", "microsoft teams app", "app for microsoft 365"]
takeaways:
  - "A canvas app is a Power Apps application in which the maker designs each screen freely and connects its controls to data with formulas."
  - "Canvas apps suit task-focused tools such as inspections, requests and approvals, used by employees on a phone, a tablet or inside Teams."
  - "The main technical limit is delegation: filters the data source cannot process are applied only to a limited number of rows, so large data sets need careful formula design."
faqs:
  - q: "What is a canvas app in simple terms?"
    a: "It is a business app built in Microsoft Power Apps by placing buttons, text boxes, galleries and forms on a blank screen and writing formulas that say what each one shows and does. The data stays in a source such as a SharePoint list, Dataverse or a database."
  - q: "What is the difference between a canvas app and a model-driven app?"
    a: "In a canvas app the maker controls the layout of every screen and can connect to many kinds of data. A model-driven app is generated from a Dataverse data model, so its layout follows a standard pattern and its data lives in Dataverse."
  - q: "Do users need a license to use a canvas app?"
    a: "Yes. Apps that use only standard connectors, such as SharePoint, are generally covered by Microsoft 365 plans that include Power Apps. Apps that use premium connectors or Dataverse need Power Apps licensing. Confirm against the current Microsoft licensing documentation."
  - q: "Is a canvas app related to the Canvas learning platform?"
    a: "No. The Canvas learning management system used by schools is a different product from a different company. In the Microsoft context, a canvas app is a type of application built with Power Apps."
  - q: "Is Canva the same as the Canvas app?"
    a: "No. Canva is an online graphic design tool. Canvas is a learning management system used by schools and universities. A canvas app is a type of application built in Microsoft Power Apps, where the maker places controls on a blank screen. The three products are unrelated and only share a similar name."
---

People searching for what is canvas app usually want the Microsoft meaning: a canvas app is one of the two main types of application that can be built with Power Apps. The name comes from the way it is designed, on a blank canvas where the maker places each element. This article explains what a canvas app consists of, how it gets its data, what it is good for, where its limits are, and how it compares with the other app type. (The Canvas learning platform used by schools and the design tools with similar names are unrelated products.)

## The definition

The short answer to what is canvas app: it is an application built in Power Apps Studio, the browser-based design tool of Power Apps. The maker starts from a blank screen or a template, adds controls, and writes formulas that define the behavior. No traditional programming language is required. The app runs in a browser, in the Power Apps mobile app, or embedded in other products.

The data is not stored in the app. A canvas app connects to data sources through connectors and reads and writes records there.

## The parts of a canvas app

**Screens.** An app is a set of screens, such as a list of requests, a detail screen and an edit screen. The maker decides how many there are and how users move between them.

**Controls.** Everything on a screen is a control: labels, text inputs, dropdowns, buttons, galleries (repeating lists of records), forms, cameras, pen inputs for signatures, and others. Each control has properties, such as its text, color, visibility and what happens when it is selected.

**Formulas.** Properties are set with formulas in a language called Power Fx, which resembles spreadsheet formulas. A gallery's items property might be a filter over a list. A button's on-select property might write a record and navigate to another screen. Formulas recalculate automatically when the values they depend on change.

**Connectors.** A connector links the app to a data source or service. Standard connectors include SharePoint, Outlook and Teams. Premium connectors include Dataverse, SQL Server and many third-party services. An app can use several connectors at once.

**Variables and collections.** The app can hold temporary values and in-memory tables while it runs, for example the items in a cart before they are saved.

## How a canvas app is built

A typical build follows these steps:

1. **Prepare the data.** Create the SharePoint lists or Dataverse tables with the right columns and relationships. This step decides most of what follows.
2. **Create the app.** Start blank, or let Power Apps generate a three-screen app from a data source as a starting point.
3. **Design the screens.** Place controls and set their properties.
4. **Write the logic.** Add formulas for filtering, validation, saving and navigation.
5. **Test.** Use preview mode with realistic data and with accounts that have ordinary permissions.
6. **Save, publish and share.** Share the app with users or groups. Users also need permission on the underlying data.

An app can be added as a tab in a Teams channel, which makes it feel like a Microsoft Teams app to its users. It can also be embedded in a SharePoint page or used as the custom form of a list.

## What canvas apps are good for

Canvas apps fit task-focused tools with a clear sequence of steps and a defined group of internal users.

- **Field inspections.** A technician opens a checklist on a phone, takes photos, captures a signature and submits. The records land in a list or table.
- **Requests and approvals.** Time off, purchases, access or facilities requests, with a screen for the requester and one for the approver.
- **Simple inventory and asset tracking.** Scan a barcode, look up the item, record a movement.
- **Event or visitor check-in.** A tablet at reception that registers arrivals.
- **A front end for a list.** A friendlier screen over SharePoint data than the default list views.

In each case, the app replaces paper, email or a spreadsheet with a guided screen. Examples are described in [Power Apps examples](/blog/power-apps-examples).

## Limits to know before building

**Delegation.** When a formula filters or sorts data, Power Apps tries to send that work to the data source. If the source cannot perform the operation, the app retrieves a limited number of rows and applies the formula locally. Records beyond that limit are silently ignored. The studio shows a delegation warning on such formulas. With lists of a few hundred items this may not matter. With thousands, results are incomplete. The solution is to use functions and column types that the source can delegate, and this varies by connector.

**Performance.** Apps with many controls per screen, many data calls at startup, or large collections become slow, especially on phones.

**Complex data.** Canvas apps can work with related tables, and each relationship is handled by formulas the maker writes. As the number of tables grows, the formulas become hard to maintain.

**Offline use.** Offline capability exists and requires deliberate design. It is not automatic.

**External users.** Canvas apps are designed for users inside the organization or guests in the tenant. Public-facing scenarios belong to other tools, as explained in [Power Pages vs Power Apps](/blog/power-pages-vs-power-apps).

**Licensing.** The connectors chosen determine the license each user needs. Decide this before designing.

## Canvas apps compared with model-driven apps

Anyone asking what is canvas app soon meets the second type, the model-driven app. The table shows how they differ.

| | Canvas app | Model-driven app |
|---|---|---|
| Starting point | The screen design | The data model |
| Layout | Free, designed control by control | Standard, generated from tables, forms and views |
| Data sources | Many connectors | Dataverse |
| Best for | Task-focused and mobile tools | Data-heavy processes with many related records |
| Effort goes into | Screens and formulas | Tables, relationships, security and business rules |

The full comparison is in [model-driven app vs canvas app](/blog/model-driven-app-vs-canvas-app).

## Common mistakes

- **Building screens before the data model.** Changing column types later breaks formulas across the app.
- **Ignoring delegation warnings.** The app works in testing with fifty records and returns wrong results a year later.
- **One enormous app.** An app that tries to serve every role becomes slow and confusing. Separate apps per role over the same data are often simpler.
- **Default control names.** Formulas that reference Label47 and Gallery12 cannot be maintained. Rename controls as they are added.
- **A single owner.** If only the maker has ownership and that person leaves, the app is stranded. Add co-owners and keep the app in a solution.
- **Relying on the app for security.** Hiding a button does not protect data. Permissions must be set on the data source.

## When the platform is enough and when custom code is the better choice

A canvas app is enough when the users are internal, the process is focused, the data volume is moderate and the data already lives in Microsoft 365 or Dataverse. In that range, it is one of the quickest ways to get a useful app for Microsoft 365 users into production.

Custom code is the better choice when the application has a large relational data model, heavy transaction volume, complex calculations, external customers as users, or a demanding interface. The article on [what is Power Apps](/blog/what-is-power-apps) gives the wider context for that decision.

Kadmoon builds [Microsoft 365 solutions](/services/microsoft-solutions), including canvas apps, in the client's tenant, and builds custom applications where the platform reaches its limit. Projects have a fixed scope, the [pricing](/pricing) page explains how they are charged, and Microsoft licensing is separate. To discuss whether a process you have in mind fits a canvas app, [book a 30-minute call](/contact).
