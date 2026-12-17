---
date: "2026-12-16"
title: "Work order template: the fields a maintenance work order needs"
description: "A maintenance work order template explained: the required fields, a sample layout, priority levels, statuses and where paper and spreadsheets break down."
category: "Internal Tools"
primaryKeyword: "work order template"
tags: ["work order template", "maintenance work order template", "work order form", "work order format"]
takeaways:
  - "A work order template needs five groups of fields: identification, the request, planning, execution and closure, and each field should exist because a later decision depends on it."
  - "Priority levels work only when each one has a written definition and a target response time agreed with operations."
  - "Paper and spreadsheet templates capture a single job well and fail at the things that need many jobs together: status tracking, history by asset and reporting."
faqs:
  - q: "What should a work order template include?"
    a: "At minimum: a unique number, the asset and location, a description of the problem or task, the work type, the priority, the requester, the assigned technician, planned and actual dates, labor hours, parts used, completion notes and a sign-off. Failure, cause and remedy codes make the history usable for analysis."
  - q: "What is the difference between a work request and a work order?"
    a: "A work request is a report of a problem submitted by anyone in the organization. A work order is the authorized job that the maintenance team plans and performs. A request becomes a work order after someone reviews it, checks that it is not a duplicate and sets its priority."
  - q: "How many priority levels should a work order have?"
    a: "Four levels are common: emergency, high, medium and low. Fewer than three gives no room to separate urgent from routine work. More than five produces arguments about the difference between adjacent levels. Each level needs a written definition and a target response time."
  - q: "Can I use Excel for a work order template?"
    a: "Yes, for a small team. A spreadsheet works as a printable form or as a simple log of jobs. It becomes hard to maintain when several people update it at once, when technicians need to fill it in on a phone, or when the company wants reports by asset."
  - q: "Who fills in a work order?"
    a: "Several people, at different stages. The requester describes the problem. The supervisor or planner sets the priority, assigns the technician and adds the planned date. The technician records the work done, the time and the parts. The supervisor reviews and closes it."
---

A work order template is the standard form a maintenance team uses to describe a job, authorize it, assign it and record what was done. Teams look for a work order template when jobs are being assigned by word of mouth and nobody can say afterward how long a repair took or what it cost. A good template is short enough that technicians complete it and complete enough that the record is useful a year later. This article lists the fields a maintenance work order needs, shows a sample layout, explains priorities and statuses, and describes where paper forms and spreadsheets stop working.

## What a work order is for

A work order does four jobs at once. It instructs the technician: what to do, where, on which equipment and with what precautions. It authorizes the work and the cost. It records labor, parts and findings while the job is in progress. And once closed, it becomes a line in the history of the asset.

Every field in the template should serve at least one of these purposes. A field that nobody reads later should be removed, since each extra field lowers the chance that the form is completed properly.

## The fields a maintenance work order needs

The fields fall into five groups, in the order in which they are filled.

### Identification

- **Work order number.** Unique and sequential, so that the job can be referred to without ambiguity.
- **Asset.** The specific equipment, by its identifier. This is the field that makes history by asset possible.
- **Location.** Site, building, floor, line or room.
- **Work type.** Corrective, preventive, inspection, safety or project.

### The request

- **Requester and contact.** Who reported the problem and how to reach them.
- **Date and time reported.**
- **Description of the problem.** In the requester's words, with a photo if possible.
- **Priority.** Set by the supervisor against written definitions, as described below.

### Planning

- **Assigned technician or team.**
- **Planned start date and due date.**
- **Estimated hours.**
- **Instructions or checklist.** The steps to follow, particularly for preventive tasks. See our article on the [preventive maintenance checklist](/blog/preventive-maintenance-checklist).
- **Parts and tools required.**
- **Safety requirements.** Lockout, permits, protective equipment. The procedures that apply to a given facility should be confirmed with its safety staff.

### Execution

- **Actual start and finish times.**
- **Labor hours by technician.**
- **Parts used, with quantities.**
- **Downtime start and end.** Recorded separately from labor, since a machine can be stopped for longer than anyone worked on it.
- **Readings and measurements taken.**

### Closure

- **Work performed.** What the technician actually did.
- **Failure code, cause and remedy.** Chosen from short lists.
- **Follow-up required.** A flag and a note when the repair was temporary or another problem was found.
- **Completed by and date.**
- **Reviewed and closed by.**

## A sample layout

The table below shows a filled example for a corrective job. The names and values are illustrative.

| Field | Example |
| --- | --- |
| Work order number | WO-10482 |
| Work type | Corrective |
| Asset | AC-02, air compressor |
| Location | Plant 1, utility room |
| Reported by | Second shift supervisor |
| Reported on | March 4, 2:15 p.m. |
| Problem | Compressor shuts down on high temperature after about 20 minutes |
| Priority | High |
| Status | Completed |
| Assigned to | Maintenance technician, mechanical |
| Planned start | March 4, 3:00 p.m. |
| Estimated hours | 2.0 |
| Safety | Lockout and tagout, release air pressure before opening |
| Actual start and finish | March 4, 3:10 p.m. to 5:40 p.m. |
| Labor hours | 2.5 |
| Parts used | 1 oil cooler fan motor |
| Downtime | 3 hours 25 minutes, from 2:15 p.m. to 5:40 p.m. |
| Work performed | Replaced failed cooler fan motor, cleaned cooler fins, tested under load for 30 minutes |
| Failure code | Overheating |
| Cause | Fan motor bearing failure |
| Remedy | Component replaced |
| Follow-up | Add cooler fin cleaning to the quarterly preventive task |
| Closed by | Maintenance supervisor, March 5 |

