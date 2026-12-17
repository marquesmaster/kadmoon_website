---
date: "2026-12-16"
title: "Maintenance KPIs: seven measures and how to calculate them"
description: "Seven maintenance KPIs with formulas and a worked example: MTTR, MTBF, PM compliance, planned vs unplanned work, backlog, downtime and maintenance cost per asset."
category: "Internal Tools"
primaryKeyword: "maintenance kpis"
tags: ["maintenance kpis", "maintenance metrics", "maintenance performance indicators", "maintenance kpi examples"]
takeaways:
  - "Seven measures cover most of what a maintenance department needs to know: MTTR, MTBF, PM compliance, planned work percentage, backlog, downtime and maintenance cost per asset."
  - "Every one of these measures is calculated from work order data, so the quality of the KPIs is the quality of the work orders."
  - "A KPI is useful when it is defined in writing, calculated the same way each period and read as a trend that leads to a decision."
faqs:
  - q: "What are the most important maintenance KPIs?"
    a: "The usual core set is mean time to repair (MTTR), mean time between failures (MTBF), preventive maintenance compliance, the percentage of planned work, the backlog in weeks, equipment downtime and maintenance cost per asset. A department starting out can begin with three of them and add the others as its data improves."
  - q: "How do you measure maintenance performance?"
    a: "By combining measures of reliability (how often equipment fails), responsiveness (how quickly it is restored), discipline (whether scheduled work is done on time) and cost. No single number captures all four, which is why a small set of KPIs is used together."
  - q: "What is the difference between leading and lagging maintenance KPIs?"
    a: "Lagging indicators describe results that have already occurred, such as downtime, MTBF and cost. Leading indicators describe activity that influences future results, such as PM compliance, planned work percentage and backlog. A balanced set contains both."
  - q: "What is a good planned maintenance percentage?"
    a: "Targets quoted in the industry vary, and the right figure depends on the type of operation. The direction matters more than a universal number: a department that is gaining control of its equipment sees the share of planned hours rise over time and the share of emergency work fall."
  - q: "How often should maintenance KPIs be reviewed?"
    a: "Monthly is the common rhythm for the full set, with a weekly look at the backlog and overdue preventive tasks. Measures based on few events, such as MTBF for a single asset, are steadier when calculated over a quarter or a year."
---

Maintenance KPIs are the small set of measures that show whether a maintenance department is keeping equipment available, doing its planned work and controlling its costs. Without maintenance KPIs, the discussion between maintenance, operations and finance runs on impressions: the plant feels like it is always down, the team feels like it is always busy. This article describes seven measures, gives the formula for each in a single table, works through an example month and explains what each number is used for and where it misleads.

## The seven measures at a glance

| KPI | Formula | What it shows |
| --- | --- | --- |
| MTTR | Total repair time / number of repairs | How quickly failures are fixed |
| MTBF | Total operating time / number of failures | How often failures occur |
| PM compliance | Preventive tasks completed on time / preventive tasks scheduled x 100 | Whether the preventive schedule is followed |
| Planned work percentage | Planned maintenance hours / total maintenance hours x 100 | The balance between planned and reactive work |
| Backlog in weeks | Estimated hours of open work / maintenance hours available per week | Whether the team is keeping up with demand |
| Downtime percentage | Unplanned downtime hours / scheduled operating hours x 100 | The share of production time lost to failures |
| Maintenance cost per asset | (Labor + parts + contractor cost for the asset) / period | Where the money goes |

Availability, a related figure, is the complement of downtime: operating time divided by scheduled time. It can also be calculated as MTBF divided by the sum of MTBF and MTTR.

## A worked example

A production line had the following results in one month.

| Input | Value |
| --- | --- |
| Scheduled operating hours | 600 |
| Unplanned failures | 6 |
| Unplanned downtime | 24 hours |
| Preventive tasks scheduled | 50 |
| Preventive tasks completed within their window | 45 |
| Total maintenance labor hours | 400 |
| Planned maintenance labor hours | 320 |
| Estimated hours of open work orders | 480 |
| Maintenance hours available per week | 160 |

The measures follow from these inputs. Repair time is taken as equal to downtime for simplicity.

| KPI | Calculation | Result |
| --- | --- | --- |
| MTTR | 24 hours / 6 repairs | 4 hours |
| MTBF | (600 - 24) hours / 6 failures = 576 / 6 | 96 hours |
| Availability | 576 / 600 | 96 percent |
| Downtime percentage | 24 / 600 x 100 | 4 percent |
| PM compliance | 45 / 50 x 100 | 90 percent |
| Planned work percentage | 320 / 400 x 100 | 80 percent |
| Backlog | 480 / 160 | 3 weeks |

The availability figure can be checked with the second formula: 96 divided by the sum of 96 and 4 is 0.96.

## MTTR

Mean time to repair is the average duration of a repair. It reflects how quickly the team is notified, how well it diagnoses and whether parts and skills are on hand. The figure depends heavily on when the clock starts and stops, and the definition must be fixed. Reading it by failure type is more useful than one overall average, since a few long repairs can dominate the mean. The details are in our article on [MTTR](/blog/mttr).

