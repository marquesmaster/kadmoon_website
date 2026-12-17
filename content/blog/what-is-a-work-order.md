---
date: "2026-12-16"
title: "What is a work order? Definition, types and life cycle"
description: "What is a work order? A plain definition, how it differs from a work request, the main types, the stages it passes through and what the record is used for."
category: "Internal Tools"
primaryKeyword: "what is a work order"
tags: ["what is a work order", "work order", "work order meaning", "maintenance work order"]
takeaways:
  - "A work order is the authorized record of one job: it says what has to be done, on which asset, by whom and by when, and it keeps what was actually done."
  - "A work request is a report of a problem. It becomes a work order only after someone reviews it, removes duplicates and sets a priority."
  - "The closed work order is the source for asset history, maintenance cost and reliability figures, so the quality of those numbers depends on how the order is closed."
faqs:
  - q: "What is a work order in simple terms?"
    a: "It is a document, on paper or in software, that authorizes a specific job and records it. It names the task, the asset or location, the person assigned, the priority and the due date. When the job is finished it also holds the hours, the parts used and the notes of the person who did the work."
  - q: "What is the difference between a work order and a work request?"
    a: "A work request is submitted by anyone who notices a problem. It has not been approved and nobody is assigned to it. A work order is the approved job. One request usually produces one work order, but a request can also be rejected, merged with a duplicate or split into several orders."
  - q: "What is the difference between a work order and a purchase order?"
    a: "A work order authorizes work to be done. A purchase order authorizes buying goods or services from a supplier. The two are often linked: a work order that needs a part not in stock leads to a purchase order, and the cost of that purchase is charged back to the work order."
  - q: "What are the main types of work orders?"
    a: "In maintenance the usual types are corrective, preventive, inspection, emergency and project or improvement work. Some organizations add safety and calibration as separate types. The type matters because reports are grouped by it, for example the share of hours spent on planned work."
  - q: "Who creates a work order?"
    a: "Usually a maintenance supervisor or planner, after reviewing a request. Preventive work orders are created automatically from a schedule when the organization uses maintenance software. In small teams the technician who finds the problem often creates the order directly."
  - q: "Does a small team need work orders?"
    a: "A team of two or three people can run on conversation for a while. Work orders become necessary when jobs are forgotten, when nobody can say what was done to a machine last year, or when a manager asks what maintenance costs. A simple form is enough to start."
---

What is a work order? It is the authorized record of one job: a document that states what has to be done, where, on which piece of equipment, by whom and by when, and that later holds what was actually done. The term is used in maintenance, facilities, field service and manufacturing. This article covers the maintenance meaning, which is the most common one, and notes where the others differ.

## A short definition

A work order has two halves. The first half is an instruction and an authorization. Someone with authority has decided that the job should be done and has said how urgent it is. The second half is a record. As the job proceeds, the order collects the time spent, the parts consumed and the findings of the technician.

That second half is the reason organizations insist on work orders even for small jobs. A repair done on a verbal instruction leaves nothing behind. A repair done on a work order leaves a line in the history of the asset, with a date, a cost and a cause.

## Work request and work order

The two terms are often used as if they meant the same thing. They are different stages.

| | Work request | Work order |
| --- | --- | --- |
| Who creates it | Anyone: an operator, a tenant, an office employee | A supervisor or planner, or the system from a schedule |
| What it says | "Something is wrong here" | "Do this job, on this asset, by this date" |
| Approved | Not yet | Yes |
| Priority | Suggested by the requester at most | Set by maintenance |
| Assigned to | Nobody | A technician or a team |
| Can be rejected | Yes | It can be canceled, with a reason |

The review between the two stages does real work. It catches the same leak reported by four people. It rejects requests that belong to another department. It asks for missing information before a technician walks across the site. The form used at the first stage is covered in our article on the [maintenance request form](/blog/maintenance-request-form).

## Types of work orders

Organizations classify work orders by the reason for the job. The usual categories in maintenance are these.

- **Corrective.** Something has failed or is degrading and has to be repaired. See our article on [corrective maintenance](/blog/corrective-maintenance).
- **Preventive.** A task performed on a schedule, by date or by usage, to reduce the chance of failure. See [preventive maintenance](/blog/preventive-maintenance).
- **Inspection.** A check that produces a result, such as a reading or a pass or fail, and that may generate a corrective order when something is found.
- **Emergency.** A corrective job that cannot wait for planning because of a risk to people, to the environment or to the whole operation.
- **Project or improvement.** An installation, a modification or a change made to remove a recurring problem.

The classification is useful only if it is applied consistently. A common report divides the hours of a month between planned work (preventive, inspection, scheduled corrective) and unplanned work (emergency and urgent corrective). A team that spends most of its hours on unplanned work has little capacity left for prevention, and the type field is how that becomes visible.

