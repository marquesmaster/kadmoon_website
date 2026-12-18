---
title: "Dashboard for CRM: what to show each role and how to build it"
description: "How to design a dashboard for CRM use by salespeople, managers and executives: what to show, how to define them, and the mistakes that make them ignored."
category: "CRM"
primaryKeyword: "dashboard for crm"
tags: ["dashboard for crm", "crm dashboard", "sales dashboard", "crm reporting", "custom crm"]
takeaways:
  - "A CRM dashboard should be designed for one role and one recurring decision. A salesperson needs today's work, a manager needs exceptions, and an executive needs the trend against target."
  - "Every number on a dashboard needs a written definition, including which records are counted and which date is used, or two people will read it differently."
  - "The dashboards built into CRM products are sufficient for standard sales reporting. A custom one is justified when the figures must combine CRM data with operational or financial systems."
faqs:
  - q: "What should a CRM dashboard include?"
    a: "It depends on the reader. Common elements are open pipeline by stage, deals expected to close this period, won and lost deals, activity levels, lead response time and progress against target. Each dashboard should contain only what its reader acts on."
  - q: "How many metrics belong on one dashboard?"
    a: "Few enough to read in under a minute, which in practice means around five to eight. Supporting detail belongs in a drill-down or a separate report, not on the main screen."
  - q: "How often should a CRM dashboard refresh?"
    a: "As often as the decision requires. Lead queues and task lists need live data. Pipeline and forecast views are adequate with a refresh every few hours. Trend views over months can refresh daily."
  - q: "Why do people stop looking at dashboards?"
    a: "Usually because the numbers are not trusted, the dashboard does not lead to any action, or it shows too much. Fixing the underlying data and removing charts nobody uses is more effective than redesigning the layout."
  - q: "Can you provide an example of a CRM dashboard?"
    a: "A sales manager's dashboard could show open pipeline value by stage, deals expected to close this month, win rate, average sales cycle and activity per salesperson, with a list of deals that have had no activity for a set number of days. Each figure should link to the records behind it."
  - q: "Can ChatGPT create a dashboard?"
    a: "It can help build one. A model such as ChatGPT can produce charts from an uploaded data file and write the code or queries for a dashboard. It does not by itself give a live dashboard connected to the CRM, so the definitions, data connection and refresh still have to be set up and checked."
---

A dashboard for CRM use is a single screen that summarizes the state of sales, service or customer activity from the records in the system. A good one is opened every day because it tells its reader what to do next. This article explains how to design a dashboard for CRM users in different roles, how to define the measures, the options for building one and the mistakes that cause dashboards to be ignored.

## One reader, one decision

The most common design error is a single dashboard for CRM data intended for everyone. A salesperson, a sales manager and a chief executive look at the same data with different questions, at different intervals.

| Role | Looks at it | Needs to decide |
| --- | --- | --- |
| Salesperson | Several times a day | Whom to contact next and which deals need attention |
| Sales manager | Daily and in the weekly review | Where to coach, which deals are at risk, whether the team will reach target |
| Executive | Weekly or monthly | Whether revenue is on course and where to invest |
| Service lead | Throughout the day | Which cases are close to missing their response target |
| Marketing lead | Weekly | Which sources produce leads that become pipeline |

Start each design by writing one sentence: who opens this screen, how often, and what they do after reading it. Anything that does not serve that sentence is removed.

## What each role's dashboard contains

### Salesperson

This is a work list more than a set of charts. Useful elements:

- tasks and follow-ups due today and overdue
- new leads assigned and not yet contacted, with the time since they arrived
- open deals with no activity in a set number of days
- deals with a close date in the past
- personal progress against target for the period

Every item should be clickable through to the record. A salesperson's dashboard that only reports and cannot be acted on from the screen will be skipped in favor of the list views.

### Manager

A manager needs exceptions and comparisons.

- Pipeline by stage, in count and value, for the team and per person.
- Deals expected to close this period, compared with target.
- Changes since last week: deals added, advanced, pushed to a later date, lost.
- Stage conversion rates and average time in stage, to locate where deals stall.
- Activity per person, read together with results and never alone.
- Lead response time.

