---
title: "Custom web application development: process, decisions and risks"
description: "How custom web application development works: when it is justified, the decisions made before coding, the stages of a build, and how to choose who builds it."
category: "Websites"
primaryKeyword: "custom web application development"
tags: ["custom web application development", "web application development", "web application development service", "development of web based application"]
takeaways:
  - "A custom web application is justified when the process it supports is specific to the company and packaged products force workarounds that cost more than the build."
  - "The decisions that most affect cost and risk are made before coding: the scope of the first version, the data model, the user roles and the integrations."
  - "A build is finished when it runs in production with real data, monitoring, backups and documentation, and when the company holds the code and the accounts."
faqs:
  - q: "What is custom web application development?"
    a: "It is the design and construction of software that runs in a browser and is built for one organization's processes, as opposed to a packaged product configured for many customers. Examples are internal operations tools, customer portals and quoting systems."
  - q: "How long does it take to build a custom web application?"
    a: "It depends on the scope and the starting point. Projects that begin from nothing often take many months. Kadmoon starts from a proven base that is roughly half built and delivers a complete system in up to two months."
  - q: "How much does it cost?"
    a: "The cost follows the number of workflows, user roles, integrations and the amount of data to migrate. Kadmoon charges an implementation fee and then a monthly subscription, with the amounts set in the proposal after the scope is agreed."
  - q: "Who owns a custom web application?"
    a: "That depends on the contract. The contract should state who owns the source code, who owns the data, where the application runs, who operates it and how the data can be exported. The client should own its data in any arrangement. Confirm this in writing before signing."
---

Custom web application development is the building of browser-based software for the specific processes of one organization. Companies consider custom web application development when the packaged products they have tried do not fit how they work, or when they are running an important process on spreadsheets and email. This article explains when a custom build is the right decision, what has to be decided before any code is written, how a build proceeds, and how to evaluate the people who will do it.

## What counts as a web application

A web application is software used through a browser, with logins, stored data and business logic. A website presents information. A web application lets users do work: create records, move them through stages, approve, calculate, report. The distinction is explained further in [web app versus website](/blog/web-app-versus-website).

Typical custom applications in mid-sized companies include:

- an operations tool that tracks jobs from request to invoice
- a quoting system that applies the company's pricing rules
- a customer or supplier portal connected to internal systems
- a scheduling and dispatch system for field teams
- an internal tool that replaces a group of connected spreadsheets
- the first version of a product the company sells as software

## When custom is justified, and when it is not

A packaged product is the right choice for processes that are the same in every company. Payroll, general accounting, email and document storage are solved problems. Building them would cost more and deliver less.

A custom build is justified when most of the following are true:

- The process is specific to the company and is part of how it competes or operates.
- Packaged products have been tried, and the team works around them with spreadsheets and manual steps.
- Several systems have to be connected by rules that connector tools cannot express.
- The company needs screens and reports in its own terms, and changes on its own schedule.

The comparison is set out in full in [build vs buy software](/blog/build-vs-buy-software). A fair analysis includes the cost of the workarounds, which is usually missing from the comparison because it is paid in staff time.

## Decisions made before coding

Most of what determines the outcome is decided in the first weeks.

**The scope of the first version.** List the workflows the application must support on day one and those that can wait. A first version that tries to cover every case is late and over budget. A first version that covers the main path completely is usable.

**The data model.** The entities (customers, jobs, items, invoices), their fields and their relations. Errors here are expensive to correct later because everything else depends on them.

**Roles and permissions.** Who can see and change what. A table of roles against actions prevents security gaps and rework.

**Integrations.** Which other systems exchange data with the application, in which direction, how often, and which system is the authority for each record.

**Data migration.** What existing data will be loaded, from where, and how it will be cleaned and verified.

**Non-functional requirements.** Expected number of users, response times, availability, audit logging, backup and retention, and any regulatory requirements, which should be confirmed with the company's compliance or legal advisers.

**Hosting and ownership.** Where the application runs, who operates it, who owns the code and the data, and how the data can be exported.

These decisions are written into a scope document. It is the basis for the price and the reference for acceptance.

## Stages of a build

The development of a web based application generally moves through the same stages, whatever the method.

1. **Discovery.** Interviews with the people who do the work, review of current tools and data, and the decisions listed above.
2. **Design.** Screen flows and a clickable prototype of the main workflows, reviewed by real users before development.
3. **Build.** Implementation in increments, each demonstrated to the client. The data model, authentication and permissions come first, then workflows in order of priority, then integrations and reports.
4. **Testing.** Automated tests for the business rules, manual testing of each workflow by role, security checks and a test of the migration with a copy of real data.
5. **Migration and launch.** Loading the data, verifying it against the source, training users and switching over, often with the old process kept available briefly.
6. **Operation.** Monitoring, backups, error tracking and a plan for changes.

## Technology choices that matter to the business

The business does not need to choose a framework. In custom web application development, though, a few technical properties have direct business consequences.

- **A widely used stack.** Mainstream languages and frameworks mean other engineers can maintain the system later.
- **A relational database for business records.** Orders, invoices and customers are relational data, and reporting depends on that structure.
- **An API between front end and back end.** It allows a mobile app or an integration to be added later without rewriting.
- **Infrastructure defined in code and deployed automatically.** This makes the environment reproducible and transferable.
- **Authentication through a standard method,** with single sign-on if the company uses an identity provider.

Unusual or proprietary technology ties the company to the original builder.

## Ways to get it built

| Option | Strength | Limitation |
|---|---|---|
| In-house team | Full control and continuity | Hiring time, management effort, fixed cost |
| Freelancers | Flexible for small scopes | Dependence on individuals, limited breadth |
| Agency billed by the hour | Capacity across skills | Open-ended cost and timeline |
| Low-code platform | Fast for simple forms and workflows | Platform fees, limits on logic, portability |
| Fixed-scope builder starting from a base | Known price and date, working system quickly | Requires decisions up front |

Questions to ask any web application development service: who will do the work and what is their experience, what is the starting point, how is the price determined, what happens when requirements change, who owns the code, where will it run, and what is delivered at the end besides the software.

## Risks and how they are reduced

- **Scope growth.** Controlled by a written scope and a defined procedure for changes.
- **Building the wrong thing.** Reduced by prototypes and regular demonstrations to the people who will use it.
- **Integration surprises.** Reduced by checking each external system's API before the price is set.
- **Low adoption.** Reduced by involving users from discovery onward and training them before launch.
- **Dependence on the builder.** Reduced by written terms on data ownership and export, documentation and standard technology, as discussed in [who owns the code and why it matters](/blog/who-owns-the-code-and-why-it-matters).

## How Kadmoon builds web applications

We build [websites and web apps](/services/web-apps), as well as [management and internal tools](/services/internal-tools), from a proven base that is roughly half built. It already contains authentication, roles and permissions, the administrative interface, audit logging, the deployment setup and common modules. The project effort goes into the workflows, rules and integrations that are specific to the client. Advanced AI does the heavy lifting in implementation, and senior engineers review every step.

The scope is agreed before the work starts, and the system is delivered in up to two months. Each system has an implementation fee and then a monthly subscription, with a base per system and an amount per active user, as explained on the [pricing](/pricing) page. Kadmoon hosts the system and the client owns its data. The steps and the gate at each one are described in [how we work](/method).

If you have a process that packaged products do not fit, [book a 30-minute call](/contact). We will go through the workflows with you and say whether a custom build or an existing product is the better answer.
