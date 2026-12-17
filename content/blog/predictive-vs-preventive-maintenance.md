---
date: "2026-12-16"
title: "Predictive vs preventive maintenance: differences and where each fits"
description: "Predictive vs preventive maintenance compared: how each works, a side-by-side table, the data each requires, where each fits and how to combine both in one program."
category: "Internal Tools"
primaryKeyword: "predictive vs preventive maintenance"
tags: ["predictive vs preventive maintenance", "preventive vs predictive maintenance", "predictive maintenance", "condition based maintenance"]
takeaways:
  - "Preventive maintenance is performed at a set interval of time or use, and predictive maintenance is performed when measured condition shows that a failure is developing."
  - "Predictive maintenance requires a failure mode that gives a measurable warning, a way to measure it and someone able to interpret the result."
  - "Most programs combine the two: preventive tasks as the base, predictive monitoring on critical equipment and run to failure for assets whose failure has little consequence."
faqs:
  - q: "What is the difference between predictive and preventive maintenance?"
    a: "Preventive maintenance is done on a schedule, by calendar or by usage, whether or not the equipment shows wear. Predictive maintenance monitors the condition of the equipment, with techniques such as vibration analysis or thermography, and schedules work only when the measurements indicate a developing fault."
  - q: "Is predictive maintenance better than preventive maintenance?"
    a: "Not in general. Predictive maintenance avoids unnecessary work and catches some failures that a fixed interval would miss, and it costs more to set up and needs reliable data and skilled interpretation. It is justified on critical equipment with failure modes that give a measurable warning. For most assets, preventive maintenance is the practical choice."
  - q: "What are examples of predictive maintenance?"
    a: "Common techniques are vibration analysis on rotating equipment, infrared thermography on electrical panels and mechanical components, oil analysis on gearboxes and engines, ultrasonic testing for leaks and bearing condition, and motor current analysis."
  - q: "What is condition-based maintenance?"
    a: "Condition-based maintenance means performing work when a measured condition crosses a set limit, such as replacing a filter when the pressure drop across it exceeds a threshold. Predictive maintenance goes one step further by analyzing the trend of the measurements to estimate when the limit will be reached. The two terms are often used interchangeably."
  - q: "Do I need a CMMS for predictive maintenance?"
    a: "The monitoring itself can be done with separate instruments or sensors. A CMMS is where the result becomes work: the finding is recorded against the asset, a work order is raised, the repair is planned and the history shows whether the prediction was right. Without that link, findings tend to remain in reports that nobody acts on."
---

Predictive vs preventive maintenance is a comparison between two ways of deciding when to work on equipment before it fails. Preventive maintenance decides by the calendar or by a usage meter. Predictive maintenance decides by the measured condition of the equipment. The two are often presented as stages, with predictive as the more advanced one that a mature department should move toward. In practice they are tools for different situations, and a sound program uses both. This article explains how each works, compares them in a table, sets out the data each requires, describes where each fits and shows how they are combined.

## How preventive maintenance works

Preventive maintenance assigns each task an interval. The interval is expressed in time, such as every 90 days, or in use, such as every 500 operating hours. When the interval is reached, the task is performed: the oil is changed, the belt is replaced, the unit is inspected.

The logic is that components wear with time or use, and that servicing them before the expected point of failure avoids the breakdown. The intervals come from the manufacturer and are adjusted with experience.

The method has two known costs. Some work is done earlier than necessary, on a component that would have lasted longer. And some failures occur anyway, between two services, because not every failure follows wear. A component can fail at random long before its interval, and a fixed schedule will not see it coming.

How such a program is put on the calendar is covered in our article on the [preventive maintenance schedule](/blog/preventive-maintenance-schedule).

## How predictive maintenance works

Predictive maintenance measures something that changes as a fault develops and acts on the measurement. The common techniques are these:

- **Vibration analysis.** Detects imbalance, misalignment, looseness and bearing defects in rotating equipment such as motors, pumps and fans.
- **Infrared thermography.** Shows abnormal heat in electrical connections, motors and mechanical components.
- **Oil analysis.** Finds wear metals and contamination in the lubricant of gearboxes, engines and hydraulic systems.
- **Ultrasonic testing.** Detects compressed air and gas leaks, steam trap faults and early bearing wear.
- **Motor current analysis.** Identifies electrical and mechanical faults in motors from the current they draw.
- **Process readings.** Pressure, temperature, flow and energy use, taken from the control system and compared with normal values.

The method rests on the idea that many failures do not happen instantly. There is a period between the point at which a developing fault can first be detected and the point at which the equipment fails. If the measurement is taken more often than that period lasts, the fault is found in time to plan the repair.

Measurements can be collected by a technician walking a route with a handheld instrument, or continuously by sensors mounted on the equipment. The route is cheaper to start. Continuous monitoring suits equipment where a fault develops quickly or access is difficult.

The term condition-based maintenance is closely related. It usually refers to acting when a reading crosses a fixed limit. Predictive maintenance adds the analysis of the trend, to estimate how much time remains.

## Side-by-side comparison

