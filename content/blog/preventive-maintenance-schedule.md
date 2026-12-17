---
date: "2026-12-16"
title: "Preventive maintenance schedule: how to build one that holds"
description: "How to build a preventive maintenance schedule: fixed vs floating intervals, calendar vs meter triggers, tolerance windows, workload leveling and PM compliance."
category: "Internal Tools"
primaryKeyword: "preventive maintenance schedule"
tags: ["preventive maintenance schedule", "pm schedule", "preventive maintenance scheduling", "maintenance schedule template"]
takeaways:
  - "A fixed schedule keeps tasks on set dates regardless of when the last one was done, and a floating schedule counts the interval from the last completion."
  - "Calendar triggers are simple to run and meter triggers match the work to actual use, provided someone records the meter readings."
  - "PM compliance is the share of scheduled tasks completed inside their tolerance window, and a schedule that exceeds the team's capacity will show low compliance however well it is designed."
faqs:
  - q: "What is a preventive maintenance schedule?"
    a: "It is the plan that states which preventive task is performed on which asset and when. Each entry has a trigger, either a calendar interval or a meter interval, a tolerance window and an estimated duration, and it produces a work order each time the task falls due."
  - q: "What is the difference between a fixed and a floating PM schedule?"
    a: "In a fixed schedule the next due date is calculated from the previous due date, so tasks stay on the same dates even when one is completed late. In a floating schedule the next due date is calculated from the date the task was actually completed, so the full interval always separates two services."
  - q: "How is PM compliance calculated?"
    a: "Divide the number of preventive tasks completed within their tolerance window by the number of preventive tasks scheduled in the period, and multiply by 100. If 120 tasks were scheduled in a month and 102 were completed on time, compliance is 85 percent."
  - q: "What is the 10 percent rule in preventive maintenance?"
    a: "It is a common convention that treats a preventive task as on time if it is completed within 10 percent of its interval from the due date. A task with a 30-day interval has a tolerance of 3 days. The rule is a convention, and each organization may set its own tolerance."
  - q: "Should preventive maintenance be scheduled by calendar or by meter?"
    a: "Use the calendar for tasks related to age, season or regulation, and for equipment that runs at a steady rate. Use a meter such as operating hours, cycles or miles for equipment whose use varies. Some tasks use both, with the work due at whichever limit is reached first."
---

A preventive maintenance schedule states which task is performed on which piece of equipment and when. Writing the first preventive maintenance schedule is easy: list the assets, list the tasks and put dates on them. Keeping it running through busy weeks, late jobs and changing production is the harder part, and it depends on a few design decisions made at the start. This article explains fixed and floating schedules, calendar and meter triggers, tolerance windows, the leveling of workload across the year and the formula for PM compliance.

## What a schedule contains

Each line of the schedule is a recurring task with the following information:

- The asset and its location.
- The task and its checklist.
- The trigger and the interval.
- The scheduling rule: fixed or floating.
- The tolerance window.
- The estimated duration and the skill required.
- Whether the equipment must be shut down.
- The parts needed.

The content of the task is covered in our article on the [preventive maintenance checklist](/blog/preventive-maintenance-checklist). This article deals with timing.

## Fixed and floating schedules

The two rules differ in how the next due date is calculated.

**Fixed.** The next due date is counted from the previous due date. A monthly task due on the first of each month stays on the first, whether the last one was done early, on time or late.

**Floating.** The next due date is counted from the date the task was actually completed. The full interval always separates two services.

An example shows the difference. A task with a 30-day interval was due on March 1 and was completed ten days late, on March 11.

| Rule | Next due date | Days between the two services |
| --- | --- | --- |
| Fixed, monthly on the first | April 1 | 21 |
| Floating, 30 days from completion | April 10 | 30 |

Under the fixed rule, the equipment is serviced again after only 21 days, which may be wasted work for a lubrication or filter task. Under the floating rule the interval is respected, and the date has drifted by ten days.

Each rule has its place.

- Fixed schedules suit inspections tied to dates by regulation or contract, tasks grouped into a planned shutdown and anything that must coincide with a season.
- Floating schedules suit tasks driven by wear, such as lubrication, filter changes and adjustments, where doing the work again too soon has no benefit.

Floating schedules have one risk. If a task is repeatedly completed late, the dates drift and the number of services per year falls without anyone having decided it. A report of completion dates against due dates exposes this.

## Calendar and meter triggers

The trigger is what makes a task fall due.

| | Calendar based | Meter based |
| --- | --- | --- |
| Interval expressed in | Days, weeks, months | Operating hours, cycles, miles, units produced |
| Suits | Steady use, age-related tasks, regulatory inspections | Variable use, wear-related tasks |
| Data needed | A date | Regular meter readings |
| Main risk | Too much maintenance on idle equipment, too little on heavily used equipment | Readings not entered, so the task never falls due |
| Planning | Dates known far in advance | Dates must be forecast from average use |

A meter example: an oil change is due every 250 operating hours. The last change was made at a reading of 1,240 hours, so the next is due at 1,490 hours. If the machine runs about 50 hours a week, the task will fall due in about five weeks. If production doubles, it falls due in half that time, which a calendar interval would not have noticed.

