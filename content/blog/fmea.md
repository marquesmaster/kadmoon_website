---
date: "2026-12-16"
title: "FMEA: failure mode and effects analysis for maintenance teams"
description: "FMEA explained for maintenance: failure modes, effects and causes, the severity, occurrence and detection ratings, the RPN formula and a worked pump example."
category: "Internal Tools"
primaryKeyword: "fmea"
tags: ["fmea", "failure mode and effects analysis", "risk priority number", "fmea example"]
takeaways:
  - "FMEA lists the ways each part of a piece of equipment can fail, the effect of each failure and its cause, and then ranks them so that the team works on the most serious first."
  - "The traditional ranking is the risk priority number: severity times occurrence times detection, each rated from 1 to 10, giving a result between 1 and 1,000."
  - "An FMEA is useful to maintenance only when its actions become preventive tasks, inspections, spare parts and procedures, and when it is revised with real failure data."
faqs:
  - q: "What does FMEA stand for?"
    a: "FMEA stands for failure mode and effects analysis. It is a structured method for identifying how a product, a process or a piece of equipment can fail, what each failure would cause, and which failures deserve action first."
  - q: "How is RPN calculated in an FMEA?"
    a: "The risk priority number is severity multiplied by occurrence multiplied by detection. Each factor is rated from 1 to 10, so the RPN ranges from 1 to 1,000. A failure mode rated 7 for severity, 5 for occurrence and 6 for detection has an RPN of 210."
  - q: "What is a good RPN score?"
    a: "There is no universal threshold. RPN is a relative ranking inside one analysis, built on the rating scales that one team chose. Most teams act on the highest values first and treat any failure mode with a very high severity as a priority regardless of its RPN."
  - q: "What is the difference between FMEA and FMECA?"
    a: "FMECA, failure mode, effects and criticality analysis, adds a formal criticality step that ranks failure modes by severity and probability. In everyday use the two terms overlap, since most FMEA worksheets already include a ranking."
  - q: "What is the difference between DFMEA and PFMEA?"
    a: "A design FMEA examines how a product design can fail to perform its function. A process FMEA examines how a manufacturing or assembly process can produce a defect. Maintenance teams usually work with an equipment FMEA, which examines how installed assets fail in service."
  - q: "How often should an FMEA be updated?"
    a: "An FMEA should be reviewed when the equipment or its operating conditions change, after a significant failure that the analysis did not predict, and on a regular schedule that the team sets. The occurrence ratings should be checked against the failure history."
---

FMEA, failure mode and effects analysis, is a structured method for listing the ways something can fail, working out what each failure would cause and deciding which ones to act on first. The method began in the US military in the late 1940s, spread through aerospace and the automotive industry, and is now common in design, manufacturing and maintenance. This article takes the maintenance view: FMEA applied to equipment that is already installed, with the aim of deciding which tasks, inspections and spare parts that equipment needs. It covers the terms, the three ratings, the risk priority number, a worked example and the limits of the method.

## What FMEA is

An FMEA is a table. Each row describes one way a component can fail and answers a fixed set of questions about it.

- **Function.** What is the item supposed to do?
- **Failure mode.** In what way can it stop doing that? Examples are "bearing seizes", "seal leaks" and "sensor reads low".
- **Effect.** What happens to the equipment, the process, safety or the environment when it does?
- **Cause.** Why does the failure mode occur? Examples are loss of lubrication, misalignment, contamination and normal wear.
- **Current controls.** What is already in place to prevent the cause or to detect the failure before it has its effect?

The row is then rated, and an action is assigned where the rating calls for one.

## Types of FMEA

| Type | Subject | Typical owner |
| --- | --- | --- |
| Design FMEA (DFMEA) | A product design and its functions | Design engineering |
| Process FMEA (PFMEA) | A manufacturing or assembly process | Manufacturing and quality |
| Equipment or machinery FMEA | Installed assets and their components | Maintenance and reliability |

The equipment FMEA is the one this article describes. It is also the analytical core of [reliability-centered maintenance](/blog/reliability-centered-maintenance), which uses the failure modes to select a maintenance strategy for each one.

## Severity, occurrence and detection

Each failure mode receives three ratings, normally on a scale of 1 to 10.

### Severity

Severity rates how serious the effect is if the failure occurs. A rating of 1 means no noticeable effect. A rating of 9 or 10 is reserved for effects on safety or on legal compliance. Severity belongs to the effect and does not change with how often the failure happens.

### Occurrence

Occurrence rates how likely the cause is to arise and produce the failure. A rating of 1 means the failure is very unlikely. A rating of 10 means it happens almost constantly. For installed equipment, this rating should come from the failure history wherever there is one.

### Detection

Detection rates how likely the current controls are to catch the failure, or its cause, before the effect occurs. The scale runs the opposite way from what people expect: 1 means the problem is almost certain to be detected, and 10 means there is no way to detect it. A high number is bad on all three scales.

### A simplified rating table

Every organization writes its own scales. The table below is a shortened example for a plant, not a standard.

| Rating | Severity | Occurrence | Detection |
| --- | --- | --- | --- |
| 1 to 2 | No effect or minor nuisance | Less than once in five years | Detected automatically, with alarm |
| 3 to 4 | Short stop, no lost output | About once every two to five years | Detected by routine monitoring |
| 5 to 6 | Line stopped for up to a shift | About once a year | Detected by scheduled inspection |
| 7 to 8 | Line stopped for more than a shift, or damage to other equipment | Several times a year | Detected only by chance |
| 9 to 10 | Safety or environmental hazard | Monthly or more often | Cannot be detected before failure |

