---
title: "Scope of work: what it contains and how to write one"
description: "A scope of work defines what a supplier will deliver, by when and under which conditions. This guide covers its sections, a software example and common errors."
category: "Custom Software"
primaryKeyword: "scope of work"
tags: ["scope of work", "it scope of work", "scope of work templates", "scope of the work"]
takeaways:
  - "The document is complete when a third person could read it and decide whether a delivered item was included or not."
  - "The exclusions and assumptions sections prevent more disputes than the list of deliverables does."
  - "For software, each deliverable should be written as something a user can do or a record the system keeps, with an acceptance check."
faqs:
  - q: "What is a scope of work?"
    a: "It is the part of an agreement that describes the work to be done: the deliverables, the schedule, the responsibilities of each party, the acceptance criteria and what is excluded. It is the reference both sides use to decide whether the work is complete."
  - q: "Who writes the scope of work?"
    a: "Usually the supplier drafts it, because the supplier knows how the work breaks down, and the client reviews and corrects it. Both sides should sign the final version. A scope written by only one party tends to carry that party's assumptions."
  - q: "How detailed should it be?"
    a: "Detailed enough that an item can be checked as delivered or not delivered. A line such as reporting module is too vague. A line that names each report, its filters and its export formats can be verified."
  - q: "What happens when the scope needs to change?"
    a: "The change is written down, its effect on price and schedule is estimated, and both parties approve it before work begins. The procedure for this should be part of the original document."
  - q: "What is another term for scope of work?"
    a: "The closest term is statement of work, and both are abbreviated SOW. In many companies the statement of work is the full contractual document and the scope of work is one section inside it, while other companies use the two terms for the same thing. Project scope and scope statement are also used."
  - q: "Can you provide an example of a scope of work?"
    a: "A scope of work for a customer portal could state that the supplier will deliver login, order history, invoice download and a support request form, integrated with the existing ERP, within eight weeks. It would also list exclusions such as a mobile app, the acceptance criteria for each item, and what the client must provide."
  - q: "What are some examples of scope?"
    a: "In a software project, scope items include the features to be built, the integrations with other systems, the data to be migrated, the user roles, and the documentation and training to be delivered. Items stated as out of scope, such as additional languages or a mobile app, are part of the definition as well."
---

A scope of work is the written definition of what a supplier will deliver to a client. It appears in construction, consulting, marketing and software contracts, and in each case it answers the same questions: what will be produced, when, by whom, and how both sides will know it is finished. This article explains the sections the document should have, shows how they apply to a software project, and lists the errors that most often lead to disputes.

## What the document is for

The scope serves three purposes. It lets the supplier estimate the work and commit to a price or a budget. It lets the client compare proposals from different suppliers on the same basis. During the project, it is the reference for deciding whether a request is part of the agreement or a change to it.

It is often confused with the statement of work. In many companies the statement of work is the full contractual document, and the scope is one section inside it. In others the two terms are used for the same thing. The distinction is explained in [scope of work vs statement of work](/blog/scope-of-work-vs-statement-of-work). What matters is that the content below exists somewhere in the signed agreement.

## The sections it should contain

Scope of work templates differ in layout, but a complete one has these parts.

- **Background and objective.** Two or three paragraphs on why the work is being done and what result the client expects. This helps interpret the rest when a detail is ambiguous.
- **Deliverables.** The list of things the supplier will hand over. Each item should be concrete enough to verify.
- **Schedule and milestones.** Dates or durations for each stage, and what is delivered at each milestone.
- **Responsibilities.** What the supplier does and what the client must provide: access, data, decisions, people available for review.
- **Assumptions.** Conditions the estimate depends on, such as the number of users, the systems to be connected or the state of the existing data.
- **Exclusions.** Items that a reasonable reader might expect and that are not included.
- **Acceptance criteria.** How each deliverable will be checked and how long the client has to review it.
- **Change procedure.** How a new request is described, priced and approved.
- **Price and payment.** The amount, the payment events and what each payment is tied to.

## An example for a software project

An IT scope of work is harder to write than one for physical work, because software deliverables are not visible until they exist. The usual error is describing modules by name. Compare two ways of writing the same item.

Vague version: "Customer management module with reporting."

Verifiable version:

- Users can create, edit and archive customer records with the fields listed in Annex A.
- A customer record shows its contacts, open quotes, orders and the history of interactions.
- Users with the manager role can reassign customers between sales representatives, and the change is logged.
- The system produces three reports (pipeline by stage, sales by representative, inactive customers), each filterable by date range and exportable to spreadsheet format.
- Customer records are imported once from the current spreadsheet, after cleaning by the client, up to the volume stated in the assumptions.

The second version can be estimated, tested and accepted line by line. It also exposes decisions early. Writing it forces the client to say which fields exist, who can reassign customers and which reports are needed.

For a system of any size, the deliverables section references more detailed material: a list of screens, the roles and their permissions, the integrations with the direction of each data flow, and the data to be migrated. Larger projects separate this detail into a [software requirements specification document](/blog/software-requirements-specification-document) and keep the scope as a summary that points to it.

## Assumptions and exclusions

These two sections are where experienced suppliers and clients spend their review time. An assumption states a fact the estimate depends on. An exclusion states a boundary.

Examples of useful assumptions:

- The accounting system exposes an API that allows invoices to be created.
- The client will provide test data and a person to review each delivery within the agreed period.
- The system will be used in English only.

Examples of useful exclusions:

- A native mobile application is not included. The system is a responsive web application.
- Changes to the existing accounting system are not included.
- Content writing and photography for the public pages are not included.

When an assumption turns out to be false, the change procedure applies. Without the assumption on paper, the same situation becomes an argument about who should have known.

## Common errors

1. **Describing activities in place of results.** "Develop the dashboard" describes effort. "The dashboard shows these six indicators, updated hourly" describes a result.
2. **Leaving acceptance undefined.** If nothing says how a delivery is approved, approval can be withheld indefinitely or assumed too early.
3. **Omitting the client's obligations.** Late access, late data and late feedback are the most frequent causes of delay, and they need to be visible in the document.
4. **Using open words.** Terms such as "etc.", "as needed" and "including but not limited to" inside a deliverable make it unbounded.
5. **No change procedure.** Changes will happen. A scope without a procedure for them invites informal agreements that nobody recorded.
6. **Copying a template unchanged.** A template gives the structure. The content has to come from the actual project.

## How the scope connects to price

The level of detail determines which commercial models are possible. With a precise scope, a supplier can commit to a fixed price, because the work is bounded. With a loose one, the only honest options are hourly billing or a paid discovery phase to produce the precise version. The link between the two is explained in [fixed price contract](/blog/fixed-price-contract).

This is how Kadmoon works. Before a build starts, the scope is written as screens, records, rules, reports and integrations, each one checkable, with assumptions and exclusions stated. Because every build starts from a proven base that is roughly half already built, much of the scope refers to components that exist and whose behavior is known, which makes the remaining tailoring easier to define. The price is fixed against that document, from $15,000 to $100,000, with delivery in up to two months. The systems covered include CRM, ERP, [management and internal tools](/services/internal-tools), project platforms and websites. The stages are described on the [process](/method) page and the ranges on the [pricing](/pricing) page.

If you have a project to define and want help turning it into a scope that can be priced, [book a 30-minute call](/contact).
