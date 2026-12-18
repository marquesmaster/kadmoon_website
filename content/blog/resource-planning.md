---
title: "Resource planning: matching people and capacity to the work"
description: "A practical explanation of resource planning: capacity, demand, skills, utilization, soft and hard bookings, the tools used and how it differs from an ERP."
category: "Project Platforms"
primaryKeyword: "resource planning"
tags: ["resource planning", "enterprise resource planning", "capacity planning", "utilization"]
takeaways:
  - "Resource planning compares the capacity of people and equipment with the demand from committed and expected work, by skill and by period."
  - "The plan is only as good as its inputs: real availability after leave and non-project time, and demand that includes the sales pipeline."
  - "Companies that sell projects benefit from planning inside the system that holds their pipeline, projects and time, so the plan updates as those change."
faqs:
  - q: "What is resource planning?"
    a: "It is the process of deciding which people, skills and equipment will be assigned to which work, and when, so that commitments can be met with the capacity available. It also shows in advance where capacity will fall short or sit idle."
  - q: "What is the difference between resource planning and enterprise resource planning?"
    a: "Resource planning in a project context concerns the allocation of people and equipment to work. Enterprise resource planning is a category of software that manages a company's core records and transactions, such as finance, inventory, purchasing and orders."
  - q: "What is the difference between capacity and utilization?"
    a: "Capacity is the time a person or team has available for work in a period. Utilization is the share of that capacity spent on assigned or billable work. A plan uses capacity as the limit and utilization as a measure of how the limit was used."
  - q: "Can resource planning be done in a spreadsheet?"
    a: "Yes, for a small team with few projects. It becomes hard to keep current when projects shift weekly, people work on several at once, and leave and pipeline data live in other systems that have to be copied in by hand."
  - q: "What is the best definition of a resource?"
    a: "In planning, a resource is anything with limited availability that is needed to complete work. People and their skills are the most common case, followed by equipment, facilities, materials and budget. A resource is planned by comparing its capacity in a period with the demand that projects and operations place on it."
  - q: "What are the four types of planning?"
    a: "Management texts commonly list four: strategic planning, which sets long-term direction; tactical planning, which translates it into plans for departments over months; operational planning, which covers day-to-day work; and contingency planning, which prepares for events that would disrupt the others. Resource planning mostly operates at the tactical and operational levels."
---

Resource planning is the work of matching the people, skills and equipment a company has with the work it has committed to and expects to win. When resource planning is done well, a manager can answer two questions with confidence: whether the company can take on a new project starting next month, and who will be overloaded or idle in the coming weeks. This article explains the concepts, the planning process, the difference from enterprise resource planning, the tools used, and when the planning function should be built into the company's own platform.

## Capacity and demand

Every resource plan has two sides.

**Capacity** is the time available. It starts from each person's working hours and subtracts holidays, approved leave, training, internal meetings and administrative time. What remains is the time that can be assigned. Treating a full-time employee as forty assignable hours every week is a common planning error, because part of that time is always taken by other things.

**Demand** is the time the work requires. It comes from active projects (remaining effort by role and period), recurring work such as support and maintenance, and work that has not been signed but is likely.

The plan lays one over the other, by week or month. Where demand exceeds capacity, there is a shortfall to resolve. Where capacity exceeds demand, there are people available for new work.

## Skills and roles

Total hours hide the real constraints. A team may have spare capacity overall and still be unable to start a project because its only two structural engineers are booked. Planning therefore works by role or skill: project manager, senior developer, estimator, licensed electrician, crane operator.

Early planning is usually done by role. The project needs a senior analyst half time for three months, with no name attached. Closer to the start, the role is replaced by a named person. This two-step approach lets the company plan before it knows exactly who will do the work.

## Soft and hard bookings

Not all demand is equally certain. Most planning methods distinguish:

- **Hard bookings.** Assignments to signed work. These consume capacity.
- **Soft bookings.** Tentative assignments to proposals or expected phases. These show what would happen if the work is confirmed.

Including the sales pipeline as soft demand turns the plan into a forecasting tool. If three proposals in the final stage all need the same specialist in the same month, the company can see it before signing and adjust dates, hiring or subcontracting. This is why the plan works better when it is connected to the CRM.

