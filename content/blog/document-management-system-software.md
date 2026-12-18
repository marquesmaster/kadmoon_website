---
title: "Document management system software: how to evaluate it"
description: "How to evaluate document management system software: core functions, deployment and pricing models, a requirements checklist, migration and common mistakes."
category: "Internal Tools"
primaryKeyword: "document management system software"
tags: ["document management system software", "document management system", "dms document management system", "software for document management system"]
takeaways:
  - "Document management system software differs from file storage by adding metadata, version control, access rules, audit trails, retention and workflow."
  - "Requirements should be written from the company's document types and their lifecycles before any product is reviewed."
  - "Migration and user adoption decide whether the project succeeds, and both depend on a classification scheme that people can apply in a few seconds."
faqs:
  - q: "What is the difference between a DMS and cloud file storage?"
    a: "Cloud file storage keeps files in folders and synchronizes them. A document management system (DMS) treats each document as a record with properties, versions, a status, an owner, access rules, an audit history and a retention period, and it can route the document through review and approval."
  - q: "Do small companies need document management system software?"
    a: "A small company with few document types is often well served by the storage included in its office suite, set up with a clear structure. A DMS becomes worthwhile when documents must be controlled, for example contracts, quality procedures, client files or records subject to retention rules."
  - q: "How long does it take to implement a DMS?"
    a: "The software can be installed or activated quickly. The time goes into deciding the classification scheme, permissions and workflows, and into migrating existing documents. The more document types and legacy files are in scope, the longer it takes."
  - q: "Can a DMS help with regulatory compliance?"
    a: "It provides tools that support compliance, such as access control, audit trails and retention schedules. Whether a configuration meets a specific regulation has to be confirmed with the company's compliance or legal advisers."
  - q: "Is SharePoint a document management software?"
    a: "SharePoint can be used as a document management system. Its document libraries provide version history, check-out, metadata columns, permissions, search and retention settings. It is a general platform, so the library structure, metadata and governance have to be designed by the company. Without that setup it tends to be used as shared file storage."
  - q: "What is DMS?"
    a: "DMS stands for document management system. It is software that stores documents in a central repository and controls them with version history, metadata, access permissions and search, often with approval workflows and retention rules. The aim is that staff find the current version of a document and that the company can show who changed or opened it."
  - q: "What is file management?"
    a: "File management is the organization of files in folders: naming, storing, moving, copying and deleting them, usually on a file server or a cloud drive. Document management adds control on top of storage, with metadata, version history, permissions per document, audit records and workflows. A company can manage files without a DMS, but it then relies on folder discipline to find the right version."
---

Document management system software stores a company's documents as controlled records: each one has properties, versions, permissions and a history. Companies usually start looking for document management system software after a specific failure, such as a contract signed on the wrong version, an audit request that took days to answer, or a departing employee whose files nobody could interpret. This guide explains what the software does, how products differ, how to write requirements, and how to avoid the mistakes that make these projects stall.

## What separates a DMS from a shared drive

A shared drive answers one question: where the file is. A document management system answers several more.

- **What the document is.** Metadata such as document type, client, project, date and owner, used for filtering and search.
- **Which version is current.** Every change is stored as a version, with the author and time, and earlier versions can be restored.
- **Who may do what.** Permissions by role, group, document type or individual document.
- **What happened to it.** An audit trail of views, edits, approvals and downloads.
- **What state it is in.** Draft, in review, approved, superseded, archived.
- **How long it is kept.** Retention schedules that archive or delete documents after a defined period, and holds that suspend deletion.

A system document management teams can rely on combines these with search across content and metadata. The foundations are explained in [what is a document management system](/blog/what-is-a-document-management-system).

## Functions beyond the core

Products differ most in the functions around the core.

- **Capture.** Scanning, text recognition, import from email, and automatic classification of incoming documents.
- **Workflow.** Review and approval routes, with deadlines and reminders. See [document management system with workflow](/blog/document-management-system-with-workflow).
- **Templates and generation.** Creating documents from templates filled with data.
- **Electronic signature.** Built in or through integration with a signature service.
- **External sharing.** Controlled access for clients and other outside parties, with expiry and tracking.
- **Integration.** Links to the office suite, email, CRM, ERP and accounting, so that a document is filed from where the work happens.
- **Records management.** Formal declaration of records, disposal approval and proof of destruction.