The week-over-week change view is the one most often missing, and it is the most useful for a pipeline review. It requires the CRM to keep a history of stage and date changes. The review itself is described in [sales pipeline management](/blog/sales-pipeline-management).

### Executive

Executives need fewer numbers over longer periods: bookings against plan for the quarter and year, the forecast, pipeline coverage for the next period, win rate and average deal size as trends, and customer retention or renewal figures where relevant. Trends matter more than point values here. A win rate shown for a single month says little. The same rate over twelve months shows direction.

## Define every measure

Two people looking at "pipeline" can mean different things. A definition must state:

- **Which records are included.** All open deals, or only those past qualification. New business only, or renewals as well.
- **Which date applies.** Created date, expected close date or actual close date.
- **Which amount.** Total contract value, first-year value or recurring monthly value.
- **Which owner.** The current owner or the owner at the time of the event.

Win rate is a good example. It can be calculated as won deals divided by all closed deals, or divided by all deals created in a period. The two give different results, and both are legitimate. Choose one, write it down and show the definition on the dashboard itself, for example in a note beside the figure. The underlying concepts are in [sales pipeline](/blog/sales-pipeline).

## Data quality decides trust

A dashboard displays whatever is in the CRM. If close dates are out of date and amounts are placeholders, the chart is a precise picture of inaccurate data. Before building, check the fields the dashboard depends on. Where they are unreliable, the remedy is in the process: required fields at stage changes, a rule for closing stale deals and automatic activity logging.

It also helps to place data quality indicators on the manager's dashboard, such as the count of open deals with a past close date or without an amount. Making the gaps visible is the quickest way to close them.

## Options for building one

**Built-in CRM dashboards.** Nearly all CRM products include a dashboard builder with standard charts over CRM records. Depth of reporting and the number of dashboards allowed often depend on the license tier. For standard sales and service reporting, this is the right tool and needs no further investment.

**Business intelligence tools.** Separate reporting products connect to the CRM and other sources and offer more flexible analysis. They suit companies that need to combine several systems and have someone to maintain the data models.

**Dashboards built into a custom system.** When the CRM is custom, the dashboards are part of the application, designed for each role with the actions attached.

## Common mistakes

- **Too many charts.** A screen with twenty tiles is not read. Remove any that has not led to a decision in the past quarter.
- **Activity without outcome.** Calls and emails counted alone encourage volume. Pair them with conversions.
- **No comparison.** A number without a target, a prior period or a trend cannot be judged.
- **Decorative chart types.** Gauges and three-dimensional charts take space and add little. Bars, lines and plain numbers are easier to read.
- **Snapshots that cannot be reproduced.** If last month's pipeline figure cannot be recovered, trends cannot be checked. Periodic snapshots of the pipeline solve this.

## When a custom dashboard is justified

The built-in tools reach their limit when the question spans systems. Examples: margin per deal, which needs cost data from the ERP. Revenue per customer including service contracts and invoices. Sales capacity against the delivery team's schedule. Or measures that depend on business rules the CRM cannot express in a formula.

In a [custom CRM](/services/crm), the dashboard reads from a data model that already includes those records or is integrated with the systems that hold them. Each role gets a screen built for its decision, with definitions fixed in code and drill-down to the records. Deeper questions that a dashboard cannot answer are the subject of [analytics for CRM](/blog/analytics-for-crm).

## How Kadmoon builds it

We start from a proven CRM base, roughly half already built, which includes role-based dashboards and stage history. The tailored part covers the client's own measures, their definitions, the roles and the integrations that feed them. Advanced AI does the heavy lifting and senior engineers review every step, following our [process](/method). Measure definitions are agreed in writing as part of the scope.

The scope is fixed in advance, and delivery takes up to two months. Each system has an implementation fee and then a monthly subscription, hosted by Kadmoon. See [pricing](/pricing).

If your team exports CRM data to spreadsheets to get the figures it needs, [book a 30-minute call](/contact). We will look at whether your current CRM's reporting can cover it or whether a build is warranted.
