---
date: "2026-12-17"
title: "EHS software: incidents, investigations, training and a custom build"
description: "What EHS software does: incident and near-miss reporting, investigations, corrective actions, inspections, training and safety data sheets, and how to scope it."
category: "Internal Tools"
primaryKeyword: "ehs software"
tags: ["ehs software", "incident management software", "safety management software", "near miss reporting"]
takeaways:
  - "EHS software is worth having when it closes the loop from a report to an investigation to corrective actions with owners and due dates, which paper and spreadsheets rarely do."
  - "Reporting speed decides the quality of the data: a near-miss form that takes a minute on a phone gets used, and one that takes ten does not."
  - "The software records and organizes safety information; how a case is classified and what must be reported are decisions for the company's safety team and counsel."
faqs:
  - q: "What is EHS software?"
    a: "EHS software manages the records of an environment, health and safety program: incidents and near misses, investigations, corrective actions, inspections, training, safety data sheets and injury logs. It replaces paper forms and spreadsheets with one system that assigns work, sends reminders and produces reports."
  - q: "What is incident management software?"
    a: "Incident management software records events such as injuries, near misses, spills and property damage, routes them for investigation and tracks the corrective actions until they are closed. In a safety program it is usually the core module of an EHS system."
  - q: "What is the difference between an incident and a near miss?"
    a: "An incident is an event that caused harm: an injury, an illness, environmental release or property damage. A near miss is an event that could have caused harm but did not. Both are worth recording, because near misses show hazards before someone is hurt."
  - q: "How is the total recordable incident rate calculated?"
    a: "Multiply the number of recordable cases by 200,000 and divide by the total hours worked in the period. The 200,000 represents 100 full-time workers for a year. With 4 recordable cases and 310,000 hours worked, the rate is 4 x 200,000 / 310,000 = 2.58."
  - q: "Can EHS software keep the OSHA 300 log?"
    a: "It can hold the injury case records and produce the log and the annual summary from them. Whether a case is recordable is decided by the company's safety team under the OSHA recordkeeping rules, and the exact requirements are confirmed with the company and its counsel."
  - q: "Who uses EHS software in a company?"
    a: "The EHS manager and site safety coordinators run it, but most reports come from operators and supervisors on the floor. Maintenance, production and training owners receive corrective actions, HR sees case records, and managers read the reports."
---

EHS software is the system a company uses to run its environment, health and safety program: to record incidents and near misses, investigate them, assign corrective actions, run inspections, track training and keep safety data sheets where people can find them. The people who use EHS software most are the EHS manager and the site safety coordinators, but the reports come from operators and supervisors, the actions go to maintenance, production and training owners, and the summaries go to plant managers. In many companies the program still runs on paper incident forms, a spreadsheet of actions and a binder of safety data sheets. This article explains the core modules, walks through what a custom build looks like, covers the data model and integrations, compares packaged products with a build, and ends with how to scope a first version and the mistakes to avoid. It describes what the software does; it is not legal or safety advice.

## What EHS software covers

EHS stands for environment, health and safety. The software side of it is a set of linked records. An incident leads to an investigation, the investigation finds causes, the causes lead to corrective actions, and the actions are verified, often through an inspection or a training record. The term incident management software is used for the first part of that chain, and in most EHS products it is the core module. Around it sit the preventive parts of the program: inspections, training and risk assessments.

## The core modules in depth

### Incident and near-miss reporting

The report is where the data starts, and it has to be fast. A good form asks what happened, where, when, who was involved and what type of event it was (injury, first aid, near miss, hazard observation, environmental release, property damage), and lets the reporter attach photos from a phone. Everything else can be completed later by the supervisor or the safety team. Near misses deserve particular attention: they show a hazard before it injures someone, and a program that gets many near-miss reports usually learns more than one that gets few.

Each report gets a severity rating and a status, and the register of reports by type, site and severity is the main view for the safety team.

### Investigations

Serious incidents and high-potential near misses are investigated. The investigation record holds the sequence of events, witness statements, photos, the conditions at the time and the causes. Causes are commonly grouped into equipment, procedure, training and organizational factors, and the method used to find them may be the 5 whys, a fishbone diagram or a formal causal analysis. Our article on [root cause analysis](/blog/root-cause-analysis) covers those methods with an example.

### Corrective actions