## Deployment and pricing models

Document management system software is sold in five main models.

| Model | Description | Consider when |
| --- | --- | --- |
| Cloud subscription | Hosted by the vendor, usually licensed per user per month | The company wants no infrastructure to operate |
| On-premises | Installed on the company's servers | Policy or regulation requires local control |
| Suite-based | Built on the document features of an office suite the company already licenses | Most users already work in that suite |
| Open source | Free license, operated and supported by the company or a contractor | In-house technical capacity exists |
| Custom-built | Developed for the company, with ownership and hosting set by the contract | Document handling is tied to a specific business process |

The pricing structure deserves attention, since per-user licensing behaves differently when hundreds of occasional readers need access. Ask how read-only users, external users and storage are charged. The trade-offs of hosted products are covered in [cloud-based document management system](/blog/cloud-based-document-management-system).

## Writing requirements

Feature lists from vendors look alike. Requirements written from the company's own documents separate the products quickly.

1. **Inventory the document types.** Contracts, invoices, procedures, drawings, HR files, client correspondence. A short list of types covers most of what a company produces.
2. **Describe each lifecycle.** Who creates it, who reviews, who approves, who reads, when it is superseded, how long it is kept.
3. **Define the metadata.** Three to six properties per type. More than that, and people stop filling them in.
4. **Map permissions.** By role, not by person.
5. **List integrations.** Where documents come from and where they need to appear.
6. **Estimate volumes.** Number of documents, growth per year, largest file sizes.
7. **State the constraints.** Data location, retention rules and security requirements, confirmed with compliance or legal advisers.

Then test two or three products with real documents. A useful test is to take one document type through its full lifecycle and to ask an ordinary user to file and then find a document without help.

## Migration

Existing documents are the largest hidden effort. A realistic approach:

- **Do not migrate everything.** Decide a cutoff. Active and legally required documents move. The rest stays in a read-only archive.
- **Remove duplicates and obsolete drafts** before the move, not after.
- **Derive metadata from what exists.** Folder names and file names often contain the client, year or type, and can be converted to properties by script.
- **Migrate in batches by department or type**, checking counts and samples each time.
- **Freeze the old location** once a batch is moved, so nobody keeps saving there.

The general method is described in [data migration](/blog/data-migration).

## Common mistakes

- **Buying before classifying.** Without a classification scheme, the new system becomes the old shared drive with a different interface.
- **Too much metadata.** Every required field is a reason to save the file somewhere else.
- **Recreating deep folders.** Folders hide documents that metadata and views would expose.
- **Ignoring email.** Many business records arrive as email and attachments. If filing them takes more than a few seconds, they stay in mailboxes.
- **No owner after go-live.** Permissions, document types and retention rules need someone responsible for them.
- **Treating it as an IT project only.** The rules come from the departments that own the documents.

## When packaged software fits and when to build

For general business documents, a packaged DMS or the document features of the office suite the company already uses is the right choice. These products are mature, and standard needs such as versioning, approval and retention do not justify custom development.

A built system is the better option when documents are inseparable from an operational process. Examples are a firm that generates client deliverables from its own data and needs each one linked to the engagement, a manufacturer whose quality documents are tied to parts and production orders, or a lender whose loan files follow a checklist that differs by product. In those cases the document functions belong inside the business application, with the same records, permissions and rules. Documents can still be stored in the company's existing cloud storage, with the application managing the metadata, status and workflow.

Kadmoon builds these systems as [internal tools](/services/internal-tools) from a proven base, tailored to how the client works, with advanced AI doing the heavy lifting and senior engineers reviewing every step. The scope is fixed in advance, and delivery takes up to two months following the steps in [how we work](/method). Each system has an implementation fee and then a monthly subscription, hosted by Kadmoon, as explained on the [pricing](/pricing) page. The client owns its data.

If you are evaluating a DMS and are unsure whether a product or a built system fits, [book a 30-minute call](/contact) and we will give you a direct assessment.
