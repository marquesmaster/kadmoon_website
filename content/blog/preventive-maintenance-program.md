---
date: "2026-12-16"
title: "Preventive maintenance program: how to set one up in ten steps"
description: "How to set up a preventive maintenance program step by step: asset list, criticality, tasks, frequencies, a preventive maintenance plan, a pilot and measures."
category: "Internal Tools"
primaryKeyword: "preventive maintenance program"
tags: ["preventive maintenance program", "preventive maintenance plan", "PM program", "maintenance planning"]
takeaways:
  - "A preventive maintenance program is the whole system: the assets covered, the tasks, the frequencies, the people, the parts and the measures. A preventive maintenance plan is the list of tasks and intervals for one asset or one group of assets."
  - "Start with the critical assets and a pilot. A program that tries to cover every asset on the first day produces more scheduled work than the team can do, and people stop trusting the schedule."
  - "The program is maintained through review: tasks that never find anything are spaced out or removed, and failures that occur between tasks lead to a change in the plan."
faqs:
  - q: "What is a preventive maintenance program?"
    a: "It is the organized set of scheduled inspections and services that a company performs on its equipment to reduce failures. It includes the list of assets covered, the tasks for each one, their frequencies, the people and parts needed, the way work is scheduled and recorded, and the measures used to judge the result."
  - q: "What is the difference between a preventive maintenance program and a preventive maintenance plan?"
    a: "The program is the overall system and its rules. A plan is a specific set of tasks and intervals for an asset or a class of assets, for example the plan for rooftop HVAC units. A program contains many plans."
  - q: "How long does it take to set up a preventive maintenance program?"
    a: "It depends on the number of assets and on how much information already exists. A common approach is to run a pilot on a small group of critical assets for a few months, then extend the program in stages. The work is never fully finished, because the plans are adjusted as results come in."
  - q: "Which assets should be included first?"
    a: "The ones whose failure has the highest consequence for safety, production, compliance or cost. A simple criticality ranking identifies them. Low-consequence assets that are cheap and quick to replace can be left to run until they fail."
  - q: "How do you decide the frequency of a preventive task?"
    a: "Start with the manufacturer's recommendation and any legal or insurance requirement. Adjust for how hard the asset is used and for its operating conditions. Then refine with your own history: if a task never finds anything, extend the interval, and if failures occur between tasks, shorten it or change the task."
  - q: "What percentage of maintenance work should be preventive?"
    a: "There is no single correct figure, and it varies with the type of operation. The useful direction is that planned work should be the larger share of labor hours and emergency work the smaller. Track the trend of your own ratio instead of chasing a number from another company."
---

A preventive maintenance program is the organized way a company schedules and performs inspections and services on its equipment before failures occur. It is more than a calendar of tasks. A program defines which assets are covered, what is done to each one, how often, by whom, with which parts, and how the result is measured and improved. This article describes how to set one up in ten steps, starting from nothing more than a list of equipment. The background on the strategy itself is in our article on [preventive maintenance](/blog/preventive-maintenance).

## Program, plan and schedule

Three terms are used loosely and it helps to separate them.

| Term | What it is | Example |
| --- | --- | --- |
| Preventive maintenance program | The whole system and its rules | "All critical production assets and building systems at Plant 1" |
| Preventive maintenance plan | The tasks and intervals for one asset or one class of assets | "Rotary screw compressor: weekly check, quarterly service, annual service" |
| Preventive maintenance schedule | The plans placed on a calendar and assigned to people | "AC-02 quarterly service, April 8, assigned to the mechanical technician" |

The steps below build all three in that order.

## Step 1: define the goal and the scope

A program that begins with "do more preventive work" has no way to know whether it is succeeding. Write down what the program is expected to change. Typical goals are fewer breakdowns on named equipment, passing a required inspection, or reducing overtime spent on emergency repairs.

Then set the scope for the first phase: one site, one production line or one building. Name the person who owns the program. Confirm with operations that equipment will be released for scheduled work, because a program fails quickly when production never gives up the machine.

## Step 2: build the asset list

The program can only cover what has been listed. For each asset record:

- an identifier and a name
- the location
- the manufacturer, model and serial number
- the date it entered service
- the meter it has, if any: run hours, cycles, miles

Walk the site to build the list. Purchasing records and drawings are usually out of date. Arrange the assets in a simple hierarchy of site, area and equipment, and label each asset with its identifier.

## Step 3: rank assets by criticality

Not every asset earns preventive work. A ranking decides where the effort goes. Score each asset on a few questions, for example from 1 to 5.

| Question | Low score | High score |
| --- | --- | --- |
| Safety or environmental consequence of failure | None | Serious |
| Effect on production or service | No effect, backup exists | Stops the operation |
| Cost and time to repair | Cheap and quick | Expensive, long lead time |
| Regulatory or contractual requirement | None | Mandatory inspections |

Add the scores and sort the list. The top group receives full preventive plans in the first phase. The middle group receives basic inspection and lubrication. The bottom group, such as a small exhaust fan with a spare on the shelf, can run to failure by decision. That is a legitimate choice, as long as it is made on purpose and written down.

## Step 4: choose the tasks for each asset

For each asset in the top group, list the tasks. The sources are:

