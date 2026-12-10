---
title: "Software development methodologies: the main models compared"
description: "Software development methodologies compared: waterfall, agile, Scrum, Kanban, lean, DevOps and fixed-scope delivery, with when each one fits a project."
category: "Custom Software"
primaryKeyword: "software development methodologies"
tags: ["software development methodologies", "software development methodology", "agile software development methodology", "software development approaches"]
takeaways:
  - "A methodology defines how scope is decided, in what order the work is done, and when the client sees and approves results."
  - "Waterfall fixes the scope first and suits stable requirements. Agile methods deliver in short cycles and suit requirements that are still being discovered."
  - "For a buyer, the questions that matter are who carries the risk of scope and cost, how often a working version is shown, and what is approved at each stage."
faqs:
  - q: "What is a software development methodology?"
    a: "It is a defined way of organizing software work: how requirements are gathered, how the work is divided and sequenced, how progress is checked, and how changes are handled. Waterfall, Scrum and Kanban are examples."
  - q: "What are the most common software development methodologies?"
    a: "Waterfall, agile methods such as Scrum and Kanban, lean development, DevOps as a delivery practice, and hybrid models that combine a fixed scope with iterative building."
  - q: "What is the difference between agile and waterfall?"
    a: "Waterfall completes each phase before the next begins: requirements, design, build, test, release. Agile works in short cycles that each produce a working increment, and the scope can be adjusted between cycles."
  - q: "Is Scrum the same as agile?"
    a: "No. Agile is a set of values and principles. Scrum is one framework that applies them, with fixed-length sprints, defined roles and regular reviews. A team can be agile without using Scrum."
  - q: "Which methodology is best for a fixed-price project?"
    a: "A fixed price needs a defined scope, so the project starts with a scoping and design stage that the client approves. The build can still run in short iterations inside that scope, with a working version shown regularly and changes handled as separate decisions."
---

A software development methodology is the set of rules a team follows to turn a requirement into working software. It defines how scope is decided, the order of the work, how progress is verified, and how change is handled. This article describes the main software development methodologies, compares them, and explains how to judge which one fits a project when you are the one paying for it.

## What a methodology decides

Every methodology answers the same questions in a different way.

- **When is the scope defined?** Entirely at the start, or progressively during the project.
- **In what order is the work done?** By phase (all design, then all construction) or by slice (a small part designed, built and tested together).
- **When does the client see results?** At the end, or at regular intervals.
- **How is change handled?** Through a formal change request, or by reordering a backlog.
- **Who carries the risk of cost and schedule?** The supplier, the client, or both.

The names of the methodologies matter less than these answers.

## Waterfall

Waterfall divides a project into sequential phases: requirements, design, construction, testing, release. Each phase is completed and approved before the next begins.

It fits projects where requirements are stable and well understood, where regulation demands documentation and sign-off at each stage, or where the software depends on hardware or contracts that cannot change midway.

Its weakness is late feedback. The client sees working software only near the end, and a misunderstanding in the requirements is discovered when it is most expensive to correct.

## Agile

Agile is a set of values and principles published in 2001, and not a single process. Agile methods deliver software in short cycles, show it to the client at the end of each cycle, and accept that requirements will be refined along the way.

It fits products whose requirements are still being discovered, and teams that have continuous access to someone who can make decisions for the business.

Its weakness, from a buyer's point of view, is predictability. If scope is open, the total cost and the end date are also open unless the contract limits them.

## Scrum

Scrum is the most used agile framework. Work is organized in sprints of fixed length, usually two weeks. A product owner orders the backlog, the team commits to a set of items for the sprint, and each sprint ends with a review of working software and a retrospective.

Scrum gives a regular rhythm and frequent checkpoints. It requires a product owner with time and authority, and it measures progress by sprint, so a fixed overall deadline has to be managed separately.

## Kanban

Kanban manages work as a continuous flow. Tasks move across a board through stages such as to do, in progress, review and done, and the number of tasks allowed in each stage is limited.

It fits maintenance, support and operations work, where requests arrive continuously and priorities change often. It is less suited to delivering a defined system by a date, because it has no built-in planning horizon.

## Lean development

Lean applies manufacturing principles to software: remove work that does not add value, decide as late as responsibly possible, deliver fast, and build quality in. It is a way of thinking that often sits behind agile practice more than a process of its own. The idea of the minimum viable product comes from this line of thought.

## DevOps

DevOps is a set of practices that joins development and operations: automated builds and tests, continuous integration, automated deployment, and monitoring in production. It is not an alternative to waterfall or agile. It is how a team ships and runs the software, whichever planning method it uses.

## Fixed scope with iterative building

Many business systems are delivered with a hybrid model. The scope is defined and approved first, as in waterfall, which allows a fixed price and a delivery date. The construction then runs in short iterations, as in agile, with a working version shown to the client regularly.

The stages are typically:

1. **Scope.** The process is mapped and the deliverable is written down and approved.
2. **Design.** Screens, flows and architecture are defined and approved.
3. **Build.** The system is built in iterations, with a working version reviewed each week.
4. **Launch.** The system is deployed in the client's environment, with documentation and handover.

A change requested after the scope is approved is described and decided separately, so the agreed scope continues unchanged in the meantime.

This is the model Kadmoon uses. Each build starts from one of our ready systems, which is why a complete system ships in up to two months, and the client approves a gate at each stage.

## Comparison

| Methodology | Scope | Client sees results | Best suited to |
| --- | --- | --- | --- |
| Waterfall | Fixed at the start | At the end | Stable, regulated requirements |
| Scrum | Evolves by sprint | Every sprint | Products still being discovered |
| Kanban | Continuous | As each task is done | Support and maintenance |
| Fixed scope with iterations | Fixed at the start | Every week | Business systems with a deadline |

## How to choose as a buyer

If you are hiring a company to build a system, four questions separate the options.

1. **Is the price tied to a deliverable or to hours?** With an open scope billed by the hour, you carry the risk of cost. With a fixed scope and price, the supplier does.
2. **How often will you see working software?** A weekly or biweekly review catches misunderstandings early, whatever the method is called.
3. **What do you approve, and when?** Clear gates for scope, design and release make responsibilities explicit.
4. **What happens when you want a change?** There should be a defined path that does not put the agreed work at risk.

A methodology that answers these four questions clearly is more useful than one chosen for its name.
