---
title: "Software requirements: types, gathering and prioritization"
description: "A guide to software requirements for business teams: the types that exist, how to gather them from the people who do the work, and how to prioritize and change."
category: "Custom Software"
primaryKeyword: "software requirements"
tags: ["software requirements", "requirements for software", "software systems requirements", "requirements software"]
takeaways:
  - "Requirements exist at three levels: the business goal, what users need to do, and what the system must do. Skipping a level produces a system that works and does not help."
  - "The most reliable sources are observation of real work and the documents people already use, more than what they say in a meeting."
  - "Prioritization is a decision about what to leave out, and it should be made explicitly by someone with authority over the budget."
faqs:
  - q: "What are software requirements?"
    a: "They are statements of what a software system must do and the qualities it must have. They describe needs from the business and user point of view and are the basis for design, estimation, testing and acceptance."
  - q: "What is the difference between functional and non-functional requirements?"
    a: "Functional requirements describe behavior: what a user can do and what the system does in response. Non-functional requirements describe qualities and constraints, such as response time, security, availability and the devices supported."
  - q: "Who is responsible for requirements, the client or the supplier?"
    a: "Both. The client knows the business and must supply the facts and make the decisions. The supplier knows how to ask, structure and test the statements. Requirements written by only one side are usually incomplete."
  - q: "What is the hardware side of requirements?"
    a: "The phrase is also used for the minimum computer specification needed to run a program. That meaning is separate from the subject of this article, which is the definition of what a system to be built must do."
  - q: "What is needed to create a software?"
    a: "A clear statement of what the software must do and for whom comes first. After that, the work needs a design of screens and data, developers to write the code, testing against the requirements, an environment to host the system, and a plan for data migration, training and maintenance after launch. Skipping the requirements step is the most common cause of rework."
  - q: "What's the difference between BRD and SRS?"
    a: "A business requirements document (BRD) states what the business needs and why: goals, scope, stakeholders and the processes affected, in business language. A software requirements specification (SRS) states what the software will do to meet those needs: functions, rules, data, interfaces and quality attributes, in enough detail to build and test. The BRD comes first, and the SRS is derived from it."
  - q: "What are system requirements in software engineering?"
    a: "In requirements work, system requirements state what the software itself does, in enough detail to build and test, and each one should serve a user requirement. The same phrase is also used for the technical environment a program needs to run, such as operating system, memory and browser versions. The context usually shows which meaning is intended."
---

Software requirements are the statements that define what a system must do for the people who will use it. Weak software requirements lead to projects that run late or deliver something nobody wanted, because every later activity, including the estimate, depends on them. This article covers the levels and types of requirements, techniques for gathering them, how to prioritize, and how to handle change once work has started.

## Three levels

Requirements exist at different levels of detail, and each answers a different question.

- **Business requirements** state why the project exists. Example: reduce the time between a customer's order and its shipment by removing manual re-entry between sales and the warehouse.
- **User requirements** state what people need to accomplish. Example: a warehouse supervisor needs to see all orders ready to pick, grouped by carrier cutoff time.
- **System requirements** state what the software does. Example: the pick list screen shows orders with status released, sorted by carrier cutoff, and refreshes when a new order is released.

The levels connect. Each system requirement should serve a user requirement, and each user requirement should serve a business one. A feature that cannot be linked upward is a candidate for removal. A business goal with nothing beneath it will not be met.

## Types

| Type | Describes | Example |
|---|---|---|
| Functional | Behavior of the system | A manager can approve or reject a time-off request |
| Business rule | Policy or calculation the system enforces | Discounts above a set threshold need director approval |
| Data | What is stored and for how long | Each quote keeps all its versions |
| Interface | Exchange with other systems | Approved invoices are sent to the accounting system daily |
| Non-functional | Qualities and constraints | Pages load within a stated time for a stated number of users |
| Transition | What is needed to move to the new system | Open orders are migrated with their history |

Transition requirements are the type most often missed. They cover migration, training and the period when old and new systems coexist, and they affect the budget as much as features do.