- the manufacturer's manual
- legal, insurance and warranty requirements
- the failure history of the asset, where records exist
- the experience of the technicians and operators
- a structured analysis of how the asset fails, such as [FMEA](/blog/fmea), for the most critical equipment

Each task should address a known way the asset fails. "Inspect motor" is too vague to prevent anything. "Measure motor bearing temperature and record it, limit 180 °F" addresses a failure mode and produces a number that can be compared over time. The limit in that example is illustrative. Use the value from the manufacturer.

Group identical assets. Ten rooftop units of the same model share one plan.

## Step 5: set the frequency and the trigger

Each task needs an interval and a trigger.

- **Calendar trigger.** Every week, month or year. It suits assets that run steadily and tasks driven by time, such as inspections required by a regulation.
- **Meter trigger.** Every 500 run hours or 10,000 cycles. It suits assets whose use varies.
- **Condition trigger.** When a reading crosses a limit. This is the basis of condition-based maintenance.

Begin with the manufacturer's interval and adjust it for the operating conditions. Treat the first intervals as a starting estimate that the history will correct.

## Step 6: write the plan

A preventive maintenance plan for one asset can be written as a short table. The example is illustrative.

| Task | Frequency | Trigger | Est. time | Skill | Parts | Machine state |
| --- | --- | --- | --- | --- | --- | --- |
| Check oil level, drain condensate, listen for noise | Weekly | Calendar | 15 min | Operator | None | Running |
| Clean cooler, inspect belts, check for leaks | Quarterly | Calendar | 1.5 h | Mechanic | None | Stopped, locked out |
| Change oil, oil filter and air filter | 2,000 run hours | Meter | 2 h | Mechanic | Oil, 2 filters | Stopped, locked out |
| Test safety shutdowns, inspect electrical connections | Annual | Calendar | 2 h | Electrician | None | Stopped, locked out |

Each row then becomes a checklist of steps with acceptance limits. Our article on the [preventive maintenance checklist](/blog/preventive-maintenance-checklist) covers how to write those steps. Tasks performed with the machine stopped need the correct isolation procedure, which should be confirmed with the safety staff of the facility.

## Step 7: add up the labor and the parts

Before anything is scheduled, total the estimated hours per week for all plans and compare the total with the hours the team can actually give to preventive work. Emergencies, corrective jobs, meetings and leave take their share first.

If the plans need 60 hours a week and the team has 35, the program will fall behind in the first month. The options are to reduce the scope, extend some intervals, move simple checks to operators or use a contractor for part of the work. Deciding this on paper is far better than discovering it through overdue tasks.

List the parts each task consumes and make sure the storeroom holds them or can receive them before the due date.

## Step 8: load the schedule

Place the tasks on the calendar. Spread the monthly and quarterly tasks across the weeks so that the workload is level. Align tasks that need the machine stopped with planned production stops. Assign each task to a person.

The details, including fixed and floating intervals and tolerance windows, are in our article on the [preventive maintenance schedule](/blog/preventive-maintenance-schedule).

## Step 9: run a pilot

Start with the critical assets of one area for two or three months. During the pilot, collect what the technicians report:

- steps that are unclear or cannot be done as written
- time estimates that are wrong
- parts or tools that were missing
- tasks that need the machine stopped at a time when it cannot be stopped

Correct the plans, then extend the program to the next group of assets. Expanding in stages keeps the scheduled workload within what the team can complete, which protects the credibility of the schedule.

## Step 10: measure and review

A small set of measures is enough.

| Measure | What it shows |
| --- | --- |
| PM compliance | Share of scheduled preventive tasks completed on time |
| Planned work share | Preventive and scheduled hours as a share of all maintenance hours |
| Breakdowns on covered assets | Whether the program is reaching its goal |
| Findings per task | Whether a task is detecting anything |
| Overdue preventive tasks | Whether the workload matches the capacity |

Definitions and formulas are in our article on [maintenance KPIs](/blog/maintenance-kpis).

Review the plans at a fixed interval, for example every quarter for critical assets. Two questions guide the review. Did a failure occur on a covered asset, and if so, was there a task that should have caught it? And has a task been completed many times with no finding, which suggests a longer interval? Every corrective job on a covered asset is also a prompt to ask whether the plan needs to change.

## Common reasons a program stalls

- **Too much scope at the start.** The schedule fills with overdue tasks.
- **Copying the manual without judgment.** Manufacturer intervals assume average conditions, and yours may differ.
- **Vague tasks.** "Check" and "inspect" with no limit produce a signature and no information.
- **No release from production.** Tasks that need a stop are postponed until the breakdown does the stopping.
- **No review.** The plans written in the first month are still running unchanged three years later.

## Kadmoon CMMS

Kadmoon CMMS is Kadmoon's maintenance management software. Preventive plans run by calendar and by meter and generate work orders with checklists, labor and parts for locations and assets identified by QR codes. Reports cover PM compliance, MTTR and MTBF. The product also includes a public request portal by link or QR code with no login, spare parts inventory with storerooms and minimum stock, purchase orders, failure codes and a mobile app for technicians that works offline. It is sold per seat, with a free plan and paid plans, and requesters are free. The product is in early access. See the [preventive maintenance scheduling software](/products/cmms-software/preventive-maintenance-scheduling-software) page.

To go through your equipment list and the preventive work you do today, [book a 30-minute call](/contact).
