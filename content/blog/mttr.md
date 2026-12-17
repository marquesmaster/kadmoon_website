---
date: "2026-12-16"
title: "MTTR: what mean time to repair is and how to calculate it"
description: "MTTR explained: the mean time to repair formula, a worked example, the four meanings of the acronym, how to collect the data from work orders and how to reduce it."
category: "Internal Tools"
primaryKeyword: "mttr"
tags: ["mttr", "mean time to repair", "mttr formula", "mttr calculation"]
takeaways:
  - "MTTR is total repair time divided by the number of repairs in the same period, and the result means little until the team has agreed when the clock starts and stops."
  - "The acronym is used for repair, recovery, respond and resolve, which measure different intervals, so a report should state which one it shows."
  - "MTTR falls when waiting is removed from the repair: faster notification, parts on the shelf, clear procedures and a recorded history of earlier fixes."
faqs:
  - q: "What does MTTR stand for?"
    a: "In maintenance, MTTR most often stands for mean time to repair: the average time needed to repair a failed asset and return it to service. The same letters are also used for mean time to recovery, mean time to respond and mean time to resolve, which cover different parts of the incident."
  - q: "How do you calculate MTTR?"
    a: "Add the repair time of every repair in the period and divide by the number of repairs. Eight repairs that took 20 hours in total give an MTTR of 2.5 hours. The period, the assets included and the definition of repair time must be the same every time the figure is calculated."
  - q: "What is a good MTTR?"
    a: "There is no universal target. Repair time depends on the type of equipment, the kind of failure and the availability of parts and skills. The useful comparison is the same asset or the same group of assets over time, with a clear explanation when the figure moves."
  - q: "What is the difference between MTTR and MTBF?"
    a: "MTTR measures how long repairs take. MTBF, mean time between failures, measures how long the equipment runs between one failure and the next. Together they give availability: MTBF divided by the sum of MTBF and MTTR."
  - q: "Does MTTR include waiting time for parts?"
    a: "It depends on the definition the company adopts. Mean time to repair in the strict sense counts only active repair work. Mean time to recovery counts the whole outage, including waiting for a technician and for parts. Many teams track both, since the difference shows how much of the downtime is waiting."
---

MTTR is the average time it takes to repair a failed piece of equipment and return it to service. It is one of the first measures a maintenance department adopts, because the data comes from records the team already keeps and the result is easy to explain to operations and finance. It is also one of the most often misreported, because the same four letters are used for several different intervals. This article gives the definition and the formula, works through an example, separates the variants, explains how to collect the data from work orders and describes the practical ways to bring the number down.

## Definition and formula

Mean time to repair is the total time spent on repairs in a period divided by the number of repairs in that period.

**MTTR = total repair time / number of repairs**

The measure applies to repairable equipment and to unplanned work. Scheduled preventive tasks are normally left out, since their duration is planned and does not describe how the team handles a failure.

Two decisions have to be made before the first calculation, and both should be written down.

- **When the clock starts.** The options are the moment the failure occurred, the moment it was reported, or the moment a technician began work.
- **When the clock stops.** The options are the end of the physical repair, the end of testing, or the moment the equipment is back in normal operation.

A team that starts the clock at the report and stops it at return to service will show a higher figure than a team that counts only hands-on time. Neither is wrong. Comparing the two is.

## A worked example

A packaging line had eight unplanned failures in one month. The work orders show the following repair times, measured from the start of work to the return of the line to production.

| Repair | Failure | Repair time (hours) |
| --- | --- | --- |
| 1 | Conveyor belt off track | 1.5 |
| 2 | Gearbox seal leak | 3.0 |
| 3 | Photo sensor misaligned | 0.5 |
| 4 | Drive motor replaced | 4.0 |
| 5 | Pneumatic cylinder replaced | 2.0 |
| 6 | Label applicator jam and adjustment | 2.5 |
| 7 | Control cabinet fault | 5.0 |
| 8 | Guide rail repair | 1.5 |
| Total | 8 repairs | 20.0 |

MTTR = 20.0 hours / 8 repairs = 2.5 hours.

The average hides a spread. The shortest repair took half an hour and the longest took five hours. The two longest repairs account for 9 of the 20 hours. A sensible reading of this month would look at repairs 4 and 7 individually and ask what made them long: diagnosis, a missing part or a lack of the right skill on shift.

For this reason some teams report the median next to the mean. Sorted, the eight values are 0.5, 1.5, 1.5, 2.0, 2.5, 3.0, 4.0 and 5.0, and the median is the average of the two middle values, 2.25 hours. When the mean is well above the median, a few long repairs are pulling it up.

## The four meanings of MTTR

The acronym is used with four different words for the R. Maintenance teams mostly mean repair. IT operations and service desks often mean one of the others.

