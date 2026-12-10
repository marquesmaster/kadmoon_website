---
title: "Power Apps help desk: how to build a ticketing app that lasts"
description: "How to build a Power Apps help desk in Microsoft 365: the ticket data model, requester and agent screens, routing flows, limits and when to buy."
category: "Microsoft"
primaryKeyword: "powerapps help desk"
tags: ["powerapps help desk", "powerapps service desk", "power apps", "help desk"]
takeaways:
  - "A help desk app is mostly a data model: tickets, comments, categories and assignment rules. The screens and flows are straightforward once that model is right."
  - "SharePoint lists are an adequate data store for an internal help desk of modest volume. Dataverse or a database is the better base when volume, security rules or reporting needs grow."
  - "Email threading, service-level timers and customer-facing support are the areas where a packaged help desk product or a custom application does better than a canvas app."
faqs:
  - q: "Is there a help desk template for Power Apps?"
    a: "Microsoft has offered sample help desk apps among its Power Apps templates. Availability and content change, so check what your environment currently lists. A template is useful for seeing how screens and formulas are put together, and usually needs a redesigned data model before real use."
  - q: "Should the tickets be stored in SharePoint or Dataverse?"
    a: "SharePoint lists work for an internal desk with moderate volume and simple visibility rules, and they need no extra licensing on most Microsoft 365 plans. Dataverse handles relationships, row-level security and larger volumes better, and requires premium licensing. Confirm licensing against current Microsoft terms."
  - q: "Can tickets be created from email?"
    a: "Yes. A Power Automate flow can watch a shared mailbox and create a ticket from each new message. Matching replies to existing tickets is the difficult part, and is normally done with a ticket number in the subject line."
  - q: "Can customers outside the company use it?"
    a: "A canvas app is designed for internal users with accounts in your directory. For external customers, the usual options are an email channel into the same ticket store, an external portal, or a packaged help desk product."
---

A Power Apps help desk is a ticketing application built with Power Apps and Power Automate inside a company's Microsoft 365 tenant, usually for internal IT, facilities or HR support. It is a common first project because the need is clear and the parts are already licensed in many plans. This article covers the data model, the screens, the automation, the limits that appear in use, and how to decide between building on the platform, buying a product and writing a custom application.

## What a help desk has to do

Whatever the tool, the functions are the same:

- Accept requests through a form, and often by email.
- Record who asked, what for, the category and the priority.
- Assign each ticket to a person or a queue.
- Keep the conversation and the internal notes with the ticket.
- Track status from open to resolved, with dates.
- Notify the requester and the agent when something changes.
- Show agents their queue and managers the workload.

A design that covers these seven points is a working help desk. Knowledge articles, service-level targets and satisfaction surveys come after.

## The data model

Most problems in a Power Apps service desk trace back to a single list with too many columns. A sound minimum has four tables.

**Tickets.** One row per request: title, description, requester (person), category (lookup), priority (choice), status (choice), assigned to (person), assigned team, created date, first response date, resolved date and due date.

**Comments.** One row per message or note, linked to a ticket: author, text, date and a flag for whether it is visible to the requester. Storing the conversation in a multi-line text column on the ticket seems simpler and makes it impossible to tell who wrote what and when.

**Categories.** One row per category, with the default team or assignee and, if used, the target response and resolution times. Keeping routing rules in a table means an administrator can change them without editing the app.

**Attachments.** Either the attachments feature of the ticket list or a document library with a ticket reference.

With SharePoint as the store, these are lists linked by lookup columns. Index the columns used for filtering (status, assigned to, requester and created date) from the start. With Dataverse, they are tables with relationships and security roles.

## The requester experience

The requester needs three screens: a form to open a ticket, a list of that person's own tickets, and a detail view with the conversation and a box to add a reply.

Keep the form short. Ask for the category first and show only the fields relevant to it. Fill in the requester from the signed-in user. After submission, show the ticket number.

Many teams place the app as a tab or a personal app in Teams, since that is where employees already work.

## The agent experience

Agents need a queue screen and a ticket screen. The queue shows tickets filtered by status and assignment, with sorting by priority and age. The ticket screen shows the details and conversation, and lets the agent change status, reassign, add a public reply or an internal note.

This can be a second canvas app or a separate set of screens in the same app, shown according to the user's role. A simple way to define roles is a list of agents and their teams that the app reads at start.

Writes from these screens use forms or the Patch function. The article on the [Power Apps Patch function](/blog/power-apps-patch-function) covers the patterns and the error handling they need.

## Automation with Power Automate

Flows handle what should happen without anyone pressing a button:

1. **On ticket creation:** set the assigned team from the category, calculate the due date, send a confirmation to the requester and notify the team's channel.
2. **On new comment:** notify the other party, and record the first response date if it is the agent's first reply.
3. **On status change to resolved:** notify the requester and offer a way to reopen.
4. **On a schedule:** find tickets near or past their due date and alert the assignee and then the manager.
5. **From email:** create a ticket from each message arriving in a shared mailbox, and attach replies to the existing ticket when the subject carries a ticket number.

Use trigger conditions so each flow runs only on the change it handles. Background on flow design is in [Power Automate flow](/blog/power-automate-flow).

## Limits that appear in use

- **Delegation.** Queue filters must use operations the data source can run on the server. Otherwise the app evaluates only the first block of rows and agents see an incomplete queue with no warning. Test with realistic volume.
- **Visibility rules.** With SharePoint, hiding tickets from other requesters inside the app is not security, because the list itself remains readable to anyone with access. Real restriction needs item permissions set by a flow, which becomes heavy at volume, or Dataverse security.
- **Email threading.** Parsing replies, signatures, forwarded chains and attachments reliably takes more work than expected.
- **Service-level timers.** Calculating elapsed time against business hours, holidays and paused states is possible but intricate in flows.
- **Reporting.** List views give counts. Trends in response and resolution time across months need the data exported or queried elsewhere.
- **Maintenance.** The app, the flows and the lists have to be documented and owned, or changes become risky once the author moves on.

## Build, buy or custom

| Situation | Reasonable choice |
| --- | --- |
| Internal support, modest volume, all users in Microsoft 365 | Build on Power Apps and lists |
| Internal support with strict visibility rules or larger volume | Power Apps on Dataverse |
| Support for external customers by email, chat and phone | A packaged help desk product |
| Support process tied closely to your own operational data and rules | A custom application |

Packaged help desk products are licensed per agent and bring mature email handling, service-level management and reporting. When the need is standard, especially for customer support, buying is the right decision. The article on [help desk software for small business](/blog/help-desk-software-for-small-business) covers that category.

## When the platform is enough and when custom code is the better choice

The platform is enough for an internal desk where requests come from employees, the categories are stable and the team wants the tool inside Teams. A Power Apps help desk in that setting can be delivered quickly and adjusted by the people who run it.

Custom code is the better choice when tickets are part of a larger operation: a service ticket that must reference a customer's contract, equipment and warranty in another system, field visits that need scheduling, billing that depends on the work done, or a customer portal. At that point ticketing is one module of an operational system, and a database with server-side rules handles it more reliably than lists and flows.

Kadmoon builds both. Through our [Microsoft solutions](/services/microsoft-solutions) service we build in the client's own tenant with Power Apps, Power Automate, SharePoint and Teams, and add custom code where the platform reaches its limit. The scope and the [price](/pricing) are fixed before work starts, from $15,000 to $100,000, with delivery in up to two months, and the client owns everything delivered. Microsoft licensing is separate and depends on the client's plan.

To review a planned or existing Power Apps help desk, [book a 30-minute call](/contact).
