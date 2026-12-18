---
title: "Software development process: phases, methods and client roles"
description: "The software development process from discovery to support: what happens in each phase, how waterfall and agile differ, and what the client does at each step."
category: "Custom Software"
primaryKeyword: "software development process"
tags: ["software development process", "software development process methodologies", "software development lifecycle process", "software development process cycle"]
takeaways:
  - "Every method covers the same activities: defining, designing, building, testing, releasing and maintaining. Methods differ in how they order and repeat them."
  - "The client has work to do in each phase, mainly decisions and reviews, and delays in that work are a frequent cause of late projects."
  - "A gate at the end of each phase, with a clear deliverable and an approval, keeps problems from carrying forward."
faqs:
  - q: "What are the phases of the software development process?"
    a: "The usual phases are discovery and requirements, design, development, testing, deployment and maintenance. Some methods run them once in sequence and others repeat them in short cycles."
  - q: "What is the difference between waterfall and agile?"
    a: "Waterfall completes each phase for the whole system before starting the next. Agile methods deliver the system in small increments, each one passing through all phases in a short cycle, and adjust priorities between cycles."
  - q: "Which method is best for a fixed-price project?"
    a: "A hybrid works well: the scope is defined up front, as in a sequential method, and the build is delivered in short increments with regular demonstrations, as in an iterative one. This gives a firm commitment and early visibility."
  - q: "How much of my time will a project need?"
    a: "It varies by phase. Discovery and acceptance testing need the most involvement from the people who know the process. During the build, the usual need is a regular review session and prompt answers to questions."
  - q: "What are the four phases of SDLC?"
    a: "There is no single official count. Descriptions of the software development life cycle range from four to seven phases. A four-phase version usually groups the work into planning and requirements, design, development with testing, and deployment with maintenance. The longer versions split the same activities into separate steps."
  - q: "What is the 40/20/40 rule in software engineering?"
    a: "The 40/20/40 rule is a rule of thumb for distributing effort in a project: about 40 percent on requirements analysis and design, 20 percent on writing code, and 40 percent on testing. Its purpose is to show that coding is the smaller part of the work. The real proportions vary by project."
---

The software development process is the sequence of activities that turns a need into a working system that people use. Buyers of custom software benefit from understanding it, because the software development process determines when they will be asked for decisions, when they will see results and where a project can go wrong. This article describes each phase, compares the main methods, and sets out what the client is expected to do along the way.

## The phases

**Discovery and requirements.** The team learns how the business works today: who does what, with which information, under which rules. The output is a written definition of what the system must do, covering functions, roles, data, integrations and constraints such as security or performance. The quality of this phase limits the quality of everything after it. Guidance on writing this material is in [software requirements](/blog/software-requirements).

**Design.** Design has two sides. The functional side defines screens and the path a user follows to complete each task, usually as wireframes or a clickable prototype. The technical side defines the data model, the architecture, the integrations and the hosting. Reviewing a prototype with real users at this point is the least costly way to find misunderstandings.

**Development.** Engineers build the system in parts. Good practice includes version control, code review by a second engineer, automated tests and a test environment where each completed part can be seen. AI tools now take on a large share of the writing, which moves the engineers' effort toward specification and review, as described in [AI in custom software delivery](/blog/ai-in-custom-software-delivery).

**Testing.** Testing checks that the system does what the requirements say and that it behaves sensibly when used in ways nobody specified. It includes the team's own functional tests, integration tests with connected systems, checks of performance and security appropriate to the case, and user acceptance testing by the client.

**Deployment.** The system is installed in the production environment, existing data is migrated, users receive access and training, and the old way of working is switched off following a cutover plan.

**Maintenance.** After launch, defects are corrected, the software underneath is kept up to date and the system changes as the business changes. This phase lasts as long as the system is in use, so who can perform it, and on what terms, should be settled before the build begins.

## The main methods

Software development process methodologies differ in how they arrange these phases.

| Method | How the phases are arranged | Strength | Weakness |
|---|---|---|---|
| Waterfall | Once, in sequence, for the whole system | Clear commitments and documentation | Problems surface late, change is costly |
| Agile (Scrum, Kanban) | Repeated in short cycles on small pieces | Early feedback, adapts to change | Total cost and end date are harder to fix |
| Iterative with fixed scope | Scope defined first, build delivered in increments | Firm price with early visibility | Requires a well-defined scope at the start |
| Prototype first | A throwaway model is built to learn, then the real system | Reduces uncertainty on new ideas | The prototype can be mistaken for the product |

No method is correct for every case. A new product whose market is unknown benefits from an agile approach, because learning is the goal. An internal system for a process the company already runs can be defined in advance, and a fixed scope with incremental delivery gives the buyer more certainty.

## What the client does in each phase

The description of a software development lifecycle process often omits the client's side. In practice the client's contribution is specific.

- **Discovery.** Make available the people who do the work, not only their managers. Provide sample documents, reports and spreadsheets. Decide between conflicting requests from different departments.
- **Design.** Review the prototype with real cases. Approve the data model in business terms: which records exist and how they relate.
- **Development.** Attend the regular demonstrations. Answer questions within the agreed time. Prepare the data for migration.
- **Testing.** Run acceptance tests with scenarios taken from real operations, and report findings in a form the team can reproduce.
- **Deployment.** Communicate the change to staff, schedule training and assign someone as the first point of contact for user questions.
- **Maintenance.** Keep one person responsible for collecting and prioritizing change requests.

A project in which the client names a single decision-maker with time reserved for these tasks moves noticeably faster than one in which decisions wait for a committee.

## Gates between phases

A gate is a checkpoint with a deliverable and an approval. Typical gates are:

1. scope approved before design starts;
2. prototype and data model approved before the build starts;
3. each increment demonstrated and accepted before the next is planned;
4. acceptance tests passed before deployment;
5. reconciliation of migrated data completed before the old system is retired.

Gates slow nothing down when they are prepared for. Their purpose is to stop an error at the phase where it was made, where correcting it costs least. An error in the scope found during acceptance testing requires rework in design, code and tests, while the same error found on paper requires an edit.

## Signs of a weak process

- No written scope, or a scope nobody refers to after signing.
- Weeks pass without the client seeing working software.
- Testing is planned as a single block at the end.
- Changes are agreed in conversation and not recorded.
- The same person writes and approves the code.
- Deployment has never been rehearsed before the launch day.

These are useful questions to put to any supplier during selection, along with the points in [software on demand vs software house](/blog/software-on-demand-vs-software-house).

## The Kadmoon method

Kadmoon uses a fixed scope with incremental delivery and a gate at every step. The difference from a conventional project is the starting point: each build begins from a proven base, roughly half already built, so discovery can be conducted against a working system and not only against documents. The client sees real screens early and the conversation is about what to change.

Advanced AI does the heavy lifting during the build and senior engineers review every step. The scope is fixed before development starts and delivery takes up to two months. Each system has an implementation fee and then a monthly subscription, hosted by Kadmoon, and the client owns its data. The same method applies to a CRM, an ERP, an internal tool or a [project platform](/services/project-platforms). The stages are laid out on the [process](/method) page and the commercial model on the [pricing](/pricing) page.

To go through how this would apply to your project, [book a 30-minute call](/contact).
