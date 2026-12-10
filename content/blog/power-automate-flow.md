---
title: "Power Automate flow: how one is built, tested and maintained"
description: "What a Power Automate flow is made of, how to build and test one step by step, the limits to expect, and the mistakes that cause flows to fail in production."
category: "Microsoft"
primaryKeyword: "power automate flow"
tags: ["power automate flow", "power automate", "microsoft power automate", "power automate desktop", "power automate array"]
takeaways:
  - "A flow is a trigger followed by actions. Most design problems come from a trigger that fires too often or on the wrong records."
  - "Run history shows the inputs and outputs of every step of every run, and it is the main tool for testing and for diagnosing failures."
  - "A flow that the business depends on needs error handling, a shared owner and connections that do not belong to one person's account."
faqs:
  - q: "What is a flow in Power Automate?"
    a: "It is an automated sequence defined in Microsoft Power Automate. It starts with a trigger, such as a new item in a SharePoint list, a schedule or a button, and then runs actions in order, such as sending an email, creating a record or starting an approval."
  - q: "What types of flow exist?"
    a: "Cloud flows run in Microsoft's service and are started by an event, a schedule or a manual action. Desktop flows automate clicks and keystrokes on a Windows computer for applications that have no API. Business process flows guide users through stages in apps built on Dataverse."
  - q: "Why did my flow stop running?"
    a: "The common causes are an expired or broken connection, an owner account that was disabled, a trigger that was turned off after repeated failures, or a change to the list or field the flow depends on. The run history and the flow's status page show which one applies."
  - q: "Do I need a paid license to build a flow?"
    a: "Many Microsoft 365 plans include Power Automate rights for flows that use standard connectors. Premium connectors, custom connectors and some other features need additional licensing. Check the current Microsoft licensing documentation for your plan."
  - q: "Is Power Automate being phased out?"
    a: "No. Microsoft continues to develop Power Automate and has not announced a retirement. Specific connectors, actions and older features are deprecated from time to time, which can stop individual flows from running, so owners should follow Microsoft's deprecation notices and update affected flows."
  - q: "Is Power Automate difficult to learn?"
    a: "Simple flows are easy to learn: a trigger, a few actions and a template are enough to automate a notification or an approval. Flows with expressions, loops, conditions, error handling and JSON data take longer, and require the same care with data structures and testing that programming does."
---

A Power Automate flow is an automated sequence that starts when something happens and then carries out a series of steps without a person doing them by hand. Building a Power Automate flow takes minutes for a simple notification and considerably more care for a process the business depends on. This article explains the parts of a flow, how to build and test one, the limits to plan for, and the mistakes that cause failures later.

## The parts of a flow

Every flow has the same structure.

- **Trigger.** The event that starts a run. Examples are an item created in a SharePoint list, an email arriving in a mailbox, a form response, a time on a schedule, or a button pressed by a user.
- **Actions.** The steps that run after the trigger: create a record, send a message, start an approval, update a file.
- **Connectors.** Each trigger and action belongs to a connector, which is the link to a service such as SharePoint, Outlook, Teams or a third-party product. A connector is used through a connection, which holds the credentials of a specific account.
- **Dynamic content and expressions.** Values produced by earlier steps can be used in later steps. Expressions transform them, for example formatting a date or taking the first item of a list.
- **Control steps.** Conditions, switches, loops and scopes decide which actions run and in what order.

For a general introduction to the product, see [what is Power Automate](/blog/what-is-power-automate).

## Types of flow

Microsoft Power Automate groups flows into a few types.

| Type | Starts when | Typical use |
|---|---|---|
| Automated cloud flow | An event occurs in a connected service | Route a new request for approval |
| Instant cloud flow | A user presses a button or selects an item | Generate a document for the selected record |
| Scheduled cloud flow | A set time or interval arrives | Send a weekly reminder for overdue items |
| Desktop flow | A cloud flow or a user starts it | Type data into an application that has no API |

