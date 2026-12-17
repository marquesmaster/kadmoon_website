---
date: "2026-12-17"
title: "Construction scheduling software: critical path to daily log"
description: "How construction scheduling software links the master schedule, the look-ahead and the daily log, with a critical path example and when to build your own."
category: "Project Platforms"
primaryKeyword: "construction scheduling software"
tags: ["construction scheduling software", "critical path method", "look-ahead schedule", "construction daily log"]
takeaways:
  - "Construction scheduling software is most useful when the master schedule, the look-ahead and the daily log share the same activities, so progress and delays recorded on site move the forecast without retyping."
  - "The critical path and total float tell the team which delays move the finish date and which do not, and that answer changes with every update."
  - "A custom build fits when a contractor's field process, crews and reporting do not match a packaged product, and its first version should connect the look-ahead and the daily log to the master schedule."
faqs:
  - q: "What is construction scheduling software?"
    a: "It is software that plans the order and timing of work on a construction project. It holds activities, durations and dependencies, calculates the critical path and the completion date, and tracks progress and delays against a baseline."
  - q: "What is the critical path method?"
    a: "The critical path method links activities by their dependencies and durations and calculates, for each activity, the earliest and latest dates it can start and finish. The chain of activities with no spare time is the critical path, and a delay on it delays the project."
  - q: "What is the difference between total float and free float?"
    a: "Total float is how many days an activity can slip without delaying the project finish. Free float is how many days it can slip without delaying the start of any following activity. Free float is never larger than total float."
  - q: "How often should a construction schedule be updated?"
    a: "Many contracts require a formal update every month. In practice the look-ahead is updated every week and progress is recorded every day in the daily log, so the master schedule update becomes a review of data already collected rather than a survey."
  - q: "What is percent plan complete?"
    a: "Percent plan complete is the share of tasks planned for a week that were finished as planned. If 22 tasks were committed and 18 were completed, the figure is about 82 percent. Tracking the reasons for the missed tasks shows which constraints keep recurring."
  - q: "Should the daily log be part of the scheduling software?"
    a: "It helps. When crews, hours and delays in the daily log are tied to schedule activities, progress updates and delay analysis use the same record, and the cause of each lost day is documented when it happens."
---

Construction scheduling software plans the sequence and timing of the work on a project, calculates when it will finish and shows what happens to that date when something slips. On most jobs the schedule lives in three places: a master schedule held by a scheduler, a look-ahead rebuilt by the superintendent every week, and a daily log written on site. This article explains how those pieces fit together, works through a small critical path example, walks through the screens of a custom build, and covers the data model, packaged products versus custom, a first version and common mistakes.

For a comparison of the kinds of scheduling tools and how to choose among them, see our earlier article on [scheduling software for construction](/blog/scheduling-software-for-construction). This one goes further into what a connected system contains.

## What construction scheduling software is and who uses it

General contractors, construction managers and larger specialty contractors schedule their work at several levels at once. The users are different at each level:

- **The scheduler or project controls lead** builds the master schedule, sets baselines, runs updates and prepares time impact analysis when the scope or the site changes.
- **The project manager** reports the forecast to the owner, negotiates time for change orders and decides on recovery options.
- **The superintendent** turns the master schedule into a look-ahead, runs the weekly coordination meeting with the trades and writes the daily log.
- **Subcontractor foremen** commit to the tasks in the look-ahead and report what they finished.
- **The owner and the design team** read the milestones and receive the formal updates.

The schedule is only as good as its last update. Software that makes the update easy for the people on site is worth more than software with a longer feature list.

## The core modules

### The master schedule and the critical path

The master schedule is a network of activities, each with a duration and links to the activities before and after it. The most common link is finish to start: the slab cannot start until the underslab plumbing is done. Start to start and finish to finish links, with lags, describe overlapping work such as framing following steel one floor behind.

The critical path method (CPM) calculates the schedule in two passes. A small example with four activities:

| Activity | Duration | Predecessor |
| --- | --- | --- |
| A. Foundations | 10 days | None |
| B. Steel erection | 14 days | A |
| C. Masonry cores | 10 days | A |
| D. Elevated deck | 10 days | B and C |

**Forward pass.** A runs from day 0 to day 10. B runs from 10 to 24. C runs from 10 to 20. D can start only when both B and C are done, so it starts on day 24 and finishes on day 34. The project takes 34 days.

