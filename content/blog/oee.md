---
date: "2026-12-16"
title: "OEE: what it is and how to do the OEE calculation step by step"
description: "OEE explained: the formula, a full OEE calculation from shift data, availability, performance and quality, the six big losses, benchmarks and common mistakes."
category: "Internal Tools"
primaryKeyword: "oee"
tags: ["oee", "oee calculation", "overall equipment effectiveness", "oee formula"]
takeaways:
  - "OEE is availability multiplied by performance multiplied by quality, and it expresses the share of planned production time that produced good parts at the ideal rate."
  - "The same result can be obtained directly: good count multiplied by ideal cycle time, divided by planned production time."
  - "The single percentage matters less than the losses behind it, so each factor should be reported with its causes and compared only with the same line over time."
faqs:
  - q: "What does OEE stand for?"
    a: "OEE stands for overall equipment effectiveness. It is a measure of how much of the planned production time a machine or line spends making good parts at its ideal rate. It comes from total productive maintenance."
  - q: "How do you calculate OEE?"
    a: "Multiply availability by performance by quality. Availability is run time divided by planned production time. Performance is ideal cycle time multiplied by total count, divided by run time. Quality is good count divided by total count. A line with 88.8 percent availability, 88.0 percent performance and 98.0 percent quality has an OEE of 76.6 percent."
  - q: "What is a good OEE score?"
    a: "The figure most often quoted is 85 percent as world class for discrete manufacturing, which comes from the TPM literature. It is a reference and not a standard. A good score depends on the process, the product mix and the number of changeovers, and the useful comparison is the same line against its own past results."
  - q: "What is the difference between OEE and TEEP?"
    a: "OEE measures effectiveness during planned production time. TEEP, total effective equipment performance, measures it against all calendar time, 24 hours a day and every day of the year. TEEP equals OEE multiplied by utilization, where utilization is planned production time divided by calendar time."
  - q: "Are planned stops such as breaks included in OEE?"
    a: "Time when the line is not scheduled to run, such as breaks, meals and shifts without orders, is excluded from planned production time and does not reduce OEE. Changeovers and planned maintenance carried out during scheduled time are usually counted as availability losses. The plant must set the rule and apply it the same way every time."
  - q: "Can OEE be higher than 100 percent?"
    a: "Not if it is measured correctly. A performance factor above 100 percent means the ideal cycle time in the calculation is slower than what the machine can actually achieve, and it should be corrected. Each factor has a maximum of 100 percent, and so does their product."
---

OEE, or overall equipment effectiveness, is the share of planned production time in which a machine or line makes good parts at its ideal rate. An OEE of 100 percent would mean no stops, no slow running and no defects during the time the line was scheduled to run. The measure was introduced with [total productive maintenance](/blog/total-productive-maintenance) and is now used well beyond it. This article gives the formula, carries out a full OEE calculation from the data of one shift, explains each factor, connects them to the six big losses and discusses benchmarks and common mistakes.

## The OEE formula

**OEE = availability x performance x quality**

Each factor removes one kind of loss from the time available.

| Factor | Question it answers | Formula |
| --- | --- | --- |
| Availability | Of the time we planned to run, how much did we run? | Run time / planned production time |
| Performance | While running, how close were we to the ideal rate? | (Ideal cycle time x total count) / run time |
| Quality | Of the parts made, how many were good? | Good count / total count |

Good count means parts that are right the first time. Parts that are reworked and later accepted are not counted as good.

## OEE calculation: a worked example

The data come from one shift on a filling line.

| Item | Value |
| --- | --- |
| Shift length | 480 minutes |
| Breaks and meal | 60 minutes |
| Downtime (a breakdown and a changeover) | 47 minutes |
| Ideal rate | 40 units per minute (ideal cycle time of 1.5 seconds) |
| Total count | 13,130 units |
| Rejected units | 260 |

### Step 1: planned production time

Planned production time = shift length less breaks = 480 - 60 = 420 minutes.

### Step 2: run time and availability

Run time = planned production time less downtime = 420 - 47 = 373 minutes.

Availability = 373 / 420 = 0.888, or 88.8 percent.

### Step 3: performance

At the ideal rate, 373 minutes of running would produce 373 x 40 = 14,920 units. The line produced 13,130.

Performance = 13,130 / 14,920 = 0.880, or 88.0 percent.

This is the same as the formula in the table: ideal cycle time multiplied by total count gives the time the output should have taken, which is 13,130 / 40 = 328.25 minutes, and 328.25 / 373 = 0.880.

### Step 4: quality

Good count = 13,130 - 260 = 12,870 units.

Quality = 12,870 / 13,130 = 0.980, or 98.0 percent.

### Step 5: OEE

OEE = 0.888 x 0.880 x 0.980 = 0.766, or 76.6 percent.

### The direct calculation as a check

OEE can also be calculated without the three factors:

**OEE = (good count x ideal cycle time) / planned production time**

The 12,870 good units would take 12,870 / 40 = 321.75 minutes at the ideal rate. Divided by the 420 planned minutes, this gives 0.766, or 76.6 percent. The two methods agree, as they always should. If they do not, one of the inputs is wrong.

### Where the time went

The same data can be laid out as minutes, which is often easier to discuss with a team than percentages.

