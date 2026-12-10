---
title: "Software requirements specification document: structure and example"
description: "How to structure a software requirements specification document: the sections to include, how to word each requirement, a worked example and review advice."
category: "Custom Software"
primaryKeyword: "software requirements specification document"
tags: ["software requirements specification document", "software requirements specifications", "software requirements and specification", "software specification requirements"]
takeaways:
  - "An SRS states what the system must do and under which constraints. It leaves how to build it to the design."
  - "Each requirement needs an identifier, a single verifiable statement and an acceptance criterion, so that it can be tested and traced."
  - "The document is useful only if the people who know the process have read and approved it, so it must be readable by them."
faqs:
  - q: "What is a software requirements specification document?"
    a: "It is a structured description of what a software system must do and the conditions it must meet. It covers functions, users and roles, data, interfaces with other systems and quality attributes such as performance and security, and it serves as the reference for design, testing and acceptance."
  - q: "Who writes the SRS?"
    a: "Usually a business analyst or a senior engineer from the supplier, working from interviews with the client's staff. The client reviews and approves it. In a company with its own technical team, a product owner or analyst may write it internally."
  - q: "How long should an SRS be?"
    a: "As long as needed to make each requirement verifiable, and no longer. A focused internal tool may be covered in a short document. A system with many roles and integrations needs more. Length is not a measure of quality."
  - q: "Is an SRS still used in agile projects?"
    a: "Agile teams often replace a single document with a backlog of user stories and acceptance criteria. The content is similar and the form is different. For a fixed-price project, a consolidated specification is still the usual basis for the commitment."
  - q: "What should be included in a requirements document?"
    a: "A requirements document should include the purpose and context of the system, the users and their roles, the functional requirements grouped by process, the business rules, the data to be stored, the interfaces with other systems, and the non-functional requirements such as performance, security and availability. It should also list constraints, assumptions and the open questions with an owner for each."
  - q: "What are types of software requirements?"
    a: "The main division is between functional requirements, which describe what the system does, and non-functional requirements, which describe qualities such as performance, security, availability and usability. Specifications also commonly separate business rules, data requirements, external interface requirements and constraints. By level of detail, requirements are grouped into business, user and system requirements."
---

A software requirements specification document, usually shortened to SRS, describes what a system must do before anyone builds it. It is the reference that designers, developers, testers and the client share, and in a contract it often defines what was sold. This article explains the purpose of a software requirements specification document, sets out a practical structure, shows how to word individual requirements with a worked example, and lists the points to check in review.

## What the document is and is not

The SRS answers what and under which conditions. It records that a user must be able to approve a purchase request, which roles may do so, what limits apply and what the system records. It does not prescribe the programming language, the database tables or the layout of the screen, which belong to the design.

A software requirements specification document also differs from the commercial scope. The scope states what is included in a price and what is excluded. The specification gives the detail behind each included item. In small projects the two are merged. For the commercial side, see [scope of work](/blog/scope-of-work).

## A practical structure

Published standards propose outlines for software requirements specifications, and many templates derive from them. The outline below is a condensed form that works for business systems.

| Section | Content |
|---|---|
| 1. Introduction | Purpose of the system, intended readers, glossary of business terms |
| 2. Context | The process supported, the current situation, the systems around it |
| 3. Users and roles | Each role, what it does and what it may see or change |
| 4. Functional requirements | What the system does, grouped by module or process |
| 5. Business rules | Calculations, validations, approval limits, status transitions |
| 6. Data | Entities, their main attributes and relationships, retention |
| 7. External interfaces | Each integration: system, direction, data, frequency, failure behavior |
| 8. Non-functional requirements | Performance, availability, security, audit, accessibility, languages |
| 9. Constraints and assumptions | Hosting, browsers and devices, regulatory conditions, dependencies |
| 10. Open items | Questions awaiting a decision, with an owner for each |

The glossary deserves more attention than it usually gets. Words such as customer, account, order and project mean different things in different departments, and a requirement built on an ambiguous term is ambiguous itself.

## How to write a requirement

