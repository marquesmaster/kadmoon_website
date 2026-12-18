---
date: "2026-12-17"
title: "Quality management software: modules, records and a custom build"
description: "What quality management software does: nonconformances, CAPA, inspections, document control, audits and supplier quality, and how to scope a first version."
category: "Internal Tools"
primaryKeyword: "quality management software"
tags: ["quality management software", "capa software", "nonconformance management", "document control software"]
takeaways:
  - "Quality management software earns its place by linking records: a defect to its corrective action, the action to the procedure it changed, and the supplier to the lots it shipped."
  - "Most of the value comes from four modules, nonconformances, CAPA, document control and audits, and a first version should get those right before adding the rest."
  - "Software supports a quality system such as one built on ISO 9001 but does not make a company certified; certification comes from an audit of how the company works."
faqs:
  - q: "What is quality management software?"
    a: "Quality management software records and manages the work of a quality system: nonconformances, corrective and preventive actions, inspections, controlled documents, audits, complaints and supplier quality. It links those records so a problem can be traced from where it was found to how it was resolved."
  - q: "What is the difference between a QMS and quality management software?"
    a: "A quality management system, or QMS, is the set of policies, processes and records a company uses to control quality. Quality management software is a tool that holds those records and runs the workflows. A company can have a QMS on paper; the software makes it easier to keep and to search."
  - q: "What is CAPA software?"
    a: "CAPA software manages corrective and preventive actions: it records the problem, the containment, the root cause analysis, the actions with owners and due dates, and the check that the actions worked. In most quality systems it is linked to nonconformances, complaints and audit findings."
  - q: "Does quality management software make a company ISO 9001 certified?"
    a: "No. ISO 9001 certification is granted by an accredited certification body after it audits how the company actually works. Software helps by keeping documents, records and follow-up in order, which makes the audit easier to prepare for."
  - q: "How is first pass yield calculated?"
    a: "First pass yield is the number of units that pass all checks the first time, without rework or scrap, divided by the number of units started. If 11,780 of 12,400 units pass the first time, first pass yield is 95.0%."
  - q: "Should quality management software be part of the ERP?"
    a: "It depends on the volume and complexity of quality work. Some ERP systems include basic inspection and nonconformance functions. Plants with formal CAPA, document control and audit programs usually need a dedicated system that reads parts, lots and suppliers from the ERP."
---

Quality management software is the system a manufacturer or service company uses to record what went wrong, what was done about it and how the company controls its processes so it does not happen again. Its users are the quality manager and quality engineers first, but also inspectors at receiving and on the line, supervisors who raise nonconformances, buyers who deal with suppliers, and managers who sign off corrective actions. In a small plant the quality records often live in a spreadsheet of defects, a folder of corrective action forms and a shared drive of procedures. Each is kept, but nothing links them. This article describes the core modules, shows what a custom build looks like on screen, covers the data model and integrations, compares packaged products with a build, and ends with how to scope a first version and the mistakes that are common.

## What quality management software covers

A quality management system, or QMS, is the set of processes and records a company uses to make sure its products and services meet requirements. ISO 9001 is the most widely used standard for such a system, and many industry standards build on it. The software is the tool that holds the records and runs the workflows. Whatever standard a company follows, the work falls into a small number of record types that reference each other, and that is where the software earns its keep.

## The core modules in depth

### Nonconformances

A nonconformance is a product or process that does not meet its requirement. The nonconformance report, or NCR, records what was found, where it was found (receiving, in process, final inspection or at the customer), the part and lot, the quantity affected, who raised it and the disposition. The common dispositions are rework, scrap, return to supplier and use as is, the last usually needing engineering or customer approval. Material waiting on a decision is placed on hold, and the system should show what is held and why.

The register of nonconformances is also the main source of quality data. Grouped by defect type, part, supplier or work center, it shows where problems concentrate. A Pareto view, which sorts causes from largest to smallest, is often the first report a quality manager asks for.

### Corrective and preventive action (CAPA)

Not every nonconformance needs a formal corrective action. Repeated defects, customer complaints, major audit findings and safety-related problems usually do. A CAPA record follows a sequence: describe the problem, contain it, find the root cause, define actions, carry them out and verify that they worked. Many companies use the 8D format, which covers the same ground in eight disciplines. Root cause methods range from the 5 whys to fishbone diagrams; our article on [root cause analysis](/blog/root-cause-analysis) walks through them with an example.

The verification step is the one most often skipped. An action marked done is not the same as a problem solved, so the CAPA should stay open until a defined check, such as a number of clean shipments or a sample of inspections, has been completed.

### Inspections

