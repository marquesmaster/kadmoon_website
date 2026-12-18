---
title: "System integration: patterns, planning and common pitfalls"
description: "System integration connects separate applications so they work as one. This guide covers the main patterns, how to plan the work and where projects go wrong."
category: "Custom Software"
primaryKeyword: "system integration"
tags: ["system integration", "integration system", "software integration system", "software and system integration"]
takeaways:
  - "The pattern chosen (point-to-point, hub, event-based or shared data) matters more than the tool, because it determines how the setup behaves as systems are added."
  - "Naming one system of record for each kind of data prevents most conflicts between connected applications."
  - "An integration plan should start from business processes that cross systems, and only then list the technical connections needed."
faqs:
  - q: "What is system integration?"
    a: "It is the work of connecting separate software applications, and sometimes hardware, so that data and processes flow between them without manual steps. The aim is for the company's systems to behave as a coordinated whole."
  - q: "What is a system integrator?"
    a: "A company that specializes in connecting products from different vendors and making them work together for a client. Integrators typically implement and configure existing products and build the connections between them."
  - q: "What is the difference between system integration and API integration?"
    a: "API integration is one technique: connecting two systems through their programming interfaces. System integration is the broader discipline of deciding which systems should be connected, in what pattern, with which system owning each kind of data."
  - q: "When is it better to replace systems than to integrate them?"
    a: "When several applications hold overlapping versions of the same core records and most of the integration effort goes into keeping them in agreement. In that case one system holding those records, connected outward to the rest, is often simpler to run."
  - q: "Why is system integration important?"
    a: "Without integration, the same data is typed into several systems, the copies drift apart, and people spend time reconciling them. Integration lets a record created in one system reach the others automatically, which reduces manual entry and errors and gives managers reports based on consistent data. It also lets a process that crosses departments continue without someone passing information along by hand."
  - q: "Can you give me five examples of systems?"
    a: "Five business systems that are commonly integrated are an ERP, a CRM, an accounting system, an e-commerce platform and a warehouse management system. Typical connections include sending online orders to the ERP, sending invoices to accounting, and returning stock levels and shipment status to the store and the CRM."
---

System integration is the discipline of making separate applications work together. A typical mid-sized company runs a CRM, an accounting or ERP system, an e-commerce or ordering channel, a payroll service and several department tools, each bought at a different time, and system integration is what lets an order, a customer or an invoice pass between them without being retyped. This article explains the levels at which systems can be connected, the main architectural patterns, how to plan the work and the pitfalls that recur.

## Why companies end up needing it

Applications are chosen one at a time, each to solve the problem of one department. Each brings its own database and its own idea of what a customer or a product is. After a few years the company has several partial copies of the same information, and people act as the connection between them: exporting, pasting, reconciling.

## Levels of integration

Systems can be joined at different levels, and a project usually combines them.

- **Data level.** Records are copied or synchronized between databases or through files. The systems remain unaware of each other. This suits reporting and bulk transfers.
- **Application level.** One system calls the functions of another through its interface, for example to create an invoice. This keeps each system's rules in force, because the data enters through the front door.
- **Process level.** A workflow spans several systems and something coordinates the steps, such as an order that must pass credit check, stock reservation and shipping.
- **Presentation level.** A single screen or portal shows information drawn from several systems, without the systems themselves being connected.

Application-level integration through APIs is the most common in current business software. The technique is explained in [API integration](/blog/api-integration).

## Architectural patterns

| Pattern | How it works | Strength | Limitation |
|---|---|---|---|
| Point-to-point | Each pair of systems is connected directly | Simple for two or three systems | Connections multiply as systems are added |
| Hub and spoke | Every system connects to a central hub that routes and transforms | One place to manage mappings and monitoring | The hub is a critical component |
| Event-based | Systems publish events and others subscribe | Senders and receivers are independent | Harder to trace a process end to end |
| Shared data store | Systems feed a common database or warehouse | Good for consolidated reporting | Does not coordinate transactions |
| Central operational system | One system holds the core records, others connect to it | Clear ownership of data | Requires building or adopting that central system |