## MTBF

Mean time between failures is the average operating time between two failures of a repairable asset. It is the basic measure of reliability and the main evidence of whether preventive work is having an effect. It is an average rate and not a forecast, and it becomes unstable when failures are few. The formula, an example and the limits are in our article on [MTBF](/blog/mtbf).

## PM compliance

Preventive maintenance compliance is the share of scheduled preventive tasks completed inside their tolerance window. It is a leading indicator: missed preventive work this quarter tends to appear as failures in a later one.

Two cautions apply. A task completed late should not be counted as compliant, or the figure only measures eventual completion. And high compliance on a poorly designed schedule proves that the team is diligent, not that the right work is being done. The measure should be read together with MTBF for the same assets. Tolerance windows are explained in our article on the [preventive maintenance schedule](/blog/preventive-maintenance-schedule).

## Planned versus unplanned work

The planned work percentage is the share of maintenance labor hours spent on work that was planned and scheduled in advance: preventive tasks, inspections and corrective jobs identified early enough to be prepared. The remainder is reactive work, done in response to a breakdown.

Planned work is more efficient. The parts are ready, the equipment is released by production and the technician knows the job. Reactive work interrupts other jobs and often includes waiting. A department whose hours shift toward planned work over several months is gaining control. A department stuck in reactive work has little time for the preventive tasks that would reduce the breakdowns, which is the cycle the other measures help to break.

The calculation requires every work order to carry a work type and the labor hours, and it requires a rule for what counts as planned. A common rule is that the job was scheduled at least a set number of days before it started.

## Backlog

Backlog is the estimated labor in all open work orders, expressed in weeks of the team's available capacity. Expressing it in weeks, and not in a count of work orders, makes it comparable over time and between teams.

A backlog of zero is not the aim. It would mean the team has no planned work ahead and may be overstaffed. A backlog that grows month after month means demand exceeds capacity, and it is the factual basis for a request for more staff, for contractors or for a decision to stop doing certain work. Commonly cited guidance places a healthy backlog at a few weeks of work, and each organization should set its own range.

Two practices keep the figure honest. Each work order needs an estimate of hours, even a rough one. And old work orders that will never be done should be reviewed and canceled, or the backlog becomes a list of abandoned requests.

## Downtime

Unplanned downtime is the time equipment was scheduled to run and could not because of a failure. It is the measure operations cares about most, and it translates directly into lost output.

Downtime should be recorded on the work order separately from labor hours, with a start and an end. A machine can be stopped for eight hours while a technician works on it for two and waits six for a part. Recording only labor would hide the six hours that matter. Planned stops for maintenance are tracked separately, since they are agreed in advance.

Reported by asset, downtime identifies the equipment that deserves attention. Reported by cause, it shows whether the losses come from mechanical failures, electrical faults, lack of parts or operating errors.

## Maintenance cost per asset

Maintenance cost per asset is the sum of labor, parts and contractor charges recorded against an asset in a period. It depends on three habits: work orders tied to the specific asset, parts issued through the storeroom to the work order, and labor hours entered by technicians.

The measure supports the decision to repair or replace. An aging machine whose annual maintenance cost is rising, while its MTBF falls, is a candidate for replacement, and the figures make the case in the capital request. Some companies express the cost as a percentage of the replacement value of the asset, which allows equipment of different sizes to be compared. Rolled up through the asset hierarchy, the same data gives cost by line, by building and by site. The asset records behind this are described on the [equipment maintenance software](/products/cmms-software/equipment-maintenance-software) page.

## Using the measures well

- **Define each one in writing.** State the formula, the data source, the period and the exclusions. A KPI whose definition changes cannot show a trend.
- **Start with a few.** Three measures calculated reliably are worth more than seven built on incomplete data. PM compliance, downtime and backlog are a reasonable first set.
- **Read trends.** A single month says little. Six months show direction.
- **Read them together.** Low MTTR with low MTBF describes a team that is quick at repairing equipment that fails too often.
- **Connect each number to a decision.** If no decision would change whatever the number shows, it is not worth reporting.
- **Do not rank individuals with them.** Measures used to judge people are soon adjusted at the source.

All seven come from work orders. If jobs are done without one, or closed without times, asset and work type, the measures describe only part of the department. The fields required are listed in our article on the [work order template](/blog/work-order-template).

## Kadmoon CMMS

Kadmoon CMMS is Kadmoon's maintenance management software. It includes reports for MTTR, MTBF and PM compliance, calculated from work orders that carry priorities, checklists, labor, parts and costs. The product also covers locations and an asset hierarchy with QR codes, work requests from a public portal, preventive maintenance plans by calendar and by meter, spare parts inventory with storerooms and reorder points, purchase orders, failure codes and a mobile app for technicians. It is sold per user, with a free plan and paid plans, and requesters do not need a paid seat. See the [CMMS software](/products/cmms-software) page and the [pricing](/products/cmms-software/pricing) page.

To discuss which measures your operation should track first, [book a 30-minute call](/contact).
