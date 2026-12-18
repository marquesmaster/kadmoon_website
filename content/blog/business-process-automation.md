---
title: "Business process automation: where to start and how to run it"
description: "Business process automation explained: what it covers, how to pick processes, how to redesign before automating, technology options and how to measure it."
category: "Internal Tools"
primaryKeyword: "business process automation"
tags: ["business process automation", "automation of business process", "business process automation softwares", "process improvement", "Internal Tools"]
takeaways:
  - "Business process automation follows a method: select a process, map it, simplify it, automate it, then measure it."
  - "Automating a process without redesigning it first preserves its unnecessary steps and makes them harder to remove later."
  - "The technology choice follows from the process: built-in features for simple cases, workflow or integration tools for standard ones, and custom software for core processes with company-specific rules."
faqs:
  - q: "What is business process automation?"
    a: "It is the use of software to carry out the repeatable steps of a business process, such as routing, data entry, calculations, notifications and updates between systems, so that people handle only the steps that need judgment."
  - q: "What is the difference between business process automation and workflow automation?"
    a: "Workflow automation usually refers to automating a specific sequence of tasks. Business process automation is broader and covers the end-to-end process across departments and systems, including its redesign and measurement."
  - q: "Which business processes should be automated first?"
    a: "Processes that run often, follow stable rules, involve handoffs between people or systems and have a visible cost when they go wrong. Invoice processing, order entry, onboarding and recurring reporting are common starting points."
  - q: "How do you measure whether automation worked?"
    a: "Record a baseline before the change: time from start to finish, hands-on time per case, error or rework rate and volume handled. Then measure the same figures after go-live under comparable conditions."
  - q: "Is RPA still relevant in 2026?"
    a: "Yes, in a narrower role. Robotic process automation remains useful when a system has no interface for integration and the only way to reach it is through its screens. Where an API exists, a direct integration is more stable, because screen-based automation breaks when the screen changes. RPA is best treated as a bridge."
  - q: "Is BPM still relevant?"
    a: "Yes. Business process management is the discipline of describing, measuring and improving how work flows through a company, and automation depends on it. A process that has not been mapped and simplified first tends to be automated with its existing flaws. The tools have changed, but the analysis that comes before automation has not."
---

Business process automation means using software to perform the repeatable parts of how a company operates, from a request arriving to the work being completed and recorded. It is often presented as a product purchase, but the results depend mostly on the choices made before any tool is selected. This article explains what business process automation covers, how to choose and prepare a process, the technology options, and how to measure and maintain what is automated.

## What it covers

A business process is a series of steps that produces a result for a customer or for the company: an order fulfilled, an invoice paid, an employee hired, a claim settled. The steps are performed by different people and systems, and the delays and errors tend to sit in the handoffs between them.

Automation can act on several kinds of step.

- **Routing.** Sending the case to the right person or team based on rules.
- **Data capture.** Collecting information once, in structured form, at the start.
- **Data transfer.** Moving information between systems without retyping.
- **Calculation and validation.** Applying prices, checks and business rules.
- **Documents.** Generating, sending and filing them.
- **Notification and follow-up.** Reminding, escalating and informing the customer.
- **Recording.** Keeping the history of each case.

Steps that require judgment, negotiation or responsibility stay with people. A realistic goal for the automation of business process work is that staff spend their time on those steps and on exceptions.

## Choosing the process

A company can list dozens of candidates. A short assessment narrows them.

| Criterion | Question to ask | Good sign |
| --- | --- | --- |
| Volume | How many cases per week or month | Frequent enough that small savings per case add up |
| Stability | Do the rules change often | Rules have been steady for a while |
| Standardization | Do people do it the same way | One agreed way, or willingness to agree on one |
| Handoffs | How many people or systems touch a case | Several, with waiting between them |
| Error cost | What happens when it goes wrong | Rework, customer complaints or financial exposure |
| Data | Is the input structured | Forms and records more than free text and phone calls |

A process with high volume, stable rules and several handoffs is the best first project. A rare process full of judgment calls is a poor one, even if it is the most frustrating.

