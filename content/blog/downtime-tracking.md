---
date: "2026-12-16"
title: "Downtime tracking: what to record and how to calculate it"
description: "Downtime tracking for maintenance teams: what to record for each stop, reason codes, the downtime and availability formulas, a worked example and the cost per hour."
category: "Internal Tools"
primaryKeyword: "downtime tracking"
tags: ["downtime tracking", "equipment downtime", "machine downtime", "unplanned downtime"]
takeaways:
  - "Downtime tracking records every stop of a piece of equipment with its asset, start, end and reason, so that lost time can be added up by machine and by cause."
  - "Downtime percentage is downtime hours divided by scheduled hours. Planned and unplanned stops must be kept apart, since they have different causes and different remedies."
  - "The record is worth keeping only if it is reviewed. A monthly ranking of assets and reasons by lost hours tells the team where to act first."
faqs:
  - q: "What is downtime tracking?"
    a: "Downtime tracking is the practice of recording each period in which equipment is not available to operate: which asset stopped, when the stop began and ended, and why. The records are then totaled to show how much time was lost, where and for what reason."
  - q: "How do you calculate downtime percentage?"
    a: "Divide the downtime hours in a period by the hours the equipment was scheduled to run and multiply by 100. A line scheduled for 500 hours that was stopped for 25 hours of unplanned downtime has an unplanned downtime of 5 percent."
  - q: "What is the difference between planned and unplanned downtime?"
    a: "Planned downtime is agreed in advance, such as preventive maintenance, changeovers and scheduled shutdowns. Unplanned downtime is a stop that was not scheduled, most often an equipment failure. Reports should show the two separately."
  - q: "How do you calculate the cost of downtime?"
    a: "A simple estimate multiplies the hours lost by the contribution lost per hour, which is the output per hour times the margin per unit, and adds the direct cost of the repair. Each company has to define which costs it includes."
  - q: "Should short stops be recorded?"
    a: "Stops of a few minutes are hard to record by hand and are often the largest loss in total. Many teams set a threshold, such as five or ten minutes, above which every stop is logged, and count shorter stops in bulk on a tally sheet or through the machine controls."
  - q: "What is the difference between downtime and MTTR?"
    a: "Downtime is the total time equipment was stopped in a period. MTTR is the average duration of a repair. Total unplanned downtime from failures divided by the number of failures gives the mean downtime per failure, which is one of the ways MTTR is defined."
---

Downtime tracking is the practice of recording every period in which a piece of equipment could not run, with enough detail to say later how long it was stopped and why. Most plants and facilities know roughly how much time they lose. Fewer can say which five machines account for most of it, or how much of a typical stop is repair and how much is waiting. That information comes only from a record kept stop by stop. This article covers what to record, how to classify stops, the formulas, a worked example, the cost calculation and the mistakes that make downtime data unreliable.

## What downtime is

Downtime is time in which equipment that was scheduled to operate was not available to do so. The definition has two parts that matter.

The first is "scheduled to operate". A machine that sits idle on a weekend when no production was planned is not down. Downtime is measured against the hours the equipment was expected to run.

The second is "not available". A line that runs at half speed is losing output, but it is not down. Speed and quality losses are measured separately, and together with availability they form [OEE](/blog/oee).

## Planned and unplanned downtime

Every stop falls into one of two classes.

| Class | Examples | Who can reduce it |
| --- | --- | --- |
| Planned | Preventive maintenance, changeovers, cleaning, scheduled shutdowns | Maintenance and production, by shortening and combining the stops |
| Unplanned | Equipment failures, jams, missing materials, missing operator, utility outages | The function that owns the cause |

The two are kept apart because they mean different things. A rise in planned downtime may be a decision, such as adding a preventive task. A rise in unplanned downtime is a problem. A single combined figure hides which one moved.

Not all unplanned downtime belongs to maintenance. A line stopped for lack of material is down, and the maintenance department cannot fix that. Reason codes make the distinction visible.

## What to record for each stop

A downtime record needs few fields, but each has to be filled in at the time of the event.

- **Asset.** The specific machine, not only the line or the area.
- **Start.** The moment the equipment stopped, not the moment the stop was reported.
- **End.** The moment the equipment returned to normal operation, after testing.
- **Class.** Planned or unplanned.
- **Reason code.** Selected from a short list.
- **Work order.** For a failure, the link to the corrective work order that records the repair.
- **Notes.** A line of free text for what the code does not say.

Downtime and labor hours are separate facts. A machine can be stopped for eight hours while one technician works on it for two. The labor belongs to the work order and the eight hours belong to the downtime record. A system that stores only labor will understate every stop.

## Reason codes

The reason list decides whether the data can be analyzed. Free text cannot be totaled: "motor", "mtr burned" and "drive failure" are the same event to a person and three different ones to a report.

A workable list is short, with two levels at most. For example:

| Group | Reasons |
| --- | --- |
| Mechanical failure | Bearing, belt or chain, gearbox, seal or leak, structural |
| Electrical or controls failure | Motor, sensor, drive, control system, wiring |
| Utilities | Power, compressed air, water, steam |
| Operations | No material, no operator, changeover, cleaning, jam |
| Planned maintenance | Preventive task, inspection, scheduled shutdown |

Three cautions apply. Keep the list to what a person can scan in seconds. Avoid a catch-all code such as "other", or watch its share closely, since it grows whenever choosing the right code takes effort. And record the cause of the stop as seen at the time, leaving the deeper explanation to the failure codes on the work order and, for serious cases, to a [root cause analysis](/blog/root-cause-analysis).

## The formulas