Inspections happen at receiving, during production and before shipment. The software holds inspection plans by part (characteristics, methods, sample sizes and limits), records results and raises a nonconformance when a result fails. For high volumes the results may come from gauges or measuring machines rather than manual entry. First pass yield, the share of units that pass every check the first time, is calculated from these records. With 11,780 of 12,400 units passing first time in a month, first pass yield is 11,780 / 12,400 = 95.0%.

### Document control

Procedures, work instructions, forms, drawings and specifications must be used at their current approved revision. Document control keeps each revision, routes changes for review and approval, records who approved what and when, withdraws obsolete versions and schedules periodic reviews. The connection to training matters: when a procedure changes, the people who follow it may need to read and acknowledge the new revision. Our guide to [document management system software](/blog/document-management-system-software) covers the general features; quality document control is a stricter subset.

### Audits

An audit program lists the internal audits planned for the year by process or area, the supplier audits and the customer audits the company receives. Each audit produces findings, usually graded major or minor, and each finding needs an owner, a due date and a response. Major findings often become CAPA records. The software keeps the plan, the checklists, the findings and the follow-up in one place, which is what an external auditor will ask to see.

### Supplier quality

Incoming defects are measured per supplier, often in parts per million (ppm) rejected. If 36 parts are rejected out of 48,000 received, the rate is 36 / 48,000 x 1,000,000 = 750 ppm. Combined with on-time delivery and audit results, these figures make up a supplier scorecard that purchasing can use when awarding work. Supplier corrective action requests, certificates and approved supplier status belong in the same module.

### Complaints, training and calibration

Customer complaints feed nonconformances and CAPA. Training records show who is qualified for which task and who still needs to read a revised procedure. Gauge calibration tracks each measuring instrument and its due date, because a measurement taken with an overdue gauge is a common audit finding.

## What a custom build looks like

The three screens below come from a quality system for a fictional precision machining company, Halvorsen Machined Parts. The example below uses sample data: the company, its customers, suppliers and people are invented.

The first view is the nonconformance register, the quality manager's working list. Each row shows the record number, a short description with the part and lot or supplier, where the problem was found (in process, incoming, final or customer), the quantity, the disposition, the owner, the age in days and the status. Statuses run from open and in review to on hold, CAPA opened and closed. The figures across the top give the month at a glance: 23 open nonconformances with 6 raised this week, 9 open CAPAs of which 2 are overdue, first pass yield of 95.0% (11,780 of 12,400 units), and supplier rejects at 750 ppm, the 36 of 48,000 parts in the example above. On the right, defects for the quarter are grouped by type, with dimensional and surface finish problems accounting for 59 of 86, and the two lots on hold are listed with the reason for each.

[[screen:quality-management-software]]

The highlighted row, NCR-0415, is a wrong label revision found by a customer. It was escalated to a CAPA, which is the second view. CAPA-0092 shows its five stages across the top: containment and root cause are done, corrective action is under way and due October 3, verification is due November 3. The problem statement records that 240 kits shipped with carton labels at revision B when revision C was released. Containment shows 1,150 kits held and checked in finished goods, with 96 found wrong in stock.

[[screen:quality-management-software-capa]]

The root cause panel uses the 5 whys. The packing cell printed labels from a file saved on a local workstation, because the released template could not be opened from the printer, because label templates lived in a shared folder outside document control, because the document control procedure did not cover labels, because labels became a customer requirement after the procedure was written. The root cause is stated plainly: label artwork is not a controlled document. Below it, five actions are listed by type (corrective, preventive and verification), with owner, due date and status. The last action, checking the label revision on 30 consecutive shipments, is the effectiveness check that keeps the CAPA open until it is done. The right side lists the linked records (the NCR, the complaint, the procedure being revised and the internal audit that touched document control) and the three approvals: root cause accepted, action plan approved and effectiveness verified, the last still pending.

The third view is the audit program for the year. Each row is one audit, internal, supplier or customer, placed in its month with its status and a note on findings. The document control audit in July has one major and one minor finding still open; the audit of the finishing supplier is in progress in September. Under the calendar, the findings table lists open and recent findings with their grade, owner, due date and status. Finding F-0061, label templates stored outside document control, links to CAPA-0092, so the audit, the complaint and the corrective action tell one story. One minor finding, a gauge used two days past its calibration date, is overdue.

[[screen:quality-management-software-audits]]

The right side of that view shows the documents due for review, including the procedure QP-04 in approval with two of three signatures, and a supplier scorecard for the last 12 months. Lakeshore Steel scores 96 with 120 ppm and 98% on time; Alder Foundry scores 71 with 2,900 ppm and had a supplier audit with a major finding in April, since closed. A quality manager preparing for management review or an external audit reads this page first.

