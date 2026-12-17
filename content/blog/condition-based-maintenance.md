---
date: "2026-12-16"
title: "Condition based maintenance (CBM): how it works and when to use it"
description: "Condition based maintenance explained: how CBM works, the P-F interval, monitoring techniques, setting limits and inspection frequency, and steps to start."
category: "Internal Tools"
primaryKeyword: "condition based maintenance"
tags: ["condition based maintenance", "cbm", "condition monitoring", "p-f interval"]
takeaways:
  - "Condition based maintenance performs work when a measured or observed condition shows that a failure is developing, and not at a fixed interval."
  - "It only works for failure modes that give a detectable warning, and the check must be repeated more often than the time between that warning and the failure."
  - "A condition reading has value only when it leads to a work order, so the limits, the response and the record of each finding have to be defined in advance."
faqs:
  - q: "What is condition based maintenance?"
    a: "Condition based maintenance, or CBM, is a strategy in which maintenance is performed when the condition of the equipment indicates that it is needed. The condition is assessed by inspection, by measurement with instruments or by sensors, and work is raised when a reading crosses a set limit."
  - q: "What is the difference between condition based and preventive maintenance?"
    a: "Preventive maintenance is triggered by an interval of time or use, whatever the state of the equipment. Condition based maintenance is triggered by the state of the equipment. The check itself is usually scheduled at an interval, but the repair or replacement happens only when the check finds a reason."
  - q: "What is the difference between condition based and predictive maintenance?"
    a: "The two terms are often used interchangeably. Where a distinction is made, condition based maintenance acts when a reading crosses a limit, and predictive maintenance analyzes the trend of the readings to estimate when the limit will be reached, so that the work can be planned further ahead."
  - q: "What is the P-F interval?"
    a: "It is the time between the point at which a developing failure can first be detected, called the potential failure or P, and the point at which the equipment can no longer perform its function, called the functional failure or F. Condition checks must be made at intervals shorter than the P-F interval."
  - q: "What are examples of condition based maintenance?"
    a: "Replacing a filter when the pressure drop across it reaches a limit, changing brake pads when their thickness falls below a minimum, replacing a bearing when vibration exceeds an alarm level and changing oil when a laboratory analysis shows contamination are all examples."
  - q: "Does condition based maintenance require sensors?"
    a: "No. Many condition checks are made by a person with simple means: reading a gauge, measuring thickness, looking for leaks, listening for noise. Portable instruments and permanently installed sensors extend what can be detected and how early, at a higher cost."
---

Condition based maintenance (CBM) is a strategy in which work is performed when the condition of the equipment shows that it is needed. A filter is replaced when the pressure drop across it reaches a limit, and not because three months have passed. The approach avoids replacing parts that are still good, and it can catch failures that a fixed interval would miss. It also has requirements that a calendar-based task does not have. This article explains how CBM works, describes the P-F interval, lists the common monitoring techniques, shows how to set limits and inspection frequency and gives the steps to start.

## What condition based maintenance is

A condition based task has two parts:

1. **A check**, which assesses a condition. The check is normally repeated at an interval or performed continuously by a sensor.
2. **A response**, which is carried out only if the check finds that the condition has passed a defined limit.

This separates it from [preventive maintenance](/blog/preventive-maintenance), where the replacement or service itself is done at the interval. Under CBM, the interval applies only to the check.

The reliability literature calls this an on-condition task. International standards on the subject use the term condition monitoring. ISO 17359, for example, gives general guidelines for condition monitoring and diagnostics of machines.

### CBM and predictive maintenance

The terms overlap, and many people use them for the same thing. Where they are distinguished, CBM acts on the current reading against a limit, and predictive maintenance uses the trend of the readings to estimate how much time remains. The comparison with preventive maintenance is covered in [predictive vs preventive maintenance](/blog/predictive-vs-preventive-maintenance), and this article deals with how to run condition based tasks.

## The P-F interval

Most mechanical failures do not happen in an instant. A fault begins, grows and eventually stops the equipment. The idea is usually drawn as a curve of condition against time, with two points marked on it.

- **P, the potential failure.** The point at which the developing fault can first be detected by the chosen technique.
- **F, the functional failure.** The point at which the equipment can no longer do its job.

The time between them is the P-F interval. It is the window in which the fault is known and the equipment still runs.

The interval depends on the failure mode and on the technique. A bearing defect may be detectable by vibration analysis months before failure, by heat days before and by audible noise only hours before. A more sensitive technique moves P earlier and lengthens the window.

Three conditions follow for a condition based task to be feasible:

- There must be a clear sign of the developing failure.
- The P-F interval must be reasonably consistent.
- The interval must be long enough to check, plan the repair and carry it out.

A failure mode that gives no warning, such as the sudden failure of many electronic components, cannot be managed this way.

## Common monitoring techniques

