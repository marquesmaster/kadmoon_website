---
title: "Preventive maintenance software: building a PM program that holds"
description: "How preventive maintenance software supports a PM program: calendar, meter and condition triggers, task lists, scheduling, compliance tracking and selection."
category: "Internal Tools"
primaryKeyword: "preventive maintenance software"
tags: ["preventive maintenance software", "preventive maintenance scheduling software", "preventive maintenance program software", "industrial preventive maintenance software"]
takeaways:
  - "A preventive maintenance program is defined by its triggers, its task lists and its scheduling rules, and software can only automate a program that has been written down."
  - "Calendar triggers are the simplest to run, meter triggers match maintenance to actual use, and condition triggers require reliable readings from the equipment."
  - "PM compliance, the backlog of overdue tasks and the ratio of planned to unplanned work show whether the program is working, and the software should report all three."
faqs:
  - q: "What is preventive maintenance software?"
    a: "It is software that stores the scheduled maintenance tasks for each piece of equipment, generates work orders when a task comes due by date, usage or condition, assigns them to technicians and records what was done, so that maintenance happens before a failure."
  - q: "What is the difference between preventive and predictive maintenance?"
    a: "Preventive maintenance is performed on a schedule, by time or by usage, whether or not the equipment shows signs of wear. Predictive maintenance uses measured condition data, such as vibration or temperature, to estimate when service is needed. Many programs use both."
  - q: "How should PM intervals be set?"
    a: "Start from the manufacturer's recommendations and any regulatory or insurance requirements, then adjust using the equipment's own failure history and operating conditions. Interval decisions belong to the maintenance and engineering staff responsible for the equipment."
  - q: "Can a spreadsheet handle preventive maintenance scheduling?"
    a: "For a small number of assets with calendar-based tasks, a spreadsheet and a calendar can work. They stop working when tasks depend on meter readings, when several technicians share the workload, or when the company must prove to an auditor that each task was done on time."
  - q: "What is CMMS and SAP?"
    a: "CMMS stands for computerized maintenance management system, the category of software that holds equipment records, preventive maintenance schedules, work orders and spare parts. SAP is an ERP vendor whose system includes a plant maintenance module covering similar functions. Companies that run SAP either use that module or connect a separate CMMS to it."
  - q: "How much does preventive maintenance cost?"
    a: "The cost of a preventive maintenance program is made up of technician labor, spare parts and consumables, planned downtime for the work, and the software and training to manage it. The amount depends on the number and criticality of the assets and the task intervals. It is normally compared with the cost of unplanned failures and lost production."
---

Preventive maintenance software generates and tracks the scheduled work that keeps equipment from failing: inspections, lubrication, filter changes, calibrations and part replacements. Companies turn to preventive maintenance software when the maintenance team spends most of its week reacting to breakdowns and the scheduled tasks are the first thing dropped. This article explains how a PM program is structured, the types of triggers, how scheduling works in practice, the measures that show whether the program is effective, and how to decide between a packaged product and a system built for the operation.

## The program comes before the software

A preventive maintenance program is a set of decisions. Software records and executes those decisions. It does not make them. Before choosing any tool, the maintenance lead should be able to answer the following for each important asset:

- Which tasks are performed, and on which component.
- What triggers each task.
- How long the task takes and which skill it requires.
- Which parts, tools and safety procedures are needed.
- Whether the equipment must be shut down, and who must agree to the shutdown.

Companies that install preventive maintenance program software without this definition tend to load a generic list of tasks, generate more work orders than the team can perform, and abandon the schedule within months.

A sensible way to begin is by ranking assets according to the consequence of failure. Equipment whose failure stops production, creates a safety hazard or breaches a regulatory requirement gets a full PM plan first. Equipment that is inexpensive to replace and has no effect on operations when it fails may reasonably be run until it fails.

## Three kinds of triggers

| Trigger | Example | Requirement | Risk |
| --- | --- | --- | --- |
| Calendar | Inspect fire extinguishers monthly | A date | Maintenance done too early or too late relative to actual use |
| Meter or usage | Change oil every set number of operating hours | Regular meter readings | Readings not entered, so tasks never trigger |
| Condition | Replace a filter when differential pressure exceeds a limit | Sensor data or inspection readings | False alarms or missed readings |