Two details in the example deserve attention. The labor time is 2.5 hours and the downtime is 3 hours 25 minutes, because the compressor was down from the moment of the report and work began 55 minutes later. Recording both is what allows the team to calculate [MTTR](/blog/mttr) honestly. And the follow-up line turns a repair into a change to the preventive plan, which is how a maintenance program improves.

## Priorities

A priority field with no definitions fills up with the highest level. The usual solution is a short table agreed between maintenance and operations. The response times below are an example of the format. Each organization sets its own.

| Priority | Definition | Example | Example target |
| --- | --- | --- | --- |
| Emergency | Immediate risk to safety, the environment or the whole operation | Gas leak, main production line stopped | Start immediately |
| High | Significant loss of output or service, or a risk that will become an emergency | One of two redundant pumps failed | Start within the shift |
| Medium | Equipment works with reduced performance, or a defect that can wait for planning | Slow leak, noisy bearing | Schedule within the week |
| Low | Cosmetic or convenience work | Repaint a guard, replace a faded label | Schedule when capacity allows |

Three practices keep the priority meaningful. The supervisor sets it, not the requester. The table is displayed where requests are submitted. And the distribution is reviewed from time to time: if most work orders are marked emergency, the definitions are not being applied.

## Statuses

The status tells everyone where a job stands without a phone call. A workable set is small.

- **Requested.** Submitted and awaiting review.
- **Approved.** Accepted as a work order, with a priority.
- **Assigned.** A technician and a planned date have been set.
- **In progress.** Work has started.
- **On hold.** Work has stopped for a stated reason: waiting for parts, waiting for access, waiting for a contractor.
- **Completed.** The technician has finished and recorded the work.
- **Closed.** The supervisor has reviewed the record.
- **Canceled.** Rejected or no longer needed, with a reason.

The on hold status is the most informative. Time spent in it, grouped by reason, shows whether repairs are delayed by the storeroom, by production access or by outside suppliers. The distinction between completed and closed also matters, since the review step is where a missing cause code or an unclear note is corrected before it enters the history.

## Where paper and spreadsheets break

A printed form or a spreadsheet is a legitimate starting point. Each captures a single job adequately. The trouble begins when the team needs to see many jobs together.

- **Status is invisible.** A paper work order in a technician's pocket tells nobody whether the job has started. A spreadsheet shows status only if someone remembers to update it.
- **Handwriting and transcription.** Paper forms are typed into a log later, by someone else, with errors and delay. Many never reach the log.
- **No history by asset.** Finding every job done on one compressor means searching a filing cabinet or filtering a file in which the asset name was typed four different ways.
- **No link to parts.** Parts written on the form do not reduce the stock count, so the storeroom records drift from reality.
- **No timestamps.** Times are filled in from memory at the end of the shift, which makes repair time and downtime unreliable.
- **Concurrent editing.** A shared spreadsheet edited by several people produces overwritten rows and competing copies.
- **Nothing is generated automatically.** Preventive tasks have to be copied into the log by hand each period, and they are the first thing forgotten.
- **Weak evidence.** A record that anyone can edit after the fact carries little weight with an auditor or an insurer.

The wider version of this problem is described in our article on how to [replace spreadsheets with internal tools](/blog/replace-spreadsheets-with-internal-tools).

## From template to system

The fields do not change when a team moves from a form to software. What changes is who fills them and when. The requester submits the problem from a phone. The asset is selected by scanning its code. Timestamps are set by the system. Parts are picked from the inventory list. The status changes as the technician works. The functions involved are covered in our article on [work order management software](/blog/work-order-management-software).

Companies whose work orders follow an unusual process, such as jobs performed for clients under contract with their own approval and billing rules, sometimes need a system built around that process. Kadmoon's [work order management](/services/work-order-management) service covers that case.

## Kadmoon CMMS

Kadmoon CMMS is Kadmoon's maintenance management software. Its work orders carry priorities, checklists, labor, parts and costs, and they are tied to locations and an asset hierarchy with QR codes. Work requests arrive through a public portal. The product also includes preventive maintenance plans by calendar and by meter, spare parts inventory with storerooms and reorder points, purchase orders, failure codes, reports for MTTR, MTBF and PM compliance, and a mobile app for technicians. It is sold per user, with a free plan and paid plans, and requesters do not need a paid seat. See the [work order software](/products/cmms-software/work-order-software) page and the [pricing](/products/cmms-software/pricing) page.

To review your current work order form and what a system would change, [book a 30-minute call](/contact).
