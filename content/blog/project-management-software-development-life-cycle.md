---
title: "Project management and the software development life cycle"
description: "How the project management software development life cycle works: the SDLC stages, how SDLC and PMLC differ, the 40/20/40 rule, and the controls per stage."
category: "Project Platforms"
primaryKeyword: "project management software development life cycle"
tags: ["project management software development life cycle", "software development life cycle and project management", "software development life cycle project management"]
takeaways:
  - "The software development life cycle describes the technical work on the product, and the project management life cycle describes how that work is authorized, planned, tracked and closed."
  - "Each SDLC stage has a matching management control, such as a signed scope after requirements and an acceptance record after testing."
  - "Most schedule overruns start in requirements and surface in testing, which is why the 40/20/40 rule of thumb places most of the effort outside coding."
faqs:
  - q: "What are the five stages of the software development life cycle?"
    a: "A five-stage version is planning and requirements, design, development, testing, and deployment with maintenance. Some models split these into six or seven stages by separating requirements from planning or maintenance from deployment."
  - q: "What is the 40/20/40 rule in software engineering?"
    a: "It is a rule of thumb that assigns about 40 percent of the effort to requirements, analysis and design, 20 percent to coding, and 40 percent to testing and correction. It is a planning guide and not a measured law, but it reminds teams that coding is the smaller part of the work."
  - q: "What is meant by project lifecycle?"
    a: "The project lifecycle is the sequence of phases a project passes through from authorization to closure: initiation, planning, execution, monitoring and control, and closing. It applies to any project, not only software."
  - q: "What is SDLC and PMLC?"
    a: "SDLC is the software development life cycle, the stages that turn a need into working software. PMLC is the project management life cycle, the phases used to manage the project that delivers it. They run at the same time and answer different questions."
---

The project management software development life cycle is the combination of two models that run at the same time on every software project. The software development life cycle (SDLC) describes what happens to the product, and the project management life cycle (PMLC) describes how the project that produces it is governed. This article explains both, shows how their stages line up, covers the 40/20/40 rule, and lists the controls a project manager should hold at each stage.

## Two life cycles on one project

The SDLC is about the product. In its five-stage form it consists of:

1. **Planning and requirements.** What the software must do, for whom, and within which constraints.
2. **Design.** Data model, screens, architecture and integrations.
3. **Development.** Writing and reviewing the code.
4. **Testing.** Verifying that the software does what the requirements say.
5. **Deployment and maintenance.** Releasing to production, then correcting and extending.

The PMLC is about the project. The project lifecycle, in the standard description, has five phases: initiation, planning, execution, monitoring and control, and closing. Initiation authorizes the work and names the sponsor. Planning sets scope, schedule, budget and risks. Execution and monitoring run together for most of the project. Closing transfers the result to its owner and records what was delivered.

The SDLC answers what is being built and whether it works. The PMLC answers who approved it, what it costs, when it will be done and what happens when something changes. A project can have competent engineering and still fail on the second set of questions.

## How the stages line up

The two models do not map one to one. All SDLC stages after the first sit inside the execution phase of the PMLC, and monitoring runs across all of them.

| SDLC stage | Main PMLC activity | Control the manager holds |
| --- | --- | --- |
| Planning and requirements | Initiation and planning | Written scope with exclusions, approved by the sponsor |
| Design | Planning, early execution | Design review and sign-off before build |
| Development | Execution, monitoring | Progress against scope items, change log |
| Testing | Monitoring and control | Test results, defect list with severity |
| Deployment and maintenance | Closing | Acceptance record, handover of code and access |

The right column is the practical content of the project management software development life cycle. Each stage ends with a document or decision that someone with authority accepts. Where that acceptance is missing, the next stage starts on an assumption.

## The 40/20/40 rule

The 40/20/40 rule in software engineering is a rule of thumb for distributing effort: about 40 percent on requirements, analysis and design, 20 percent on coding, and 40 percent on testing and correction. It is a heuristic used in planning and teaching, and real projects vary around it.

Its value for a project manager is as a check on a plan. A schedule that gives two days to requirements, ten weeks to coding and one week to testing contradicts what the rule summarizes, which is that defects are created early and found late. A requirement misunderstood in week one becomes a design decision in week three, code in week six and a failed test in week ten. Correcting it at that point costs far more than a second review of the requirement would have.

AI-assisted development has shortened the coding portion further, which shifts even more of the weight to the front and back of the cycle. The effect is described in [AI in the software development life cycle](/blog/ai-software-development-life-cycle).

## How the model changes the management work

The same stages can be run in different arrangements, and each puts different demands on the project manager.

- **Waterfall.** Each stage is completed once, in sequence. Management effort concentrates on the gates between stages. This fits work with stable requirements and a fixed contract.
- **Iterative and agile.** The stages repeat in short cycles, each producing working software. The manager controls a prioritized backlog and the content of each cycle, and scope is expected to move.
- **Staged delivery with fixed scope.** Scope is fixed at the start, and the build is delivered in increments that the client reviews. This keeps the predictability of a fixed contract and still exposes misunderstandings early.

No arrangement removes any stage. A team that says it does not do design has moved the design into the developers' heads, where nobody can review it. A longer comparison of the stages is in the [software development process](/blog/software-development-process) article.

## What to track at each stage

A project manager who is not a developer can still control a software project by asking for specific evidence.

- **Requirements:** a list of functions with acceptance criteria, and an explicit list of what is out of scope.
- **Design:** the data entities, the screens for the main workflows, and each integration with its owner and direction.
- **Development:** which scope items are finished and reviewed, as opposed to a percentage estimate. Changes requested and their effect on date and cost.
- **Testing:** open defects by severity and the criteria for release.
- **Deployment:** where the system runs, who holds the credentials, how backups work, and who answers when something fails.

Tracking this in email and spreadsheets works for a single small project. Companies that run many projects, or deliver projects to clients, usually move to a project platform where scope items, approvals, hours and documents sit in one record. Packaged project tools cover this well for standard work. A [project and delivery platform](/services/project-platforms) built for the company fits when the stages, approval rules or client reporting are specific to how the company delivers. The general criteria are in [project management software for small business](/blog/project-management-software-for-small-business).

## How Kadmoon applies it

Kadmoon delivers custom systems under a fixed scope, so in our work the project management software development life cycle is a single sequence of gates. Scope and price are agreed before development starts, in a range from $15,000 to $100,000, with delivery in up to two months. Each stage ends with a gate the client approves, and the build starts from a proven base, with advanced AI doing the heavy lifting and senior engineers reviewing every step. The gates are listed in [how we work](/method), and the commercial terms are on the [pricing page](/pricing).

If you are planning a software project and want to see what a fixed scope would contain, [book a 30-minute call](/contact). We will go through the stages with your case and identify what needs to be decided before any code is written.