Point-to-point is where most companies begin, and it is adequate at small scale. The difficulty appears with growth. With three systems there can be three connections. With six there can be fifteen, each with its own mapping and its own failure modes, and a change to one application affects every connection that touches it. That is the usual moment to move to a hub or to a central system.

## The system of record

The most useful single decision in any software integration system is naming the system of record for each kind of data. For customers, it might be the CRM. For products and prices, the ERP. For employees, the HR system. Other systems may hold copies, but changes are made in the system of record and flow outward.

Without this rule, two systems accept edits to the same field and each overwrites the other on the next synchronization. With it, conflicts have a defined answer. The rule also has an organizational side: a named department is responsible for the quality of each kind of data.

A related task is matching records. The same customer may have different identifiers in each application. A cross-reference table that links them is a basic component of any serious integration, and building it usually exposes duplicates that need cleaning first.

## Planning the work

A plan that starts from a list of applications tends to produce connections nobody uses. Starting from processes works better.

1. **List the processes that cross systems.** Lead to order, order to cash, purchase to pay, hire to payroll.
2. **Walk through each one.** Mark every point where data leaves one system and enters another, and how that happens today.
3. **Rank the handoffs.** Consider volume, error rate and the delay each one causes.
4. **Define each flow.** Source, destination, trigger, fields, system of record, frequency and failure handling.
5. **Check feasibility.** Confirm what each application's interface allows. Some products expose little, and that limits the design.
6. **Choose the pattern.** Decide between direct connections, a hub and a central system based on the number of flows and expected growth.
7. **Deliver in stages.** Start with the flow that removes the most manual work, run it in production and then add the next.

## Recurring pitfalls

- **Connecting before cleaning.** Integration spreads bad data faster. Duplicates and inconsistent codes should be dealt with first.
- **Two-way synchronization by default.** It is far harder than one-way flow and is often unnecessary once the system of record is defined.
- **No monitoring.** A flow that stops silently is discovered through its consequences, often weeks later.
- **Business rules hidden in the connections.** When pricing or approval logic lives inside integration scripts, nobody can find it later. Rules belong in a system with a clear owner.
- **Ignoring vendor changes.** Cloud products update their interfaces on their own schedule. Someone has to follow those notices.
- **Undocumented flows.** The person who configured them leaves and the knowledge leaves too.

## When integration is not the answer

Sometimes the number of applications is the problem. If four tools each hold part of the customer and order record, and the integrations exist mostly to keep them consistent, software and system integration effort is being spent on a structure that could be simplified. Replacing several overlapping tools with one operational system, and connecting it to the few that should remain (accounting, payments, payroll), reduces the number of flows and gives each record a single home. The decision follows the reasoning in [build vs buy software](/blog/build-vs-buy-software), and the ERP view of the same question is in [ERP integration](/blog/erp-integration). Where the system being replaced is old and poorly documented, see [migrating off a legacy system](/blog/migrating-off-a-legacy-system).

## How Kadmoon approaches it

Kadmoon builds the central operational system in the last row of the pattern table: a CRM, an [ERP](/services/erp), an internal tool or a project platform that holds the core records and connects to the applications the client keeps. Each build starts from a proven base, roughly half already built, which includes the components integrations rely on, such as a job queue with retries, a transfer log and alerts. The client-specific work is the data model, the rules and the mappings.

The flows are part of the fixed scope, each defined by source, destination, direction, frequency and failure handling. Delivery takes up to two months. Each system has an implementation fee and then a monthly subscription, hosted by Kadmoon, as explained on the [pricing](/pricing) page. The client owns its data. The steps are on the [process](/method) page.

Kadmoon is not a system integrator for large enterprise product rollouts. A company whose need is the implementation of a major packaged suite should engage a firm that specializes in that product.

To map the processes that cross your systems and see which pattern fits, [book a 30-minute call](/contact).
