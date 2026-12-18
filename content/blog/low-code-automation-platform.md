---
title: "Low code automation platform: capabilities, limits and fit"
description: "What a low code automation platform does, the capabilities to compare, how licensing and governance affect the choice, and where custom software fits better."
category: "Internal Tools"
primaryKeyword: "low code automation platform"
tags: ["low code automation platform", "low code platform", "low code workflow automation tools", "low code development platform"]
takeaways:
  - "A low code automation platform combines a workflow designer, connectors, forms and a data store, so a process can be modeled visually and run without a full development project."
  - "The decisive criteria are connector coverage for your systems, how the platform handles errors and long-running work, the licensing model and the controls IT has over what is built."
  - "Low code suits internal processes of moderate complexity. Core processes with heavy rules, high volume or external users are usually better served by custom software."
faqs:
  - q: "What is a low code automation platform?"
    a: "It is software for building automated processes with visual tools in place of most hand-written code. A typical platform includes a workflow designer, prebuilt connectors to common systems, forms for human steps, a data store, and monitoring of what ran."
  - q: "What is the difference between low code and no code?"
    a: "No code tools aim to be used entirely without programming and are limited to what their building blocks offer. Low code tools add the option of expressions, scripts or custom components, which extends what can be built and requires more technical skill."
  - q: "Who should build on a low code platform?"
    a: "Simple automations can be built by trained business users. Processes that touch financial data, customer records or several systems should be built or reviewed by technical staff, with testing and a controlled release, even though the tool is visual."
  - q: "Does low code remove the need for developers?"
    a: "No. It reduces the amount of code for standard processes. Design, data modeling, integration, security and maintenance remain engineering work, and complex cases still need developers to extend the platform."
  - q: "Is Pega considered a low-code platform?"
    a: "Yes. Pegasystems presents its Pega Platform as a low-code platform for workflow automation and case management, aimed mainly at large organizations. Applications are defined mostly through visual models and configuration, and professional developers are still normally involved in integrations and complex rules."
---

A low code automation platform lets a company model a business process visually and run it automatically, using prebuilt connectors and components where traditional development would need code. Choosing a low code automation platform means judging more than the designer shown in a demonstration, because the costs and limits appear after the first few processes are live. This article explains what these platforms contain, how to compare them, where they stop, and when custom software is the better fit.

## What the platform contains

Products differ in emphasis, but most include the same parts.

- **Workflow designer.** A canvas where triggers, steps, conditions and loops are arranged. Some platforms follow a flowchart style and others a list of steps.
- **Connectors.** Prebuilt links to email, document storage, CRM, accounting, databases and many other products, plus a generic way to call any web API.
- **Forms and tasks.** Screens for the human parts of a process: submitting a request, approving, correcting data.
- **Data store.** Tables to hold the records of the process, so it does not depend on a spreadsheet.
- **Rules and expressions.** A formula language for calculations and decisions.
- **Monitoring.** A history of every run, with its inputs, outputs and errors.
- **Administration.** Environments, permissions, usage reports and policies on which connectors may be used.
- **Extension points.** Scripts, custom connectors or custom components for what the visual tools cannot express.

Many products now add AI features, such as extracting fields from documents or drafting a workflow from a description. They can save time on specific steps and should be tested on your own documents before being relied on.

## The kinds of product

The category is broad, and the label covers tools with different origins.

| Origin | Strength | Typical limit |
|---|---|---|
| Suite platforms, such as Microsoft Power Platform | Tight fit with the suite the company already uses | Less natural for systems outside the suite |
| Integration-first tools | Wide connector catalogs and quick setup | Light on forms, data and human tasks |
| Process management suites | Long-running, multi-department processes with formal modeling | Heavier to implement and license |
| Low code application development platform products | Full applications with data, screens and logic | Automation is one feature among many |
| Robotic process automation suites | Operating systems that have no API | Fragile when screens change |

Knowing which kind you are looking at explains most of a product's behavior. A broader introduction is in [what is low code](/blog/what-is-low-code).