## Utilization and other measures

| Measure | What it shows | Caution |
| --- | --- | --- |
| Utilization | Share of capacity spent on assigned or billable work | A very high figure leaves no room for delays, training or sales support |
| Planned versus actual | Hours planned compared with hours recorded | Requires reliable time entry |
| Bench | People with unassigned capacity in a period | Should be read by skill |
| Overallocation | People assigned more than their capacity | Often hidden when projects are planned separately |
| Unfilled demand | Role requests with nobody assigned | The earliest signal for hiring or subcontracting |

Targets for these measures depend on the company's business model and should be set by its management. A plan that aims to fill every available hour produces schedules that fail at the first delay.

## The planning cycle

Planning is a recurring process and has to be repeated on a fixed rhythm.

1. **Update capacity.** New hires, departures, leave and changes in working hours.
2. **Update demand.** Progress and remaining effort on active projects, new signed work, pipeline changes.
3. **Review conflicts.** Overallocations and unfilled roles for the coming weeks.
4. **Decide.** Move dates, reassign, hire, subcontract or decline work.
5. **Communicate.** People and project managers see their confirmed assignments.

Many companies run this weekly for the short term and monthly for the next quarter or two. The cycle fails when updating takes so long that the plan is out of date by the time it is reviewed, which is the usual fate of a spreadsheet maintained by one person.

## How it differs from enterprise resource planning

The terms are easily confused. Enterprise resource planning refers to systems that hold a company's core transactions: finance, purchasing, inventory, orders, production. The word resource in that name is broad and includes money, materials and capacity. The subject of this article is narrower and concerns the assignment of people and equipment to work over time.

The two meet in some industries. In manufacturing, capacity planning for machines and labor is part of the ERP or of a scheduling system attached to it, as described in [production scheduling software for manufacturing](/blog/production-scheduling-software-for-manufacturing). In project-based companies, it sits closer to project management and time tracking, with the ERP receiving the financial results.

The tools used are the following.

- **Spreadsheets.** A grid of people by week. Adequate for small teams.
- **Project management tools with workload views.** Show assignments from task-level plans. Useful when all work is planned in that one tool.
- **Dedicated resource management products.** Built around capacity, roles, bookings and forecasting.
- **Professional services automation.** Combines projects, resourcing, time and billing. See [professional services automation software](/blog/professional-services-automation-software).
- **Portfolio tools.** Add prioritization across projects competing for the same people, covered in [project portfolio management software](/blog/project-portfolio-management-software).

For a company whose projects, time and pipeline already live in one packaged product, that product's resourcing module is the natural choice. A dedicated product is appropriate when planning is the main gap and integrations exist with the systems that hold projects and leave.

## When planning should be built into your own platform

The difficulty is rarely the planning screen. It is the inputs. Capacity depends on HR and leave data. Demand depends on the project system and the CRM. Actuals depend on time tracking. When these sit in separate products, someone reconciles them by hand every week.

Companies that deliver projects with their own roles, estimating units and stages often find that packaged planners cannot read their data in the form they use. An engineering firm that estimates by deliverable, a contractor that plans by crew and equipment, or an agency that sells fixed packages with standard role mixes each has a demand model of its own. Building planning into the platform that already holds those records means the plan changes when a deal advances, a project slips or a leave request is approved.

## How Kadmoon builds it

We build capacity and assignment planning as a module of a [project and delivery platform](/services/project-platforms), and connect it to a [custom ERP](/services/erp) or CRM where the client has one. Each build starts from a proven base, roughly half already built, with projects, users, roles, calendars and reporting. We add the client's roles and skills, capacity rules, soft and hard bookings, conflict views and the integrations for pipeline, leave and time. Advanced AI does the heavy lifting and senior engineers review every step.

Scope is fixed before work starts, with delivery in up to two months. Each system has an implementation fee and then a monthly subscription, with a base per system and an amount per active user, as explained on the [pricing](/pricing) page. Kadmoon hosts the system and the client owns its data. The steps are in [how we work](/method).

If your resource plan is a spreadsheet rebuilt every Monday, [book a 30-minute call](/contact). We will look at where its inputs come from and tell you whether a packaged planner or a built module is the better fit.
