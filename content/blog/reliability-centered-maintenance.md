---
date: "2026-12-16"
title: "Reliability centered maintenance (RCM): the seven questions and the process"
description: "Reliability centered maintenance explained: origin, the seven questions of SAE JA1011, failure consequences, task selection, a worked example and when to use it."
category: "Internal Tools"
primaryKeyword: "reliability centered maintenance"
tags: ["reliability centered maintenance", "rcm", "rcm process", "sae ja1011"]
takeaways:
  - "Reliability centered maintenance is a structured analysis that decides, for each failure mode of an asset, which maintenance task is technically suitable and worth doing."
  - "The process answers seven questions, from the functions of the asset to what should be done when no proactive task fits."
  - "RCM takes considerable time, so it is normally applied to critical equipment, and its result is a set of tasks that must then be scheduled and followed."
faqs:
  - q: "What is reliability centered maintenance?"
    a: "Reliability centered maintenance, or RCM, is a process for determining what must be done to ensure that a physical asset continues to do what its users want it to do in its operating context. It examines functions, failures and their consequences, and selects a maintenance task for each failure mode."
  - q: "What are the 7 questions of RCM?"
    a: "What are the functions and performance standards of the asset? In what ways can it fail to fulfil them? What causes each functional failure? What happens when each failure occurs? In what way does each failure matter? What can be done to predict or prevent each failure? What should be done if no suitable proactive task can be found?"
  - q: "What is SAE JA1011?"
    a: "SAE JA1011 is a standard published by SAE International, titled Evaluation Criteria for Reliability-Centered Maintenance (RCM) Processes. It sets the minimum criteria a process must meet to be called RCM. A companion document, SAE JA1012, is a guide to applying it."
  - q: "What is the difference between RCM and FMEA?"
    a: "FMEA identifies failure modes and their effects. RCM uses that same analysis as its middle steps, starts earlier by defining functions in the operating context, and continues further by classifying consequences and selecting a maintenance task for each failure mode."
  - q: "What is the difference between RCM and preventive maintenance?"
    a: "Preventive maintenance is one kind of task, performed at a set interval. RCM is the analysis that decides whether a preventive task, a condition-based task, a failure-finding task, a redesign or running to failure is the right answer for each failure mode."
  - q: "Is RCM worth it for a small maintenance team?"
    a: "A full analysis of every asset is rarely justified for a small team. Applying the reasoning to the few assets whose failure affects safety or stops production is practical, and asking the RCM questions about existing preventive tasks often removes work that serves no purpose."
---

Reliability centered maintenance (RCM) is a structured process for deciding what maintenance an asset needs, based on what the asset is required to do and what happens when it fails. Most maintenance programs grow by accumulation: a task from the manual, another added after a breakdown, a third inherited from a similar machine. RCM starts from the other end. It asks what the equipment must do, how it can fail, what each failure costs and which task, if any, deals with it. This article explains where the method came from, sets out its seven questions, works through an example and discusses when the effort is justified.

## Where RCM came from

The method originated in commercial aviation. In the 1960s, airlines in the United States examined their maintenance data and found that scheduled overhauls did not improve the reliability of many components. The work led to new methods for writing aircraft maintenance programs. In 1978, Stanley Nowlan and Howard Heap of United Airlines published a report for the US Department of Defense titled Reliability-Centered Maintenance, which gave the method its name.

One finding of that work is quoted widely. The study described six patterns of failure probability against age, and only a small minority of the aircraft items studied showed a pattern in which failure became more likely with age. For most items, an overhaul at a fixed age could not reduce failures, because age was not what caused them. The proportions belong to aircraft of that period and should not be transferred to other equipment, but the conclusion holds in general: a fixed interval is the right answer only for failure modes that are related to age or use.

The method later spread to other industries. John Moubray's book on RCM, first published in the 1990s, is the best known adaptation for industrial plants.

In 1999, SAE International published SAE JA1011, Evaluation Criteria for Reliability-Centered Maintenance (RCM) Processes. It sets the criteria a process must satisfy to be called RCM. SAE JA1012 is the accompanying guide.

## The seven questions

SAE JA1011 requires that an RCM process answer seven questions, in this order.

1. What are the functions and associated performance standards of the asset in its present operating context?
2. In what ways can it fail to fulfil its functions? These are the functional failures.
3. What causes each functional failure? These are the failure modes.
4. What happens when each failure occurs? These are the failure effects.
5. In what way does each failure matter? These are the failure consequences.
6. What should be done to predict or prevent each failure?
7. What should be done if a suitable proactive task cannot be found?

Questions one to four are a failure modes and effects analysis, described in our article on [FMEA](/blog/fmea). Questions five to seven are what RCM adds.

### Functions and operating context

A function is stated with a performance standard: to pump water from tank A to tank B at no less than 200 gallons per minute. The standard is what the user needs, which may be less than what the pump can deliver. The operating context matters too. The same pump is treated differently if a standby pump exists beside it.

### Functional failures and failure modes

A functional failure is the inability to meet the standard. It may be total, with no flow at all, or partial, with flow below 200 gallons per minute. A failure mode is an event that causes it: impeller worn, bearing seized, coupling sheared, motor winding burned.

### Failure consequences

RCM sorts consequences into four categories, and the category determines how much effort a failure mode deserves.