The investigation is only as good as the actions that follow it. Each corrective action needs a description, an owner, a due date and a status, and the system should remind owners and escalate overdue actions. Actions come from incidents, inspections, audits and risk assessments, so a single action list across all sources is more useful than separate lists.

### Inspections

Inspections are scheduled checks of an area, a piece of equipment or a practice: a weekly walk of a press bay, daily pre-shift forklift checks, monthly fire extinguisher checks, eyewash station flushes. The software holds the checklist, schedules the inspection, records each item and turns a failed item into a corrective action.

### Training records

A training matrix lists the courses each job role requires and shows, for each person, whether the training is current, expiring soon or expired. Expiry alerts and session booking are where the time savings come from. Some training, such as energy control under a [lockout tagout](/blog/lockout-tagout) program, is tied directly to procedures the investigation may find were not followed.

### Safety data sheets

The OSHA Hazard Communication Standard requires employers to keep a safety data sheet for each hazardous chemical in the workplace and to make them readily accessible to employees. The software keeps the library by site and location, tracks new revisions from suppliers and flags chemicals in use without a current sheet.

### Injury case records and logs

Most US employers covered by the OSHA recordkeeping rules must record work-related injuries and illnesses that meet the recording criteria on the OSHA Form 300 log, complete a Form 301 incident report for each case, and post the Form 300A annual summary. Some small employers and some industries are partially exempt. The software can hold the case records and produce these forms, but the decision whether a case is recordable belongs to the safety team. Case records include medical details, so access has to be restricted, and the rules also provide for certain cases to be entered as privacy cases without the employee's name. These requirements are scoped with the company and its counsel.

The most common rate derived from these records is the total recordable incident rate: recordable cases x 200,000 / hours worked. The 200,000 stands for 100 full-time employees working 40 hours a week for 50 weeks. With 4 recordable cases in 310,000 hours, the rate is 800,000 / 310,000 = 2.58.

## What a custom build looks like

The three screens below come from an EHS system for a fictional building products manufacturer, Garrison Building Products, with plants in Dayton and Tulsa and a distribution center in Reno. The example below uses sample data: the company, people and figures are invented.

The first view is the incident and near-miss register across the three sites. Each row has the record number, what happened and where, the type, the date, the severity and the status. Types include near miss, recordable, environmental, first aid, hazard report and property damage; statuses run from investigating and actions open to in review and closed. The figures across the top read: 7 open incidents with 2 under investigation, 14 near misses reported this month against 9 in all of August, a recordable rate of 2.58 from the 4 cases and 310,000 hours in the worked example above, and 3 overdue actions out of 19 open. On the right, the year's reports are counted by type, with 96 near misses and 61 hazard reports far ahead of 4 recordables, which is the shape a reporting culture should have. Below that are the open items by site and a feed of recent activity, such as a near miss reported from a phone with two photos.

[[screen:ehs-software]]

The highlighted row, INC-0230, is a laceration at a trim saw on line 2 of the Dayton plant, and the second view is its investigation. The header records the type, the severity, the lead investigator, the investigation due date and the task at the time: clearing a jam. The sequence of events, built from three witness statements, runs from 2:31 PM, when the saw jammed, to 2:52 PM, when first aid was given and the employee was driven to the clinic. The causes panel separates equipment (the side guard has no interlock and opens while the blade is still coasting), procedure (the jam clearing instruction has no wait time or energy isolation step) and training (two of five line 2 operators have an expired lockout/tagout refresher). The root cause is stated in one line: the guard design lets an operator reach the blade before it has stopped.

[[screen:ehs-software-investigation]]

Under the causes, four corrective actions each have an owner and a due date: an interlocked guard with a blade brake from maintenance, a rewritten jam clearing instruction from production, the refresher training, and a check of the trim saws at the Tulsa plant for the same condition, already done. The right side holds the classification: medical treatment, no days away from work, three days of restricted work, and a draft entry for the injury log, pending review by the EHS manager. A privacy note states that medical notes and the injured person's name are visible only to EHS and HR. That is a design decision a company makes with its counsel, and the software enforces it.

The third view is the training matrix for the Dayton plant: 62 people and 443 required assignments by job role. Each row is a person, each column a course (forklift, lockout/tagout, hazard communication, hearing conservation, first aid, fire extinguisher, fall protection), and each cell shows the expiry date in green, an upcoming expiry in amber or "Expired" in red. Blank cells mean the course is not required for that role. The two saw operators from the investigation show an expired lockout/tagout refresher, which connects the matrix directly to corrective action CA-0414. At the top, 97% of assignments are current (430 of 443), 18 expire in the next 30 days, 13 are expired, and 22 of 28 inspections for the month are done.