A well-formed requirement has four parts:

- **An identifier**, stable for the life of the project, such as PUR-014.
- **A statement** of one behavior, in the form: the system shall, or the user with role X can.
- **The conditions and rules** that apply.
- **An acceptance criterion** that a tester can execute.

It should be singular (one behavior), verifiable (a test can pass or fail), unambiguous (one reading) and free of design decisions unless the design is itself a constraint.

## A worked example

Consider a purchase approval function. A first draft often reads like this:

> The system should have a flexible approval workflow for purchases.

Nothing in that sentence can be tested. A specified version looks like this:

**PUR-014. Approval routing by amount.** When a requester submits a purchase request, the system assigns it to an approver based on the total amount: the requester's manager for amounts up to the department limit, and the finance director above that limit. Limits are maintained per department by users with the administrator role.

**PUR-015. Approval actions.** An approver can approve, reject or return a request for correction. Rejection and return require a comment. Each action records the user, the date and time, and the comment.

**PUR-016. Delegation.** An approver can delegate approval to another user for a date range. Requests approved under delegation show both names.

**Acceptance for PUR-014.** Given a department limit of a set amount, a request below the limit appears in the manager's queue and not in the finance director's. A request above the limit appears in the finance director's queue. Changing the limit affects requests submitted afterward and not those already assigned.

The specified version raised questions that the draft concealed: who sets the limits, whether a change applies to pending requests, what happens when the approver is absent. Bringing those questions forward is the main value of writing the document.

## Non-functional requirements

These describe qualities of the system and are frequently left as adjectives. Each should be given a measure or a concrete condition.

- "Fast" becomes a response time for named operations at a stated number of simultaneous users.
- "Secure" becomes specific controls: authentication method, password policy, session expiry, encryption of data in transit and at rest, and the audit trail of changes.
- "Available" becomes the hours of expected operation and the acceptable time to restore service after a failure.
- "Easy to use" becomes conditions such as the devices supported and the completion of defined tasks by a new user after the planned training.

Where the system handles regulated data, the document should record the obligations identified by the client's compliance or legal advisers. The specification implements those obligations. It is not the place to interpret the regulation.

## Tools for writing and maintaining it

A word processor or a shared document is sufficient for most business systems, provided the identifiers are stable and versions are controlled. Larger programs use software requirements specification software, meaning requirements management tools that store each requirement as a record with status, history and links to tests. The need for such a tool grows with the number of requirements and the formality of the change control. Linking requirements to tests is the subject of the [software requirements traceability matrix](/blog/software-requirements-traceability-matrix).

## Review checklist

Before a software requirements specification document is approved, check that:

1. every requirement has an identifier and an acceptance criterion;
2. no requirement contains words such as flexible, user-friendly, appropriate or etc.;
3. each role in section 3 appears in at least one requirement, and each requirement names a role;
4. each integration states its direction, frequency and failure behavior;
5. reports are listed individually with their filters and columns;
6. open items are few and each has an owner and a date;
7. the people who do the work today have read the sections that describe it.

The last point matters most. A document approved only by managers tends to describe the official process, and the system then fails on the exceptions that staff handle daily. General guidance on eliciting and prioritizing needs is in [software requirements](/blog/software-requirements).

## How Kadmoon specifies a build

Kadmoon commits to a fixed scope and a fixed price, from $15,000 to $100,000, with delivery in up to two months, so the specification is the foundation of the commitment. It is written before the price is set and covers the items in the outline above.

The method shortens the writing. Each build starts from a proven base that is roughly half already built, so standard behavior such as user management, permissions, audit history and record handling is already defined and demonstrable. The specification concentrates on what is particular to the client: its entities, rules, approvals, reports and integrations. Reviewing a working base with the client's staff also surfaces requirements that a document alone would miss. This applies equally to a CRM, an ERP or a [management tool](/services/internal-tools). The steps are on the [process](/method) page and the price range on the [pricing](/pricing) page.

If you have a draft specification, or only a description of the problem, [book a 30-minute call](/contact) and we will tell you what is still missing before it can be priced.