## The life cycle of a work order

A work order passes through a fixed sequence. The names vary by organization. The stages do not.

1. **Identification.** A problem is reported through a request, found during an inspection or generated by a preventive schedule.
2. **Review and approval.** A supervisor confirms that the job is valid, sets the priority and decides whether it needs planning.
3. **Planning.** For anything beyond a simple fix, someone defines the steps, the estimated hours, the parts, the tools and the safety requirements. In larger teams this is the job of a maintenance planner.
4. **Scheduling and assignment.** The job receives a date and a technician, taking into account priority, available labor and access to the equipment.
5. **Execution.** The technician does the work and records time, parts and findings as the job proceeds.
6. **Completion.** The technician marks the job as finished and describes what was done.
7. **Review and closure.** The supervisor checks that the record is complete, in particular the cause of the failure, and closes the order.
8. **Analysis.** The closed order joins the history of the asset and feeds reports.

Two stages are skipped more often than the others. Planning is skipped under pressure, and the technician then discovers at the machine that a part is missing. Review is skipped because the job is done and the next one is waiting, and the order then enters the history with an empty cause field.

## What a work order contains

A full field list, with a sample layout, is in our article on the [work order template](/blog/work-order-template). In summary, a maintenance work order holds:

- a unique number, the asset and the location
- the type of work and the priority
- the description of the problem or task
- the assigned person and the planned dates
- instructions, a checklist and safety requirements
- the actual times, labor hours and parts used
- the work performed, with failure, cause and remedy
- the names of the people who completed and closed it

The test for any field is whether a later decision depends on it. The asset field decides whether history by equipment is possible. The cause field decides whether repeat failures can be found. A field that nobody reads should be removed, because long forms are filled in badly.

## What the closed work order is used for

A single closed order answers a narrow question: what happened on that job. A few hundred of them, recorded consistently, answer the questions that managers ask.

- **Asset history.** Every job done on a pump or an air handler, in date order. This is the first thing a technician wants to see before starting a repair.
- **Cost.** Labor hours and parts by asset, by location or by department. It supports the decision to repair or replace.
- **Reliability figures.** Mean time to repair and mean time between failures are calculated from the timestamps and the failure records of work orders.
- **Backlog.** The number and age of open orders show whether the team is keeping up with the work that arrives.
- **Compliance evidence.** A dated record of an inspection, with the name of the person who performed it, is what an auditor or an insurer asks for.

None of these work when the data is weak. An order closed with "fixed" as the only note adds a count and nothing else.

## Work orders outside maintenance

The same term appears in other functions with a slightly different meaning.

- **Field service.** A work order describes a job at a customer's site. It adds customer details, travel, a signature on completion and usually billing.
- **Manufacturing.** A work order, also called a production order, authorizes the production of a quantity of a product. It lists materials and operations instead of a repair.
- **Construction and contracting.** A work order can be an instruction issued under a contract to perform a defined piece of work at an agreed rate.

A purchase order is something else. It authorizes a purchase from a supplier, and it is often created because a work order needs a part that is not in stock.

## Common mistakes

**Work done without an order.** A technician fixes something on the way past and records nothing. The asset history then understates both the failures and the workload.

**One order for many jobs.** A single order titled "weekly repairs" hides which asset took the time. Each job on each asset needs its own order.

**Priority set by the requester.** Every request arrives as urgent. The priority has to be set by maintenance against written definitions.

**Vague descriptions.** "Machine not working" forces a second trip. A good description says what the equipment is doing, since when and under what conditions.

**Late data entry.** Times filled in from memory at the end of the shift are approximations. The closer to the job the record is made, the more it can be trusted.

## Paper, spreadsheet or software

A printed form is a reasonable start for a small team. A spreadsheet adds a searchable list. Both show their limits when several people need to see the status of many jobs at once, and when history by asset is needed.

Software changes who fills each field and when. The requester submits the problem from a phone. The asset is chosen by scanning a code. The system sets the timestamps. Parts are picked from the stock list and the count goes down. What to look for is described in our article on [work order management software](/blog/work-order-management-software).

## Kadmoon CMMS

Kadmoon CMMS is Kadmoon's maintenance management software. Requests come in through a public portal, by link or QR code, with no login for the requester. Work orders carry checklists, labor and parts, and they are tied to locations and assets identified by QR codes. The product also includes preventive plans by calendar and by meter, spare parts inventory with storerooms and minimum stock, purchase orders, failure codes, reports for MTTR, MTBF and PM compliance, and a mobile app for technicians that works offline. It is sold per seat, with a free plan and paid plans, and requesters are free. The product is in early access. See the [work order software](/products/cmms-software/work-order-software) page.

To go through how your team handles work orders today, [book a 30-minute call](/contact).