The scales have to be written down before the ratings start. Without them, two people will give the same failure a 4 and an 8 and both will be right by their own measure.

## The risk priority number

The traditional way to rank the rows is the risk priority number.

**RPN = severity x occurrence x detection**

With three ratings from 1 to 10, the RPN runs from 1 to 1,000. The team sorts the table by RPN and works from the top.

### A worked example

A maintenance team analyzes a cooling water pump that serves a production line. Four failure modes are shown here.

| Component | Failure mode | Effect | Cause | S | O | D | RPN |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Motor bearing | Seizes | Pump stops, line down about 6 hours | Loss of lubrication | 7 | 5 | 6 | 210 |
| Mechanical seal | Leaks | Water loss, pump taken out for repair | Seal face wear | 5 | 6 | 3 | 90 |
| Coupling | Insert fails | Pump stops, line down about 2 hours | Misalignment | 6 | 3 | 7 | 126 |
| Impeller | Erodes | Flow falls gradually, cooling reduced | Cavitation | 4 | 2 | 5 | 40 |

The arithmetic: 7 x 5 x 6 = 210, 5 x 6 x 3 = 90, 6 x 3 x 7 = 126 and 4 x 2 x 5 = 40.

The bearing ranks first. The coupling ranks above the seal even though the seal fails more often, because a leaking seal is seen by anyone who walks past, while a worn coupling insert gives no warning with the current controls.

### Actions and recalculation

The team assigns two actions to the bearing: a monthly vibration reading on the motor and a lubrication task added to the preventive plan. The vibration reading improves detection from 6 to 3. The lubrication task addresses the cause and is expected to reduce occurrence from 5 to 3. Severity stays at 7, since a seized bearing would still stop the line.

Revised RPN = 7 x 3 x 3 = 63.

For the coupling, an alignment check at each motor change and an inspection of the insert every six months bring detection from 7 to 4, giving 6 x 3 x 4 = 72.

Each action then has to exist somewhere other than the worksheet. The vibration reading becomes a route, and the lubrication and inspection tasks enter the [preventive maintenance schedule](/blog/preventive-maintenance-schedule) with a frequency and a checklist.

## The limits of RPN

RPN is simple, and the simplicity has costs.

- **Different risks can share a number.** Severity 10, occurrence 2 and detection 2 give 40. Severity 2, occurrence 5 and detection 4 also give 40. The first is a rare safety hazard and the second is a frequent nuisance. Treating them alike would be a mistake.
- **The ratings are ordinal.** A severity of 8 is not twice as bad as a 4. Multiplying such numbers produces a ranking, not a measurement.
- **Thresholds invite gaming.** If the rule is "act on everything above 100", ratings tend to settle at values that produce 96.

For these reasons most teams apply a second rule: any failure mode with severity 9 or 10 is reviewed regardless of its RPN. The AIAG and VDA FMEA Handbook, published in 2019 for the automotive industry, went further and replaced RPN with an action priority table, which assigns a high, medium or low priority from the combination of the three ratings and gives severity the most weight. Many maintenance organizations outside the automotive supply chain still use RPN, with the severity rule alongside it.

## How to run an equipment FMEA

1. **Choose the asset.** Start with equipment whose failure stops production or creates a hazard. Analyzing everything at once is the usual reason an FMEA program stalls.
2. **Assemble the group.** A maintenance technician who knows the machine, an operator, and an engineer or supervisor. The manufacturer's manual and the failure history should be on the table.
3. **Break the asset into components.** Go as far down as the level at which maintenance acts: the motor, the bearing, the seal, the coupling.
4. **List functions, failure modes, effects and causes.** One row per combination of failure mode and cause.
5. **Record the current controls.** Existing preventive tasks, inspections, alarms and protective devices.
6. **Rate each row** using the written scales.
7. **Assign actions** to the highest priorities, each with an owner and a date.
8. **Rate again** after the actions are in place, and keep the document current.

## From the worksheet to daily maintenance

An FMEA that stays in a spreadsheet changes nothing. Its outputs are concrete.

- **Preventive tasks.** A cause that can be prevented by lubrication, cleaning, adjustment or scheduled replacement becomes a task in the [preventive maintenance program](/blog/preventive-maintenance-program).
- **Condition checks.** A failure that gives warning becomes an inspection or a measurement, as described in [condition-based maintenance](/blog/condition-based-maintenance).
- **Spare parts.** A failure mode with a high severity and a long lead time for the part justifies keeping that part in stock.
- **Procedures.** A complex repair identified in advance can have its steps written before it is needed.
- **Failure codes.** The failure modes and causes from the FMEA make a good starting list for the codes technicians select when they close a work order.

The last point closes the loop. When work orders are closed with the same failure modes the FMEA uses, the occurrence ratings can be checked against what really happened. When a failure occurs that the table did not contain, the team can add it after a [root cause analysis](/blog/root-cause-analysis).

## Kadmoon CMMS

Kadmoon CMMS is Kadmoon's maintenance management software. It includes assets with QR codes, work requests, and work orders with checklists, labor and parts. It also covers preventive maintenance plans by calendar and by meter, spare parts inventory, purchase orders, downtime records per asset, procedures with safety steps and a mobile app for technicians. Work orders are closed with failure codes for problem, cause and remedy, which gives the failure history an FMEA review draws on. Reports for MTTR, MTBF and PM compliance are calculated from the work orders. It is sold per seat, with a free plan and paid plans, and it is in early access. See the [CMMS software](/products/cmms-software) page.

To discuss how your team records failures and plans preventive work today, [book a 30-minute call](/contact).