| | Minutes |
| --- | --- |
| Planned production time | 420.00 |
| Lost to stops (availability) | 47.00 |
| Lost to slow running and minor stops (performance) | 44.75 |
| Lost to rejects (quality) | 6.50 |
| Fully productive time | 321.75 |

The performance loss is 373 - 328.25 = 44.75 minutes. The quality loss is the time spent making 260 rejected units, 260 / 40 = 6.5 minutes. The four lines below the first add up to 420.

The table shows something the single percentage does not. The line lost almost as much time to slow running as to the breakdown and the changeover together, and slow running is the loss that nobody recorded.

## What each factor contains

### Availability

Availability falls with every event that stops the line for an appreciable time during planned production: breakdowns, changeovers, material shortages, waiting for an operator. Plants set a threshold, often a few minutes, above which a stop is logged with a reason. How to record these events is covered in our article on [downtime tracking](/blog/downtime-tracking).

For the maintenance department, the breakdown share of this loss is described by two measures: how often failures occur, [MTBF](/blog/mtbf), and how long repairs take, [MTTR](/blog/mttr).

### Performance

Performance falls when the line runs slower than its ideal rate or stops for moments too short to be logged. The ideal cycle time must be the fastest rate the equipment can sustain for that product. Using the budgeted or standard rate makes performance look better than it is and can push it above 100 percent.

### Quality

Quality falls with scrap and rework, including the units lost while the process stabilizes after a startup or a changeover.

### Where the data come from

The calculation needs five inputs: planned production time, downtime, ideal cycle time, total count and good count. They can be collected in three ways.

- **By hand.** Operators note stops and counts on a shift sheet. This is enough to start, and it tends to miss short stops and round the long ones.
- **From the machine.** Counters and run signals from the control system give accurate run time and counts. Reasons for stops still have to be entered by a person.
- **From production software.** A manufacturing execution system collects the signals and the reasons and calculates OEE as the shift proceeds.

Whatever the source, the ideal cycle time has to be defined for each product on each line, because a line that fills two bottle sizes has two ideal rates.

## OEE and the six big losses

TPM classifies equipment losses into six groups, two for each factor.

| OEE factor | Losses |
| --- | --- |
| Availability | Equipment failure; setup and adjustment |
| Performance | Idling and minor stops; reduced speed |
| Quality | Process defects; reduced yield at startup |

The classification tells a team where to look. An availability problem dominated by failures is a maintenance matter. One dominated by changeovers is a matter of setup procedure and scheduling.

## OEE and TEEP

OEE ignores the time when the line is not scheduled. TEEP, total effective equipment performance, includes it.

**TEEP = OEE x utilization**, where utilization = planned production time / calendar time.

In the example, the line ran one shift with 420 planned minutes in a day of 1,440 minutes.

Utilization = 420 / 1,440 = 0.292, or 29.2 percent.

TEEP = 0.766 x 0.292 = 0.223, or 22.3 percent.

OEE is the measure for improving how a line runs. TEEP is a measure of capacity: it shows how much more the existing equipment could produce before new equipment is needed.

## What is a good OEE?

The figure most often quoted is 85 percent, described as world class. It comes from the TPM literature, where it is built from availability of 90 percent, performance of 95 percent and quality of 99 percent: 0.90 x 0.95 x 0.99 = 0.846.

It should be treated as a commonly quoted reference and nothing more. A line that makes one product around the clock and a line that changes product six times a shift cannot be held to the same number. Comparisons between plants also fail because each plant defines planned production time and ideal cycle time in its own way.

The comparison that holds is a line against itself, week after week, with the definitions unchanged.

## Common mistakes in OEE calculation

- **Ideal cycle time set too slow.** Performance then exceeds 100 percent or hides real speed losses.
- **Changeovers excluded from planned time.** OEE rises, and the loss disappears from view at the moment someone could have reduced it.
- **Rework counted as good.** Quality is overstated.
- **Averaging percentages.** The OEE of a week is not the average of the daily OEE figures unless every day had the same planned time. Add up the minutes and the counts for the week and calculate once.
- **Multiplying factors across unlike machines.** A plant-wide OEE built from very different lines says little about any of them.
- **Chasing the number.** OEE can be raised by running long batches to avoid changeovers, which builds inventory nobody ordered. The measure describes equipment and has to be read alongside what the customer needs.

## How to improve OEE

1. Agree on the definitions and write them down.
2. Collect the data for a few weeks without changing anything, to obtain a baseline.
3. Convert the losses to minutes and rank them, as in the table above.
4. Take the largest loss and find its causes with the people who run and maintain the line.
5. Act, measure again and move to the next loss.

Where failures are the largest loss, the remedies belong to maintenance: a sound program of [preventive maintenance](/blog/preventive-maintenance), repairs that address causes and spare parts available when needed.

## Kadmoon CMMS

Kadmoon CMMS is Kadmoon's maintenance management software. It addresses the maintenance side of availability: assets identified by QR codes, work requests, work orders with checklists, labor and parts, preventive plans by calendar and by meter, spare parts inventory, purchase orders, failure codes and reports for MTTR, MTBF and PM compliance, with a mobile app for technicians. Production counts and cycle times, which the performance and quality factors require, come from the production system. The product is sold per seat, with a free plan and paid plans, and it is in early access. See [manufacturing maintenance software](/products/cmms-software/manufacturing-maintenance-software).

To look at the breakdown share of your availability losses and how to record it, [book a 30-minute call](/contact).
