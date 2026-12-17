---
date: "2026-12-16"
title: "Maintenance log: what to record, with a sample equipment log"
description: "A maintenance log explained: what to record, a sample equipment maintenance log you can copy, how to keep entries consistent and when a log stops being enough."
category: "Internal Tools"
primaryKeyword: "maintenance log"
tags: ["maintenance log", "equipment maintenance log", "maintenance log template", "maintenance records"]
takeaways:
  - "A maintenance log is a dated list of every job done on a piece of equipment, a vehicle or a building, kept in one place so the history can be read in order."
  - "Eight columns cover most needs: date, asset, type of work, description, person, hours, parts and the meter reading or next due date."
  - "A log records what happened. It does not assign work, track status or remind anyone of the next task, which is the point where teams move to work orders in a CMMS."
faqs:
  - q: "What is a maintenance log?"
    a: "It is a chronological record of maintenance performed on an asset or a group of assets. Each entry gives the date, what was done, who did it and what was used. Its purpose is to make the history of the equipment available to the next person who works on it."
  - q: "What should an equipment maintenance log include?"
    a: "The equipment identifier and location at the top, then one row per job with the date, the type of work, a description of what was found and done, the technician, the labor hours, the parts used, the meter reading and the date or reading at which the next service is due."
  - q: "How long should maintenance logs be kept?"
    a: "It depends on the equipment and the rules that apply to your industry. Many organizations keep the log for the whole life of the asset and pass it on when the asset is sold. Where a regulation, an insurer or a warranty sets a retention period, that requirement comes first, so confirm it for your case."
  - q: "What is the difference between a maintenance log and a work order?"
    a: "A work order manages one job from request to closure. A maintenance log is the list of jobs already done. In maintenance software the log is not kept separately: the closed work orders of an asset are its log."
  - q: "Can I keep a maintenance log in Excel?"
    a: "Yes. A spreadsheet with one row per job works for a small number of assets and one or two people making entries. It becomes unreliable when several people edit it, when entries are made days after the work, or when asset names are typed in different ways."
---

A maintenance log is a dated record of every maintenance job performed on a piece of equipment, a vehicle or a building. The idea is simple: each time someone inspects, services or repairs the asset, one line is added with the date, the work done, the person and the materials used. Read from top to bottom, the log is the history of the asset. This article explains what to record, gives a sample equipment maintenance log that can be copied, and describes how to keep the entries useful.

## What a maintenance log is for

The log serves four readers.

The technician reads it before a repair. If the same seal was replaced twice in six months, the problem is probably not the seal.

The manager reads it to decide whether to keep repairing or to replace. That decision needs the count and the cost of past repairs.

The auditor, the insurer or the manufacturer reads it as evidence. A warranty claim or an inspection often depends on showing that the required service was performed on time.

The buyer reads it when the asset is sold. Equipment with a complete service record is easier to sell than equipment with none.

## Types of maintenance logs

The format is the same in each case. What changes is the thing being logged.

- **Equipment maintenance log.** One log per machine: a compressor, a press, a generator, a forklift. This is the most common form and the subject of the sample below.
- **Vehicle maintenance log.** One log per vehicle, with the odometer reading on every entry. See our [vehicle maintenance checklist](/blog/vehicle-maintenance-checklist).
- **Building or facility log.** Entries by location and building system, such as roof, HVAC, plumbing and fire protection.
- **Daily or shift log.** A running notebook of what the maintenance team did during a shift, across all assets. It is useful for the handover between shifts but it is hard to search by asset later.

When a team keeps only a shift log, the history of each machine is scattered across hundreds of pages. A log per asset avoids that.

## What to record

A log that asks for too much is abandoned. The columns below are enough for most teams.

| Column | What goes in it | Why it matters |
| --- | --- | --- |
| Date | The day the work was done, and the time for breakdowns | Order of events, intervals between failures |
| Asset | The equipment identifier, never a nickname | History by asset |
| Type | Preventive, corrective, inspection, calibration | Share of planned work |
| Description | What was found and what was done | The next repair starts here |
| Performed by | Technician or contractor | Accountability and follow-up questions |
| Labor hours | Hours actually worked | Cost and workload |
| Parts and materials | Part, quantity and, if known, cost | Cost and stock planning |
| Meter reading | Hours, miles or cycles at the time of work | Usage-based service intervals |
| Downtime | How long the asset was out of service | Availability, see [downtime tracking](/blog/downtime-tracking) |
| Next due | The date or reading for the next service | Nothing else in a paper log reminds anyone |

For a corrective entry, the description should separate three things: the symptom reported, the cause found and the action taken. "Tripped on overload. Motor bearing seized. Replaced motor." is a short entry that answers all three.

## Sample equipment maintenance log

