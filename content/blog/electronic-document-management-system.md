---
title: "Electronic document management system: functions and selection"
description: "What an electronic document management system does, the functions to require, the product categories, how to evaluate one and when a custom build fits better."
category: "Internal Tools"
primaryKeyword: "electronic document management system"
tags: ["electronic document management system", "document management system", "document management system software", "dms document management system"]
takeaways:
  - "An EDMS differs from shared folders by adding metadata, version control, permissions by document type, an audit trail and retention rules."
  - "The classification scheme, meaning document types and their metadata, decides whether people can find documents later, and it should be designed before any product is chosen."
  - "A packaged product suits standard filing and retrieval, while a custom system suits documents that are tied to operational records and business rules."
faqs:
  - q: "What is an electronic document management system?"
    a: "It is software that stores documents centrally and controls them through metadata, versions, permissions, search, workflow, retention rules and an audit trail. It replaces paper archives and unmanaged shared folders."
  - q: "What is the difference between an EDMS and cloud file storage?"
    a: "Cloud file storage keeps files in folders and lets people share them. An EDMS classifies each document by type, records structured information about it, enforces who can do what, tracks every version and action, and applies rules for how long it is kept."
  - q: "Do small companies need an electronic document management system?"
    a: "A small company with few document types can work well with disciplined cloud storage. The need appears when documents must be found by attributes such as client or contract number, when approvals have to be recorded, or when retention is an obligation."
  - q: "How are existing documents moved into a new system?"
    a: "Documents are inventoried, duplicates and obsolete files are removed, and each remaining file is assigned a type and metadata, partly by rules based on folder and file name and partly by hand. The load is then verified against the source by counts and samples."
  - q: "What is the purpose of DMS?"
    a: "The purpose of a document management system is to keep the company's documents in one controlled place. It records each version, controls who can view and edit each document, makes documents searchable by content and metadata, and applies retention rules. The result is that people find the current version and the company can show who changed what."
---

An electronic document management system, often shortened to EDMS, is software that stores a company's documents in one place and controls how they are classified, changed, found, shared and retained. Companies look for an electronic document management system when shared folders stop working: nobody is sure which version is current, files are found by asking a colleague, and there is no record of who approved what. This article explains what such a system has to do, the kinds of products available, how to evaluate them, the mistakes that undermine these projects, and when building one is the better option.

## How it differs from shared folders

A folder structure encodes one way of organizing: by client, then year, then project. A document about two clients, or needed by a person who thinks in terms of document type, has no good place. Folders also say nothing about a document's status.

An EDMS replaces the folder as the main organizing device with metadata. A document has a type, such as contract, invoice, drawing or policy, and fields that depend on the type: counterparty, effective date, amount, project, revision. People find documents by filtering on these fields or by searching the content. A general introduction is in [what is a document management system](/blog/what-is-a-document-management-system).

## Core functions

- **Capture.** Documents enter by upload, by email to a monitored address, by scanning, or from other systems. Scanned pages are processed with optical character recognition so their text can be searched.
- **Classification and metadata.** Each document is assigned a type and its fields. Some values can be filled automatically from the source, the sender or the content.
- **Version control.** Every change creates a version. Check-out prevents two people from editing at once, or co-authoring merges their edits. Earlier versions can be viewed and restored.
- **Access control.** Permissions by document type, department, project or individual document. Sensitive categories such as HR files are restricted by default.
- **Search.** Full-text search combined with filters on metadata.
- **Workflow.** Review, approval and publication steps with named roles, due dates and a record of each decision.
- **Retention and disposal.** Rules that keep each type for a defined period and then archive or delete it, with holds for documents involved in disputes.
- **Audit trail.** A log of who viewed, changed, approved, shared or deleted each document.
- **Integration.** Links to the systems where the related records live, such as the ERP, the CRM or the project system, and to e-signature services.

Not every company needs every function at full depth. Use the list to decide what your electronic document management system must do and what it can leave out.