Calendar triggers have two variants that software should support. A fixed schedule generates the task on set dates regardless of when the last one was completed. A floating schedule counts the interval from the last completion date. Fixed schedules suit regulatory inspections tied to dates. Floating schedules prevent tasks from stacking up when one was done late.

Meter triggers depend on readings. The readings can be typed in by operators during rounds, imported from a control system or collected from connected sensors. The software should warn when a meter has not been updated for longer than expected, since a missing reading looks the same as no usage.

Condition triggers move the program toward predictive maintenance. They are valuable for critical equipment and demand confidence in the data source.

## Task lists and work orders

Each PM task carries a task list: the steps to perform, the readings to record, acceptable ranges for those readings, parts and tools, estimated time and safety instructions such as lockout procedures. A good task list is specific. The instruction to check a belt is weak. The instruction to measure belt tension and record the value, with the acceptable range displayed, produces usable data.

When a trigger fires, the software creates a work order from the task list. The technician completes it on a mobile device, records readings and time, notes any defect found and, where needed, raises a corrective work order for the follow-up repair. The link between the inspection and the repair it generated is important evidence of the program's value.

## Scheduling against real capacity

Generating work orders is easy. Fitting them into the week is the hard part, and it is where preventive maintenance scheduling software earns its place. The scheduler must consider:

- **Technician capacity and skills.** Available hours after allowing for emergency work, and certifications required for specific tasks.
- **Production windows.** Tasks that need a shutdown have to be agreed with operations and grouped, so that one stoppage covers several tasks.
- **Parts availability.** A task should not be scheduled if its parts are not in stock.
- **Route and location.** Tasks in the same area are grouped to reduce travel.
- **Seasonality.** Cooling equipment is serviced before summer, heating before winter.

A useful feature is workload leveling, which shows the hours of PM work falling due in each future week so that peaks can be smoothed in advance by shifting tasks within their allowed tolerance.

## Measures that show whether the program works

**PM compliance.** The share of scheduled tasks completed within their allowed window. A task done weeks late should not count as compliant.

**Overdue backlog.** The number and age of PM tasks past due, by asset criticality.

**Planned versus unplanned work.** The proportion of maintenance hours spent on scheduled work compared with breakdowns. A program that is taking hold shifts hours toward planned work over time.

**Findings per inspection.** Inspections that never find anything may be too frequent. Failures that occur between inspections suggest the interval is too long or the task is aimed at the wrong component.

These measures let the team adjust intervals with evidence, which is the purpose of keeping the history.

## Product options

Preventive maintenance functions are found in several kinds of products. Dedicated maintenance management products include PM scheduling as a core module, and our article on [computerized maintenance management software](/blog/computerized-maintenance-management-software) describes that category as a whole. ERP systems for manufacturers often have a plant maintenance module. Industrial preventive maintenance software for specific sectors adds content such as regulatory inspection templates. For vehicles, the specialized tools are covered in [fleet maintenance software](/blog/fleet-maintenance-software).

A packaged product is the right decision for most maintenance departments. The functions are well understood, and a team can begin within weeks if its asset list and task definitions are ready.

## When a built system fits better

Three situations favor a system built for the company. The first is maintenance that is the company's product. A firm that maintains equipment at client sites under contract needs PM schedules per client asset, contract terms, client reports and billing in one system. The second is tight integration with production. A plant that wants PM windows planned against its own production schedule, and meter readings taken directly from its machines, may find that integration is most of the work. The third is user count. Products licensed per user discourage giving accounts to operators, who are often the best source of readings and defect reports.

Kadmoon builds [management and internal tools](/services/internal-tools) for maintenance from a proven base, roughly half already built, including users, roles, records, scheduling, mobile screens, notifications and audit logs. The tailored part is the asset hierarchy, the triggers, the task lists, the scheduling rules, the reports and the integrations with production, inventory and accounting. Advanced AI does the heavy lifting and senior engineers review every step. Scope and price are fixed before the start, from $15,000 to $100,000, and delivery takes up to two months in the client's environment. The client owns the code and pays no per-seat license. The decision framework is set out in [build vs buy software](/blog/build-vs-buy-software), and details are on the [pricing](/pricing) and [process](/method) pages.

To talk through your equipment list and current maintenance routine, [book a 30-minute call](/contact). We will say whether a packaged product would serve you and what a built system would cover if it would not.
