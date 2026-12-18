---
title: "Legal document management system: what law firms should require"
description: "What a legal document management system must do for a law firm: matter-centric filing, email, versions, ethical walls and retention, and how to choose one."
category: "Internal Tools"
primaryKeyword: "legal document management system"
tags: ["legal document management system", "document management system", "dms document management system", "document management system software"]
takeaways:
  - "Legal document management is organized by client and matter. Every document and email is filed to a matter, and security, retention and search follow from that."
  - "Email filing and integration with Word and Outlook decide adoption. If filing takes more than a moment, lawyers keep documents in their inboxes and on local drives."
  - "Packaged legal products suit most firms. A system built for the firm is justified when its matter workflows, client access or integrations fall outside what those products do."
faqs:
  - q: "What is a legal document management system?"
    a: "It is software that stores a law firm's documents and emails organized by client and matter, with version control, access restrictions, full-text search, audit history and retention rules, and with links to the tools lawyers draft in."
  - q: "How is a legal DMS different from a general one?"
    a: "A general system is organized by department or document type. A legal one is organized by matter, files email as a primary record, supports ethical walls between teams, and connects to conflict checking, time recording and billing."
  - q: "Can a law firm use SharePoint for document management?"
    a: "Yes, with design. A matter-centric structure, metadata for client and matter, email filing and automated workspace creation have to be configured or built. Smaller firms on Microsoft 365 often take this route, while larger firms tend to use dedicated legal products."
  - q: "How long should a firm keep client files?"
    a: "Retention periods depend on the jurisdiction, the type of matter and the rules of professional conduct that apply. The firm must confirm them with its bar association guidance, its insurer and its own counsel. The system should then enforce whatever schedule the firm adopts."
---

A legal document management system stores a law firm's documents and emails by client and matter, controls who can open them and keeps the history of every version. A legal document management system differs from a general one in ways that follow directly from how firms work: the matter is the unit of everything, email is a record, and confidentiality rules apply between colleagues as well as to outsiders. This article describes the requirements, the types of system available, how to evaluate them and when a firm should build its own.

## The matter as the organizing unit

In a general document management system, content is grouped by department or type. In a law firm, the first question about any document is which matter it belongs to. The structure therefore looks like this:

- **Client.** The person or organization, with a client number.
- **Matter.** A specific engagement for that client, with a matter number, type, responsible lawyer, team and status.
- **Workspace.** The container for the matter, with a standard set of folders or categories by matter type. A litigation matter might have pleadings, correspondence, discovery and research.

A new workspace should be created automatically when a matter is opened in the practice management or billing system, using the template for that matter type. When workspaces are created by hand, naming drifts and documents end up in personal folders.

## Functions a firm should require

**Email filing.** Much of a matter's record is email. The system needs a way to file messages and attachments to a matter from Outlook with very little effort, to suggest the matter based on earlier filing, and to avoid storing the same message once per recipient.

**Version control.** A contract goes through many drafts, with changes from both sides. Each version must be kept, labeled and comparable, with a clear indication of the current one. Check-out or co-authoring rules prevent two people from overwriting each other.

**Drafting integration.** Lawyers work in Word and Outlook. Opening from and saving to the matter should happen inside those applications.

**Search.** Full-text search across documents and emails, including scanned documents that have been through text recognition, filtered by client, matter, author, document type and date.

**Security and ethical walls.** Access by default follows the firm's policy, either open with exceptions or closed to the matter team. The system must be able to wall off a matter from named individuals when a conflict requires it, and to record that the wall exists.

**Audit history.** A record of who opened, edited, downloaded, printed or shared each document.

**Retention and legal hold.** Matters are closed, kept for the period the firm's policy sets, and then disposed of or returned to the client. A hold suspends disposal for specific matters.

**External sharing.** A controlled way to exchange documents with clients, co-counsel and experts, with expiry and a record of access.

## Connections to other firm systems

A legal document management system does not stand alone.

| System | What is exchanged |
|---|---|
| Practice management or billing | Clients, matters, team members and matter status |
| Conflict checking | Parties and related entities |
| Time recording | Activity on documents that may be billable |
| E-signature | Documents sent for signature and the signed copies returned |
| Client portal | Documents shared with the client |

The integration with the matter source is the one that cannot be skipped. If client and matter numbers are typed separately into each system, they diverge. Related topics are covered in [case management software for law firms](/blog/case-management-software-for-law-firms) and [billing software for law firms](/blog/billing-software-for-law-firms).

## Types of system

- **Dedicated legal products.** Cloud or hosted systems built for firms, with matter workspaces, email management and the integrations above. They are generally licensed per user and are the standard choice for mid-sized and large firms.
- **Document features inside practice management software.** Many practice management products include document storage per matter. This is often enough for small firms with moderate volume and simple security needs.
- **A general platform configured for legal use.** SharePoint in Microsoft 365 can be structured by matter, with metadata, retention labels and Outlook integration added through configuration, add-ins or development.
- **A system built for the firm.** Custom software designed around the firm's matter types and processes.

## How to evaluate

1. **Time the filing.** Have lawyers and assistants file twenty real emails and save ten documents in a trial. Adoption depends on this more than on any other feature.
2. **Test search with real questions,** such as finding the last signed version of an agreement for a named client.
3. **Review the security model** against the firm's confidentiality policy, including how walls are applied and reported.
4. **Check the matter integration** with the firm's current practice management or billing system.
5. **Ask where data is stored** and what encryption and access controls apply. Whether these meet the firm's professional and client obligations must be confirmed with the firm's own advisers and, where relevant, with client security requirements.
6. **Plan the migration.** Existing documents on file servers and in mailboxes have to be mapped to matters. This is usually the largest part of the project, and the approach is described in [data migration](/blog/data-migration).
7. **Check the exit.** Confirm that documents, metadata and version history can be exported in a usable form.

## Common mistakes

- **Launching without email filing.** The document store fills with final versions while the real record stays in inboxes.
- **Copying the old folder tree.** Migrating a file server as it is carries over every inconsistency.
- **Too many profile fields.** Each mandatory field at save time reduces compliance. Inherit client, matter and security from the workspace.
- **No closing procedure.** Matters stay open indefinitely, and retention never starts.

## When a firm should build

A packaged legal document management system is the right choice for most firms. These products exist because the requirements above are common across the profession.

A system built for the firm makes sense in narrower cases:

- the firm's work is high-volume and standardized, such as collections, immigration, real estate closings or claims, and documents are generated and routed by rules tied to matter stages
- clients need a portal showing matter status, documents and deadlines in the firm's own format
- the firm already runs on Microsoft 365 and wants matter workspaces, filing and retention inside its own tenant without another per-user subscription
- the firm needs integrations with systems that packaged products do not connect to

In these cases the document store is one part of a matter workflow system, and the workflow is where the firm's method lives. A broader view is in [software for law firms](/blog/software-for-law-firms).

## How Kadmoon approaches it

We build matter and document systems as part of our [internal tools](/services/internal-tools) work, either as a custom application or on SharePoint and the Power Platform in the firm's own tenant. Each build starts from a proven base and is tailored to the firm's matter types, templates and security policy. The scope is fixed before work starts and delivery takes up to two months. The pricing model is explained on the [pricing](/pricing) page. Retention periods, confidentiality rules and similar requirements are defined by the firm with its advisers, and we implement what the firm specifies.

If your firm's documents are split between a file server, inboxes and a practice management product, [book a 30-minute call](/contact). We will tell you plainly whether a packaged product covers your case or whether a build is worth considering.
