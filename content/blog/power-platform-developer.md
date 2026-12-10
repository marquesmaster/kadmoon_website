---
title: "Power Platform developer: skills, scope and how to hire one"
description: "What a Power Platform developer does, the skills that separate a maker from a developer, how to evaluate candidates and providers, and the hiring options."
category: "Microsoft"
primaryKeyword: "power platform developer"
tags: ["power platform developer", "power platform", "microsoft power platform", "power platform admin center", "power apps developer plan"]
takeaways:
  - "A Power Platform developer designs the data model, builds apps and flows, extends the platform with code where needed, and manages the move from development to production."
  - "The difference between a maker and a developer is mostly in data modeling, delegation, error handling, security and application lifecycle management."
  - "Evaluate a candidate or provider by asking how they handle environments, solutions, licensing analysis and handover, because these decide whether the app survives its first year."
faqs:
  - q: "What does a Power Platform developer do?"
    a: "They build business applications on Power Apps, Power Automate and Dataverse or SharePoint. The work includes data modeling, screens, flows, integrations through connectors, security configuration, testing and deployment across environments."
  - q: "Does a Power Platform developer need to know how to code?"
    a: "For simple apps, formulas in Power Fx and expressions in flows are enough. For professional work, knowledge of JavaScript or TypeScript, C# for Dataverse plug-ins, REST APIs and source control is expected, because real projects reach the edges of the low-code tools."
  - q: "What is the Power Apps Developer Plan?"
    a: "It is a free plan from Microsoft that gives an individual a developer environment with Dataverse for learning and building. It is intended for development and testing, and production use requires the appropriate paid licenses."
  - q: "Should I hire a developer or use a firm with a fixed price?"
    a: "Hire when you expect a continuous stream of apps and can manage the person technically. Use a fixed-scope provider when you need a defined application delivered by a date and do not want to carry the hiring and management effort."
---

A Power Platform developer builds business applications on Microsoft's low-code tools: Power Apps for screens, Power Automate for processes, and Dataverse or SharePoint for data. Companies look for a Power Platform developer when the apps their own staff built have grown past what an enthusiast can maintain, or when a process is important enough to be built properly from the start. This article describes what the role covers, the skills to look for, how to evaluate a person or a provider, and the hiring options.

## What the role covers

The work goes well past dragging controls onto a screen. A typical project includes:

- **Requirements and data modeling.** Deciding which tables exist, how they relate, and whether the data belongs in SharePoint lists, Dataverse or an external database.
- **App building.** Canvas apps with Power Fx formulas, or model-driven apps generated from the Dataverse model.
- **Automation.** Cloud flows for approvals, notifications, document generation and synchronization with other systems.
- **Integration.** Standard and premium connectors, custom connectors for systems with a web API, and HTTP calls where no connector exists.
- **Security.** SharePoint permissions or Dataverse security roles, sharing of apps and flows, and connection ownership.
- **Deployment.** Packaging components in solutions and moving them from development to test to production.
- **Handover.** Documentation and training for the people who will administer the app.

## Makers and developers

Microsoft uses the word maker for anyone who builds on the platform. The line between a maker and a developer is not a job title. It shows in the following areas.

| Area | Maker level | Developer level |
| --- | --- | --- |
| Data | One list per screen | A normalized model with relationships and indexes |
| Queries | Works with test data | Written to be delegable so it works with real volumes |
| Flows | Happy path only | Error handling, retries and failure alerts |
| Environments | Builds in the default environment | Separate development, test and production |
| Packaging | Exports and imports apps by hand | Solutions, environment variables and connection references |
| Code | None | Component framework controls, plug-ins and custom connectors when needed |

An app built at maker level can serve a team for years. Problems start when it becomes important to the company and nobody can change it safely.

## Technical skills to look for

A professional on the Microsoft Power Platform should be able to discuss these topics concretely:

- **Power Fx and delegation.** Which functions and filters are passed to the data source and which are processed in the app on a limited set of rows. This is the most common cause of apps that silently show incomplete data.
- **Dataverse.** Tables, relationships, security roles, business rules, and when a plug-in is justified.
- **Power Automate.** Expressions, concurrency, pagination, trigger conditions and patterns for handling failures.
- **Extension points.** The Power Apps component framework for custom controls in TypeScript, custom connectors, and web resources or plug-ins for model-driven apps.
- **Administration.** Environments and data policies managed in the Power Platform admin center, which control which connectors can be used together.
- **Application lifecycle management.** Solutions, source control and automated deployment.
- **Licensing analysis.** Identifying which design choices require premium licenses before the build, not after.

The last point is frequently missed. A developer who adds a premium connector to an app used by two hundred people has changed the licensing cost of the project, and the client should know that before it happens.

## How to evaluate a candidate or provider

Certifications and years of experience say little about how someone works. These questions say more:

1. Ask them to describe an app they built that had more rows than the delegation limit, and how they handled it.
2. Ask how they move an app from development to production, and what changes between environments.
3. Ask what happens to their flows when the account that created them is disabled.
4. Ask them to estimate the licenses your scenario would need and to explain the reasoning.
5. Ask for an example where they advised against using the Power Platform.

For a provider, also ask in which tenant the work is built, who owns the result, how the price is set, and what you receive at handover. Building in a provider's tenant and transferring later creates avoidable problems with connections and permissions. A more detailed checklist for firms is in our article on choosing a [Power Platform consultant](/blog/power-platform-consultant).

## Hiring options

- **A full-time employee.** Makes sense when the company expects a steady queue of apps and has someone able to review the work. A single developer is also a single point of failure.
- **A contractor by the hour.** Flexible for small changes. The scope and total cost are open, and knowledge leaves with the person.
- **Training internal staff.** Microsoft's Power Apps Developer Plan gives each person a free environment for learning. This works for departmental apps and takes time away from the person's main job.
- **A provider with a defined scope.** Suitable when one application has to be delivered complete, by a date, at a known price.

Many companies combine these: internal makers for small departmental apps under clear governance, and a specialist team for the applications the business depends on.

## Where Kadmoon fits

Kadmoon is a US custom-software company. One of our service lines is [business software on Microsoft 365](/services/microsoft-solutions): SharePoint, Power Apps, Power Automate and Teams, built in the client's own tenant. What we offer is a defined way of working: the scope is written and agreed, the [price is fixed](/pricing) between $15,000 and $100,000, and delivery takes up to two months. Each build starts from a proven base, advanced AI does the heavy lifting, and senior engineers review every step, as described in [our method](/method). The client owns everything that is built. Microsoft licensing is separate and depends on the client's plan, and we identify the licenses a design needs during scoping.

## When the platform is enough and when custom code is better

The Power Platform is enough for internal applications with employee users, form-based screens, moderate data volume and processes that connectors cover. In those cases a competent Power Platform developer delivers faster on the platform than anyone would with custom code.

Custom code is the better choice when many occasional or external users would each need a license, when the interface or the processing goes beyond what canvas and model-driven apps do well, or when the company wants a system with no dependence on a platform licensing model. A good developer says so when it is the case. Our article on [what is low code](/blog/what-is-low-code) explains the general trade-off.

If you have an application in mind and want to know which route fits, [book a 30-minute call](/contact). We will look at the process, the users and the data, and tell you plainly whether the platform is enough.