**Backward pass.** D must finish by day 34, so it must start by day 24. B must finish by day 24 and therefore start by day 10. C must also finish by day 24, so it can start as late as day 14. Its total float is 14 − 10 = 4 days.

The critical path is A, B, D: the activities with zero float. If steel erection slips 3 days, the project finishes on day 37. If masonry slips 3 days, nothing moves, because it has 4 days of float. If masonry slips 5 days, the project finishes one day late, and masonry becomes critical. This is why float has to be recalculated on every update: the critical path is not fixed.

A baseline is a saved copy of the approved schedule. Comparing the current forecast with the baseline shows variance by activity and milestone, which is the basis of most schedule reporting to owners.

### The look-ahead

The look-ahead covers the next three to six weeks at the level of daily tasks by crew and area. Each task belongs to a master schedule activity, which keeps the two in step. Its most useful feature is the constraint list: everything that must be true before a task can start, such as an approved submittal, an answered RFI, material on site or an inspection booked. A task with an open constraint is flagged before the week it is due, not on the morning it fails.

Teams that use a pull planning method track percent plan complete each week, the share of committed tasks finished as planned, with the reason for each miss. The reasons, collected over weeks, show whether the problem is material, design information, labor or the plan itself.

### Crews and subcontractors

Each task in the look-ahead has a responsible company and a planned headcount. Summing headcount by day shows peaks where too many trades are on one floor, and gaps where a subcontractor's crew is likely to be pulled to another job. Subcontractors care about the dates that affect them, so a filtered view or a short report by company is often more useful to them than access to the full schedule.

### Daily logs and delays

The daily log records weather, crews on site with headcount and hours, work performed, deliveries, inspections, visitors, safety events and anything that stopped work. When crews and work entries point to schedule activities, the log becomes the source of progress for the next update.

Delays deserve their own register. Each delay event needs a date, the activities affected, a cause (weather, supplier, design, owner change, subcontractor labor), the days lost and a status. Whether a delay is excusable or compensable depends on the contract, so the register records the facts and the project team and counsel decide how they are used. A delay recorded on the day it happened, with photos and the affected activity, is far easier to support later than one reconstructed months afterward. Delays caused by scope changes often lead to a change order, explained in [what is a change order in construction](/blog/what-is-a-change-order-in-construction).

## What a custom build looks like

The three screens below come from an example system for a fictional general contractor, Tamarack Construction Group, on a project called Harlan Street Mixed-Use, Building B. The example uses sample data: the company, the subcontractors and the figures are invented.

The first screen is the master schedule as a Gantt chart for the structure and enclosure phase, with a data date of Friday, October 9. Each row is an activity with its ID, name and responsible company: footings and foundation walls, slab on grade, structural steel erection by Kestrel Steel Erectors, masonry stair cores, roof framing, roofing membrane and others. Critical activities are drawn in red and activities with float in blue, with a dashed line showing the float (6 days on the masonry stair cores, 4 on exterior framing). Vertical lines show the finish to start links. The KPIs show 38 percent complete against a plan of 41 percent, seven activities on the critical path, and the building dry-in milestone forecast for November 8, three days after the November 5 baseline and four days before the November 12 contract date. The right panel opens steel erection, with zero float and a variance of three days, and lists the two delay events behind it: a late steel delivery under review and a two-day crane shutdown for high wind, logged as excusable. An update feed offers a recovery option: a Saturday deck crew on October 17 would recover one day. The scheduler and project manager use this view to decide whether to spend money on recovery.

[[screen:construction-scheduling-software]]

The second screen is the three-week look-ahead from October 12 to October 30, issued on October 9 for the Monday coordination meeting. Each row is a crew or subcontractor (the concrete crew, steel erector, masonry, plumbing, electrical, framing, roofing and a row for inspections) with tasks laid out on the days they are planned. Tasks on the critical path are red, and tasks with an open constraint have a dashed red border and a flag. The KPIs show 24 tasks in the window drawn from 11 master schedule activities, three open constraints with one late, a peak of 41 workers in the week of October 26, and plan reliability of 82 percent, meaning 18 of 22 tasks finished as planned last week. The constraint list on the right names the late item: switchgear shop drawings for Dunmore Electric not yet approved, which blocks the panels and feeders task planned for October 22. A short chart shows why four tasks slipped last week, with material not on site as the most common reason. The superintendent prints this view for the trade meeting and works the constraint list during the week.

[[screen:construction-scheduling-software-look-ahead]]

