---
title: "What is Power Apps? How it works and when to use it"
description: "What is Power Apps: the app types, data sources, connectors and licensing, what it is good at, where it reaches its limit, and how it fits in Microsoft 365."
category: "Microsoft"
primaryKeyword: "what is power apps"
tags: ["what is power apps", "power apps", "power automate", "microsoft 365 apps"]
takeaways:
  - "Power Apps is Microsoft's low-code tool for building business applications that read and write data in sources such as SharePoint lists, Dataverse and SQL databases."
  - "There are two main app types: canvas apps, designed screen by screen, and model-driven apps, generated from a Dataverse data model."
  - "Licensing depends on the data sources and connectors an app uses, so the data design should be decided before the app is built."
faqs:
  - q: "Is Power Apps included in Microsoft 365?"
    a: "Many Microsoft 365 plans include rights to build and run Power Apps that use standard connectors, such as SharePoint. Apps that use premium connectors or Dataverse generally need additional licensing. Confirm the current terms in the Microsoft licensing documentation for your plan."
  - q: "Do you need to know how to code to use Power Apps?"
    a: "No programming language is required, but apps are driven by formulas written in Power Fx, which resembles Excel formulas. Simple apps are within reach of a careful business user. Larger apps need someone who understands data modeling, delegation and performance."
  - q: "What is the difference between Power Apps and Power Automate?"
    a: "Power Apps builds the screens people use to view and enter data. Power Automate runs workflows in the background, such as approvals, notifications and data transfers. Most solutions use both."
  - q: "Can Power Apps work on a phone?"
    a: "Yes. Apps run in a browser and in the Power Apps mobile app. Canvas apps can be designed for phone or tablet layouts, and model-driven apps adapt to the screen automatically."
  - q: "Are Power Apps free?"
    a: "Not entirely. Many Microsoft 365 plans include rights to build and run apps that use standard connectors, so there is no extra charge in that case. Apps that use premium connectors or Dataverse generally need a paid Power Apps license. Microsoft also offers a free developer plan for building and testing, and current terms should be confirmed with Microsoft."
  - q: "Will AI replace Power Apps?"
    a: "There is no sign of that today. Microsoft has added Copilot features to Power Apps so that makers can describe an app or a formula in plain language, which makes AI part of the product. An app still needs a data source, permissions, licensing and someone responsible for maintaining it, whatever tool generates the screens."
  - q: "Are Power Apps difficult to learn?"
    a: "A simple canvas app over a SharePoint list can be learned in days by someone comfortable with Excel formulas, because the Power Fx language resembles them. Apps with many screens, related tables, delegation limits, security roles and integrations take considerably longer and benefit from a person with development experience."
---

The short answer to what is Power Apps is that it is Microsoft's low-code tool for building business applications without writing a full codebase. An app built with it shows screens, forms and lists to users and reads and writes data in sources the company already has, such as SharePoint lists, Excel tables, Dataverse or a SQL database. This article explains the app types, how data and connectors work, how licensing is structured in general terms, and where the tool fits and does not fit.

## What is Power Apps used for

A Power Apps application is a set of screens connected to data. Typical examples are an inspection form filled in on a tablet, a request and approval app for purchases, an asset register, or a simple customer record used by a sales team. The app runs in a web browser, inside Microsoft Teams, or in the Power Apps mobile app. Users sign in with their Microsoft 365 account, so there is no separate user directory to maintain.

Power Apps does not store data by itself. It sits on top of a data source, and the choice of source shapes what the app can do. This is the most important design decision and the one most often made by accident.

## The two main app types

**Canvas apps.** The maker starts with a blank screen and places controls on it: labels, text inputs, galleries, forms, buttons. Behavior is defined with Power Fx formulas, which read like Excel formulas. Canvas apps give full control over layout and can connect to many different data sources in the same app. They are the usual choice for task-focused apps and mobile use. See [what is a canvas app](/blog/what-is-canvas-app).

**Model-driven apps.** The maker defines tables, columns, relationships, forms and views in Dataverse, and the app's interface is generated from that model. The layout is standardized, which means less design freedom and much less design work. Model-driven apps suit data-heavy back-office processes with many related records. See [model-driven app](/blog/model-driven-app).

