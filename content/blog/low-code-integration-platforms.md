---
title: "Low code integration platforms: how they work and when to use one"
description: "How low code integration platforms connect business systems, what to check before buying one, where they fall short, and when a custom integration is better."
category: "Custom Software"
primaryKeyword: "low code integration platforms"
tags: ["low code integration platforms", "low-code integration platform", "system integration", "api integration"]
takeaways:
  - "These platforms supply connectors, a visual mapper and a hosted runtime, which shortens the work of linking common cloud systems with simple rules."
  - "The connector hides the API but not the design questions: which system owns each record, how duplicates are matched, and what happens when a transfer fails."
  - "Flows that carry the operation, with matching rules, high volume or a legacy system, are usually more dependable as custom code the company owns."
faqs:
  - q: "What is a low-code integration platform?"
    a: "It is a hosted service for connecting applications without writing most of the code. It offers prebuilt connectors, a visual tool for mapping fields from one system to another, triggers and schedules, and a log of what was transferred. The category is also called integration platform as a service."
  - q: "How is it different from an automation tool?"
    a: "The two overlap. Automation tools focus on tasks and notifications started by a person or an event. Integration platforms focus on keeping records in agreement between systems, with stronger mapping, batch handling, error queues and monitoring."
  - q: "Can business users build integrations on these platforms?"
    a: "They can build simple one-way flows. Integrations that create financial records, sync in two directions or match records by rules need someone who understands data modeling and the APIs involved, even though the tool is visual."
  - q: "When is a custom integration better than a platform?"
    a: "When the logic is complex, when volume makes usage pricing costly, when one system has no connector or a poor one, or when the company wants to own the integration as code with tests and no recurring platform fee."
---

Low code integration platforms connect business applications through prebuilt connectors and a visual designer, so that records move between systems without custom code for each link. Companies evaluate low code integration platforms when the number of cloud products in use grows and people start retyping the same data into several of them. This article explains how these platforms work, what to check before buying one, where they fall short, and when a custom integration is the better option.

## What the platform provides

An integration, however it is built, needs five things: a way to authenticate with each system, a way to know when something changed, a mapping from one data structure to another, a place to run, and a record of what happened. A low-code integration platform packages all five.

- **Connectors.** Each one handles authentication and exposes the operations of a product, such as create invoice or find customer, as configurable steps.
- **Triggers.** A flow starts when the source system reports an event, when a schedule fires, or when the platform detects new records by polling.
- **Mapper.** A screen where fields of the source are linked to fields of the destination, with functions for formatting dates, combining text, looking up values and applying conditions.
- **Runtime.** The vendor hosts and scales the execution. Some products also offer an agent installed inside the company network to reach on-premises systems.
- **Monitoring.** A history of runs, with failed records and the reason for each failure.

## How a flow is built

Take a common case: a won deal in the CRM should create a customer and a sales order in the accounting or ERP system.

1. Connect both systems by signing in through each connector.
2. Choose the trigger: deal stage changed to won.
3. Add a step that searches the destination for an existing customer.
4. Add a branch: if found, use it, and if not, create it.
5. Map the deal lines to order lines, translating product codes and tax settings.
6. Create the order and write its number back to the deal.
7. Define what happens on failure.
8. Test with real records, then turn the flow on.

The visual steps take hours. The questions inside steps 3, 5 and 7 take the real effort, and no platform answers them for you. The key for matching a customer has to be chosen (tax ID, email or name). A product in the deal may not exist in the ERP. The order may be created and the write-back may then fail. These are the same design decisions described in [system integration](/blog/system-integration).

## The range of products

Low code integration platforms run from light tools to enterprise suites.

| Tier | Typical user | Characteristics |
|---|---|---|
| Task automation tools | Business users | Very wide connector catalogs, simple linear flows, priced by tasks run |
| Mid-range integration platforms | Operations and IT staff | Better mapping, branching, error queues, batch processing |
| Enterprise integration suites | Integration teams | API management, on-premises agents, governance, formal deployment |
| Embedded integration inside a product | Users of that product | Prebuilt links to popular products, limited to what the vendor designed |

Pricing follows the tier. Light tools charge by volume of tasks. Larger platforms charge by connections, flows or an annual subscription sized to the company. Get current quotes, and estimate volume honestly, because a flow that runs for every order line consumes far more than one that runs for every order.

## What to check before buying

- **Depth of each connector.** Confirm that the specific objects and operations you need are supported, including custom fields. A connector listed in the catalog may cover only part of the product's API.
- **Two-way sync.** If records can change on both sides, check how the platform prevents loops and resolves conflicts.
- **Batch and pagination.** Ask how the platform handles loading thousands of records, for an initial sync or a nightly job.
- **Error handling.** Look for automatic retries, a queue of failed records that can be corrected and resubmitted, and alerts to a person or channel.
- **Idempotency.** Check that rerunning a failed flow does not create duplicates.
- **Environments and versions.** You need a way to test changes without touching live data, and to roll back.
- **Security.** Find out where credentials are stored, who can view payload data in logs, and how long logs are kept. If the data is regulated, confirm requirements with your compliance or legal advisers.
- **Rate limits.** Both the platform and the connected systems cap requests.
- **Exit.** Flows are stored in the vendor's format. Moving to another tool means rebuilding them.

## Where these platforms fall short

- **Logic that does not fit a mapper.** Allocation rules, pricing calculations, matching payments to invoices and merging records from three sources become long chains of steps that are difficult to test.
- **Volume.** Usage pricing and per-record processing make large data loads slow and expensive.
- **Legacy and niche systems.** Without a connector, the platform falls back to generic web requests, files or database queries, and most of the convenience is lost.
- **Consistency across steps.** If step four fails after step three wrote data, the platform does not undo step three. Compensation has to be designed by hand.
- **Hidden ownership.** Flows built by one person under a personal account stop when that account is closed.
- **Sprawl.** Dozens of small flows between the same systems, each built for one need, become harder to understand than one designed integration.

## When custom integration is better

One of the low code integration platforms is the right choice for standard flows between well-supported cloud products with light transformation. Many companies should use one for exactly that and stop there.

Custom code is the better choice for the flows the business runs on. In code, the matching rules are explicit and covered by automated tests. Failures are handled the way the process requires, with a queue, retries and a screen where staff correct rejected records. Volume costs only hosting. The logic can be changed without a platform's limits. The work is described in [API integration](/blog/api-integration) and [ERP integration](/blog/erp-integration).

There is also a structural alternative. When a company finds itself connecting five products with complex rules, the integrations have become a system. It may be simpler to build one application that holds the core records and connects outward to accounting, payments and shipping, which is the reasoning set out in [build vs buy software](/blog/build-vs-buy-software).

## How Kadmoon scopes integration work

Integrations are part of every system we build, whether an [ERP](/services/erp), a [CRM](/services/crm) or an [internal tool](/services/internal-tools). For each flow we document the system that owns the record, the direction, the frequency, the mapping rules and the failure handling, and we check each API before committing. The result is included in a fixed scope, delivered in up to two months. Each system has an implementation fee and then a monthly subscription, hosted by Kadmoon, as explained on the [pricing](/pricing) page. The steps are in [how we work](/method).

If you are choosing between a platform and a build, or your current flows fail without anyone noticing, [book a 30-minute call](/contact). We will map the flows with you and say which a platform handles well and which should be built.