| Technique | What it detects | Typical equipment |
| --- | --- | --- |
| Visual inspection | Leaks, cracks, corrosion, wear, looseness | Any |
| Vibration analysis | Imbalance, misalignment, bearing and gear defects | Motors, pumps, fans, gearboxes |
| Infrared thermography | Abnormal heat from poor connections, overload or friction | Electrical panels, bearings, insulation |
| Oil analysis | Wear particles, contamination, degraded lubricant | Engines, gearboxes, hydraulic systems |
| Ultrasound | Compressed air and gas leaks, early bearing faults, steam trap faults | Pneumatic systems, bearings, steam systems |
| Motor current analysis | Rotor and winding faults | Electric motors |
| Process readings | Pressure drop, flow, temperature, current draw | Filters, heat exchangers, pumps |
| Dimensional measurement | Remaining thickness or wear | Brake pads, tires, pipe walls, chains |

The last two rows deserve attention. They need no special instrument, and many plants already have the gauges. A reading taken by an operator on a round is condition monitoring, provided that a limit exists and that someone acts when it is passed.

## Setting limits and responses

A reading means little without a limit. Two levels are commonly used:

- **Alert.** The condition has changed. Increase the frequency of checks and plan the work.
- **Alarm.** The condition is close to failure. Carry out the work at the first opportunity.

Limits come from the manufacturer, from published standards for the technique or from the equipment's own history. A baseline taken when the equipment is in good condition is essential, because a change from the baseline is often more informative than the absolute value.

### A worked example

A fan bearing is monitored by vibration. The values below are an illustration, and the limits for real equipment should come from the sources just mentioned.

| Level | Vibration velocity |
| --- | --- |
| Baseline, measured after installation | 0.08 in/s |
| Alert | 0.20 in/s |
| Alarm | 0.30 in/s |

The monthly readings stay near the baseline for a year. Then a reading shows 0.14 in/s, and the technician begins weekly readings. Over the following weeks the value rises by about 0.02 in/s each week.

- Time to reach the alert level: (0.20 - 0.14) / 0.02 = 3 weeks.
- Time to reach the alarm level: (0.30 - 0.14) / 0.02 = 8 weeks.

The planner now has an estimate of about eight weeks before the alarm level, assuming the rise stays steady, which it may not. The bearing is ordered and the replacement is placed in a production stop scheduled in five weeks. The repair has become [planned maintenance](/blog/planned-maintenance), carried out with the part on hand and at a time that suits production.

The projection of the trend is, strictly, the predictive step. The decision to act on a limit is the condition based one. In practice the two run together.

## How often to check

The check interval must be shorter than the P-F interval. If the P-F interval for a failure mode is eight weeks and the check is made every twelve, a fault can begin and run to failure between two checks.

A common rule sets the check interval at half the P-F interval. With a P-F interval of eight weeks, checks every four weeks ensure that a fault is found with at least four weeks left to act.

Half is a starting point. What matters is the time left after detection compared with the time needed to respond. If obtaining the part and arranging the stop takes six weeks, an interval of four weeks is too long, because the fault may be found with only four weeks remaining. The check would have to be made every two weeks, leaving at least six.

The difficulty is that P-F intervals are seldom known precisely. They are estimated from experience and corrected as findings accumulate. Continuous monitoring by sensors removes the question of interval, at the cost of installing and maintaining the sensors and handling their alarms.

## Advantages and limits

**Advantages**

- Parts are used for most of their life and not replaced early.
- Fewer interventions mean fewer chances to introduce a fault during reassembly.
- Failures that occur at random with respect to age can still be caught, if they give a warning.
- Repairs are known in advance and can be planned.

**Limits**

- It does not apply to failure modes without a detectable warning.
- Instruments, sensors and training cost money, and some techniques need a specialist.
- Readings must be taken consistently, at the same points and under the same operating conditions, or the trend means nothing.
- Findings that do not become work orders are wasted. This is the most common failure of condition monitoring programs.

For equipment whose failure has little consequence, neither CBM nor preventive work may be justified. The method for choosing between the options for each failure mode is [reliability centered maintenance](/blog/reliability-centered-maintenance).

## How to start

1. **Choose the equipment.** Begin with critical assets that have known failure modes with a warning sign.
2. **Choose the condition and the technique.** Start with what the plant can already measure: gauges, thickness, temperature.
3. **Take a baseline.**
4. **Set the alert and alarm limits** and write down the response to each.
5. **Schedule the checks** as recurring tasks, with the measuring points and conditions described on a checklist.
6. **Record every reading against the asset**, including the normal ones. The trend is built from them.
7. **Raise a work order for every finding** above the limit, and note on its closure what was actually found when the equipment was opened.
8. **Review.** Compare the findings with the failures. A failure that occurred without a prior finding means the technique, the limit or the interval needs to change.

The seventh step produces [corrective maintenance](/blog/corrective-maintenance) in its planned form: a fault has been detected and the repair is prepared before the breakdown.

## Kadmoon CMMS

Kadmoon CMMS is Kadmoon's maintenance management software. Inspection rounds can be scheduled as preventive plans by calendar and by meter, with checklists on each work order, and a finding becomes a work order with labor, parts and failure codes recorded against the asset. The product also covers assets identified by QR codes, work requests, spare parts inventory, purchase orders, reports for MTTR, MTBF and PM compliance, and a mobile app for technicians. It is sold per seat, with a free plan and paid plans, and it is in early access. See [equipment maintenance software](/products/cmms-software/equipment-maintenance-software).

To go through which of your assets suit condition based tasks, [book a 30-minute call](/contact).
