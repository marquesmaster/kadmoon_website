---
date: "2026-12-16"
title: "Root cause analysis in maintenance: methods, steps and an example"
description: "Root cause analysis for maintenance teams: when to run one, the 5 whys, fishbone diagram, fault tree and Pareto chart, a worked example and the usual mistakes."
category: "Internal Tools"
primaryKeyword: "root cause analysis"
tags: ["root cause analysis", "5 whys", "fishbone diagram", "rca in maintenance"]
takeaways:
  - "Root cause analysis looks past the failed part to the condition that allowed the failure, so that the corrective action prevents a repeat."
  - "Most equipment failures can be analyzed with simple tools: the 5 whys for a single chain of causes, a fishbone diagram for several possible causes and a Pareto chart to choose what to analyze."
  - "An analysis is finished only when its actions are assigned, completed and checked against the failure history. A report with no follow-up prevents nothing."
faqs:
  - q: "What is root cause analysis?"
    a: "Root cause analysis is a structured way of finding the underlying reason a problem occurred, as opposed to its immediate symptom. In maintenance it is used to find out why equipment failed, so that the same failure does not return."
  - q: "What are the 5 whys?"
    a: "The 5 whys is a method that starts from the problem and asks why it happened, then asks why again of each answer until a cause is reached that the organization can correct. Five is a guide, not a rule. Some chains end in three questions and others need seven."
  - q: "What are the steps of a root cause analysis?"
    a: "Define the problem, collect the evidence, identify the possible causes, verify which ones are real, decide on corrective actions, carry them out and check later that the failure has not returned."
  - q: "When should a maintenance team perform a root cause analysis?"
    a: "When a failure has serious consequences, such as a safety event or long downtime, and when a failure keeps repeating. Most teams set trigger criteria in advance, since analyzing every breakdown is not practical."
  - q: "What is the difference between root cause analysis and FMEA?"
    a: "Root cause analysis is reactive: it examines a failure that has already happened. FMEA is proactive: it lists the failures that could happen and ranks them before they do. The two feed each other, since each analysis adds knowledge to the FMEA."
  - q: "Can a failure have more than one root cause?"
    a: "Yes. Most significant failures have several contributing causes, often one physical, one related to how the work was done and one related to how the organization plans and checks work. A good analysis records all that the evidence supports."
---

Root cause analysis is the practice of finding out why a failure happened, at a level deep enough that fixing the cause stops the failure from happening again. A repair returns the machine to service. It does not explain why the bearing overheated or why the same seal has been changed four times this year. Maintenance teams that only repair see the same failures on a regular cycle. This article explains what root cause analysis is, when to run one, the most used methods, the steps, a worked example and the mistakes that make an analysis useless.

## What root cause analysis is

Root cause analysis, usually shortened to RCA, is a structured investigation that moves from the symptom of a problem to the conditions that produced it. The term covers a family of methods, not a single technique.

In equipment failures it helps to separate three levels of cause.

- **Physical cause.** What broke and by what mechanism. The bearing failed from lack of lubrication.
- **Human cause.** What someone did or did not do. The lubrication task was skipped.
- **Systemic cause.** What in the organization made that likely. The task was never included in the preventive plan for that machine, so nobody was assigned to it.

An analysis that stops at the physical cause leads to a new part. One that stops at the human cause leads to blame, and the next person in the same situation makes the same mistake. The systemic level is where a lasting fix is usually found, because it changes the conditions and not only the one occurrence.

## When to run one

A full analysis takes hours of skilled time. No department can afford one for every breakdown, and most breakdowns do not need it. The usual approach is to set triggers in advance. Typical triggers are:

- any failure that injured someone or could have
- any failure with an environmental release
- unplanned downtime above a set number of hours on a critical asset
- a repair cost above a set amount
- the same failure on the same asset more than a set number of times in a period

The last trigger depends on records. A failure is seen to repeat only if earlier [corrective maintenance](/blog/corrective-maintenance) work orders were closed with the asset and a failure code. A Pareto chart of those records, described below, is the best way to decide where analysis time should go.

## Common methods

### The 5 whys

The 5 whys starts from the problem and asks why it happened. The same question is then put to each answer, until the chain reaches something the organization can change. The method is associated with Toyota, where it became part of the production system.

It is quick and needs no training, which makes it the right tool for most equipment failures. Its weakness is that it follows one chain. If a failure has several independent causes, a single line of questions will find one and miss the rest. It also depends on the knowledge of the people answering: a guess accepted as an answer sends the whole chain in the wrong direction.

### Fishbone diagram

The fishbone diagram, also called the Ishikawa diagram after Kaoru Ishikawa, places the problem at the head and draws the possible causes as branches grouped by category. A common set of categories in a plant is machine, method, material, people, measurement and environment.

The diagram is suited to a group session at the start of an investigation, when the cause is not obvious. It makes the group consider categories it would otherwise skip. It produces a list of candidates, not an answer: each candidate must then be checked against the evidence.

### Fault tree analysis

A fault tree starts from the undesired event at the top and works downward through the events that could produce it, joined by AND and OR gates. An AND gate means all the events below must occur together. An OR gate means any one is enough.

The method takes more effort and some training. It is used for complex or safety-related failures, where combinations of conditions matter. A protective device that failed at the same time as the condition it protects against is a typical case.

