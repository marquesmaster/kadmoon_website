---
date: "2026-12-16"
title: "MTBF: mean time between failures, formula and example"
description: "MTBF explained: the mean time between failures formula, a worked example, MTBF vs MTTF vs MTTR, the availability formula and the limits of the metric."
category: "Internal Tools"
primaryKeyword: "mtbf"
tags: ["mtbf", "mean time between failures", "mtbf formula", "mtbf calculation"]
takeaways:
  - "MTBF is total operating time divided by the number of failures in the same period, and it applies to equipment that is repaired and returned to service."
  - "MTBF and MTTR together give availability: MTBF divided by the sum of MTBF and MTTR."
  - "MTBF is an average rate and not a prediction of when a given machine will fail, so it should be read with the failure history behind it."
faqs:
  - q: "What does MTBF stand for?"
    a: "MTBF stands for mean time between failures. It is the average operating time of a repairable asset between one failure and the next, usually expressed in hours."
  - q: "How do you calculate MTBF?"
    a: "Divide the total operating time in a period by the number of failures in that period. A pump that operated for 700 hours and failed 4 times has an MTBF of 175 hours. Downtime is subtracted from the scheduled time to obtain operating time."
  - q: "What is the difference between MTBF and MTTF?"
    a: "MTBF is used for equipment that is repaired after a failure and put back into service. MTTF, mean time to failure, is used for items that are replaced and not repaired, such as a light bulb or a bearing. MTTF is the average life of the item."
  - q: "What is a good MTBF?"
    a: "It depends on the equipment, its duty and how the company defines a failure. A higher MTBF means failures are less frequent. The useful comparison is the same asset or class of assets over time, or similar machines operating under similar conditions."
  - q: "Does an MTBF of 10,000 hours mean the equipment lasts 10,000 hours?"
    a: "No. MTBF is the inverse of a failure rate across a population or a period, not a service life. Under the usual assumption of a constant failure rate, only about 37 percent of units would run for a time equal to the MTBF without a failure."
  - q: "How is MTBF used to calculate availability?"
    a: "Availability is MTBF divided by the sum of MTBF and MTTR. With an MTBF of 175 hours and an MTTR of 5 hours, availability is 175 divided by 180, or 97.2 percent."
---

MTBF, mean time between failures, is the average time a repairable piece of equipment operates between one failure and the next. It is the standard measure of reliability in maintenance, and it answers a question that operations asks constantly: how often does this machine stop? The calculation is short. The difficulty lies in the definitions behind it, and in the temptation to read more into the number than it contains. This article covers the definition and the formula, a worked example, the difference between MTBF, MTTF and MTTR, the availability formula and the limits of the metric.

## Definition and formula

Mean time between failures is the total operating time of an asset in a period divided by the number of failures in that period.

**MTBF = total operating time / number of failures**

Operating time is the time the equipment was running or available to run. It is obtained by subtracting downtime from the time the equipment was scheduled to operate.

**Operating time = scheduled time - downtime**

Three definitions must be settled before the calculation is repeated month after month.

- **What counts as a failure.** The usual definition is an unplanned event that stops the equipment or prevents it from performing its function. A brief jam cleared by the operator in two minutes may or may not count. The choice is the company's, and it must be applied consistently.
- **What counts as scheduled time.** A machine that runs one shift, five days a week, has far fewer scheduled hours than one that runs around the clock. Calendar hours should not be used for equipment that is idle most of the day.
- **Whether planned stops count.** Planned maintenance is normally excluded from failures. Whether it is also removed from scheduled time depends on the purpose of the report.

## A worked example

A process pump is scheduled to run 24 hours a day for a 30-day month. During the month it failed four times. The work orders show the downtime for each failure.

| Failure | Cause recorded | Downtime (hours) |
| --- | --- | --- |
| 1 | Mechanical seal leak | 6 |
| 2 | Coupling misalignment | 3 |
| 3 | Bearing overheating | 8 |
| 4 | Motor overload trip | 3 |
| Total | 4 failures | 20 |

The calculation proceeds in three steps.

1. Scheduled time = 24 hours x 30 days = 720 hours.
2. Operating time = 720 hours - 20 hours = 700 hours.
3. MTBF = 700 hours / 4 failures = 175 hours.

On average, the pump ran for 175 hours, a little more than seven days, between failures. The same records give the mean time to repair: 20 hours of downtime divided by 4 failures is 5 hours.

One month and four failures make a small sample. A fifth failure on the last day would have changed the result noticeably. For a single asset, a quarter or a year gives a steadier figure. For a group of identical assets, the operating hours and the failures of the whole group can be added together.

## MTBF, MTTF and MTTR

The three acronyms are often confused. They measure different things and apply to different situations.

| Measure | Full name | Applies to | What it tells you |
| --- | --- | --- | --- |
| MTBF | Mean time between failures | Repairable equipment | How often failures occur |
| MTTF | Mean time to failure | Items replaced on failure | How long an item lasts on average |
| MTTR | Mean time to repair | Repairable equipment | How long it takes to restore service |

