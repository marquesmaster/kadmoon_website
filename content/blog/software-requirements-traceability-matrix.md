---
title: "Software requirements traceability matrix: how to build one"
description: "What a software requirements traceability matrix is, the columns it needs, a worked example, how to keep it current, and when a simpler version is enough."
category: "Custom Software"
primaryKeyword: "software requirements traceability matrix"
tags: ["software requirements traceability matrix", "requirements traceability matrix software", "software requirements traceability"]
takeaways:
  - "A traceability matrix is a table that links each requirement to its source, the part of the system that implements it, the test that verifies it and its current status."
  - "Its practical uses are finding requirements with no test, finding built features with no requirement, and seeing what a proposed change affects."
  - "The matrix only works if every requirement has a stable identifier and the table is updated at the same moment the scope changes."
faqs:
  - q: "What is a requirements traceability matrix?"
    a: "It is a table in which each row is a requirement and the columns record where the requirement came from, what implements it, which test cases verify it and whether it has been accepted. It shows that everything requested was built and tested."
  - q: "What is the difference between forward and backward traceability?"
    a: "Forward traceability follows a requirement to its design, code and tests, to confirm it was delivered. Backward traceability follows a feature or test back to a requirement, to confirm that nothing was built without a reason."
  - q: "Do small projects need a traceability matrix?"
    a: "A small project benefits from a light version: a numbered requirement list with an acceptance test and a status for each item. The full form, with design and code references, is mostly needed in regulated or contract-heavy projects."
  - q: "Who maintains the traceability matrix?"
    a: "Usually the business analyst, the project manager or the quality lead. What matters is that one named person owns it and updates it whenever a requirement is added, changed or removed."
---

A software requirements traceability matrix is a table that connects every requirement of a system to the evidence that it was built and tested. In a software requirements traceability matrix, each row is one requirement, and the columns show its origin, where it is implemented, how it is verified and its status. This article explains what the matrix is used for, the columns it needs, a worked example, how to keep it accurate, and how to size it for the project.

## What problem it solves

On any project longer than a few weeks, three questions become hard to answer from memory.

- Was everything that was agreed actually delivered?
- Is there a test for every requirement?
- If this requirement changes, what else is affected?

The matrix answers them by lookup. A requirement row with an empty test column has not been verified. A test or a feature that maps to no requirement is either unrequested work or a requirement nobody wrote down. A change request can be assessed by reading across the row to see which modules and tests it touches.

### Directions of traceability

**Forward.** From requirement to design, code and test. It shows completeness: nothing requested was left out.

**Backward.** From test, code or feature back to the requirement, and from the requirement back to the business need or the person who asked for it. It shows that nothing was built without a justification, and it tells you whom to ask when a requirement is unclear.

**Bidirectional.** Both at once. This is what a complete software requirements traceability matrix provides.

## The columns

The exact set varies, and a workable matrix includes these.

- **Requirement ID.** A stable, unique identifier, such as REQ-014. It never gets reused.
- **Description.** One sentence that states the requirement in testable terms.
- **Source.** Where it came from: a section of the scope document, a workshop, a named stakeholder, a regulation.
- **Priority.** Required for this release, or deferred.
- **Module or component.** The part of the system that implements it.
- **Test case ID.** The test or tests that verify it.
- **Test result.** Not run, passed, failed.
- **Status.** Proposed, approved, in progress, delivered, accepted, removed.
- **Change reference.** The change request that added or modified it, if any.

Regulated projects add columns for design documents, risk items and code references. Most business systems do not need them.

## A worked example

The rows below come from a hypothetical order management tool.

| ID | Requirement | Source | Module | Test case | Result | Status |
| --- | --- | --- | --- | --- | --- | --- |
| REQ-014 | A sales user can create an order with multiple line items | Scope 3.2 | Orders | TC-031, TC-032 | Passed | Accepted |
| REQ-015 | Orders above the customer's credit limit require manager approval | Scope 3.4, finance lead | Orders, Approvals | TC-040 | Failed | In progress |
| REQ-016 | An approved order creates an invoice in the accounting system | Scope 5.1 | Integration | TC-052 | Not run | In progress |
| REQ-017 | A manager can export orders by date range to a spreadsheet file | Change request 3 | Reports | None yet | Not run | Approved |

Reading this table tells the project lead four things: one requirement is done, one has a failing test, one is waiting on integration testing, and one added by a change request has no test written yet. That last row is the kind of gap the matrix exists to expose.

## Building it step by step

1. **Number the requirements.** Take the approved requirements or scope document and give each item an identifier. Split compound statements so that each row can pass or fail on its own. The article on the [software requirements specification document](/blog/software-requirements-specification-document) covers how to write them.
2. **Record the source.** Note the document section or person for each one.
3. **Map to modules.** As design proceeds, record which part of the system implements each requirement.
4. **Link tests.** For each requirement, write at least one acceptance test and record its identifier. Requirements with complex rules need several.
5. **Track results and status.** Update as tests are run and deliverables are accepted.
6. **Tie it to change control.** Every approved change adds or modifies rows, with a reference to the change request.

## Spreadsheet or dedicated tool

The matrix can live in several places.

**A spreadsheet.** Suitable for a project with up to a few hundred requirements and one person maintaining it. It is easy to start and easy to let fall out of date, because nothing links it to the actual tests or tasks.

**The issue tracker.** Many teams keep requirements as items in the tracker they already use, link them to tasks and tests, and produce the matrix as a filtered view. This keeps the data where the work happens.

**Requirements traceability matrix software.** Dedicated requirements management and test management products maintain the links and generate coverage reports. They are justified on large or regulated projects where traceability has to be demonstrated to an auditor or a customer.

The choice should follow the size of the project and who needs to read the result. A tool does not fix requirements that were written vaguely.

## How it goes wrong

- **Requirements that cannot be tested.** A row reading "the system must be easy to use" cannot receive a pass or fail. Rewrite it as something observable.
- **Built once and abandoned.** A matrix created at kickoff and never updated gives false assurance. It is worse than none.
- **No owner.** If nobody is responsible for the table, it decays within weeks.
- **Changes outside the table.** A feature agreed in a call and built without a row breaks backward traceability and usually also breaks the budget.

## Sizing it for the project

For a system delivered in weeks under a defined scope, the useful form of software requirements traceability is light: a numbered list of scope items, an acceptance test for each, a result and a sign-off. That is enough to make acceptance objective and to price changes fairly. The fuller form belongs to projects in regulated fields or with formal contractual verification. Where regulation is involved, the level of documentation required should be confirmed with the organization's compliance advisers.

## How Kadmoon uses it

Kadmoon builds under a fixed scope agreed in writing, so the scope items are the contract and each needs to be checked off. Every item in the agreed scope has an identifier and an acceptance criterion, and delivery is accepted against that list. A request that is not on the list is handled as a change with its own price, which protects both sides, as explained in [fixed scope, fixed price software](/blog/fixed-scope-fixed-price-software) and in the guide to writing a [scope of work](/blog/scope-of-work).

Builds are delivered in up to two months. Each starts from a proven base, roughly half already built. Advanced AI does the heavy lifting and senior engineers review every step. Each system has an implementation fee and then a monthly subscription, hosted by Kadmoon. The client owns its data. This applies to every system we build, from [internal tools](/services/internal-tools) to [project platforms](/services/project-platforms).

The pricing model is on the [pricing](/pricing) page and the delivery gates are in [how we work](/method). To see how your requirements would be turned into a checkable scope, [book a 30-minute call](/contact).
