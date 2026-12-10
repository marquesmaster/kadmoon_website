---
title: "Power Apps templates: what they include and how to adapt them"
description: "How Power Apps templates work, what types exist, how to evaluate one before adopting it, the steps to adapt it to your data, and when to start from blank."
category: "Microsoft"
primaryKeyword: "power apps templates"
tags: ["power apps templates", "power apps", "microsoft power apps", "power apps studio", "what is power apps"]
takeaways:
  - "A Power Apps template is a working sample app with its own screens, formulas and sample data, meant to be studied and adapted, not deployed as it is."
  - "The main work in adopting a template is replacing its data source and checking that its formulas still behave correctly with real volumes."
  - "Templates are valuable for learning patterns and for simple processes. A process with its own rules is usually faster to build from blank on a designed data model."
faqs:
  - q: "Where do I find Power Apps templates?"
    a: "They are offered when you create a new app in the Power Apps maker portal, alongside the options to start from data or from blank. Microsoft also publishes sample apps and solutions in its documentation and in Teams. The selection changes over time."
  - q: "Are Power Apps templates free?"
    a: "The templates Microsoft provides carry no separate charge, but running the resulting app requires the appropriate Power Apps usage rights or licenses. A template that uses Dataverse or a premium connector needs premium licensing for its users."
  - q: "Can I customize a template?"
    a: "Yes. A template creates a normal app in your environment that you edit in Power Apps Studio. You can change screens, formulas, branding and data sources without restriction."
  - q: "Should I use a template for a production app?"
    a: "Only after replacing the sample data with a proper data source, reviewing every formula, testing with realistic volumes and removing the screens you do not need. For processes with specific rules, building from blank is often cleaner."
---

Power Apps templates are prebuilt sample applications that Microsoft and other publishers provide as a starting point for a new app. Choosing one creates a working copy in your environment, with screens, navigation, formulas and sample data already in place. This article explains what Power Apps templates contain, the types you will encounter, how to judge one before investing time in it, the steps to adapt it, and the cases where starting from blank is the better decision.

## What a template contains

A template is a regular app that someone else built. When you create an app from it, you receive:

- **Screens and navigation.** A browse screen, a detail screen, an edit form, sometimes a dashboard or a confirmation screen.
- **Formulas.** Power Fx expressions that filter galleries, validate input, submit forms and move between screens.
- **A data source.** Usually sample data. Depending on the template it may be a workbook stored in cloud storage, a set of SharePoint lists, or Dataverse tables.
- **Styling.** Colors, fonts and a layout designed for a phone or a tablet.

Nothing in it is locked. The copy opens in Power Apps Studio like any other app, and every control and formula can be changed.

## The types you will find

The catalog changes often, so this section describes categories and not specific names.

- **Canvas app templates.** Offered in the maker portal when creating an app. Typical subjects are expense reports, leave requests, inspections, help desk tickets, asset checkout and event registration.
- **Start from data.** Strictly a generator and not a template. You point Power Apps at a SharePoint list or a table and it produces a three-screen app for browsing, viewing and editing records. This is often the most useful starting point because the app is connected to your real data from the first minute.
- **Model-driven sample apps.** Sample solutions built on Dataverse that show how tables, forms, views and business process stages fit together.
- **Teams sample apps.** Apps published by Microsoft for use inside Teams with Dataverse for Teams, installed into a team and then customized.
- **Community and vendor solutions.** Packages shared by other makers or sold by vendors, imported as solutions.

Microsoft has added AI-assisted creation, where you describe the app and a draft is generated. The result should be treated like a template: a draft to review, and not a finished application.

## How to evaluate a template

Before adopting one, open it and check five things.

1. **The data source.** Find out where the sample data lives. A template built on a workbook needs to be moved to lists or Dataverse before real use, because a workbook is a poor data source for several simultaneous users.
2. **The connectors.** List every connection the app uses. A premium connector or Dataverse changes the licensing for every user of the app.
3. **Delegation.** Look for the warnings the studio shows on formulas that cannot be delegated to the data source. With sample data of fifty rows everything works. With several thousand rows, a non-delegable filter returns incomplete results without any error message.
4. **Formula quality.** Templates are written to demonstrate features. Some use many global variables and long formulas that are hard to maintain.
5. **Fit.** Compare the template's process with yours step by step. If more than half of the screens need to change, the template is a reference and not a base.

## Adapting a template step by step

A sensible order of work is the following.

1. Create the app from the template in a development environment, not in production.
2. Run it with the sample data and write down what each screen does.
3. Design your own data structure: the lists or tables, the columns and their types, and the relationships.
4. Add your data source to the app and repoint each gallery and form to it. Expect formula errors where column names differ, and fix them one by one.
5. Remove the sample data source and any screens you will not use.
6. Rewrite filters that are not delegable.
7. Apply your branding and check the layout on the devices people will use.
8. Add a flow where the process needs one, such as an approval or a notification.
9. Test with several users and with a realistic number of records.
10. Share the app with the right group and confirm that everyone has permission to the underlying data.

Step four is where most of the effort goes. Form patterns that help at this stage are covered in [Power Apps forms](/blog/power-apps-forms).

## Templates compared with starting from blank

| Situation | Better start |
| --- | --- |
| Learning how galleries, forms and navigation work | Template |
| A simple, common process close to the template | Template |
| You already have a list or table with real data | Start from data |
| A process with specific rules, roles and statuses | Blank, on a designed data model |
| An app that must match a defined visual design | Blank |

Experienced builders use Power Apps templates mainly as a library of patterns. They open one to see how a signature capture or an offline pattern was implemented, and reproduce the idea in their own app. Real applications built this way are described in [Power Apps examples](/blog/power-apps-examples).

## Common mistakes

- Putting a template into production still connected to its sample workbook.
- Keeping every screen of the template, including the ones nobody uses, which confuses users and slows the app.
- Ignoring delegation warnings because the test data is small.
- Sharing the app without sharing the data source, so users see errors or empty screens.
- Building directly in the default environment with no copy or version to return to.

## When the platform is enough and when custom code is better

A template, adapted with care, is enough for a contained internal process: a request form, an inspection checklist, a simple tracker. If you are new to the tool, [what is Power Apps](/blog/what-is-power-apps) explains the basics. When a packaged product already covers the need, such as an established help desk tool, buying it is usually better than adapting a template into something similar.

Custom code is the better choice when the application has many related entities and complex rules, serves external users, needs an interface that canvas apps handle poorly, or would require premium licenses for a large number of occasional users. In those cases the starting point should be a system designed for the process.

Kadmoon builds [business software on Microsoft 365](/services/microsoft-solutions) in the client's tenant. We work the same way a good template works, at a larger scale: each build starts from a proven base and is tailored to how the client operates. Scope and [price are fixed](/pricing) before work begins, from $15,000 to $100,000, with delivery in up to two months and the client owning the result. Microsoft licensing is separate. To review a process and decide between a template, a platform build and custom code, [book a 30-minute call](/contact).