Cloud flows cover most business needs. Power Automate Desktop exists for the cases where the only way into a system is its screen, and it is covered in [Power Automate Desktop](/blog/power-automate-desktop).

## Building a flow step by step

Take a simple Power Automate flow as the example: when a purchase request is added to a SharePoint list, ask the requester's manager to approve it and record the decision.

1. **Sign in to Power Automate** with your work account and create a new automated cloud flow.
2. **Choose the trigger.** Search the SharePoint connector for the trigger that fires when an item is created, then select the site and the list.
3. **Get the manager.** Add the action from the Office 365 Users connector that returns a user's manager, and pass it the requester from the trigger.
4. **Start the approval.** Add the approval action that starts a request and waits for the answer. Fill in the title, assign it to the manager's email and include the request details.
5. **Add a condition** on the outcome of the approval.
6. **Update the item.** In each branch, update the list item with the status, the approver and the date, and notify the requester.
7. **Name every step** so that another person can read the flow.
8. **Save and test** with a real item.

Menu labels and action names change between releases, so search by what the action does if the name you expect is not there.

## Working with lists of records

Many flows process several records at once, such as all open tasks or all rows of a spreadsheet. The action that reads them returns an array, and the flow uses a loop to act on each element. A Power Automate array can also be filtered, sorted into a table for an email, or reduced to selected fields with the data operation actions.

Two habits keep these flows fast. Filter at the source, by passing a filter to the action that reads the records, so the flow does not retrieve everything and discard most of it. Avoid placing slow actions inside large loops when a single batch action can do the same work.

## Testing and run history

Each run of a Power Automate flow is recorded. Opening a run shows every step, whether it succeeded, how long it took, and the exact inputs and outputs. This is where problems are found:

- A step that failed shows the error returned by the service.
- A condition that took the wrong branch shows the values it compared.
- A loop that ran more times than expected shows what it received.

The test function can rerun the flow with the data of a previous run, which avoids creating a new record for every attempt. Test the unusual cases as well as the normal one: a requester with no manager, a blank field, an attachment that is too large, a rejection.

## Limits to plan for

Flows run inside service limits. There are limits on the number of actions an account can run in a period, on how long a single run can last, on message and file sizes, and on how many items a loop will process. Connectors also throttle requests when called too quickly. These values depend on the license and change over time, so check the current Microsoft documentation and not a number quoted in an old forum post.

Licensing is the other boundary. Connectors are classed as standard or premium. Flows that use premium connectors, custom connectors or the HTTP action need licensing beyond what most Microsoft 365 plans include.

## Mistakes that cause failures in production

- **Personal ownership.** The flow and its connections belong to one employee. When that account is disabled, the flow stops. Add co-owners and use a dedicated service account for connections where your policies allow it.
- **Triggers that fire on everything.** A flow that runs on every change to a list, including its own updates, can loop. Trigger conditions limit runs to the records that matter.
- **No error handling.** By default a failed step ends the run. Configure what runs after a failure, so that someone is notified and the record is marked.
- **Hardcoded values.** Site addresses, email addresses and IDs typed into steps make the flow hard to move or change. Keep them in variables or in a configuration list.
- **No documentation.** A flow with steps called Condition 4 and Apply to each 2 cannot be maintained by anyone else.

## When a flow is enough and when custom code is better

A Power Automate flow is the right tool for approvals, notifications, document routing and data movement between services that have connectors, at moderate volume. Most small and mid-sized companies can run a large share of their internal processes this way.

Custom code is the better choice when the logic is complex enough that the flow becomes hundreds of steps, when volume is high and the limits are reached, when transactions must fully succeed or fully roll back, or when processing has to be fast. In those cases a small service, often called from a flow, does the heavy work and the flow keeps the orchestration.

In our [Microsoft solutions](/services/microsoft-solutions) work we build flows inside the client's own tenant, with shared ownership, error handling and documentation, and we add custom code where the platform reaches its limit. Scope and [price](/pricing) are fixed before the build starts. If you have a process that should run on its own and currently depends on someone remembering it, [book a 30-minute call](/contact).