## Capabilities to compare

1. **Connector coverage.** List your systems and check each one. Look at which operations each connector supports, since a connector that reads and cannot write may not be enough.
2. **Error handling.** Find out what happens when a step fails: whether the run retries, whether someone is alerted, and whether a failed run can be resumed from the failed step.
3. **Long-running processes.** An approval can wait days. Confirm how long a run may stay open and what happens at the limit.
4. **Human tasks.** Check reassignment, delegation during absence, reminders, escalation and whether approvers can act from email or a phone.
5. **Data model.** See whether the built-in store supports related tables, row-level security and reasonable volume.
6. **Testing and release.** Look for separate development and production environments, a way to move changes between them, and version history.
7. **Governance.** IT should be able to see every automation, who owns it and which connections it uses, and to restrict risky combinations of connectors.
8. **Extensibility.** When the visual tools are not enough, check what the next step is and what skills it needs.
9. **Limits.** Platforms cap runs, actions, payload sizes and API calls. Ask for the current figures for the plan you would buy.
10. **Exit.** Processes built on a platform generally cannot be exported to another. Understand what leaving would involve.

## Licensing

A low code automation platform is sold by user, by workflow or bot, by usage such as runs or tasks, or by a combination. Each model favors a different pattern of use. Per-user pricing suits a small group that uses many processes. Usage pricing suits low volume and becomes expensive at high volume. Features such as premium connectors, the data store and AI functions are often priced separately.

Model the cost for the first year and for a later year with more processes and more users, using current quotes from the vendor. The platform is a recurring cost for as long as the processes run.

## Where low code fits well

- request and approval processes: purchases, time off, access, expenses
- document routing and notifications
- onboarding and offboarding checklists across departments
- copying records between systems that have connectors, with light transformation
- scheduled reminders and periodic reports
- capture of data from forms into a structured store

A low code automation platform handles these well because they share a profile: internal users, moderate volume, rules that fit in a few conditions, and systems with good connectors. Further examples are in [business process automation](/blog/business-process-automation).

## Where it stops

- **Complex logic.** A process with dozens of branches and exceptions becomes a diagram nobody can read or test. The same logic in code is shorter and can be covered by automated tests.
- **High volume.** Per-run charges and throttling make large batch processing slow or costly.
- **Transactions.** Most visual tools cannot guarantee that several writes succeed or fail together.
- **External users.** Customers and suppliers need a designed interface, their own sign-in and often a different license.
- **Specific interfaces.** Forms are functional. Dense screens for people who work in the system all day are hard to produce.
- **Ungoverned growth.** Without ownership rules, a company accumulates hundreds of automations tied to individuals. This is a management problem more than a product one, and it appears on every platform.

## Common mistakes

- Selecting on the demonstration and not on a pilot with a real process and real systems.
- Automating a process as it is, including the steps that exist only because of the old manual method.
- Leaving each automation owned by the person who built it.
- Skipping error handling because the tool made the successful case easy.
- Putting a core, high-volume process on a tool priced by usage.

## When custom software is the better fit

Low code and custom development are complementary. A reasonable division is to keep supporting processes on the platform and to build the processes that define the operation.

A custom system is the better choice when the process has complex rules, when it carries high volume, or when customers or partners take part in it. The comparison between the two approaches is developed in [low code no code](/blog/low-code-no-code).

Kadmoon builds these systems as [internal tools](/services/internal-tools). Each build starts from a proven base, roughly half already built, and is tailored to how the client works. Advanced AI does the heavy lifting and senior engineers review every step, as described in [how we work](/method). Scope is fixed and delivery takes up to two months. Each system has an implementation fee and then a monthly subscription, hosted by Kadmoon, as explained on the [pricing](/pricing) page, and the client owns its data. For companies on Microsoft 365, we also build on Power Apps and Power Automate in the client's tenant and add custom code where that platform reaches its limit.

If you are comparing platforms, or have automations that have outgrown one, [book a 30-minute call](/contact). We will review the processes with you and say which belong on a platform and which should be built.