**Downtime (%) = downtime hours / scheduled hours x 100**

**Availability (%) = (scheduled hours - downtime hours) / scheduled hours x 100**

**Mean downtime per failure = failure downtime hours / number of failures**

Definitions vary between companies, especially on whether planned stops count against availability. Some calculate availability on scheduled time after removing planned maintenance. Either choice works if it is written down and kept.

## A worked example

A packaging line was scheduled to run 500 hours in a month. The downtime records show the following.

| Reason | Class | Stops | Hours |
| --- | --- | --- | --- |
| Mechanical failure | Unplanned | 6 | 15 |
| Electrical or controls failure | Unplanned | 4 | 6 |
| No material | Unplanned | 3 | 4 |
| Preventive maintenance | Planned | 4 | 12 |
| Changeover | Planned | 10 | 13 |
| Total | | 27 | 50 |

The calculations:

- Unplanned downtime: 15 + 6 + 4 = 25 hours. 25 / 500 x 100 = 5 percent.
- Planned downtime: 12 + 13 = 25 hours. 25 / 500 x 100 = 5 percent.
- Total downtime: 50 hours, or 10 percent.
- Availability, counting all stops: (500 - 50) / 500 x 100 = 90 percent.
- Equipment failures: 6 + 4 = 10 failures and 15 + 6 = 21 hours.
- Mean downtime per failure: 21 / 10 = 2.1 hours.
- Operating time: 500 - 50 = 450 hours. Mean time between failures: 450 / 10 = 45 hours.

Read with care, the table says several things. Mechanical failures are the largest single loss, at 15 of the 50 hours. Changeovers take nearly as much, which is a production matter. Material shortages cost 4 hours that no maintenance action would recover. The last two figures connect downtime tracking to [MTTR](/blog/mttr) and [MTBF](/blog/mtbf), which are calculated from the same records.

## Inside a single stop

The total length of a stop hides its composition. Recording the intermediate times shows where the hours go. One five-hour mechanical failure from the example might break down like this.

| Stage | Hours |
| --- | --- |
| Failure occurs to failure reported | 0.5 |
| Reported to technician on site | 1.0 |
| Diagnosis | 0.5 |
| Waiting for a part | 1.5 |
| Repair | 1.0 |
| Test and restart | 0.5 |
| Total | 5.0 |

Hands-on work, the diagnosis and repair, is 1.5 hours. Waiting, in its three forms, is 3 hours. In this stop a faster report, a technician reached sooner and a part on the shelf would do more than a faster repair. The timestamps on the work order supply these intervals: reported, started, waiting for parts, completed.

## The cost of downtime

A cost per hour gives the hours a weight that management can compare with the cost of preventing them. A simple estimate has two parts.

**Lost contribution = hours lost x output per hour x margin per unit**

Suppose the line produces 200 units an hour and each unit carries a contribution margin of $12. One hour of downtime costs 200 x $12 = $2,400 in lost contribution. The 21 hours of equipment failures in the month cost 21 x $2,400 = $50,400.

To this the direct cost of the repairs is added: labor, parts, contractors and any scrapped product. The figures here are illustrative. Each company has to decide what it includes. If lost production can be recovered on overtime, the cost is the overtime and not the full margin. If the plant is sold out, every lost unit is a lost sale. In a facility with no production output, the cost may be a penalty, a service that could not be delivered or a tenant complaint, and it is harder to express in dollars.

## How to capture the data

| Method | Strengths | Weaknesses |
| --- | --- | --- |
| Paper log or whiteboard at the machine | Inexpensive, immediate | Has to be typed up, times are approximate, short stops are missed |
| Spreadsheet | Flexible, easy to start | Depends on one person, no link to work orders, hard to keep consistent |
| CMMS | Downtime tied to the asset and the work order, reports are automatic | Depends on people entering start and end times |
| Automatic collection from machine controls | Accurate times, captures short stops | Needs integration, and still needs a person to assign the reason |

Most maintenance departments begin with downtime recorded on the work order, which covers failures well. Short stops and operational causes then need either operator entry or automatic collection.

## Common mistakes

- **Recording only long stops.** Many short stops can outweigh one long one.
- **Entering times from memory at the end of the shift.** The times drift toward round numbers and the short events disappear.
- **Counting labor hours as downtime.** The two differ in almost every stop.
- **Mixing planned and unplanned.** The total becomes impossible to interpret.
- **Too many reason codes.** People choose the first one on the list.
- **Collecting and not reviewing.** If nobody looks at the report, the entries get worse every month.

## Using the data

A monthly review needs two rankings: assets by unplanned downtime hours, and reasons by unplanned downtime hours. The first few lines of each usually account for most of the loss. For each, the team decides on an action: a preventive task added to the preventive maintenance schedule, a spare part stocked, a procedure written, an analysis opened. The next month's figures show whether it worked. Downtime is one of the measures described in [maintenance KPIs](/blog/maintenance-kpis), and it is the one production watches most closely.

## Kadmoon CMMS

Kadmoon CMMS is Kadmoon's maintenance management software. It keeps downtime records per asset, alongside work orders with checklists, labor and parts and failure codes for problem, cause and remedy. It also includes assets with QR codes, work requests, preventive maintenance plans by calendar and by meter, spare parts inventory, purchase orders and a mobile app for technicians. Reports for MTTR, MTBF and PM compliance are calculated from the work orders. It is sold per seat, with a free plan and paid plans, and it is in early access. See the [CMMS software](/products/cmms-software) page.

To discuss how your team records equipment stops today and what the reports should show, [book a 30-minute call](/contact).
