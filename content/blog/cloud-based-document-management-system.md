---
title: "Cloud based document management system: how to evaluate one"
description: "How to evaluate a cloud based document management system: hosting models, security and access questions, migration, exit terms and running costs."
category: "Internal Tools"
primaryKeyword: "cloud based document management system"
tags: ["cloud based document management system", "cloud document management system", "document management system cloud", "document management system in cloud"]
takeaways:
  - "Moving document management to the cloud shifts server operation to the vendor. It does not shift responsibility for access rules, structure, retention and the quality of the metadata."
  - "The questions that separate products are about control: where data is stored, who holds the keys, how access is logged, and how the full archive can be exported if the company leaves."
  - "Cloud file storage, packaged document management products and document features built into a custom system serve different needs, and many companies use two of the three."
faqs:
  - q: "What is a cloud based document management system?"
    a: "It is software, run on the vendor's or a cloud provider's infrastructure and used through a browser or apps, that stores documents with metadata, controls who can access them, tracks versions and supports search, review and retention."
  - q: "Is cloud storage the same as document management?"
    a: "No. Cloud storage keeps and syncs files in folders. Document management adds structured metadata, version control with check-in rules, approval and review steps, retention rules and an audit log. Some storage platforms include part of these functions."
  - q: "Is a cloud system secure enough for confidential documents?"
    a: "It can be, depending on the provider's controls and on how the company configures access. Ask for the provider's independent audit reports and review encryption, access logging and administrator access. Regulated documents require confirmation from your compliance or legal advisers."
  - q: "How hard is it to move to a different system later?"
    a: "It depends on the export options. A system that can export every document with its metadata, version history and folder or classification structure in open formats is manageable to leave. Check this before signing, by asking for a sample export."
  - q: "Does Office 365 have a document management system?"
    a: "Yes. Microsoft 365, formerly Office 365, includes SharePoint, which provides document libraries with version history, metadata columns, permissions, search and retention settings. These functions cover many document management needs once the libraries and permissions are configured. The features available depend on the plan, so confirm them for your subscription."
---

A cloud based document management system stores, organizes and controls a company's documents on infrastructure run by a vendor, with access through a browser and apps. For most companies it has replaced the file server and the on-premises document system. The products look similar in a demonstration, and the differences that matter appear in security, administration and exit terms. This article describes the hosting models, the evaluation questions, the migration work and the cases where document functions belong inside a system built for the company.

## What changes when documents move to the cloud

Compared with a server in the office, a cloud system removes hardware, backups, patching and remote access setup from the company's work. People reach documents from anywhere with a sign-in, and sharing with outside parties becomes a controlled link instead of an email attachment.

Several things remain the company's job. Someone still has to decide the classification structure, who can see what, how long each type of document is kept and who answers for each area. A cloud system with no structure becomes the same disorder the file server had, with better search. The definition of the category and its core functions is covered in [what is a document management system](/blog/what-is-a-document-management-system).

## Hosting and product models

**Document functions inside a productivity suite.** Companies on a suite such as Microsoft 365 or Google Workspace already have cloud storage with versioning, sharing and search. With configuration, these cover many document management needs. For the Microsoft case, see [SharePoint document management system](/blog/sharepoint-document-management-system).

**Dedicated multi-tenant products.** A vendor runs one service for many customers. The company subscribes, usually per user, and configures its workspace. Updates arrive automatically.

**Single-tenant or private hosting.** The vendor, or the company, runs a separate instance for one customer, sometimes in a region or account the customer chooses. This gives more control over location and change timing, at a higher running cost.

**Industry-specific products.** Systems designed for legal, construction, engineering or healthcare records, with the structure and terms of that field built in.

**Document management inside a custom system.** Documents stored in cloud object storage and managed by an application built for the company, where each document is attached to the business record it belongs to.

## Evaluation questions for a cloud based document management system

A demonstration shows the interface. These questions show how the system will behave over years.

### Security and access

