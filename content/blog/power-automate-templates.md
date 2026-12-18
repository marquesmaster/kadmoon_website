---
title: "Power Automate templates: how to choose, adapt and harden them"
description: "How Power Automate templates work, where to find them, how to adapt one to your process, what they leave out, and when to build a flow from scratch."
category: "Microsoft"
primaryKeyword: "power automate templates"
tags: ["power automate templates", "power automate", "microsoft power automate", "what is power automate"]
takeaways:
  - "A template is a prebuilt flow with its trigger and actions already arranged, and it becomes an ordinary editable flow in your account once you create it."
  - "Templates are written for the general case, so they lack the error handling, ownership setup and business rules that a production process needs."
  - "The most useful way to use a template is as a worked example of how a trigger and its actions fit together, followed by a rebuild or a hardening pass before anyone depends on it."
faqs:
  - q: "Are Power Automate templates free?"
    a: "The templates themselves carry no charge. Whether a flow created from one can run under your plan depends on the connectors it uses. Templates that use premium connectors need the corresponding license. Check the current Microsoft licensing documentation."
  - q: "Where do I find Power Automate templates?"
    a: "In the Power Automate portal there is a templates area with search and categories. Templates are also offered in context inside other products, for example from a SharePoint list or library, and in the Workflows experience in Microsoft Teams."
  - q: "Can I edit a flow created from a template?"
    a: "Yes. After creation it is a normal flow. You can add, remove and reorder actions, change the trigger settings and rename it. Later changes to the original template do not affect your copy."
  - q: "Can my company create its own templates?"
    a: "A company can share flows internally in several ways, such as sending a copy of a flow to colleagues or distributing flows inside solutions. The options for publishing to the public gallery have changed over time, so check the current Microsoft documentation."
---

Power Automate templates are prebuilt flows that cover common automation tasks, such as saving email attachments to a folder or starting an approval when a file is added. For someone new to the product, Power Automate templates are the fastest way to get a working flow and to see how the parts connect. This article explains what a template contains, how to choose and adapt one, what templates leave out, and when to build from a blank flow.

## What a template is

A template is a flow definition published in a gallery. It contains a trigger, a sequence of actions, and placeholders for the connections and parameters that differ for each user. When you select one, Power Automate asks you to sign in to each service it uses and to fill in the required values, such as which site and list to watch. It then creates a flow in your environment.

From that moment, the flow is yours. It has no link back to the template. You can edit every step, and updates to the template do not reach your copy.

For background on the product itself, see [what is Power Automate](/blog/what-is-power-automate).

## Where templates appear

- **The templates area of the Power Automate portal.** It has a search box and categories such as approvals, notifications, email, and data collection.
- **Inside SharePoint and Microsoft Lists.** The automation menu of a list or library offers templates already pointed at that list.
- **Inside Microsoft Teams.** The Workflows experience offers templates for channel and chat scenarios.
- **Inside other Microsoft 365 apps.** Forms, OneDrive and Excel surface relevant templates in their own menus.

The names and locations of these entry points change with product updates. Starting from the product where the data lives is usually quicker, because the template arrives with the site or file already selected.

## Common categories and what they do

| Category | Typical template | Usual trigger |
|---|---|---|
| Approvals | Start an approval when an item or file is created | SharePoint item or file created |
| Notifications | Post a message in Teams or send an email when something changes | Item modified, form submitted |
| Email handling | Save attachments from incoming email to a folder | New email arrives |
| Data collection | Record form responses in a list or workbook | New form response |
| Scheduled reminders | Send a recurring message or summary | Recurrence |
| Button flows | Run a set of actions on demand from a phone or desktop | Manual trigger |
| Sync between services | Copy new records from one service to another | Record created in the source |

More worked scenarios are listed in [Power Automate examples](/blog/power-automate-examples).

## How to choose a template

Search by the trigger you need, since the trigger is the part that is hardest to change later. Then check four things before creating the flow:

1. **The connectors it uses.** The template page lists them. If one is premium and your plan does not cover it, the flow will not run for you.
2. **Who published it.** The gallery includes templates from Microsoft and from the community. Read community templates with more care.
3. **What it does with your data.** A template that copies files or messages to another service may conflict with company policy. Administrators can also block connector combinations through data loss prevention policies, in which case the flow will be suspended.
4. **How close it is to your process.** If you expect to replace more than half of the actions, a blank flow is less work.

## Adapting a template to your process

A template rarely matches a real process without changes. A sensible sequence after creating the flow:

- **Rename the flow and its actions.** Use names that describe the business step, such as "Get requester's manager", so the flow can be read by someone else.
- **Point every action to the right location.** Confirm the site, list, folder, team and channel in each step. Templates often leave defaults.
- **Narrow the trigger.** A trigger that fires on every new email or every modified item runs far more often than needed. Add filters in the trigger settings or a trigger condition.
- **Insert your business rules.** Add conditions for the cases your process distinguishes, such as amounts above a limit or requests from a certain department.
- **Rewrite the messages.** Notification text in templates is generic. Include the fields the recipient needs and a link to the record.
- **Test with real cases.** Run it with an item that should pass, one that should be rejected, and one with missing data. Read the run history for each.

## What templates leave out

Power Automate templates demonstrate the main path. The parts that make a flow dependable are missing, and adding them is the difference between a personal convenience and a business process.

- **Error handling.** If an action fails, a template flow simply stops. Add steps configured to run after a failure, which record the error and notify an owner.
- **Ownership.** The flow is created under the account of the person who clicked the template, with that person's connections. When they change roles or leave, the flow stops working. Flows that a team depends on should have co-owners or run under a service account, according to company policy.
- **The right environment.** Flows created casually land in the default environment. Business-critical flows belong in a managed environment and inside a solution, so they can be moved and backed up.
- **Duplicate protection.** A template does not check whether it has already processed a record. If a trigger fires twice, the action happens twice.
- **Volume.** A template that loops through every row works with ten rows and times out or is throttled with thousands.
- **Documentation.** Nobody writes down what the flow does, and a year later nobody knows whether it can be turned off.

## When to build from scratch

A blank flow is the better starting point when:

- The process has several stages, branches or roles.
- The flow has to call an API that has no connector.
- The trigger needs conditions that the template's trigger does not have.
- The flow will be deployed through test and production environments.
- You have already built a few flows and know the actions you need.

In these cases a template can still serve as a reference open in another tab. The article on [Power Automate use cases](/blog/power-automate-use-cases) helps identify which processes are worth automating in the first place.

## When the platform is enough and when custom code is the better choice

Templates and flows are enough for notifications, simple approvals, filing documents and moving records between Microsoft 365 services. For a team that wants to remove a manual step this week, a template with a hardening pass is a sound choice.

Custom code is the better choice when the automation is the core of an operation: high transaction volume, strict rules about ordering and duplicates, complex calculations, or integration with several outside systems that must be tested together. A set of dozens of interdependent flows is harder to maintain than one application built for the purpose.

Kadmoon builds [Microsoft 365 solutions](/services/microsoft-solutions) in the client's tenant, from flows and lists to custom code where the platform reaches its limit. Each project has a fixed scope, the [pricing](/pricing) page explains how it is charged, and Microsoft licensing is separate. If a set of template flows has grown into something your operation depends on, [book a 30-minute call](/contact) to review it.
