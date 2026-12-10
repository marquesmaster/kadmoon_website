---
title: "Power Automate examples: 12 flows by department, with design notes"
description: "Twelve Power Automate examples for operations, finance, HR, sales and IT, each with its trigger, main steps and the design detail that makes it reliable."
category: "Microsoft"
primaryKeyword: "power automate examples"
tags: ["power automate examples", "power automate", "microsoft power automate", "power automate desktop"]
takeaways:
  - "The most useful flows replace a handoff between people or systems: an approval, a notification, a file being filed, or data being copied from one place to another."
  - "Each example becomes reliable only with design details such as trigger conditions, a status column, failure alerts and an owner that is not a single employee's account."
  - "Flows suit short, linear processes. When several of these examples chain together with shared rules, the process has become an application and should be designed as one."
faqs:
  - q: "What are common examples of Power Automate flows?"
    a: "Common flows include approval routing for requests and documents, saving email attachments to SharePoint, notifying a Teams channel when a record changes, scheduled reminders for due dates, and creating accounts or tasks when a new employee is registered."
  - q: "Which Power Automate examples work with a standard Microsoft 365 plan?"
    a: "Flows that use only standard connectors, such as SharePoint, Outlook, Teams, Forms, Excel and Approvals, are generally covered by the usage rights in Microsoft 365 plans. Flows with premium connectors, HTTP calls or Dataverse need additional licensing. Confirm against your plan."
  - q: "How do I start building one of these flows?"
    a: "Sign in to the Power Automate portal, search the templates for the scenario, create the flow from the closest template, and then adjust each step to your lists, mailboxes and channels. Test it with sample data before turning it on for everyone."
  - q: "What should not be automated with a flow?"
    a: "Processes with many interdependent rules, very high volumes, strict response times or complex error recovery are poor candidates. They are better handled by an application or service designed for the purpose, with flows used for simple steps around it."
---

The Power Automate examples in this article are flows that companies build repeatedly because they remove a manual handoff. Each of the twelve Power Automate examples lists the trigger, the main steps and one design note, since the difference between a flow that works in a demonstration and one that runs for years is usually a small detail. If the tool is new to you, start with [what is Power Automate](/blog/what-is-power-automate).

## Operations

1. **Request intake and approval.** Trigger: a new item in a SharePoint list of requests, submitted through a form. Steps: read the requester's manager, start an approval, write the decision and the approver's comment back to the item, notify the requester. Design note: store the status in a column and update it at each step, so a view of the list shows where every request stands without opening the flow history.

2. **Document review cycle.** Trigger: a file in a library has its status set to ready for review. Steps: send an approval to the reviewers, on approval set the status to approved and record the date, on rejection return it to the author with comments. Design note: use a trigger condition so the flow starts only when the status has that value, and not on every edit to the file.

3. **Inspection follow-up.** Trigger: an inspection record is submitted from a mobile app with a failed item. Steps: create a corrective task, assign it to the area supervisor, post a message with the photo to the team channel. Design note: include a link to the record in every notification so nobody has to search for it.

## Finance

4. **Invoice mailbox filing.** Trigger: an email with an attachment arrives in a shared accounts payable mailbox. Steps: save each attachment to a library, set metadata from the email such as sender and received date, create a row in a tracking list. Design note: filter on file type and size, because email signatures contain images that would otherwise be filed as invoices.

5. **Payment due reminders.** Trigger: a schedule, every morning. Steps: get the items from a list where the due date is within the next few days and the status is open, then send one email per owner with their items. Design note: filter in the query sent to SharePoint instead of retrieving all items and looping, which keeps the flow fast as the list grows.

6. **Expense approval by amount.** Trigger: a new expense item. Steps: a condition on the amount routes small expenses to the manager and larger ones to the manager and then finance. Design note: keep the thresholds in a small configuration list and not inside the flow, so finance can change them without editing the flow.

## Human resources

7. **New hire onboarding.** Trigger: a new row in the new hires list with a start date. Steps: create tasks for IT, facilities and the manager, send a welcome email on the start date, add the person to the right team. Design note: the delay until the start date is better handled by a separate daily scheduled flow than by a long wait inside one run.

8. **Leave requests.** Trigger: a form submission. Steps: start an approval with the manager, on approval add an event to a shared calendar and update the balance list. Design note: decide what happens when the manager does not respond, such as a reminder after some days and an escalation after more.

## Sales and customer service

9. **Lead capture from a web form.** Trigger: a form response or an email from the website. Steps: create the lead in the CRM or a list, assign an owner by territory, notify the owner in Teams. Design note: check for an existing record with the same email before creating a new one.

10. **Customer email triage.** Trigger: an email to a support mailbox. Steps: create a ticket item, send an acknowledgment, post to the support channel. Design note: exclude automatic replies and messages from your own domain, or the acknowledgment can start a mail loop.

## IT and administration

11. **Access request.** Trigger: a request item approved by the data owner. Steps: add the user to a group, record who approved and when, notify the requester. Design note: run the flow under a service account with only the rights it needs, and keep the approval record as evidence for audits.

12. **Legacy system data entry.** Trigger: a cloud flow passes approved records to a desktop flow. Steps: Power Automate Desktop opens the legacy application, signs in, types each record and captures the confirmation number. Design note: screen automation breaks when the application's interface changes, so log every record processed and alert on the first failure.

## Design practices that apply to all twelve

- **Name every action.** Default names such as a numbered condition make a flow unreadable six months later.
- **Handle failure.** Add a branch that runs when a step fails and notifies an owner. Without it, a broken flow is discovered by the people waiting for its result.
- **Control loops.** When a flow processes an array of items, as in the reminder example, filter first and loop over the smallest set possible.
- **Avoid self-triggering.** A flow that updates the same item that triggered it will start itself again unless a trigger condition prevents it.
- **Plan ownership.** A flow created under one employee's account depends on that account. Add co-owners or use a service account.
- **Check connectors against licenses.** Decide which connectors the flow needs and confirm your plan covers them before building.

These Power Automate examples are starting points. More scenarios grouped by business goal are in [Power Automate use cases](/blog/power-automate-use-cases), and the ready-made starting points are discussed in [Power Automate templates](/blog/power-automate-templates).

## When the platform is enough and when custom code is better

A single flow from this list, or a few independent ones, is well within what Microsoft Power Automate handles. The platform is enough when each process is short, the data lives in Microsoft 365 and the volume is moderate.

The situation changes when the flows start depending on each other. A company that runs intake, approval, purchasing, invoicing and reminders as fifteen connected flows across eight lists has built an application out of parts that were not designed as one. Rules are duplicated across flows, a change in one list breaks three others, and nobody can see the whole process. At that point a designed system is the better choice: one data model, the rules in one place, and tested code for the parts that carry volume or money.

Kadmoon builds [business software on Microsoft 365](/services/microsoft-solutions) in the client's own tenant, using Power Automate for the steps it handles well and custom code where the platform reaches its limit. Scope and [price are fixed](/pricing) before work starts, from $15,000 to $100,000, with delivery in up to two months and the client owning the result. Microsoft licensing is separate and depends on the client's plan. To review which of your processes belong in flows, [book a 30-minute call](/contact).
