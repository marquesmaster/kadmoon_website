---
title: "SharePoint consultant: what the role covers and how to hire one"
description: "What a SharePoint consultant does, the types of engagement, how to evaluate a provider, the questions to ask before signing, and where Kadmoon fits."
category: "Microsoft"
primaryKeyword: "sharepoint consultant"
tags: ["sharepoint consultant", "microsoft sharepoint", "sharepoint software", "sharepoint"]
takeaways:
  - "The title covers at least four different jobs: information architecture, migration, administration and governance, and application development on the platform."
  - "The clearest way to evaluate a consultant is to ask what will exist at the end of the engagement, who will own it, and how it will be maintained."
  - "Hourly advisory work suits open questions. A defined system, such as a request tool or a document process, is better bought as a fixed scope with a fixed price."
faqs:
  - q: "What does a SharePoint consultant do?"
    a: "Depending on the specialty, the consultant designs the site and content structure, plans and runs migrations, sets up permissions and governance, or builds applications with lists, Power Apps, Power Automate and custom code. Few people do all four well, so the first step is to identify which one you need."
  - q: "When does a company need outside help with SharePoint?"
    a: "Typical moments are a migration from file servers or an older version, an intranet that employees do not use, permissions that nobody can explain, classic workflows that must be replaced, or a business process that has outgrown spreadsheets and needs an application."
  - q: "Should we hire a consultant or train an internal administrator?"
    a: "Both are usually needed. Day-to-day administration and content ownership should be internal. Outside help makes sense for work that is occasional and specialized, such as a migration or building an application, with a handover to the internal owner at the end."
---

A SharePoint consultant is an outside specialist hired to plan, fix or build something on Microsoft SharePoint that the internal team does not have the time or experience to do. The title is broad, and two people who use it may have very little overlap in what they can deliver. This article explains the kinds of work the role covers, the engagement models, how to evaluate a provider and where Kadmoon fits among them.

## Four different jobs under one title

**Information architecture and intranet design.** Deciding which sites exist, how they are grouped, what the navigation looks like, which metadata is used and who owns what. The output is a structure and a governance document, followed by the initial setup.

**Migration.** Moving content from file servers, older SharePoint versions, other tenants or other storage services. The work is inventory, mapping, tooling, pilot runs and verification, as described in [SharePoint data migration](/blog/sharepoint-data-migration).

**Administration, security and governance.** Reviewing sharing settings, permissions, external access, retention and site lifecycle. This is often requested after an audit finding or when content appears in search that should not be visible.

**Application development.** Building business processes on the platform: lists as data stores, Power Apps for screens, Power Automate for workflows and, where needed, custom web parts and integrations. This is software development, and it requires software development practices. The scope of this work is described in [SharePoint development](/blog/sharepoint-development).

Knowing which of the four you need is the first filter. A strong migration specialist is not necessarily the right person to design an approval application.

## Signs that outside help is justified

- Nobody can say who has access to a given site or why.
- Employees keep files on local drives because they cannot find anything on the intranet.
- A process runs on a chain of flows that only one employee understands.
- Classic workflows or old custom forms have stopped working or are scheduled for retirement.
- A list has grown to the point where views and apps return incomplete results.
- A file server is being decommissioned and has a date attached.

If the need is general training on the product, a consultant is probably unnecessary. Microsoft's own learning material and an internal champion are enough for [how to use SharePoint](/blog/how-to-use-sharepoint) at the user level.

## Engagement models

| Model | How it works | Fits when |
| --- | --- | --- |
| Hourly or daily rate | Time billed as used, scope adjusted along the way | The problem is not yet defined, or the work is advisory |
| Retainer | A set number of hours each month | Continuing administration and small changes |
| Staff augmentation | A specialist placed in your team under your direction | You have internal leadership and need capacity |
| Fixed scope and fixed price | A defined deliverable for an agreed amount | The outcome can be specified, such as an application or a migration |

Each model places the risk differently. With hourly billing, the client carries the risk of the work taking longer. With a fixed price, the provider does, which is why a fixed-price provider will insist on a precise scope before starting. The trade-offs are discussed in [fixed scope, fixed price software](/blog/fixed-scope-fixed-price-software).

## How to evaluate a SharePoint consultant

Ask for specifics, and judge the quality of the answers.

1. **What will exist when the engagement ends.** A list of deliverables: sites, lists, apps, flows, documentation, training. Vague answers here predict vague results.
2. **Where it is built and who owns it.** The work should be done in your tenant, under accounts your company controls, with flows and apps owned by a service account or shared ownership, never by the consultant's personal login.
3. **How the solution is documented.** A data model, a description of each flow and its trigger, the permission model, and the list of connections used.
4. **How limits are handled.** Ask how the design deals with large lists, delegation in Power Apps, flow run duration and throttling. A consultant with real project experience answers these from memory.
5. **What requires extra licensing.** Premium connectors, Dataverse and some features need licenses beyond the standard Microsoft 365 plans. The provider should identify this before building, and you should confirm it against current Microsoft terms.
6. **How it is tested and deployed.** Whether there are separate environments, how changes are moved to production and how a faulty change is rolled back.
7. **What happens after delivery.** Who fixes defects, for how long, and how your team is trained to maintain the result.
8. **When the provider would say no.** A good consultant can describe projects where SharePoint was the wrong platform and what was recommended instead.

Certifications and partner badges show that someone passed exams or met program criteria. They are a reasonable signal and no substitute for the answers above.

## Common mistakes when hiring

- Hiring for the product name without defining the job.
- Starting hourly work on an application with no written scope, and discovering the total after the budget is spent.
- Accepting a solution built under the consultant's own account.
- Treating an intranet as a technical project and assigning no content owners.
- Asking for a platform solution when the process needs a database and custom code, or the reverse.
- Skipping handover, so the company depends on the consultant for every change.

## Where Kadmoon fits

Kadmoon is a custom-software company. One of its service lines is business software on Microsoft 365, and within the four jobs above it does the fourth: building applications. A company whose main need is tenant administration, license management or a long-term advisory retainer should look for a specialist in that work.

For application work, our [Microsoft solutions](/services/microsoft-solutions) service builds in the client's own tenant with SharePoint, Power Apps, Power Automate and Teams, and adds custom code where the platform reaches its limit. Each build starts from a proven base, with advanced AI doing the heavy lifting and senior engineers reviewing every step. The scope and the [price](/pricing) are fixed before work begins, in the range of $15,000 to $100,000, with delivery in up to two months following the gated steps in [our method](/method). The client owns the code, and Kadmoon charges no per-seat license of its own. Microsoft licensing is separate and depends on the client's plan.

## When the platform is enough and when custom code is the better choice

Part of a SharePoint consultant's value is telling these two cases apart before any building starts. The platform is enough when the process has one main record type, a moderate volume, a few approval steps and users who all have Microsoft 365 accounts. In that case lists, a Power Apps form and a few flows are quick to deliver and easy to hand over.

Custom code is the better choice when the data is relational, when rules must be enforced on the server, when external users are involved, when performance at volume matters, or when the process is central to the business and needs a full audit trail. The application can still sign users in with their Microsoft 365 accounts and store documents in SharePoint, while the logic and records live in a database built for the purpose.

If you are considering a SharePoint consultant for a process that needs to become a working application, [book a 30-minute call](/contact). We will tell you whether it fits the platform, needs custom code, or is better handled by a different kind of provider.