The expected gains and how to estimate them without overpromising are discussed in [business process automation benefits](/blog/business-process-automation-benefits).

## Map and redesign before automating

The step most often skipped is examining the process as it actually runs. A useful map is made by following real cases, not by asking a manager to describe the procedure. For each step, record who does it, in which system, how long it takes to do and how long the case waits before it.

The map usually exposes the same kinds of waste.

- An approval that never results in a rejection.
- Information requested from the customer in two separate contacts.
- A check performed twice by different teams.
- Data typed from one system into another.
- A step that exists because of a problem solved years ago.

Remove, combine and reorder steps first. Then decide what to automate in the simplified version. Automating the original process makes its unnecessary steps permanent, because they are now embedded in software that someone has to change.

Agree on the rules at this stage as well. If two teams apply different criteria, the automation project is the moment to settle the criteria in writing.

## Technology options

Different technologies address different kinds of step. Lists of business process automation softwares often mix these categories, so it helps to separate them.

- **Features in existing applications.** The CRM, ERP, help desk and accounting packages a company already uses include rules, templates and scheduled actions. Use these first.
- **Workflow and process management tools.** Route cases through steps with forms, tasks and deadlines. Product types are compared in [workflow automation software](/blog/workflow-automation-software).
- **Integration platforms.** Move data between applications through their interfaces.
- **Robotic process automation.** Software that operates screens as a user would, used where a system has no interface for integration. It is sensitive to screen changes and best treated as a bridge.
- **Document processing and AI.** Reading invoices, forms and emails to extract data or classify requests. Output needs validation rules and human review of uncertain cases. See [AI and robotic process automation](/blog/ai-and-robotic-process-automation).
- **Custom software.** An application that implements the process with the company's own rules and data.

The choice should follow the process. A simple approval inside one application needs only that application. A process crossing three cloud tools with standard rules suits a workflow or integration product. A core process with rules based on the company's own records suits a build.

## When custom software is the right vehicle

Packaged automation tools are the correct choice for most processes in most companies, particularly support functions that look similar everywhere.

A built system fits when the process is central to the business and specific to it. Typical indications:

- Staff work in the process all day, and it currently runs on a set of spreadsheets and email.
- Decisions depend on data from several internal systems that must be shown together.
- The process has many exception paths that general tools handle with workarounds.
- Volume or number of participants makes per-user or per-transaction licensing a poor fit.
- The company wants to own the logic and change it on its own schedule.

Kadmoon builds these as [management and internal tools](/services/internal-tools). Each build starts from a proven base, roughly half already built, and is tailored to the redesigned process, with integrations to the systems that hold the data. Advanced AI does the heavy lifting and senior engineers review every step. The scope is fixed, with delivery in up to two months. Each system has an implementation fee and then a monthly subscription, hosted by Kadmoon, and the client owns its data. See [pricing](/pricing) and [process](/method).

Companies that want outside help with the selection and mapping work itself can read [business process automation services](/blog/business-process-automation-services) for what such an engagement should include.

## Measuring results

Take a baseline before changing anything. Four measures cover most processes.

1. **Cycle time.** Elapsed time from start to completion of a case.
2. **Touch time.** Staff time spent per case.
3. **Rework rate.** Share of cases returned, corrected or redone.
4. **Throughput.** Cases completed per period with the same team.

Measure the same figures after go-live, over a comparable period. Also collect qualitative feedback from the people doing the work, since they see problems that the numbers hide, such as cases being handled outside the system.

## Running it after go-live

Automated processes need upkeep.

- **Ownership.** One person is responsible for each automated process and approves changes.
- **Monitoring.** Failed runs and stuck cases generate alerts to that owner.
- **Exception review.** A regular look at the cases that left the standard path shows which rules need adjusting.
- **Documentation.** The current rules are written where staff can read them.
- **Change control.** Changes are tested on sample cases before release.

Where a process handles regulated information, such as health or payment data, the applicable requirements must be confirmed with the company's compliance or legal advisers before design.

If you have a core process that runs on spreadsheets and email and want to know what automating it would involve, [book a 30-minute call](/contact). We will review the process with you and tell you whether existing tools can handle it or a build is justified.
