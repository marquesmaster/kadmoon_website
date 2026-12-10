---
title: "What is Power Automate? Flows, connectors and limits explained"
description: "What is Power Automate: how Microsoft's automation service works, the types of flows, what connectors do, how licensing is structured, and where it stops."
category: "Microsoft"
primaryKeyword: "what is power automate"
tags: ["what is power automate", "power automate", "microsoft power automate", "power platform", "power apps"]
takeaways:
  - "Power Automate is Microsoft's service for automating work between applications, built from a trigger that starts a flow and actions that run in sequence."
  - "Cloud flows cover most business automation through connectors, while desktop flows automate applications that have no API by operating their screens."
  - "Flows fit linear, event-driven processes. Processes with heavy logic, high volume or strict error handling are often better served by custom code."
faqs:
  - q: "What is Power Automate used for?"
    a: "It is used to automate repetitive steps between applications, such as routing approvals, sending notifications, copying data from a form into a list, saving email attachments to a library, or running a scheduled report."
  - q: "Is Power Automate included in Microsoft 365?"
    a: "Most Microsoft 365 business and enterprise plans include the right to build flows with standard connectors. Premium connectors, custom connectors and some desktop flow scenarios require a separate Power Automate license. Confirm the details against your own plan, because Microsoft changes licensing terms."
  - q: "What is the difference between Power Automate and Power Apps?"
    a: "Power Apps builds the screens people use to view and enter data. Power Automate runs the process behind those screens, such as an approval or a notification. The two are usually used together."
  - q: "Do you need to be a developer to use Power Automate?"
    a: "No. Simple flows can be built by a business user from a template. Flows with expressions, loops, error handling and many branches need someone comfortable with data structures and testing, even if no code is written."
  - q: "Is Power Automate paid?"
    a: "Partly. Building flows with standard connectors is covered by the usage rights in most Microsoft 365 business and enterprise plans, so many companies use it at no extra charge. Premium connectors, custom connectors, HTTP requests and some desktop automation scenarios need an additional Power Automate license. Check your own plan, because Microsoft changes the terms."
  - q: "Is Power Automate being phased out?"
    a: "No. Microsoft continues to develop Power Automate as its automation service within the Power Platform and has not announced a retirement. Individual connectors, actions and older features are deprecated from time to time, so teams should follow Microsoft's deprecation notices and update affected flows."
  - q: "Is Power Automate actually good?"
    a: "It works well for linear, event-driven processes between Microsoft 365 applications and other services that have connectors, such as approvals, notifications and copying data between systems. It is a weaker fit for processes with heavy logic, high volume or strict error handling, which are often better served by custom code."
---

The short answer to what is Power Automate is that it is Microsoft's service for automating repetitive work between applications. A user defines an event that starts the automation and the steps that follow, and the service runs them without anyone clicking. This article explains how it works, the types of flows, what connectors and licensing mean in practice, where the tool reaches its limits, and how to decide whether a process belongs in a flow or in custom code.

## How a flow works

An automation in Microsoft Power Automate is called a flow. Every flow has the same structure:

- **A trigger.** The event that starts the flow. Examples are a new item in a SharePoint list, an email arriving in a shared mailbox, a form response, a button pressed in an app, or a time on a schedule.
- **Actions.** The steps that run after the trigger. Each action does one thing: send an email, create a row, start an approval, update a file, call another service.
- **Control steps.** Conditions, loops over a set of records, parallel branches and scopes that group actions. These decide which actions run and in what order.

Data produced by one step is available to the steps after it. The name of the person who submitted a form can be placed in the subject line of an email three steps later. When the built-in fields are not enough, expressions let the builder format dates, combine text or do arithmetic.

Flows are built in a browser. The user signs in to the Power Automate portal with a work account, chooses a trigger, and adds actions in a visual designer.

## The types of flows

People who ask what is Power Automate often expect a single tool. It is a group of related ones.

| Type | What starts it | Typical use |
| --- | --- | --- |
| Automated cloud flow | An event in a connected service | Notify a manager when a request is created |
| Instant cloud flow | A person pressing a button | Send a standard reply, start an approval on a selected file |
| Scheduled cloud flow | A time or recurrence | Send a weekly summary, archive old records nightly |
| Desktop flow | A cloud flow or a person | Operate a legacy application that has no API |

