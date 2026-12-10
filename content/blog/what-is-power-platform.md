---
title: "What is Power Platform? Products, Dataverse and governance"
description: "What is Power Platform: the products in the family, how connectors, Dataverse and environments tie them together, and what governance a company should set up."
category: "Microsoft"
primaryKeyword: "what is power platform"
tags: ["what is power platform", "power platform", "microsoft power apps", "microsoft power automate"]
takeaways:
  - "Power Platform is a family of Microsoft low-code products that share connectors, a data service called Dataverse, and a common administration model."
  - "Environments are the unit of governance: each one holds its own apps, flows, data and security settings."
  - "Most problems with Power Platform come from missing governance, such as business apps left in the default environment with a single owner."
faqs:
  - q: "Is Power Platform part of Microsoft 365?"
    a: "It is a separate product family that is closely tied to Microsoft 365. Many Microsoft 365 plans include limited rights to use Power Apps and Power Automate with standard connectors. Premium connectors and Dataverse generally need additional licensing, which should be confirmed in the current Microsoft documentation."
  - q: "What is the difference between Power Platform and Power Apps?"
    a: "Power Apps is one product inside Power Platform, used to build applications. Power Platform is the name for the whole family, including the automation, website and agent tools, plus the shared data and administration services."
  - q: "What is Dataverse used for?"
    a: "Dataverse is the data service of the platform. It stores business data in tables with relationships, security roles and business rules, and it is the required data source for model-driven apps."
  - q: "Who should own Power Platform in a company?"
    a: "IT normally owns the administration: environments, data policies and licensing. Business units own the individual apps and flows. Larger organizations often create a small central team to set standards and support makers."
  - q: "Is Power Platform a CRM?"
    a: "No. Power Platform is a set of low-code tools for building applications, automations and reports. Microsoft's CRM products are the Dynamics 365 customer engagement applications, which store their data in Dataverse, the same data service Power Platform uses. A company can build a simple CRM of its own with Power Apps, but the platform itself is not one."
  - q: "Are SharePoint and Power Platform the same?"
    a: "No. SharePoint is a service for sites, document libraries and lists. Power Platform is a set of tools for building applications and automations. They are often used together: a SharePoint list can be the data source for a Power Apps application, and Power Automate flows can run when list items or documents change."
---

A simple answer to what is Power Platform is that it is Microsoft's family of low-code products for building business applications and automating work, managed under one administration model. The question of what is Power Platform matters to a company mostly because the products share data, connectors and governance, so a decision made for one affects the others. This article describes the products, the shared services underneath, how environments and policies work, and what to put in place before the platform spreads across the business.

## The products in the family

- **Power Apps.** Builds applications with screens and forms over business data. There are canvas apps, designed freely, and model-driven apps, generated from a data model. See [what is Power Apps](/blog/what-is-power-apps).
- **Power Automate.** Runs workflows: approvals, notifications, scheduled jobs and transfers of data between systems. It also includes desktop flows, which automate actions on a computer screen for applications that have no API. See [what is Power Automate](/blog/what-is-power-automate).
- **Power Pages.** Builds websites for people outside the organization, such as customer or supplier portals, with data stored in Dataverse.
- **Copilot Studio.** Builds conversational agents that answer questions and trigger actions.

The family also includes an analytics product, which is outside the scope of this article.

Microsoft Power Apps and Microsoft Power Automate are the two products most companies adopt first, usually together: the app collects and shows the data, and the flow carries out what happens next.

## The shared services underneath

What makes these products a platform is what they have in common, and this is the part that short explanations of what is Power Platform tend to leave out.

**Connectors.** A connector is a prebuilt link to a service, such as SharePoint, Outlook, Teams, SQL Server or a third-party product. The same connector library serves apps and flows. Connectors are classed as standard or premium, which affects licensing. When no connector exists for a system, a developer can define a custom connector around that system's API.

**Dataverse.** This is the platform's data service. It stores data in tables with typed columns, relationships between tables, security roles, business rules and auditing. Model-driven apps and Power Pages depend on it. Canvas apps and flows can use it or use other sources. The article on [what is Dataverse](/blog/what-is-dataverse) goes into the details.

**Power Fx.** The formula language used in canvas apps and in other parts of the platform. It resembles Excel formulas.

**Identity.** Users sign in with their Microsoft 365 work account. Access to apps and data is granted to users and groups from the company directory.

## Environments

An environment is a container for apps, flows, connections and, optionally, a Dataverse database. Every tenant has a default environment where any licensed user can create things. Administrators can create further environments, for example development, test and production for an important application, or one environment per business unit.

Environments matter for three reasons. They separate data, since each Dataverse database belongs to one environment. They carry security, since each has its own roles and membership. And they are the scope for data policies, described next.

Moving an application from one environment to another is done with solutions. A solution is a package that contains the apps, flows, tables and other components of an application. Building inside a solution from the beginning makes it possible to promote changes from development to production in a controlled way. Building outside a solution makes that difficult later.

## Data policies and administration

Administrators manage the platform from an admin center, where they see environments, capacity, licenses and usage. The control with the most practical effect is the data policy, often called a data loss prevention policy. It classifies connectors into groups, and a single app or flow cannot combine connectors from the business group with connectors from the non-business group. A policy can also block connectors entirely. This is how a company prevents, for example, a flow that copies records from an internal system to a personal file-sharing account.

Without policies, any maker can connect company data to any service for which a connector exists.

## Licensing in general terms

License names and prices change often, so only the structure is described here. Many Microsoft 365 plans include use of apps and flows built on standard connectors. Premium connectors, custom connectors, Dataverse, Power Pages and desktop automation generally require additional licenses, sold per user, per app, per flow or by capacity depending on the product. Dataverse storage is allocated to the tenant and can be extended at additional charge. Confirm the current terms in the Microsoft licensing documentation before committing to a design, because the choice of data source can change the license needed by every user.

## Governance to set up early

Companies that adopt the platform without rules tend to find, a year or two later, dozens of business-critical apps in the default environment, each known only to the employee who made it. A short list of measures avoids this.

1. **Keep the default environment for personal productivity.** Move anything a team depends on into a managed environment.
2. **Define data policies.** Decide which connectors are allowed with company data.
3. **Require two owners.** Every production app and flow should have a second owner and should not run on one person's connections where a service account is appropriate.
4. **Use solutions.** Package applications so they can be moved, versioned and restored.
5. **Keep an inventory.** Know which apps and flows exist, who owns them and what data they touch.
6. **Name a support path.** Makers need someone to ask about delegation, licensing and design. This may be an internal team or a [Power Platform consultant](/blog/power-platform-consultant).

## When the platform is enough and when custom code is better

Power Platform is enough for internal processes with moderate data volumes: requests and approvals, inspections, registers, onboarding, simple case tracking. It delivers these quickly and keeps them inside the company's Microsoft 365 security model.

Custom code is the better choice when the application serves many external users, needs a complex interface, carries heavy business rules, processes large volumes, or when per-user licensing for a premium design would exceed the value of staying on the platform. The two approaches also combine: a coded application with its own database can use Power Automate for approvals and SharePoint for documents.

Kadmoon delivers both through its [Microsoft solutions](/services/microsoft-solutions) service, building in the client's own tenant and adding custom code where the platform reaches its limit. Each project has a fixed scope and a fixed price, in the range shown on the [pricing](/pricing) page, and follows the delivery steps in [how we work](/method). The client owns what is built. Microsoft licensing is separate and depends on your plan.

To review where the platform fits in your operation, [book a 30-minute call](/contact).