The table below is an illustrative log for one air compressor. The header information sits above the table and is written once.

**Equipment:** AC-02, rotary screw air compressor
**Location:** Plant 1, utility room
**Manufacturer and model:** as shown on the nameplate
**Serial number:** as shown on the nameplate
**In service since:** January 2022

| Date | Type | Description | By | Hours | Parts and materials | Meter (run hours) | Next due |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Jan 8 | Preventive | Quarterly service. Checked oil level, cleaned cooler, inspected belts. No findings. | J. Ortiz | 1.5 | None | 10,220 | Apr 8 |
| Feb 19 | Inspection | Weekly check. Condensate drain not cycling. Cleaned drain valve, tested. | M. Lee | 0.5 | None | 10,610 | Feb 26 |
| Mar 4 | Corrective | Shutdown on high temperature. Cooler fan motor bearing failed. Replaced fan motor, cleaned fins, ran 30 minutes under load. Downtime 3 h 25 min. | J. Ortiz | 2.5 | 1 fan motor | 10,742 | n/a |
| Apr 8 | Preventive | Quarterly service. Changed oil and oil filter, replaced air filter, checked belt tension. | J. Ortiz | 2.0 | Oil, 1 oil filter, 1 air filter | 11,090 | Jul 8 |
| May 21 | Corrective | Air leak at discharge hose fitting. Replaced hose and clamps. Downtime 40 min. | M. Lee | 0.7 | 1 discharge hose, 2 clamps | 11,480 | n/a |

To use it, copy the header block and the column row into a spreadsheet or a printed sheet, one sheet per asset. Keep the columns in the same order on every sheet so that logs can be compared.

## How to set up a log

1. **List the assets.** Give each one a short identifier and mark it on the equipment with a label. The identifier is what gets written in the log.
2. **Decide the columns.** Start from the table above and remove what you will not use. A column left blank on most rows should not be there.
3. **Fix the vocabulary.** Agree on the list of work types and, if possible, a short list of failure causes. Free text in these columns cannot be counted later.
4. **Decide where it lives.** A sheet attached to the machine is always at hand but can be lost or damaged. A shared file is safer but needs a device. Many teams keep both for a time.
5. **Decide who writes and when.** The person who did the work, before leaving the job. Entries made from memory at the end of the week are incomplete.
6. **Review it.** A supervisor should read the new entries once a week. An unreviewed log slowly fills with "checked, OK".

## Keeping the entries consistent

A log is only as good as its weakest entries. A few habits help.

- Write the asset identifier, not "the big compressor".
- Record the meter reading every time, even when the job does not depend on it. It is the cheapest way to build a usage record.
- Write what was found before what was done.
- Record jobs done by contractors too. Their work is part of the history even when the labor is on an invoice.
- Record inspections that found nothing. The absence of findings is information, and it is the evidence that the inspection took place.
- Never erase or overwrite an entry. Correct it with a new line.
- Attach or reference supporting documents, such as a contractor report or a calibration certificate, on the line they belong to.

## What a log can tell you

With a year of entries, simple counts become possible. The number of corrective entries per asset shows which equipment fails most. The gap between failures gives a rough [MTBF](/blog/mtbf). The hours and parts on each line add up to a cost per asset. The ratio of preventive to corrective entries shows whether the team is ahead of the equipment or behind it.

None of this needs special tools at first. It needs entries that use the same asset names and the same work types.

## Where a log stops being enough

A log looks backward. It records what was done and has no way to act on what is coming.

- It does not assign a job to anyone or show whether the job has started.
- It does not remind anyone that a service is due. The "next due" column works only if someone reads it.
- It does not collect requests from the people who notice problems.
- It does not reduce the stock count when a part is used.
- A paper log exists in one place, and a shared spreadsheet is edited by several people with no record of who changed what.

At that point teams move from logging jobs to managing them with work orders. Our article on [what a work order is](/blog/what-is-a-work-order) explains the difference, and the [work order template](/blog/work-order-template) article lists the fields. In maintenance software the log is no longer a separate document. The closed work orders of an asset, listed by date, are its log.

## Kadmoon CMMS

Kadmoon CMMS is Kadmoon's maintenance management software. Each asset has a record under its location and a QR code, and its history is built from the work orders closed against it, with their checklists, labor and parts. The product also includes a public request portal by link or QR code with no login, preventive plans by calendar and by meter, spare parts inventory with storerooms and minimum stock, purchase orders, failure codes, reports for MTTR, MTBF and PM compliance, and a mobile app for technicians that works offline. It is sold per seat, with a free plan and paid plans, and requesters are free. The product is in early access. See the [equipment maintenance software](/products/cmms-software/equipment-maintenance-software) page.

To review the logs you keep today and what a system would change, [book a 30-minute call](/contact).