Meter-based scheduling depends on readings. They can be entered by operators during rounds, recorded by technicians on each work order or imported from a control system. The schedule should show the date of the last reading for each meter, because a meter that nobody has updated looks exactly like a machine that has not run.

Some tasks carry both triggers, with the work due at whichever comes first: every 250 hours or every six months. This protects equipment that runs rarely, where oil and seals age even without use.

## Tolerance windows

A task due on a given day is seldom done on that day. The tolerance window defines how early or how late the work may be completed and still count as on time.

A common convention sets the tolerance at 10 percent of the interval.

| Interval | Tolerance at 10 percent | Window |
| --- | --- | --- |
| 7 days | Less than one day | In practice, the due day |
| 30 days | 3 days | 3 days before to 3 days after the due date |
| 90 days | 9 days | 9 days before to 9 days after |
| 365 days | 36.5 days | About 5 weeks before to 5 weeks after |
| 250 operating hours | 25 hours | Between 1,465 and 1,515 hours for a task due at 1,490 |

The convention is a starting point. An organization may set a tighter window for critical or regulated tasks and a wider one for minor work. Regulatory inspections may have no allowance for lateness at all, which should be confirmed with the compliance staff.

The window has two uses. It gives the planner room to move tasks, and it gives PM compliance a precise meaning. A task completed outside the window is late, even if it was eventually done.

## Leveling the workload

A schedule built asset by asset tends to pile up. If every monthly task is set to the first of the month and every annual task to January, the team faces peaks it cannot meet and quiet weeks in between.

Consider 40 monthly tasks of 1.5 hours each. That is 60 hours of work per month. If all 40 fall due in the first week, the team needs 60 hours of preventive capacity in that week and none in the other three. If they are spread evenly, the load is 15 hours a week.

The steps for leveling are these:

1. Calculate the preventive hours falling due in each week of the coming year.
2. Compare each week with the hours the team can realistically give to preventive work, after allowing for breakdowns, vacations and projects.
3. Move the start dates of tasks from the peaks to the quiet weeks, staying within the tolerance windows where the schedule is already running.
4. Group tasks that need the same shutdown, so that one stoppage covers several of them.
5. Group tasks by area, so that a technician completes a route in one visit.
6. Place seasonal work before the season: cooling equipment in spring, heating equipment in the fall.

The second step is the one most often skipped. If the schedule requires 80 hours a week of preventive work and the team has 50 available, no arrangement of dates will make it hold. The choices are to add capacity, to lengthen intervals where the failure history supports it, or to remove tasks from low-criticality equipment.

## PM compliance

PM compliance measures whether the schedule is being followed.

**PM compliance = tasks completed within their tolerance window / tasks scheduled in the period x 100**

A worked example: in one month, 120 preventive tasks were scheduled. Of these, 102 were completed inside their windows, 10 were completed late and 8 were not done.

PM compliance = 102 / 120 x 100 = 85 percent.

The 10 late tasks do not count as compliant. Counting them would give 112 divided by 120, or 93 percent, a figure that describes completion and hides the lateness. Both numbers can be reported, under different names.

Compliance should be read with two companions. The first is the overdue list, sorted by asset criticality, since one missed inspection on critical equipment matters more than several on minor assets. The second is the reason for each miss: no labor, no parts, no access to the equipment. Low compliance caused by lack of access is a conversation with production, and low compliance caused by lack of labor is a question of capacity. The measure sits alongside the others described in [maintenance KPIs](/blog/maintenance-kpis).

## Keeping the schedule alive

- Review the schedule weekly with production, so that shutdown tasks have agreed windows.
- Confirm parts before a task is released to a technician.
- Treat the completion notes as feedback. Inspections that never find anything may be too frequent.
- Adjust intervals with evidence from the failure history, and record who approved the change.
- Reconsider the method for critical equipment where condition data is available, as discussed in [predictive vs preventive maintenance](/blog/predictive-vs-preventive-maintenance).

A spreadsheet and a calendar can run a schedule for a small number of assets with calendar triggers. Meter triggers, floating intervals, tolerance windows and compliance reports are where dedicated software earns its place, as explained in our article on [preventive maintenance software](/blog/preventive-maintenance-software).

## Kadmoon CMMS

Kadmoon CMMS is Kadmoon's maintenance management software. Its preventive maintenance plans run by calendar and by meter and generate work orders with priorities, checklists, labor, parts and costs. The product also covers locations and an asset hierarchy with QR codes, work requests from a public portal, spare parts inventory with storerooms and reorder points, purchase orders, failure codes, reports for MTTR, MTBF and PM compliance, and a mobile app for technicians. It is sold per user, with a free plan and paid plans, and requesters do not need a paid seat. See [preventive maintenance scheduling software](/products/cmms-software/preventive-maintenance-scheduling-software) and the [pricing](/products/cmms-software/pricing) page.

To go through your current schedule and where it slips, [book a 30-minute call](/contact).