A pump is repaired and returned to service, so its reliability is expressed as MTBF. The mechanical seal inside the pump is discarded and replaced, so the life of seals of that type is expressed as MTTF. The time taken to change the seal and restart the pump contributes to [MTTR](/blog/mttr).

Some texts define MTBF as the sum of the mean operating time and the mean repair time, measuring from the start of one failure to the start of the next. In maintenance practice the more common definition is the one used here, which counts operating time only. When comparing figures from two sources, it is worth checking which definition each one uses.

## The availability formula

Availability is the share of scheduled time in which the equipment was able to operate. MTBF and MTTR combine to give it.

**Availability = MTBF / (MTBF + MTTR)**

With the pump in the example:

- MTBF = 175 hours
- MTTR = 5 hours
- Availability = 175 / (175 + 5) = 175 / 180 = 0.972, or 97.2 percent

The result can be checked directly from the hours. The pump operated for 700 of 720 scheduled hours, and 700 divided by 720 is also 0.972.

The formula shows that there are two ways to raise availability: make failures less frequent or make repairs shorter. If the four failures had each taken 2.5 hours to repair, downtime would have been 10 hours, operating time 710 hours, MTBF 177.5 hours and availability 710 divided by 720, or 98.6 percent. If repairs had stayed at 5 hours and failures had fallen to two, downtime would again have been 10 hours and availability the same 98.6 percent, with an MTBF of 355 hours. The first route depends on response, parts and procedures. The second depends on preventive work and on removing the causes of failure.

## Collecting the data

The inputs come from two places.

**Operating hours.** These come from an hour meter on the machine, from the control system, or from the production schedule. A meter reading entered at regular intervals is the most reliable source for equipment that does not run continuously.

**Failures and downtime.** These come from corrective work orders. Each must be tied to the asset, marked as a failure and carry the downtime start and end. A failure code and a cause allow the failures to be grouped later.

If breakdowns are fixed on a verbal request and never recorded, the number of failures is understated and MTBF looks better than it is. The discipline of recording every failure against the right asset is described on the [equipment maintenance software](/products/cmms-software/equipment-maintenance-software) page, and the surrounding category in our guide to [computerized maintenance management software](/blog/computerized-maintenance-management-software).

## What MTBF is used for

**Finding the bad actors.** Ranking assets of the same type by MTBF shows which ones fail far more often than their peers and deserve an investigation.

**Checking preventive maintenance.** If a preventive task is aimed at the right failure, the time between failures of that kind should lengthen after the task is introduced. If nothing changes, the task or its interval is wrong.

**Planning spares and labor.** The expected number of failures in a period is roughly the operating hours divided by MTBF. A group of pumps with 7,000 combined operating hours in a quarter and an MTBF of 175 hours can be expected to produce about 40 failures, which helps in sizing stock and staffing.

**Supporting replacement decisions.** A falling MTBF on an aging machine, combined with rising repair cost, is evidence for the capital request.

## The limits of the metric

MTBF is useful and frequently misread. Its limits are the following.

- **It is not a service life.** The figure is the inverse of a failure rate. Under the common assumption that failures occur at a constant rate, the chance that a unit runs for a time equal to its MTBF without failing is about 37 percent. Manufacturer MTBF figures in the hundreds of thousands of hours describe a failure rate across many units, not the expected life of one.
- **It assumes a constant failure rate.** New equipment often has early failures and old equipment wears out. A single average over the whole life hides both periods.
- **It treats all failures alike.** A tripped overload reset in minutes and a seized bearing each count as one. Reading MTBF by failure code is more informative than one figure for the asset.
- **It depends on the definition of failure.** Two plants with identical machines can report very different figures because one counts short stops and the other does not.
- **It is unstable with few events.** An asset that failed once in a year has an MTBF equal to its operating hours, which says little.
- **It says nothing about consequence.** A failure that stops the plant and one that causes a minor delay weigh the same. Criticality has to be considered separately.

Read with these cautions, MTBF belongs in the short list of measures described in [maintenance KPIs](/blog/maintenance-kpis).

## Kadmoon CMMS

Kadmoon CMMS is Kadmoon's maintenance management software. It holds locations and an asset hierarchy with QR codes, takes work requests from a public portal and manages work orders with priorities, checklists, labor, parts and costs. Preventive maintenance plans run by calendar and by meter. It also includes spare parts inventory with storerooms and reorder points, purchase orders, failure codes, a mobile app for technicians and reports for MTTR, MTBF and PM compliance. It is sold per user, with a free plan and paid plans, and requesters do not need a paid seat. Details are on the [CMMS software](/products/cmms-software) and [pricing](/products/cmms-software/pricing) pages.

To talk through how failures are recorded in your operation and which reports you need, [book a 30-minute call](/contact).
