---
title: "AI software development life cycle: what changes in each phase"
description: "The AI software development life cycle phase by phase: how AI affects requirements, design, coding, testing, deployment and maintenance, and what stays human."
category: "AI in Development"
primaryKeyword: "ai software development life cycle"
tags: ["ai software development life cycle", "software development life cycle process", "ai in software development life cycle", "ai-driven software development life cycle"]
takeaways:
  - "AI shortens the coding phase most, which moves the constraint of a project to requirements at the start and review and testing at the end."
  - "Each phase needs an explicit gate where a person accepts the output, because generated work that passes unchecked into the next phase multiplies errors."
  - "Written artifacts such as specifications, conventions and tests become more important, since they are what AI tools read to do the work correctly."
faqs:
  - q: "What is the AI software development life cycle?"
    a: "It is the standard sequence of software phases (requirements, design, implementation, testing, deployment and maintenance) carried out with AI tools assisting or performing parts of each phase, under human direction and review."
  - q: "Which phase benefits most from AI?"
    a: "Implementation, because writing code with many precedents is what language models do best. Test writing and documentation also benefit strongly. Requirements and architecture benefit less, since they depend on knowledge of the business."
  - q: "Does AI make agile or waterfall obsolete?"
    a: "No. AI changes how long activities take, not the need to decide what to build, verify it and release it. Shorter build cycles do make it more practical to fix scope in advance and deliver in a few weeks."
  - q: "What new risks does AI add to the life cycle?"
    a: "Plausible but incorrect code, larger volumes of change than reviewers can read carefully, exposure of code or data to external model providers, and dependencies suggested by a model that were not checked."
  - q: "What are the 7 stages of SDLC?"
    a: "The software development life cycle is commonly described in seven stages: planning, requirements analysis, design, implementation or coding, testing, deployment, and maintenance. Some models merge or rename stages, so lists of five or six also exist. The sequence can run once, as in waterfall, or repeat in short iterations, as in agile."
  - q: "What are the 5 stages of the AI project cycle?"
    a: "The AI project cycle is commonly taught in five stages: problem scoping, data acquisition, data exploration, modeling, and evaluation. It describes building a model. It is different from using AI tools inside a software development life cycle, where the stages remain requirements, design, coding, testing, deployment and maintenance."
---

The AI software development life cycle is the familiar sequence of phases for building software, carried out with AI tools doing part of the work in each phase. The phases keep their names. What changes is how long each one takes, what its output looks like and where a person has to check the result. This article goes through the AI software development life cycle phase by phase, then looks at the effect on team roles, on project risk and on how projects can be contracted.

## The phases in brief

The standard software development life cycle process has six phases: requirements, design, implementation, testing, deployment and maintenance. Teams run them once in sequence or repeat them in short iterations.

| Phase | What AI contributes | What remains with people | Gate before moving on |
|---|---|---|---|
| Requirements | Drafts from interview notes, finds gaps and contradictions | Deciding what the business needs | Client signs the specification |
| Design | Proposes data models and alternatives, drafts diagrams | Choosing the architecture | Senior engineer approves the design |
| Implementation | Writes most routine code | Task definition, review | Every change reviewed |
| Testing | Generates test cases and test code | Deciding what must be tested, exploratory testing | Tests pass, client accepts |
| Deployment | Writes configuration and scripts | Release decision, production access | Checklist completed |
| Maintenance | Explains code, diagnoses errors, drafts fixes | Prioritizing, approving changes | Change reviewed and tested |

## Requirements

Requirements work is talking to the people who will use the system and writing down what it must do. AI helps with the writing. Given meeting notes or transcripts, a model can produce a structured draft of user roles, screens, rules and open questions. It is also useful as a critic: asked to find contradictions or missing cases in a specification, it often finds some.

It cannot supply the content. The rule that a credit above a certain amount needs a second approval exists only in the heads of the client's staff. The gate here is a specification the client has read and accepted.

This phase matters more in an AI-driven software development life cycle than it did before. When code is fast to produce, a wrong requirement is built quickly and completely.

## Design

Design covers the data model, the division into components, the integrations and the technical choices. A model can propose a schema from a specification and list the trade-offs between alternatives. A senior engineer should make the choices, because they depend on things outside the documents: expected growth, the client's existing systems, who will maintain the result.

Starting from an existing, proven architecture reduces this phase considerably. Decisions that have already been tested in other systems do not need to be made again.

## Implementation

This is the phase AI changes most. Assistants complete code as an engineer types. Agents take a described task, edit the files, run the tests and return a finished change. The tools are described in [AI coding agent](/blog/ai-coding-agent).

Three practices determine whether the speed turns into value:

- **Small tasks with a stated completion test.** They produce changes that can be reviewed.
- **Conventions written in the repository.** The tools read them and follow the project's patterns.
- **Review of every change by an engineer.** The reviewer is accountable for the code.

## Testing

AI writes test code well, which removes the usual reason tests are skipped. A team can have unit tests for each function and automated tests for the main user paths at little extra effort.

Two cautions apply. Tests generated from the code confirm what the code does, which is not always what it should do. The expected results need to come from the specification. And automated tests do not replace a person using the system the way a real user would, looking for what nobody thought to specify.

Tests also serve the earlier phase. An agent with tests to run can detect its own mistakes, so investment in testing raises the quality of implementation.

## Deployment and maintenance

Deployment scripts, infrastructure configuration and pipeline definitions are text with many precedents, so AI drafts them readily. Human control is strict here. Production credentials, release decisions and data migrations stay with engineers, and an AI tool should not hold access to production systems.

A large share of the cost of software comes after launch. AI helps a new engineer understand an unfamiliar codebase, reads logs to suggest the cause of a fault and drafts the fix. For older systems it can document code whose authors have left, which helps when [migrating off a legacy system](/blog/migrating-off-a-legacy-system).

The quality of earlier phases shows here. Code that was reviewed and tested is straightforward to change with AI assistance. Code that was generated and merged without review is expensive to change by any method.

## What the change does to a project

**The constraint moves.** When implementation shrinks, the time a project takes is set by how quickly requirements are agreed and how quickly work is reviewed and accepted. Client availability for decisions becomes a main factor in the schedule.

**Roles shift toward seniority.** Specifying and reviewing need experience. A small team of senior engineers directing AI tools can do what used to need a larger mixed team.

**Documents matter more.** Specifications, conventions and tests are the inputs AI tools work from. Teams that kept these informal find they need to write them down.

**Fixed scope becomes practical.** A short build with a clear specification is easier to estimate, which makes a fixed price a reasonable commitment. This is explained in [fixed scope, fixed price software](/blog/fixed-scope-fixed-price-software).

## How Kadmoon runs the life cycle

Kadmoon applies this life cycle to the systems it builds: [CRM](/services/crm), [ERP](/services/erp), [management and internal tools](/services/internal-tools), project platforms and web apps. Each build starts from a proven base, roughly half already built, which settles most design decisions and provides tested foundations. The remaining work is tailored to the client, with advanced AI doing the heavy lifting and senior engineers reviewing every step. Each phase ends at a gate, as shown on the [process](/method) page.

The result is a fixed scope, with delivery in up to two months. Each system has an implementation fee and then a monthly subscription, hosted by Kadmoon, as explained on the [pricing](/pricing) page. A fuller account of the method is in [AI in custom software delivery](/blog/ai-in-custom-software-delivery).

If you want to see how the AI software development life cycle would apply to a system you need, [book a 30-minute call](/contact). We will go through the scope and the phases with you.