[[screen:ehs-software-training]]

The right side lists this week's inspections, from the press bay walk to a racking inspection at Reno that follows an earlier near miss, the safety data sheet library with 312 sheets on file and two that need attention (a new revision to review and one requested from a supplier), and the training sessions booked for the next two weeks. A site safety coordinator plans the week from this page.

## Data model and integrations

The records that matter, and how they link:

- **Site, area and equipment** define where things happen. Equipment can be read from a maintenance system.
- **Person** with job role, site and supervisor comes from HR. The job role drives the training requirements.
- **Incident** links to a site and area, the people involved, the equipment and, when needed, an investigation and an injury case.
- **Investigation** holds events, statements, causes and links to corrective actions.
- **Corrective action** links back to its source: an incident, an inspection finding, an audit or a risk assessment.
- **Training assignment** links a person to a course with a completion and expiry date.
- **Chemical and safety data sheet** link to the sites and locations where the chemical is used.

Integrations usually include the HR system for people and job roles, timekeeping or payroll for hours worked (the denominator of every rate), a learning platform if training is delivered online, the maintenance or work order system for actions that need a technician, email and chat for notifications, and single sign-on. Companies that also run a [quality management system](/blog/quality-management-software) often share the corrective action and document control logic between the two.

## Off-the-shelf or custom

The packaged EHS market is broad. Products such as Intelex, VelocityEHS, Cority, Enablon and Sphera cover incidents, actions, inspections, training and chemical management, and several add environmental reporting, permits and occupational health. For a company that wants a wide scope and is prepared to adopt the vendor's workflow, a packaged suite is a sensible choice, and it brings forms and reports that many companies have already used.

A custom build fits narrower cases. The company may need only the core loop of reports, investigations, actions, inspections and training, and find that a large suite brings more configuration than it uses. Its forms may follow its own procedures or its customers' requirements. Many of its users may be occasional reporters on the floor, for whom per-user licensing is a poor fit. Or it may want safety inside an operational system it already runs, sharing people, sites and equipment. Construction companies have their own variant of this question, discussed in [safety software for construction](/blog/safety-software-for-construction). The general reasoning is in [build vs buy software](/blog/build-vs-buy-software).

Kadmoon builds [EHS software](/services/ehs-software) as a custom system from a proven base, roughly half already built: users, roles, mobile forms, photos and files, workflows, approvals, notifications, reports and audit logs. The tailored part is the client's incident types and severity scale, investigation template, action rules and escalation, inspection checklists, training matrix and integrations. Advanced AI does the heavy lifting and senior engineers review every step. Scope is fixed before work starts and the client owns the code. Corrective actions that need a technician can flow into a [work order management](/services/work-order-management) system built on the same base.

## How to scope a first version

1. **Start with the report form.** Write the minimum fields a worker must fill in from a phone, and test it on the floor. Everything else depends on people using it.
2. **Define types, severity and statuses.** Agree the incident types and the severity scale, and what each severity triggers: who is notified, whether an investigation is required and by when.
3. **Build the action loop.** One action list for all sources, with owners, due dates, reminders and escalation.
4. **Add the investigation template.** Sequence of events, statements, causes and actions, in the format the safety team already uses.
5. **Bring in training and inspections.** Load job roles and required courses, import current completion dates, and set up the inspection schedule.
6. **Scope recordkeeping with counsel.** Decide which forms the system produces, who classifies cases, who sees medical details and how long records are kept.

Migrate open incidents, open actions and current training dates. Older closed records can be archived with a link rather than converted.

## Common mistakes

- **A long report form.** Every extra required field reduces reporting. Capture the essentials and let the supervisor complete the rest.
- **Counting reports instead of closing actions.** A rising count of near misses is good news only if the actions they produce get done.
- **Separate action lists.** When incident actions, inspection findings and audit findings live in different places, nobody sees the total workload or the overdue items.
- **Open access to medical details.** Case records need restricted access from the first day, not as a later setting.
- **Treating the software as the safety program.** It organizes the records. The hazard controls, procedures and training are still the work, and classification decisions stay with the safety team.

If you are deciding between a packaged EHS product and a system built around your own sites and procedures, [book a 30-minute call](/contact). We will review how you report and follow up today and tell you plainly which approach we would take.
