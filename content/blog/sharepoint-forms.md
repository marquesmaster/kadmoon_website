---
title: "SharePoint forms: the options, their limits and how to choose"
description: "A practical guide to SharePoint forms: the built-in list form, Microsoft Forms, Power Apps forms and coded forms, with the limits of each and common mistakes."
category: "Microsoft"
primaryKeyword: "sharepoint forms"
tags: ["sharepoint forms", "sharepoint", "microsoft sharepoint", "sharepoint software"]
takeaways:
  - "There are four ways to build a form on SharePoint: configure the built-in list form, collect answers with Microsoft Forms, customize the form with Power Apps, or write a coded form."
  - "The built-in list form covers more cases than most teams expect, because columns can be hidden, ordered, validated and shown conditionally without any extra tool."
  - "The form is only the entry point. The columns, permissions and workflow behind it decide whether the process works."
faqs:
  - q: "Does SharePoint have a form builder?"
    a: "Every SharePoint list has a form generated from its columns, and that form can be configured. For more control over layout and logic, the list form can be customized with Power Apps. Microsoft Forms is a separate survey tool that can send its answers to a list through Power Automate."
  - q: "Can people outside the company fill in a SharePoint form?"
    a: "A list form requires access to the list, which usually means an account in the tenant or a guest account. For anonymous or public submissions, a common pattern is a Microsoft Forms form or a web form that writes to the list through a flow. Confirm what your tenant's sharing settings allow."
  - q: "Is InfoPath still an option for SharePoint forms?"
    a: "InfoPath is a legacy product that Microsoft has been retiring. New forms should not be built on it, and existing InfoPath forms should be planned for replacement. Check the current Microsoft documentation for the retirement dates that apply to your environment."
  - q: "Do Power Apps forms on SharePoint lists need an extra license?"
    a: "Customizing a list form with Power Apps using SharePoint as the data source is generally covered by Microsoft 365 plans that include Power Apps. Connecting to premium data sources changes the licensing. Verify against the current Microsoft licensing documentation for your plan."
  - q: "Can you put Microsoft Forms on SharePoint?"
    a: "Yes. A modern SharePoint page has a Microsoft Forms web part that can embed a form to collect responses or display its results. The responses are stored in Microsoft Forms, not in a SharePoint list. To have each response create a list item, a Power Automate flow is added between the form and the list."
  - q: "Is SharePoint still relevant in 2026?"
    a: "Yes. SharePoint remains part of Microsoft 365, and it stores the files of Microsoft Teams channels, so organizations on Microsoft 365 use it whether or not staff visit SharePoint sites directly. Lists, document libraries and intranet pages are still current features, and list forms can still be customized as described in this article."
  - q: "What are the disadvantages of using SharePoint?"
    a: "SharePoint needs design and ownership. Sites, lists, columns and permissions have to be planned, and without governance content spreads across many sites and becomes hard to find. Lists also have practical limits on very large data volumes and complex relationships between records, so a process with heavy logic or many related tables can outgrow them."
---

SharePoint forms are the screens people use to add and edit items in a list or to submit a request that ends up in one. There are several ways to build SharePoint forms, and they differ in effort, flexibility and maintenance. This article describes the four options, what each does well, where each stops, and how to choose for a given process.

## How a form relates to a list

In SharePoint, the data lives in a list or a document library. A list is a table: each column is a field, and each item is a row. The form is the screen that writes to that table. This means most form decisions are really list decisions. Required fields, choice values, default values and validation rules are properties of the columns, and they apply no matter which form writes the data.

Design the list first. Decide the columns, their types, which are required and who can see or edit items. A form built on a poorly designed list will need rework when the process changes. The article on [SharePoint lists](/blog/sharepoint-lists) covers the column types and their behavior.

## Option one: the built-in list form

Every list has a form generated from its columns. It opens when a user creates or edits an item. Without any other tool, the form can be adjusted in several ways from the form's own configuration options:

- **Show, hide and reorder columns.** Fields that users should not fill in, such as an internal status, can be hidden from the form.
- **Conditional display.** A column can be shown or hidden based on a formula that reads other fields. For example, a field for the reason appears only when the request type is an exception.
- **Column validation.** A column can reject values that break a rule, such as an end date before a start date.
- **Layout formatting.** The header, footer and body sections of the form can be arranged with JSON formatting, which allows grouping fields into sections.