Cloud flows run on Microsoft's servers and talk to other services through their APIs. Desktop flows are robotic process automation: they run on a Windows machine and operate an application's interface the way a person would, by clicking and typing. Desktop flows are useful for old systems and fragile by nature, because a change to the screen layout can break them. The details are in our article on [Power Automate Desktop](/blog/power-automate-desktop).

## Connectors

A connector is a packaged link to a service. It gives the flow a set of triggers and actions for that service without the builder needing to know its API. There are connectors for Microsoft products such as SharePoint, Outlook, Teams, Excel and Dataverse, and for a large number of third-party products.

Two distinctions matter:

- **Standard and premium.** Microsoft classifies each connector. Standard connectors are available with the usage rights included in most Microsoft 365 plans. Premium connectors need an additional license.
- **Prebuilt and custom.** When no connector exists for a system, a custom connector can be defined for any service with a web API, or the flow can make HTTP requests directly. Both options fall under premium licensing.

This classification changes over time, so check the current Microsoft documentation before designing a process around a specific connector.

## Licensing in general terms

Power Automate is licensed in three broad ways: usage rights that come with Microsoft 365, licenses assigned to a user, and licenses assigned to a flow or process. Which one applies depends on the connectors used, who runs the flow and whether desktop automation is involved. Each plan also has limits on how many requests a user or flow can make in a period.

We do not quote Microsoft prices or limits here because they change. The practical advice is to list the connectors a process needs before building it, and confirm that your plan covers them. A flow that works in a test and then requires a license for every person who triggers it is a common surprise.

## Where it sits in the Power Platform

Power Automate is one part of the Microsoft Power Platform. Power Apps builds the screens, Power Automate runs the processes, and Dataverse or SharePoint lists hold the data. A typical small solution has a list that stores requests, an app or form where people submit them, and a flow that routes each request for approval. The overview is in [what is Power Platform](/blog/what-is-power-platform).

## What it does well and where it struggles

Power Automate is a good fit for processes with these characteristics:

- A clear starting event and a short sequence of steps.
- Data that already lives in Microsoft 365 or in a service with a connector.
- Moderate volume, where a delay of seconds or minutes is acceptable.
- Logic a business analyst can read on one screen.

It becomes hard to maintain in other cases:

- **Complex logic.** Nested conditions and loops inside loops are difficult to read, test and change in a visual designer.
- **High volume.** Loops over thousands of records are slow, and request limits apply.
- **Error handling.** Retries and failure branches exist, but they must be added by hand to each flow. Many flows in production have none, and fail without anyone noticing.
- **Ownership.** A flow belongs to the person who created it and runs with that person's connections. When the owner leaves the company, the flow can stop. Shared ownership and service accounts need to be planned.
- **Change control.** Moving a flow from a test environment to production with versioning requires solutions and a deliberate process that small teams often skip.

## Getting started in a sensible order

Once it is clear what is Power Automate and what it is not, the first flow should be chosen with care. Pick a process that is annoying and low risk, such as saving attachments from a mailbox to a library. Start from a template, read every step it created, and run it with test data. Rename each action so the flow is readable later. Add a step that notifies someone when the flow fails. Only after that, move to processes that touch money, customers or compliance records. Common starting points are listed in [Power Automate examples](/blog/power-automate-examples).

## When the platform is enough and when custom code is better

Power Automate is enough when the process is linear, the data is in Microsoft 365, the volume is moderate and someone in the company can own the flows. In that situation, buying or building something else adds cost without adding value.

Custom code is the better choice when the process has many rules, when it must handle large volumes or respond immediately, when failures need precise handling and an audit trail, or when the automation is the core of how the company operates. In those cases the logic belongs in a tested service that the company owns, and flows are kept for the simple steps around it.

Kadmoon builds [business software on Microsoft 365](/services/microsoft-solutions) in the client's own tenant: SharePoint, Power Apps and Power Automate where they fit, and custom code where the platform stops. Each build has a fixed scope and a [fixed price](/pricing) between $15,000 and $100,000, is delivered in up to two months, and the client owns the result. Microsoft licensing is separate and depends on the client's plan. If you are deciding whether a process belongs in a flow or in a built system, [book a 30-minute call](/contact) and we will review it with you.