The phrase software systems requirements is also used for the technical environment a program needs, such as operating system and memory. In a build project that topic appears as a constraint, for example the browsers and devices that must be supported.

## How to gather them

Asking people what they want produces a list of features, shaped by the tools they already know. Better techniques start from the work.

**Observe the work.** Sit with the person who processes orders and watch a full cycle. Note every time they switch to a spreadsheet, send an email to ask for information or keep a paper note. Each of those is a requirement the person may never mention, because it has become routine.

**Collect the artifacts.** Forms, spreadsheets, reports, email templates and printed checklists show which information the process really uses. A spreadsheet with many columns added over the years is a detailed record of needs the current system does not meet.

**Interview by scenario.** Ask for the last difficult case and how it was handled, in place of a general description of the job. Exceptions are where systems fail, and people describe the standard path when asked in general terms.

**Run a workshop for conflicts.** When sales and finance disagree about who may change a price, the disagreement needs a decision by someone with authority. A short session with both groups and the decision-maker resolves it. Leaving it to the developers does not.

**Prototype.** People react more precisely to a screen than to a paragraph. A simple prototype, or a working base system, draws out corrections early.

**Review the current system.** List what the existing software does that must be preserved. Old systems contain rules that nobody remembers adding. This is discussed in [legacy system](/blog/legacy-system).

## Writing them down

Two formats are common. A user story names the role, the need and the reason: as a warehouse supervisor, I want to see orders grouped by carrier cutoff so that the earliest trucks are loaded first. A formal statement uses the form: the system shall. Either works if it comes with acceptance criteria, meaning the concrete conditions under which the requirement counts as met.

A useful test for any statement is whether two people could read it and build different things. If they could, it needs an example. Examples with real values remove more ambiguity than extra sentences do. When the set of requirements for software grows beyond a few pages, it is organized into a formal document, described in [software requirements specification document](/blog/software-requirements-specification-document).

## Prioritizing

Every project has more requests than budget. A simple and widely used scheme sorts them into four groups: must have, should have, could have and will not have this time. The value of the scheme lies in the last group. Writing down what is excluded prevents the assumption that it was included.

Criteria for sorting:

- Does the process stop without it?
- How many people does it affect, and how often?
- Is there an acceptable manual alternative for now?
- Does something else depend on it?
- What does it cost to build relative to the others?

The last criterion requires input from the supplier. Two requests that look similar to a user can differ greatly in effort, and knowing this often changes the ranking. A first version containing only the must-have group is the idea behind [MVP software development](/blog/mvp-software-development).

## Managing change

Requirements change because the business changes and because people understand their needs better once they see the system. The goal is to control change, since preventing it is neither possible nor desirable.

1. Record each requested change with its reason.
2. Assess the effect on cost, schedule and other requirements.
3. Decide: accept now, defer to a later phase or decline.
4. Update the documents and tests if accepted.

A small tracking sheet is enough. Requirements management tools, sometimes called requirements software, add version history and links between items, and are worth using when the volume or the number of people involved is large.

## Common mistakes

- Starting from the solution: listing screens before understanding the work.
- Consulting managers only, and missing the exceptions handled by staff.
- Leaving non-functional needs as adjectives.
- Treating every request as mandatory.
- Forgetting reports, permissions, migration and integrations.
- Approving a document that the users did not read.

## How Kadmoon handles requirements

Kadmoon delivers at a fixed scope and fixed price, so the requirements are settled before the price is. The work is done with the client's staff and results in a scope written as checkable items with acceptance criteria.

The starting point helps. Each build begins from a proven base that is roughly half already built, so discussions take place in front of working software. Staff can see how records, approvals and permissions behave and say what must differ for their case, which is faster and more accurate than reviewing text alone. Advanced AI does the heavy lifting in the build and senior engineers review every step. Projects cost between $15,000 and $100,000 (see [pricing](/pricing)), take up to two months and are delivered in the client's environment, with the client owning the code. The same approach is used for a CRM, an ERP or an [internal tool](/services/internal-tools), following the steps on the [process](/method) page.

To turn a description of your problem into a list of requirements that can be priced, [book a 30-minute call](/contact).
