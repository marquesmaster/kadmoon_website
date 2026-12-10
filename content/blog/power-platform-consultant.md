---
title: "Power Platform consultant: what the role covers and how to hire one"
description: "What a Power Platform consultant does, the engagement models, how to evaluate a provider, the questions to ask, and when a fixed-scope build is the better fit."
category: "Microsoft"
primaryKeyword: "power platform consultant"
tags: ["power platform consultant", "power platform", "microsoft power platform", "power platform admin center"]
takeaways:
  - "A Power Platform consultant does three kinds of work: deciding what should be built on the platform, building it, and setting up the environments and governance that keep it maintainable."
  - "Licensing and data model decisions made in the first weeks are the hardest to reverse, so a consultant should address them before building any screen."
  - "Evaluate a provider by asking to see how they handle environments, solutions, ownership of flows and handover, because those separate a working app from one the company can keep running."
faqs:
  - q: "What does a Power Platform consultant do?"
    a: "They assess which processes fit the platform, design the data model and security, build apps and flows, set up environments and deployment between them, advise on licensing, and train the internal team to operate and extend what was built."
  - q: "Do we need a consultant or can our own staff build on Power Platform?"
    a: "Staff can build simple apps and flows for their own teams, and many companies encourage it. A consultant is useful for the first business-critical app, for data model and licensing decisions, for governance, and for integrations that go beyond the standard connectors."
  - q: "How are Power Platform consultants usually paid?"
    a: "Common models are hourly or daily rates, a monthly retainer, and fixed price for a defined scope. Hourly models suit advisory and support work. A fixed price suits a defined application, provided the scope is written down before work starts."
---

A Power Platform consultant helps a company decide what to build on Microsoft's low-code tools, builds it, and leaves it in a state the company can maintain. The title is used loosely, so two people called Power Platform consultant can offer very different services. This article explains what the role covers, the ways the work is contracted, how to evaluate a provider, and where Kadmoon fits.

## What the platform includes

Microsoft Power Platform is a group of products for building business applications with less code than traditional development:

- **Power Apps** for applications, in canvas and model-driven forms.
- **Power Automate** for workflows, in the cloud and on the desktop.
- **Power Pages** for websites that external users can sign in to.
- **Dataverse**, the platform's database, with tables, relationships and security roles.
- **Connectors**, which link these tools to Microsoft 365 services and to other products.

There are also tools for chatbots and agents, and a set of administration features. The article [what is Power Platform](/blog/what-is-power-platform) describes each component.

## The work a consultant does

- **Assessment and solution design.** The first job is deciding whether a process belongs on the platform at all, and in which form. A request tracker for a department may need only a SharePoint list and a flow. A case management process with many related records may need Dataverse and a model-driven app. A consultant who starts building before asking about users, data volume, external access and integrations is skipping the step with the most consequences.

- **Data model and security.** Where the data lives determines licensing, performance and what can be built later. SharePoint lists are included in Microsoft 365 plans and suit simple records. Dataverse handles relational data and row-level security and requires additional licensing. The consultant should present the options with their consequences and document the choice. The article [what is Dataverse](/blog/what-is-dataverse) covers the differences.

- **Building apps and flows.** This is the visible part: screens, forms, formulas, approval flows, notifications and connections to other systems. Quality here shows in details such as named controls, formulas that delegate to the data source, error handling in flows, and components that are reused.

- **Environments and application lifecycle.** Apps built directly in the default environment, by one person, with no test copy, are a risk. A consultant sets up separate environments for development, testing and production, packages the work as solutions, and defines how a change moves from one to the next. This is managed through the Power Platform admin center and related tools.

- **Governance.** As use grows, administrators need rules: who can create environments, which connectors may be combined under data loss prevention policies, how apps without an owner are handled, and how usage is monitored. A consultant can design these rules with the IT team.

- **Licensing guidance.** Licensing depends on the connectors and data sources used, the number of users and whether external users are involved. A consultant should explain which design choices move the solution from what the current Microsoft 365 plan covers into premium licensing, and point to the current Microsoft documentation for prices. Final numbers should come from Microsoft or the company's licensing reseller.

- **Training and handover.** The engagement should end with documentation, named owners and a team that knows how to make small changes.

## Engagement models

| Model | How it works | Suits |
|---|---|---|
| Hourly or daily rate | Pay for time used | Advisory work, reviews, small fixes |
| Retainer | A set number of hours per month | Ongoing support and incremental changes |
| Staff augmentation | A consultant joins the internal team | Companies with their own backlog and lead |
| Fixed scope and price | A defined application for an agreed amount | A specific system with clear requirements |

Time-based models leave the budget risk with the client. A fixed price moves it to the provider, and it requires a written scope that both sides accept. The trade-offs are discussed in [fixed scope, fixed price software](/blog/fixed-scope-fixed-price-software).

## How to evaluate a provider

Ask about how the provider works as well as what it has built. The points to cover:

- **Where the solution will be built.** The answer should be in your tenant, in environments you control, with your administrators holding access.
- **Who will own the apps, flows and connections.** Ownership by the consultant's personal account is a problem on the day they leave.
- **How changes move from test to production.** Expect an answer involving solutions and separate environments.
- **Which data source is recommended, and what it means for licensing.** A clear answer with alternatives is a good sign. A recommendation without mention of licensing is not.
- **What happens when a requirement exceeds the platform.** Listen for an honest account of limits, and whether the provider can write custom code or only configure.
- **What is delivered at the end.** Documentation, exported solutions, a list of connections and service accounts, and training.
- **Who does the work.** Ask whether the person in the sales conversation is the person building.

Titles and certifications indicate study, and they are not a substitute for seeing a provider's approach to these points.

## Common mistakes when hiring

These errors recur when a company engages a Power Platform consultant.

- **Hiring a builder when the need is a decision.** If nobody has determined whether the process fits the platform, the first task is assessment.
- **Starting without confirming licensing.** An app designed around premium connectors for hundreds of users can change the cost of the project after it is built.
- **Open-ended scope.** Without a written definition of done, a time-based engagement continues as long as ideas arrive.
- **No internal owner.** The platform is easy to extend and easy to neglect. Someone inside the company must own each app.
- **Forcing everything onto the platform.** Some systems are better built as custom software. A consultant whose only tool is Power Apps will rarely say so.

## Where Kadmoon fits

Kadmoon is a US custom-software company. Microsoft solutions are one of its service lines: business software built on SharePoint, Power Apps, Power Automate and Teams, in the client's own tenant, with custom code where the platform reaches its limit.

The model is a fixed scope and a fixed price, from $15,000 to $100,000, delivered in up to two months. Each build starts from a proven base, advanced AI does the heavy lifting, and senior engineers review every step, as described in the [method](/method). The client owns what is built, and Kadmoon charges no per-seat license of its own. Microsoft licensing is separate and depends on the client's plan. Details are on the [Microsoft solutions](/services/microsoft-solutions) and [pricing](/pricing) pages.

This model fits a company that needs a defined system delivered. A company that wants ongoing advisory hours or an embedded administrator is better served by a retainer with an individual consultant or a managed services firm.

## When the platform is enough and when custom code is the better choice

The platform is enough for internal processes used by employees: requests, approvals, inspections, simple case tracking and departmental records, especially when the data already lives in Microsoft 365.

Custom code is the better choice for systems with complex transactional logic, heavy data volume, public-facing users at scale, or an interface that has to be designed for speed of use. A good adviser names that boundary early. For the neighboring role, see [SharePoint consultant](/blog/sharepoint-consultant).

To discuss a system you are considering and whether it belongs on the platform, [book a 30-minute call](/contact).