## Data model and integrations

The records reference each other, and the data model should make those references explicit rather than leaving them as free text:

- **Part, lot and supplier** come from the ERP and are read, not retyped.
- **Nonconformance** links to a part, a lot, a supplier or work center, and optionally to a complaint and a CAPA.
- **CAPA** links to its sources (nonconformances, complaints, audit findings), to its actions, and to the documents it changed.
- **Document** has revisions, approvals and a list of people who must be trained on it.
- **Audit** has a checklist, findings and the CAPA records that findings generate.
- **Gauge** has a calibration history and due date, and inspections record which gauge was used.

The usual integrations are the ERP for parts, lots, suppliers, purchase orders and customer orders; inspection equipment for measurements; email or chat for assignments and reminders; e-signature where approvals must be signed; and single sign-on. If quality data needs to stop shipments, the ERP must also read the hold status back. The wider picture of how plant systems fit together is in our article on [manufacturing operations management software](/blog/manufacturing-operations-management-software).

## Off-the-shelf or custom

Packaged quality management software is a mature market. Products such as MasterControl, ETQ Reliance, Intelex and Qualio cover the standard modules, and some are aimed at regulated industries such as medical devices and life sciences, with validation packages and electronic signature features. For a company that wants to adopt a standard process and has the budget for the subscription, a packaged product is a reasonable choice, and it brings workflows that many companies have already tested.

A custom build makes sense under narrower conditions. The company may need quality records inside an operational system it already runs, sharing parts, lots and orders without a second integration. Its forms and workflows may be specific to its customers, such as customer-specific 8D formats or inspection plans. It may have many occasional users, such as operators raising nonconformances, for whom per-user licensing is a poor fit. Or it may need only the core modules and find that a large suite brings more configuration than value. The question is not which approach is better in general, but which one fits the process the company actually runs. The general reasoning is in our article on [build vs buy software](/blog/build-vs-buy-software).

Kadmoon builds [quality management software](/services/quality-management-software) as a custom system from a proven base, roughly half already built: users, roles, records, workflows, documents, approvals, notifications and audit logs. The tailored part is the client's record types, dispositions, CAPA stages, inspection plans, audit program and integrations. Advanced AI does the heavy lifting and senior engineers review every step. Scope is fixed before work starts. Kadmoon hosts the system as a monthly subscription, and the client owns its data. Where the quality system sits next to production, it can share records with a [manufacturing ERP](/services/manufacturing-erp) built on the same base.

## How to scope a first version

A first version should solve the problem that costs the most today, not cover every module. A practical sequence:

1. **List the records you keep now.** Collect the current NCR form, CAPA form, document list and audit plan. These define the first data model.
2. **Pick the core loop.** For most companies it is nonconformance to CAPA to document change. Build that loop end to end before adding modules.
3. **Define statuses and approvals.** Write down who can disposition material, who approves a CAPA plan and who verifies effectiveness. These rules are what the software enforces.
4. **Decide what comes from the ERP.** Parts, lots, suppliers and orders should be read from the system of record, never maintained twice.
5. **Migrate open records only.** Open nonconformances, open CAPAs and current document revisions are worth moving. Closed history can stay in an archive with a link.
6. **Add inspections, supplier scorecards and calibration next.** These depend on the core records and are easier to define once the loop is working.

Regulatory requirements, such as rules for electronic records and signatures in some industries, are scoped with the company and its quality and regulatory advisers before the build. The software can support those requirements; it does not certify the company against them.

## Common mistakes

- **Treating the software as the quality system.** The system records decisions. It does not define the process, and a weak process is not fixed by moving it into software.
- **Closing CAPAs without verification.** An action marked done is not evidence the problem is gone. Keep the record open until the effectiveness check is complete.
- **Free text where links belong.** If the CAPA names the NCR in a comment rather than a link, the trail breaks the first time someone searches for it.
- **Too many fields on the NCR form.** Operators raise fewer nonconformances when the form is long. Capture the essentials at the line and let quality complete the rest.
- **Ignoring the procedure for labels, packaging and customer documents.** As the example shows, problems often come from documents outside the controlled set.
- **Duplicating part and supplier data.** Two lists drift apart within weeks. Read them from the ERP.

A related method for anticipating problems before they happen is [FMEA](/blog/fmea), which many quality teams use to decide where inspections and controls are needed. The production side of the same plant is covered in [ERP for manufacturing](/blog/erp-for-manufacturing).

If you are weighing a packaged quality product against a system built around your own process, [book a 30-minute call](/contact). We will look at your current records and tell you plainly which approach we would take.
