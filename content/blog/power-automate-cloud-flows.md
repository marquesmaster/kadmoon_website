---
title: "Power Automate cloud flows: types, structure and limits"
description: "Power Automate cloud flows explained: the three flow types, triggers, actions, connectors, error handling, how they differ from desktop flows and their limits."
category: "Microsoft"
primaryKeyword: "power automate cloud flows"
tags: ["power automate cloud flows", "power automate flows", "power automate desktop flows", "power automate desktop vs cloud"]
takeaways:
  - "A cloud flow is a trigger followed by actions, and it comes in three types: automated by an event, started manually, or run on a schedule."
  - "Connectors define what a flow can reach, and the split between standard and premium connectors drives licensing."
  - "Production flows need error handling, an owner other than one person's account, and a solution so they can be moved and versioned."
faqs:
  - q: "What is a cloud flow in Power Automate?"
    a: "It is an automation that runs in Microsoft's cloud. It starts from a trigger, such as a new email, a form response or a schedule, and then performs actions in connected services, such as creating a record, sending a message or requesting an approval."
  - q: "What is the difference between cloud flows and desktop flows?"
    a: "Cloud flows communicate with services through connectors and APIs and need no computer of your own. Desktop flows run on a Windows machine and operate applications through the user interface. Desktop flows are used for systems that have no API."
  - q: "How many types of cloud flow are there?"
    a: "Three. Automated flows start when an event happens in a connected service. Instant flows start when a person presses a button or calls them from an app. Scheduled flows run at set times."
  - q: "Do cloud flows require a premium license?"
    a: "It depends on the connectors. Flows that use only standard connectors are generally covered by Microsoft 365 plans that include Power Automate. Premium and custom connectors require additional licensing. Confirm against Microsoft's current licensing documentation."
---

Power Automate cloud flows are automations that run in Microsoft's cloud and move data between services without anyone pressing a key. They are the part of Power Automate most companies use first, usually for a notification or an approval. This article explains the flow types, how a flow is structured, how cloud flows compare with desktop flows, the limits to plan for, and the practices that keep flows maintainable.

## The three types

Every cloud flow starts with a trigger, and the kind of trigger defines the type.

- **Automated flows** start when something happens in a connected service: an email arrives in a shared mailbox, a row is added to a table, a file is uploaded, a form is submitted.
- **Instant flows** start when a person asks. The request comes from a button in the mobile app, a selected item in a list, a message in Teams, a Power Apps screen or another flow.
- **Scheduled flows** run at set times, such as every weekday morning or every hour.

Some services push events to the flow as they happen. Others are checked at intervals, so a flow may start a little after the event. The trigger's documentation says which method it uses.

## The structure of a flow

A flow is read from top to bottom.

**Trigger.** The event that starts the run, with the data it provides.

**Actions.** Each action performs one operation in a service through a connector: get a row, create a file, post a message. The outputs of earlier steps are available to later steps as dynamic content.

**Connectors and connections.** A connector is the definition of what can be done with a service. A connection is a stored sign-in to that service for one account. Connectors are classed as standard or premium, and a company can add custom connectors for its own APIs. The class matters for licensing, so check it before designing around a connector.

**Control actions.** Conditions branch the flow. Switch handles several cases. Apply to each repeats steps for every element of an array. Do until repeats until a condition is met. Scope groups actions so they can be handled as a unit.

**Expressions.** Functions that transform data, such as formatting a date, joining text or reading a property from JSON. The details of branching are in [Power Automate condition](/blog/power-automate-condition).

**Run history.** Every run is recorded with the inputs and outputs of each step for a limited retention period. This is the main debugging tool.

## A worked example

A purchasing team receives supplier quotes by email in a shared mailbox.

1. The trigger fires when a message with an attachment arrives in the mailbox.
2. A condition checks that the subject contains a request number.
3. The attachment is saved to the document library folder for that request.
4. A row in the requests list is updated with the supplier name and the file link.
5. The buyer assigned to the request receives a Teams message with the link.
6. If any step fails, a scope configured to run after failure sends the error to the flow owner.

The flow uses only Microsoft 365 services, so it involves standard connectors. Adding a step that writes to an external ERP through its API would bring in a premium or custom connector.

## Power Automate desktop vs cloud

| | Cloud flows | Desktop flows |
| --- | --- | --- |
| Where they run | Microsoft's cloud | A Windows machine |
| How they reach systems | Connectors and APIs | The user interface, like a person |
| Typical targets | Microsoft 365, SaaS products, databases, web APIs | Legacy desktop applications, portals without an API |
| Sensitivity to change | Break when an API or schema changes | Break when a screen changes |
| Infrastructure needed | None | A registered machine, and credentials for it |

The two are combined when a process touches both worlds. A cloud flow receives the event, gathers the data and calls a desktop flow to type it into a legacy application. Power Automate desktop flows are covered in [Power Automate Desktop](/blog/power-automate-desktop).

## Limits to plan for

Microsoft documents limits for Power Automate cloud flows and adjusts them over time. The categories matter more than the numbers, which you should read in the current documentation.

- **Run duration.** A run cannot wait forever. Long approvals and long waits need a design that survives the timeout.
- **Request limits.** Each user or flow has an allowance of requests in a period, tied to the license. Loops over thousands of rows consume it quickly.
- **Throttling by connectors.** Each service limits how often it can be called. A flow that exceeds the rate is slowed or fails.
- **Loop and payload sizes.** Apply to each has a maximum number of items, and messages have a size limit.
- **Concurrency.** By default some loops run one item at a time, and triggers may run many instances in parallel. Both settings can be changed and both affect correctness.

A design that reads only the rows it needs, filters at the source and avoids nested loops stays well inside these limits for departmental workloads.

## Practices for flows that last

**Build inside solutions.** A solution packages flows with their connection references and environment variables, so they can be exported from a development environment and imported into production.

**Handle failure explicitly.** Group the main steps in a scope, add a second scope set to run after failure, and send the error with a link to the run. Without this, a failed run is visible only in the history.

**Name every step.** Renaming actions when you add them makes the flow readable months later. Some actions are harder to rename after other steps depend on them.

**Avoid personal ownership.** Add co-owners and decide which account holds production connections. A flow tied to one employee stops when that employee leaves.

**Keep flows small.** A flow with a hundred actions is hard to test. Child flows split a process into parts that can be reused.

**Guard against loops.** A flow that updates the record that triggered it needs a trigger condition so it does not start itself again.

More patterns are in [Power Automate examples](/blog/power-automate-examples).

## When the platform is enough and when custom code is the better choice

Power Automate cloud flows are enough when the process connects services that already have connectors, the logic fits in a readable sequence of steps, and the volume is that of a team or a department. Notifications, approvals, document routing and scheduled reminders are the natural territory.

Custom code is the better choice when the logic is dense, with many rules and exceptions that are easier to express and test as code, when volume makes request limits a daily concern, when several records must change together or not at all, or when the process needs its own screens and database. In those cases a small service or application does the work, and flows remain as the glue at the edges.

Kadmoon builds business software on [Microsoft 365](/services/microsoft-solutions) in the client's own tenant, with custom code where the platform reaches its limit. Scope and [price](/pricing) are fixed before work starts, and the client owns the result. If you want a second opinion on whether a process belongs in a flow, [book a 30-minute call](/contact).