### Pareto chart

A Pareto chart is a selection tool more than an analysis tool. It ranks failure categories by frequency, by downtime or by cost and shows the cumulative share. In most plants a small number of failure types account for a large share of the lost hours, and those are the ones to analyze.

| Method | Best used for | Effort |
| --- | --- | --- |
| 5 whys | A single failure with a fairly direct chain of causes | Low |
| Fishbone diagram | A problem with many possible causes, at the start of an investigation | Low to medium |
| Fault tree analysis | Complex or safety-related failures with combined causes | High |
| Pareto chart | Choosing which failures deserve analysis | Low, if the data exists |

## The steps

1. **Define the problem.** State what failed, where, when and with what consequence, in terms of fact. "Conveyor 3 gearbox output bearing seized on March 12, line down 9 hours" is a problem statement. "Gearbox problems" is not.
2. **Collect the evidence.** Keep the failed parts. Take photographs before the area is cleaned. Gather the work order history, the operating conditions at the time, the meter readings and the accounts of the operators and technicians. Evidence disappears fast once the machine is running again.
3. **Identify possible causes.** Use the method that fits the problem.
4. **Verify.** Test each candidate against the evidence. A cause that cannot be supported by a part, a record or an observation remains a hypothesis.
5. **Decide on actions.** Each verified cause gets an action, an owner and a date. Prefer actions that change the system, such as a new preventive task or a design change, over reminders to be more careful.
6. **Carry out the actions.** Track them as work, in the same way as any other job.
7. **Check the result.** After a set period, look at the failure history of the asset. If the failure has returned, the analysis did not reach the cause.

## A worked example

A gearbox on a packaging conveyor is taken out of service with a seized output bearing. It is the third bearing failure on that gearbox in twelve months, which meets the plant's trigger for repeated failures. The team uses the 5 whys.

1. **Why did the conveyor stop?** The gearbox output bearing seized.
2. **Why did the bearing seize?** It ran without enough lubricant. The removed bearing shows heat discoloration and the grease that remains is dry and hardened.
3. **Why was there not enough lubricant?** The bearing had not been greased since the previous replacement. The work order history shows no lubrication task completed on that gearbox.
4. **Why was no lubrication task completed?** The preventive plan for the conveyor has no lubrication task for the gearbox.
5. **Why is the task missing from the plan?** The gearbox was installed during a line modification two years ago. It was never registered as a component of the conveyor, and the preventive plan was not reviewed after the change.

The physical cause is lubricant starvation. The systemic cause is that equipment added in a modification did not enter the asset register or the preventive plan.

The actions follow from each level.

| Action | Level addressed | Owner |
| --- | --- | --- |
| Replace the bearing and inspect the shaft and housing | Physical | Maintenance technician |
| Register the gearbox as an asset and add a lubrication task with the grease type and quantity | Systemic, for this asset | Maintenance planner |
| Review the other equipment installed in the same modification for missing tasks | Systemic, for similar assets | Maintenance supervisor |
| Add a step to the modification procedure: new equipment is registered and its preventive tasks are defined before handover | Systemic, for the future | Engineering manager |

The check is simple. Six months later, the team looks at the gearbox history. If the lubrication tasks were completed and no bearing has failed, the analysis is closed.

The second action is an entry in the [preventive maintenance schedule](/blog/preventive-maintenance-schedule). Without it, the new bearing would have lasted about as long as the previous three.

## Common mistakes

- **Stopping at the part.** "Bearing failed, bearing replaced" is a repair record, not an analysis.
- **Stopping at the person.** "Technician error" and "operator error" are rarely root causes. The useful question is what made the error easy to make.
- **Analyzing without evidence.** When the failed part is in the scrap bin and nobody recorded the conditions, the group fills the gaps with opinion.
- **Leaving actions open.** An action with no owner and no date does not get done.
- **Not checking the result.** Without a follow-up, nobody learns whether the conclusion was right.

## The role of records

Root cause analysis runs on history. The questions in the example were answered from work orders: how many times the bearing had failed, what had been done each time and whether any lubrication task had ever been completed. A team without those records would have reached the second why and stopped.

Three practices make the history usable. Every corrective work order is tied to the asset. Every one is closed with a coded problem, cause and remedy, not only a line of free text. And the downtime of each failure is recorded, so that failures can be ranked by their consequence. The same records produce [MTBF](/blog/mtbf), which shows whether the corrective actions are extending the time between failures, and they feed the review of an equipment [FMEA](/blog/fmea).

## Kadmoon CMMS

Kadmoon CMMS is Kadmoon's maintenance management software. It includes assets with QR codes, work requests, and work orders with checklists, labor and parts. Work orders are closed with failure codes for problem, cause and remedy, and downtime is recorded per asset, which gives an analysis its starting data. The software also covers preventive maintenance plans by calendar and by meter, spare parts inventory, purchase orders, procedures with safety steps, a mobile app for technicians and reports for MTTR, MTBF and PM compliance. It is sold per seat, with a free plan and paid plans, and it is in early access. See the [CMMS software](/products/cmms-software) page and the [work order software](/products/cmms-software/work-order-software) page.

To discuss how your team records failures today and what an analysis would need from those records, [book a 30-minute call](/contact).