The built-in form is fast, works on mobile, and needs no maintenance beyond the list itself. Its limits are layout control, multi-step screens, and logic that reads data from other lists.

Microsoft has also added a forms feature inside Microsoft Lists that lets a list owner publish a simple form for collecting new items. Features of this kind change often, so check what the list toolbar offers in your tenant today.

## Option two: Microsoft Forms

Microsoft Forms is a survey and quiz tool. It is not a list form, but it is often used as the front end for a list, with a Power Automate flow that takes each response and creates a list item.

It fits when the people submitting should not have access to the list, when the audience is wide, or when the submission is a one-time request with no later editing. It supports branching, so later questions can depend on earlier answers.

The limits are clear. A response cannot be edited as a list item is edited, the form cannot look up live data from a list, and the flow in the middle is one more component to monitor. If the flow fails, the response exists in Forms and never reaches the list.

## Option three: Power Apps

Power Apps gives much more control, in two forms.

**A customized list form.** From the list, the owner can open the form in Power Apps and replace the built-in form with a custom one. It stays attached to the list and opens in the same place. It allows conditional logic, calculated values, lookups to other lists, and a layout with tabs or sections.

**A standalone canvas app.** A separate app that reads and writes to one or more lists. It suits processes with several screens, such as a request with line items, or a mobile inspection with photos. The article on [Power Apps forms](/blog/power-apps-forms) goes into the form controls and their modes.

Power Apps is the right step when the built-in form cannot express the logic. It adds maintenance: the app has an owner, versions and connections, and someone must understand it. It also has a performance characteristic called delegation. Queries that the data source cannot process are evaluated in the app on a limited number of rows, so filters on large lists must be written with care.

## Option four: a coded form

Developers can build forms with the SharePoint Framework, which runs custom code inside SharePoint pages and lists, or build a separate web application that writes to SharePoint through its APIs. This option gives full control over the interface, validation and performance.

It is justified when the form is used heavily, has complex rules, must work with data in systems outside Microsoft 365, or has to serve external users at scale. It requires developers and a deployment process.

## Choosing between the options

| Need | Suggested option |
|---|---|
| Simple data entry by team members | Built-in list form |
| Some fields appear only in certain cases | Built-in form with conditional formulas |
| Submissions from a wide audience with no list access | Microsoft Forms with a flow |
| Lookups, calculations, sections or tabs | Power Apps customized form |
| Several screens, line items, mobile use with photos | Standalone canvas app |
| Heavy use, complex rules, external systems | Coded form or custom application |

Start with the simplest option that meets the requirement. Moving up later is possible because the data stays in the list.

## Common mistakes

The same problems recur across SharePoint forms, whichever tool was used to build them.

- **Building the form before the list.** Columns are added in a hurry, with text fields where choice or lookup columns were needed, and reporting becomes unreliable.
- **Using the form as the only control.** A field hidden on the form can still be edited in grid view or through a flow. Rules that must hold belong in column validation, permissions or the workflow.
- **Ignoring permissions.** By default, anyone who can add items can often see everyone else's items. Lists that hold sensitive requests need item-level settings or a different design.
- **Customizing with Power Apps when configuration was enough.** A customized form has to be maintained. Many requests for a custom form are solved by hiding columns and adding one conditional formula.
- **No plan for what happens after submission.** A form without a status column, an owner and a notification is a mailbox nobody reads. Pair it with a flow, as described in [Power Automate for SharePoint](/blog/power-automate-for-sharepoint).

## When the platform is enough and when custom code is the better choice

For internal requests, registrations, checklists and approvals used by employees, the built-in form or a Power Apps form on a list is usually enough, and it keeps everything inside tools the company already has.

Custom code is the better choice when the form is the front of a larger system: many related records, pricing or eligibility rules, external users with their own accounts, high volume, or integration with an ERP or CRM. At that stage a list is being used as a database for an application it was not designed to run.

Kadmoon builds [Microsoft 365 solutions](/services/microsoft-solutions) in the client's tenant, including lists, forms and flows, and writes custom code where the platform reaches its limit. Each project has a fixed scope agreed before work starts, the [pricing](/pricing) page explains how builds are charged, and Microsoft licensing remains separate. To review a process that is currently running on email and spreadsheets, [book a 30-minute call](/contact).
