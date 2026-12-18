---
title: "Document management system with workflow: what to require and why"
description: "What a document management system with workflow has to do: states, routing, version control, permissions and audit, how to evaluate products, and when to build."
category: "Internal Tools"
primaryKeyword: "document management system with workflow"
tags: ["document management system with workflow", "document workflow management system", "workflow document management system", "document management system with version control"]
takeaways:
  - "Workflow turns a document repository into a process tool by giving each document a state, an owner for the next step and a record of every decision."
  - "The features to test in an evaluation are the ones around the workflow engine: version control tied to approval, permissions that change with state, deadlines and a complete audit trail."
  - "A packaged product fits standard review and approval cycles, and a built system fits when the document is tied to business records such as orders, projects or clients."
faqs:
  - q: "What is a document management system with workflow?"
    a: "It is software that stores documents with versions, metadata and permissions, and also routes them through defined steps such as drafting, review, approval, publication and archiving, assigning each step to a person or role and recording the outcome."
  - q: "What is the difference between document management and document workflow?"
    a: "Document management covers storage, search, versions and access. Document workflow covers the movement of a document through a process: who must act next, by when, and what happens after each decision. A system with both keeps the two in agreement, so the approved version is the one people find."
  - q: "Do small companies need workflow in their document system?"
    a: "If documents only need to be stored and found, no. Workflow becomes necessary when documents require approval before use, have to be reviewed periodically, or carry obligations such as renewal dates, and the company can no longer track those by email."
  - q: "Can workflow be added to the document storage we already have?"
    a: "Often, yes. Many storage platforms have a companion automation tool that can route documents for approval and update their status. This is a reasonable first step. It reaches its limit when routing rules become complex or depend on data held in other systems."
---

A document management system with workflow stores documents and also moves them through the steps a business requires: drafting, review, approval, release, periodic review and archiving. Companies usually start looking for a document management system with workflow after a failure of the informal method, such as a superseded procedure used on the shop floor or a contract signed without legal review. This article explains what the workflow part has to do, the capabilities that must surround it, how to evaluate products, and when building the system is the better route.

## What workflow adds to a repository

A repository answers where a document is. Workflow answers what state it is in and who has to do something about it.

Without workflow, the process lives in email. An author sends a draft to three reviewers, receives comments in three threads, merges them, and sends a final version to a manager who replies with approval. The repository holds a file called final version 3, and nothing in the system shows that it was approved, by whom, or whether the copy in the shared folder is the approved one.

With workflow, the document has a state that the system controls. Moving it from draft to in review assigns tasks to reviewers. Their decisions are recorded against that specific version. Approval changes the state to released, makes that version the one users see, and archives the previous one.

## The parts of a document workflow

Any document workflow management system is built from the same elements.

- **States.** A defined list, such as Draft, In review, Approved, Released, Under revision, Obsolete. Each document is in exactly one.
- **Transitions.** The allowed moves between states and who may trigger them. A released document cannot go back to draft; a new revision is opened instead.
- **Routing rules.** How the system decides who acts next. Fixed approvers work for simple cases. Real processes route by document type, department, value or risk.
- **Tasks and notifications.** Each person sees what is waiting for them, with a link to the document and the decision buttons.
- **Deadlines and escalation.** A due date per step, a reminder before it, and a rule for what happens after it, such as escalation to a manager.
- **Parallel and sequential steps.** Legal and finance review at the same time, then a director approves after both.

## Capabilities the workflow depends on

The engine is only useful if the surrounding functions are tied to it. These are the points where products differ most.

**Version control bound to approval.** A document management system with version control keeps every revision. The important question is how versions relate to states. Edits during drafting should create minor versions. Approval should create a major version and lock it. Readers should see the latest released version by default, while authors work on the next draft.

**Permissions that change with state.** While in review, the author should not be able to change the file the reviewers are reading. After release, nobody should edit it without opening a revision. Systems where permissions are static leave these rules to discipline.

**Metadata that drives routing.** Document type, owner, department, client, effective date and review date are fields, not parts of a file name. Routing and reporting both read from them.

**Audit trail.** For every document: who created it, who changed it, who approved each version, when, and with what comment. The trail must be kept by the system, not editable by users, and exportable.

**Review and expiry dates.** Policies and procedures need periodic review. Contracts have renewal and notice dates. The system should start a workflow or alert an owner as these dates approach.

**Electronic signature and acknowledgment.** Some documents need a signature. Others need employees to confirm they have read a new version. Whether a particular kind of electronic signature satisfies a legal or regulatory requirement must be confirmed with the company's legal or compliance advisers.

## Typical processes and what they demand

| Process | Workflow shape | Particular demands |
|---|---|---|
| Policies and procedures | Draft, review, approve, release, periodic review | Read acknowledgment, controlled distribution of the current version |
| Contracts | Request, draft from template, internal review, negotiation, signature, obligations | Clause templates, renewal alerts, link to the counterparty record |
| Supplier invoices | Capture, coding, approval by amount, posting | Data extraction, matching to orders, integration with accounting |
| Engineering or project documents | Submit, review with comments, approve, issue with transmittal | Revision codes, distribution lists, link to the project |

More detail on the automation side is in [document workflow automation](/blog/document-workflow-automation).

## Options on the market

**Storage platforms with an automation tool.** Many companies already have a file platform with libraries, versions and a companion workflow product. With configuration it covers simple review and approval. It suits standard cycles and modest volume.

**Dedicated document management products.** These include a workflow designer, version rules, audit and retention as core functions. Some are general, and some target one field, such as quality documents or legal matters. They are typically licensed per user.

**A built system.** An application designed around the company's own records and processes, with document storage inside it.

A wider introduction to the category is in [what is a document management system](/blog/what-is-a-document-management-system).

## How to evaluate

Bring two or three of your real processes to the demonstration of each document management system with workflow you are considering, and ask the vendor to configure them. Check:

1. Whether routing can depend on document metadata and on outside data, such as an order value.
2. Whether the author can change the file while it is in review.
3. Which version an ordinary user sees during a revision.
4. How an approver's absence and missed deadlines are handled.
5. What the audit report for one document looks like.
6. How documents and their history leave the system if you change products later.
7. How occasional approvers are licensed.

The most common mistake is to evaluate storage and search in depth and accept the workflow on the strength of a diagram. The second is to automate a process nobody has agreed on. Write the states, roles and rules on paper first.

## When to build the system

A packaged product is the right choice when the processes are standard review and approval cycles, the documents stand on their own, and the product's permission and version rules match how the company works.

A built system becomes the better option when the document is inseparable from business records. Examples: a contract that belongs to a client, a deal and a set of billing milestones; a submittal that belongs to a project, a subcontractor and a schedule; an invoice that must match a purchase order and a receipt. In those cases the workflow needs data that lives in the CRM, ERP or project system, and a separate document product ends up connected to them by integrations that carry most of the logic. Building the documents into the operational system removes that duplication.

Kadmoon builds [internal tools](/services/internal-tools) of this kind from a proven base, tailored to the client's states, roles and routing rules. Each build has a fixed scope and is delivered in up to two months. Each system has an implementation fee and then a monthly subscription, hosted by Kadmoon, and the client owns its data. See [pricing](/pricing) and the [method](/method) for how a build is scoped and delivered. The underlying pattern is described in [approval workflow](/blog/approval-workflow).

To map your document processes and decide between a product and a build, [book a 30-minute call](/contact).