## Product categories

| Category | Strengths | Limits |
| --- | --- | --- |
| Cloud file storage with added controls | Familiar, quick to adopt, good sharing | Weak metadata and workflow, depends on folder discipline |
| Collaboration platforms with document libraries | Metadata, versions, workflow tools, part of an office suite already owned | Needs design and governance to work as a DMS |
| Dedicated document management system software | Complete function set, built-in retention and audit | License per user in most cases, generic structure to configure |
| Industry-specific systems | Prebuilt types and workflows for a field such as legal, engineering or healthcare | Fit depends on how closely you match the assumed way of working |
| Custom-built system | Matches your document types, rules and integrations exactly | Requires a build project and clear requirements |

Many companies that use Microsoft 365 already own the second category. A properly designed SharePoint setup covers much of what a mid-sized company needs, as described in [SharePoint document management system](/blog/sharepoint-document-management-system).

## How to evaluate

Start from your documents, not from product demonstrations.

1. **List the document types.** For each, record who creates it, who uses it, how it is found, how long it must be kept and who may see it.
2. **Define the metadata per type.** Keep required fields few. Every required field is a small cost paid at each upload, and people respond to excessive fields by entering placeholder values.
3. **Trace two or three workflows.** For example, a contract from draft to signature to renewal, or a controlled procedure from revision to approval to publication.
4. **Identify the systems of record.** If contracts belong to customers in the CRM, the document system should link to those records instead of holding a second list of customers.
5. **Test with real documents.** Load a sample, ask ordinary users to file and find documents, and time them.
6. **Check exit.** Confirm that documents and metadata can be exported in a usable form if you change systems.
7. **Review compliance needs.** Retention periods, privacy obligations and sector rules such as those for health or financial records must be confirmed with your legal or compliance advisers. Ask vendors for evidence of the controls they claim.

## Mistakes that undermine these projects

**Migrating the folder tree as it is.** The old structure arrives in the new system with all its problems, and the metadata fields stay empty.

**Too many types and fields.** A scheme with two hundred types is not used. People choose the first option and move on.

**No owner for the scheme.** Document types and fields need someone with authority to change them as the business changes.

**Ignoring email.** A large share of business documents arrives and leaves as attachments. If filing from email takes more than a few clicks, it does not happen.

## When a custom system is the better option

A packaged product is the right choice when the need is filing, retrieval, versioning and retention of standard business documents, and the company can adapt to the product's structure. That describes most general office use, and building software for it would be unnecessary.

A custom system fits a different situation: documents that are inseparable from operational records and rules. Some examples:

- A manufacturer whose quality documents must be linked to parts, batches and suppliers, with approvals that depend on the part's classification.
- A services firm where each engagement generates a fixed set of deliverables, and the system must show which are missing, late or awaiting client sign-off.
- A lender or broker where a file is complete only when a defined checklist of documents has been received, validated and matched to the application data.

In these cases the document is one part of a transaction, and a generic repository leaves staff maintaining spreadsheets beside it. A system built around the records, with documents attached to them, removes the duplicate tracking. Process automation around documents is covered in [document workflow automation](/blog/document-workflow-automation).

## How Kadmoon builds it

Kadmoon builds document-centered systems as [internal tools](/services/internal-tools), either as a web application with its own database and file storage or on [Microsoft 365](/services/microsoft-solutions) in the client's own tenant, using SharePoint for storage with custom code where the platform reaches its limit. The scope covers the document types, metadata, permissions, workflows, search, integrations with the systems of record and the migration of existing documents.

Each build starts from a proven base that is roughly half built, has a fixed scope, and is delivered in up to two months. Each system has an implementation fee and then a monthly subscription, as explained on the [pricing](/pricing) page, and the client owns its data. The steps are described in [how we work](/method).

If your documents are tied to records that a generic repository cannot represent, [book a 30-minute call](/contact). We will review your document types and tell you whether a packaged product would serve you well.