Microsoft also offers Power Pages for sites used by people outside the organization. It was previously part of Power Apps under a different name and is now a separate product.

## Data sources and connectors

Power Apps reaches data through connectors. A connector is a prebuilt link to a service: SharePoint, Outlook, Teams, SQL Server, Dataverse and many third-party products. Connectors are classified as standard or premium, and that classification affects licensing.

The common data choices are:

| Data source | Suits | Watch for |
| --- | --- | --- |
| SharePoint lists | Simple records, small teams, apps covered by Microsoft 365 plans | Limited relational features, delegation limits on some queries |
| Dataverse | Related tables, security by role, model-driven apps | Additional licensing and storage to plan for |
| SQL database | Existing business data, larger volumes | Premium connector, and a database to operate |
| Excel file | Prototypes | Not suitable for multi-user production apps |

One behavior catches most new makers: delegation. When a formula filters or sorts a large data source, Power Apps tries to delegate the work to the source. If the function or the source does not support delegation, the app processes only a limited first set of rows and silently ignores the rest. The designer shows a warning, and the warning should never be dismissed without understanding it. For current row limits, check the Microsoft documentation.

## How it works with the rest of Microsoft 365

Power Apps is rarely used alone. Power Automate runs the background steps: sending an approval, creating a document, notifying a channel, copying data to another system. The article on [what is Power Automate](/blog/what-is-power-automate) explains that side. SharePoint commonly provides the lists and document libraries. Teams provides a place to pin the app so users find it where they already work. Together with the standard Microsoft 365 apps, such as Outlook and Excel, these pieces can cover a complete departmental process.

## Licensing in general terms

Exact license names and prices change, so this section describes only the structure. Rights included with many Microsoft 365 plans cover apps that use standard connectors. Apps that use premium connectors, custom connectors or Dataverse generally require a separate Power Apps license for each user or for each app, depending on the model chosen. Dataverse storage is also allocated and can be extended at additional charge.

The practical consequence is that one design choice, for example reading from a SQL database, can change the licensing of every user of the app. Decide the data architecture first and confirm the licensing against the current Microsoft documentation before building.

## Where it fits and where it does not

Part of answering what is Power Apps is being clear about where it belongs. It is a good fit when the users are inside the organization, the process is specific to the company, the data volume is moderate, and the app benefits from sitting next to SharePoint, Teams and Outlook.

It is a weaker fit in these cases:

- **External customers at scale.** Per-user licensing and guest access make public or customer-facing products awkward.
- **Complex interfaces.** Highly interactive screens, such as drag-and-drop planners or dense editable grids, are hard to build and maintain in canvas apps.
- **Heavy logic.** Long chains of formulas spread across screens are difficult to test and to version.
- **High volume and performance.** Apps that process large data sets or need fast response under load meet the limits of connectors and delegation.

## Common mistakes

- Starting with an Excel file as the data source and never moving off it.
- Ignoring delegation warnings during development with small test data.
- Building one very large app when several small apps over the same data would be easier to maintain.
- Leaving the app in the personal environment of the employee who built it, with no second owner.
- Discovering the licensing requirement after the app is finished.

## When the platform is enough and when custom code is better

For internal forms, approvals and tracking over SharePoint or Dataverse, Power Apps is usually enough and is faster to deliver than a coded application. When the application needs external users, a complex interface, heavy business rules or high volume, custom code is the better choice, often still using Microsoft 365 for sign-in and documents.

Kadmoon builds on both sides of that line. Our [Microsoft solutions](/services/microsoft-solutions) service delivers Power Apps, Power Automate and SharePoint solutions in the client's own tenant, with custom code where the platform reaches its limit. The scope and the price are fixed before work starts, as described on the [pricing](/pricing) page, and the delivery steps are in [how we work](/method). Kadmoon charges no per-seat license of its own. Microsoft licensing is separate and depends on your plan.

To check whether your case belongs on Power Apps or in a custom application, [book a 30-minute call](/contact).