- Where is the data stored geographically, and can the region be chosen.
- How is data encrypted in storage and in transit, and who manages the keys.
- Does sign-in use the company's identity provider, with multi-factor authentication and automatic removal of access when an employee leaves.
- How detailed can permissions be: by workspace, folder, document type or individual document.
- Is every view, download, share and permission change logged, and for how long are logs kept.
- What access do the vendor's own staff have to customer content.
- Which independent audits has the provider completed, and can the reports be reviewed.

For documents under HIPAA, financial regulation or similar rules, the requirements must be confirmed with the company's compliance or legal advisers. A vendor's statement that its product supports a regulation does not make a given configuration compliant.

### Structure and search

- Can document types be defined with their own required metadata.
- Does search cover the content of scanned documents through text recognition.
- Can the same document appear in more than one context without being copied.

### Process

- Version control, with check-out or co-editing as appropriate.
- Review and approval steps with a recorded outcome.
- Retention rules by document type, with legal hold.
- Electronic signature, built in or by integration.

### Integration

- An API that covers upload, download, metadata, search and permissions.
- Connectors to the email, accounting, CRM or ERP systems where documents originate.
- Desktop sync and offline access, if staff work in places without a reliable connection.

### Exit

- Bulk export of all documents with metadata and versions, in open formats.
- What happens to the data, and for how long, when the subscription ends.

## Costs to count

License price is one line. The full picture includes:

- Subscription per user, including occasional users who only read.
- Storage beyond the included amount.
- Add-on modules such as workflow, signature or text recognition.
- Migration: inventory, cleanup, mapping and verification.
- Configuration and training.
- Integrations with other systems, built or bought.
- Administration time each month.

Ask the vendor for current pricing in writing, and model the cost at the number of users and volume expected three years from now.

## Migration

Moving the existing archive is often the largest part of the project. The steps are an inventory of what exists, a decision on what to archive or discard, a mapping from old folders to the new structure and metadata, a pilot with one department, the full move in waves and verification against the source. Path lengths, file names with unsupported characters and permissions granted to individuals over many years are the usual obstacles. The general method is in [data migration](/blog/data-migration).

## Common selection errors

- Choosing by interface and feature count without testing permissions and export.
- Recreating the old folder tree and adding no metadata.
- Buying a dedicated product while the company's existing suite would have covered the need with configuration.
- Underestimating migration and leaving two systems in use.
- Licensing every employee for full access when most only read a few documents.
- Assigning no owner for structure and permissions after launch.

## When a packaged product is the right choice

For general business documents such as policies, contracts, HR files, correspondence and project files, a packaged cloud document management system or a well-configured suite is the right answer. The functions are standard, the products are mature, and building them again would add cost without adding value. An industry-specific product is often right when the firm's work follows the conventions of its field closely.

## When document management belongs inside a custom system

The case for building appears when documents are part of an operational process and the separation between the document system and the business system causes work. Examples:

- A lender where each loan file needs a defined checklist of documents, with status per document and reminders to the borrower.
- A contractor where drawings, submittals and change orders must be tied to the project, the cost code and the approval that released them.
- A service company where signed work orders and photos belong to the job record and drive invoicing.

In these cases staff should open the business record and find its documents there, with rules that depend on the record's state. A general document system does not know what a loan or a job is. A related discussion is in [document management system with workflow](/blog/document-management-system-with-workflow).

Kadmoon builds such systems as [internal tools](/services/internal-tools): the business records, the documents attached to them in cloud storage, the permissions, the review steps and the integrations with email and accounting. Each build starts from a proven base and is tailored to the client's process, with advanced AI doing the heavy lifting and senior engineers reviewing every step. Scope is fixed before work starts, with delivery in up to two months, following [our method](/method). Each system has an implementation fee and then a monthly subscription, hosted by Kadmoon, as explained on the [pricing](/pricing) page. The client owns its data.

If you are choosing a cloud based document management system and are unsure whether a product or a build fits your process, [book a 30-minute call](/contact). We will tell you plainly when a packaged product is the better choice.