The third screen is the daily log for Friday, October 9, written by superintendent Ray Delgado and still waiting for his signature. The crews table lists each company with trade, workers, hours, work performed and the schedule activity it belongs to. Eight crews and 41 workers logged 298 hours, 30 fewer than a full day, because the steel crew and the crane stopped at 12:30 PM when wind gusts reached 32 mph. The delay log below records that event as DL-014, half a day, cause weather, next to the earlier supplier and wind delays. A panel lists deliveries and inspections: 14 tons of rebar received, two of three metal deck trucks, a passed grout inspection and a rebar inspection booked for October 14. The right panel totals delay days by cause for the year, with weather at 6.5 days and supplier and material at 5. The superintendent fills this in at the end of the day, and the scheduler reads it before the next update.

[[screen:construction-scheduling-software-daily-log]]

A system like this is described on our [construction scheduling software](/services/construction-scheduling-software) service page, and the wider category of project and delivery systems is covered under [project platforms](/services/project-platforms).

## Data model and integrations

The records that hold the system together:

| Record | Holds | Linked to |
| --- | --- | --- |
| Activity | Duration, dates, percent complete, float, calendar | Predecessors, successors, baseline, company |
| Relationship | Type (finish to start and others) and lag | Two activities |
| Baseline | Saved dates for each activity | Schedule version |
| Look-ahead task | Day, crew, area, planned headcount, status | Activity, constraints |
| Constraint | Type, need-by date, owner, status | Look-ahead task, RFI or submittal |
| Daily log | Date, weather, crews, hours, deliveries, notes | Activities, delay events, photos |
| Delay event | Dates, days lost, cause, status | Activities, daily logs, change orders |

The link between the look-ahead task and the activity, and between the daily log entry and the activity, is the core of the design. Without it the three views drift apart within a few weeks.

Typical integrations are project management and document control (RFIs, submittals, change orders), estimating for durations and quantities, time tracking and payroll for hours by activity (see [construction time tracking](/blog/construction-time-tracking)), weather data, and import and export of schedules from established scheduling tools so the official submission can stay in the format the contract requires.

## Off-the-shelf versus custom

Oracle Primavera P6 and Microsoft Project are long-established CPM tools, and many contracts name one of them for schedule submissions. Construction management platforms often include daily logs and simpler schedules, and there are tools built specifically for look-ahead and pull planning. For many contractors, a combination of these products works well, and our article on [project management software for construction](/blog/project-management-software-for-construction) covers that broader category.

The difficulty is usually between the tools. The master schedule sits in one product, the look-ahead in a spreadsheet and the daily log in another system, and someone retypes progress from one to the next. A custom system fits when a contractor wants those pieces on one set of activities, when its field process does not match a packaged product's forms, when it self-performs work and needs crew planning across jobs, or when its reporting to owners has to follow a specific format. A custom system can still import from and export to the scheduling tool the contract requires, so the formal submission does not change.

## How to scope a first version

1. **The activity list and the link to the master schedule.** Decide whether the master schedule is built in the new system or imported from an existing tool.
2. **The look-ahead with constraints.** It is the screen the superintendent will use every week, so it has to be faster than the spreadsheet it replaces.
3. **The daily log with crews, hours and delays tied to activities.** This is where progress data comes from.
4. **Progress update from the log and look-ahead into the schedule**, with float and forecast recalculated.
5. **Mobile screens for the field.** A log that can only be written at a desk is written late.

Delay analysis reports, owner reporting, crew planning across jobs and integration with payroll can follow. A good test during scoping is to rebuild two weeks of a real project in the new structure and compare the result with what the team remembers.

## Common mistakes

- **A schedule built for the contract and never used.** A master schedule updated only for the monthly submission does not guide the work.
- **Look-ahead tasks not linked to activities.** The look-ahead and the master schedule drift, and nobody knows which is right.
- **Too much detail in the master schedule.** Thousands of activities make updates slow. Daily detail belongs in the look-ahead.
- **Constraints tracked in the meeting minutes.** A constraint without an owner and a need-by date is usually discovered when the crew arrives.
- **Delay causes recorded weeks later.** Memory fades and photos are lost. Record the cause, the activity and the time on the day.
- **Leaning on float without saying whose it is.** How float is shared between owner and contractor depends on the contract, and the team should know the answer before using it.

If your schedule, look-ahead and daily logs live in separate places and the forecast is always a week behind the site, [book a 30-minute call](/contact) to talk through a scheduling system built around how your projects run.