| Category | Meaning |
| --- | --- |
| Hidden | The failure is not evident to the operators under normal conditions. It applies mainly to protective devices, and it exposes the plant to a multiple failure. |
| Safety and environmental | The failure could injure or kill someone, or breach an environmental requirement. |
| Operational | The failure affects output, quality, customer service or operating cost. |
| Non-operational | The failure costs only the repair. |

## Task selection

For each failure mode, the analysis looks for a task that is both technically feasible and worth doing. The options are considered in a fixed order.

| Option | What it is | Condition for choosing it |
| --- | --- | --- |
| On-condition task | Check for a warning sign and act when it appears | The failure gives a detectable warning with enough time to act |
| Scheduled restoration | Overhaul or recondition at a set age | Failure probability rises at an identifiable age and restoration renews the item |
| Scheduled discard | Replace at a set age | As above, where replacement is the practical means |
| Failure-finding task | Test a hidden function at intervals | The failure is hidden and no task above applies |
| Redesign | Change the equipment, the procedure or the training | Required where safety is at stake and no task reduces the risk enough |
| No scheduled maintenance | Run to failure | The consequence is operational or non-operational and a task costs more than the failure |

The on-condition task is the subject of our article on [condition based maintenance](/blog/condition-based-maintenance). Scheduled restoration and discard are what is ordinarily called [preventive maintenance](/blog/preventive-maintenance). Running to failure by decision is discussed in [reactive maintenance](/blog/reactive-maintenance).

A task is worth doing when it reduces the consequence to an acceptable level. For safety consequences, this means reducing the risk to a level the organization tolerates. For operational and non-operational consequences, it is a matter of cost: over a period, the task must cost less than the failures it avoids.

## A worked example

The asset is a cooling water pump with no standby. A shortened extract of the analysis follows.

**Function:** to supply cooling water to the process at no less than 200 gallons per minute.

**Functional failure:** supplies no water at all.

| Failure mode | Effect | Consequence | Selected task |
| --- | --- | --- | --- |
| Bearing seizes through normal wear | Pump stops, process shuts down, about 8 hours to replace the bearing | Operational | On-condition: monthly vibration reading |
| Coupling insert wears out | Pump stops, process shuts down, about 2 hours to replace | Operational | Scheduled discard of the insert at the annual shutdown |
| Motor winding fails | Pump stops, process shuts down, about 6 hours to fit the spare motor | Operational | No scheduled task. Keep a spare motor in stock |
| Low-flow trip switch fails to operate | No immediate effect. If flow is later lost, the process overheats | Hidden | Failure-finding: functional test of the switch |

Four failure modes produced four different answers. A program built by habit would probably have given the pump a single quarterly service.

### Setting a failure-finding interval

For a single protective device, RCM texts give a simplified formula for the interval between tests:

**Failure-finding interval = 2 x allowed unavailability x MTBF of the protective device**

Suppose the plant wants the trip switch to be available 99 percent of the time, so the allowed unavailability is 1 percent, and the switch has a mean time between failures of 10 years, or 120 months.

Interval = 2 x 0.01 x 120 = 2.4 months.

The plant would test the switch about every ten weeks, or every two months to fit its calendar. The result depends on the MTBF figure, which is often an estimate. The measure itself is explained in our article on [MTBF](/blog/mtbf).

## How an RCM analysis is carried out

1. **Select the asset.** Choose by criticality. Analysis of low-consequence equipment rarely repays the time.
2. **Form the group.** A facilitator trained in the method works with people who know the asset: an operator, a technician, a supervisor and an engineer where needed.
3. **Define the boundaries and the operating context.**
4. **Answer the seven questions** and record the answers on worksheets.
5. **Review the decisions** with the managers responsible for the asset.
6. **Implement.** The selected tasks are entered in the maintenance schedule, the redesigns are raised as projects and the spare parts decisions go to the storeroom.
7. **Keep the analysis alive.** When a failure occurs that the analysis did not foresee, it is added.

The sixth step is where many analyses lose their value. A binder of worksheets changes nothing until its tasks appear as work orders on the right dates.

## When RCM is worth the effort

A rigorous analysis of one complex system can occupy a group for days. That is justified where failures threaten safety or the environment, where downtime is very costly or where an industry requires it. For general plant equipment, a full analysis of everything is seldom practical.

Shorter variants exist, usually called streamlined RCM. Some begin from the existing preventive tasks and ask which failure mode each one addresses. They save time, and SAE JA1011 exists in part because such shortcuts may omit steps. A process that skips functions or consequences may still be useful, but it does not meet the standard's criteria for the name.

Even without a formal analysis, the questions improve an existing program. For any preventive task, ask which failure mode it prevents, whether that failure is related to age and what the failure would cost. Tasks with no clear answer are candidates for removal.

## Kadmoon CMMS

Kadmoon CMMS is Kadmoon's maintenance management software. It is not an RCM analysis tool. It is where the results of an analysis are carried out and where the evidence for the next review accumulates: assets identified by QR codes, preventive plans by calendar and by meter, work orders with checklists, labor and parts, failure codes on each repair, spare parts inventory, purchase orders and reports for MTTR, MTBF and PM compliance. Technicians use a mobile app, and work requests reach the team through a portal. The product is sold per seat, with a free plan and paid plans, and it is in early access. See [equipment maintenance software](/products/cmms-software/equipment-maintenance-software).

To discuss how your critical assets are maintained today, [book a 30-minute call](/contact).