| Variant | What it measures | Clock starts | Clock stops |
| --- | --- | --- | --- |
| Mean time to repair | Active repair work | Technician begins work | Repair and testing complete |
| Mean time to recovery | The full outage | Failure occurs | Equipment or service is back in operation |
| Mean time to respond | Reaction to the report | Failure is reported | Technician begins work |
| Mean time to resolve | The outage plus the work to prevent recurrence | Failure occurs | Root cause is addressed and the case is closed |

Definitions of these terms differ from one organization to another, so the table should be read as common usage and not as a standard. The practical point is that a report headed MTTR should state which interval it shows. If the plant manager reads the figure as the length of the outage and the maintenance lead calculated it as hands-on time, they will draw different conclusions from the same chart.

The stages inside a single failure make the difference visible:

1. The failure occurs.
2. Someone notices and reports it.
3. The request is reviewed and a technician is assigned.
4. The technician arrives and diagnoses the fault.
5. Parts and tools are obtained.
6. The repair is performed.
7. The equipment is tested and returned to operation.

Mean time to respond covers stages 2 to 4. Mean time to repair in the strict sense covers stages 4 to 7. Mean time to recovery covers all seven.

## Collecting the data from work orders

The measure is only as good as the timestamps behind it. A work order that is opened and closed at the end of the shift from memory gives a repair time of a few minutes for a job that took the whole afternoon.

The fields that matter are these:

- **Asset.** Every corrective work order must be tied to the equipment that failed, so that MTTR can be reported by asset and by asset type.
- **Work type.** Corrective and preventive work must be distinguishable, or planned jobs will be mixed into the average.
- **Reported time.** Set automatically when the request is submitted.
- **Work started and work completed.** Recorded by the technician at the equipment, ideally by a tap on a phone and not typed afterward.
- **Downtime start and end.** Kept separately from labor time, since the machine may be down for longer than anyone worked on it.
- **Failure code and cause.** A short coded list, so that repair time can be grouped by kind of failure.

A few rules keep the data consistent. Decide how a repair that spans two shifts is counted. Decide whether time waiting for a part is recorded as a status of its own, which makes it possible to subtract it. Decide what happens to a work order that is reopened because the fix did not hold. The fields themselves are covered in our article on the [work order template](/blog/work-order-template), and the software side is described on the [work order software](/products/cmms-software/work-order-software) page.

## How to reduce MTTR

Most of a long repair is not repair. It is the time before a technician knows about the failure, the time spent finding the fault and the time spent waiting for something. The measures below address each part.

**Shorten the report.** A request form that an operator can fill in from a phone, by scanning the code on the machine, removes the delay between noticing and reporting. The [maintenance request software](/products/cmms-software/maintenance-request-software) page describes this channel.

**Set priorities in advance.** Agreed priority levels with target response times let the supervisor assign the urgent job first without a discussion each time.

**Put the history in the technician's hand.** A technician who can see that the same fault occurred three months ago, and how it was fixed, spends less time on diagnosis. This depends on earlier work orders having been closed with a cause and a remedy.

**Keep critical spares in stock.** For equipment whose failure stops production, the parts that fail most often should be on the shelf with a reorder point. Waiting for delivery is usually the largest single block of downtime.

**Write repair procedures for recurring failures.** A checklist with the steps, the tools and the settings removes guesswork and makes the job possible for a less experienced technician.

**Train across skills.** If only one person on site can work on the control system, every control fault on the other shifts waits for that person.

**Review the long repairs.** A monthly look at the five longest repairs, asking where the hours went, produces more improvement than watching the average.

## The limits of the measure

MTTR is an average, and averages conceal the cases that matter most. It also says nothing about how often failures occur. A team can lower its MTTR by becoming very fast at fixing a machine that should not be failing in the first place. For that reason MTTR is read together with [MTBF](/blog/mtbf), which measures the time between failures, and with the other measures described in [maintenance KPIs](/blog/maintenance-kpis).

The measure can also be improved on paper. If technicians are judged on repair time alone, the timestamps drift, and jobs are closed before testing. Using the figure to find obstacles, and not to rank people, keeps the data honest.

A small number of repairs makes the figure unstable. An asset with two failures in a quarter does not have a meaningful MTTR. In that case it is better to report by asset type or across a longer period.

## Kadmoon CMMS

Kadmoon CMMS is Kadmoon's maintenance management software. It includes locations and an asset hierarchy with QR codes, work requests from a public portal, and work orders with priorities, checklists, labor, parts and costs. It also covers preventive maintenance plans by calendar and by meter, spare parts inventory with storerooms and reorder points, purchase orders, failure codes and a mobile app for technicians. Reports for MTTR, MTBF and PM compliance are calculated from the work orders. It is sold per user, with a free plan and paid plans, and requesters do not need a paid seat. See the [CMMS software](/products/cmms-software) page and the [pricing](/products/cmms-software/pricing) page.

To discuss how your team records repairs today and what the reports should show, [book a 30-minute call](/contact).