| | Preventive maintenance | Predictive maintenance |
| --- | --- | --- |
| Trigger | Time elapsed or usage reached | Measured condition or its trend |
| Basis | Manufacturer intervals and experience | Condition data from the equipment |
| Work performed | The scheduled task, whether needed or not | Only what the condition indicates |
| Equipment required | Basic tools and a schedule | Instruments or sensors |
| Skills required | Standard maintenance skills | Training in the technique and its interpretation |
| Setup cost | Low | Higher: instruments, sensors, training, baselines |
| Planning | Dates known well in advance | Work appears when a fault is detected, with some notice |
| Main weakness | Unneeded work, and failures between services | False alarms, missed faults, findings nobody acts on |
| Best suited to | Wear-related tasks, regulated inspections, most ordinary assets | Critical assets with failure modes that give a measurable warning |

The planning row deserves a comment. A preventive schedule is predictable a year ahead. Predictive findings arrive unevenly, and the organization needs the capacity to plan and perform a repair within the notice the measurement gives. A warning that a bearing is failing is of no use if no one can be freed to replace it.

## Data requirements

The two methods need different records.

**For preventive maintenance:**

- An asset list with the tasks and intervals for each asset.
- Completion records, to know when each task was last done.
- Meter readings for usage-based tasks.
- The failure history, to adjust intervals over time.

**For predictive maintenance:**

- All of the above.
- A baseline: the readings of the equipment when it is known to be healthy.
- Measurements taken consistently, at the same points and under similar operating conditions.
- Limits that separate normal, warning and alarm levels.
- A person or service able to interpret the results.
- A record that links each finding to the repair that followed and to what was actually found when the equipment was opened.

The last item is the one that makes a program improve. If the vibration report said the bearing was failing and the technician found a sound bearing, the limits need adjusting. If the link between finding and repair is not recorded, nobody learns.

Automated analysis of sensor data, including machine learning models, depends on the same foundation. A model needs a history of readings together with recorded failures on the same equipment, and many plants do not yet have that history in usable form. Building it starts with consistent work orders and failure codes.

## Where each fits

Three questions settle the choice for a given asset and failure mode.

1. **What is the consequence of failure?** If a failure stops production, endangers people or damages other equipment, more effort is justified. If the consequence is small, less is.
2. **Does the failure give a measurable warning?** A bearing usually does. An electronic component often does not.
3. **Is the failure related to age or use?** If a component wears at a known rate, a fixed interval works. If it fails at random, an interval does little.

Typical outcomes are the following.

**Preventive maintenance fits** lubrication, filter changes, belt replacement and cleaning, inspections required by regulation or by the insurer, and equipment of moderate importance where monitoring instruments would cost more than the occasional early replacement.

**Predictive maintenance fits** large or critical rotating equipment, electrical distribution gear, equipment where a failure is expensive and gives warning, and assets that are difficult or costly to open for inspection.

**Run to failure fits** inexpensive items with no effect on safety or production, such as most light fixtures, for which the cheapest policy is to replace on failure and keep a spare.

A deliberate decision to run an asset to failure is a legitimate strategy. An undecided one is neglect.

## Combining both

In a working program the two methods support each other.

- **Preventive work is the base.** Lubrication, cleaning and adjustment keep equipment in a condition where monitoring means something. A machine that is never lubricated will show alarms constantly.
- **Routine inspections collect condition data.** A preventive checklist that records readings, such as temperature, pressure or current, already produces a trend. Looking at those readings over several visits is a simple form of condition monitoring. See our article on the [preventive maintenance checklist](/blog/preventive-maintenance-checklist).
- **Monitoring adjusts intervals.** If oil analysis shows the lubricant in good condition at every change, the change interval may be longer than necessary. If vibration readings on a group of fans are always normal, the route frequency for them can be reduced.
- **Findings become work orders.** A predictive finding is a corrective job with a due date. It should be raised, planned and closed in the same system as all other work, tied to the asset.
- **Start narrow.** One technique on the handful of assets whose failure costs the most is a better beginning than sensors across the plant.

The measures used to judge the result are the same for both methods: fewer failures on the monitored assets, shorter unplanned downtime and a higher share of planned work, as described in [maintenance KPIs](/blog/maintenance-kpis). The software side of the preventive program is covered in [preventive maintenance software](/blog/preventive-maintenance-software).

## Kadmoon CMMS

Kadmoon CMMS is Kadmoon's maintenance management software. It provides the base that both methods need: locations and an asset hierarchy with QR codes, preventive maintenance plans by calendar and by meter, and work orders with priorities, checklists, labor, parts and costs. It also includes work requests from a public portal, spare parts inventory with storerooms and reorder points, purchase orders, failure codes, reports for MTTR, MTBF and PM compliance, and a mobile app for technicians. It is sold per user, with a free plan and paid plans, and requesters do not need a paid seat. See [preventive maintenance scheduling software](/products/cmms-software/preventive-maintenance-scheduling-software), [manufacturing maintenance software](/products/cmms-software/manufacturing-maintenance-software) and the [pricing](/products/cmms-software/pricing) page.

To discuss which of your assets justify which approach, [book a 30-minute call](/contact).
