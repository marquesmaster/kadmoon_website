---
title: "Power Pages vs Power Apps: which one fits your project"
description: "Power Pages vs Power Apps compared by audience, data, security, licensing model and customization, with decision criteria for choosing one or both."
category: "Microsoft"
primaryKeyword: "power pages vs power apps"
tags: ["power pages vs power apps", "power apps", "microsoft power apps", "what is power apps", "power apps studio"]
takeaways:
  - "The deciding question is who the users are. Power Apps is for people inside the organization, and Power Pages is for external users such as customers, suppliers and the public."
  - "Power Pages stores its data in Dataverse and controls access with web roles and table permissions, which must be configured deliberately because the site faces the internet."
  - "Many solutions use both: an external site where outside users submit and track records, and an internal app where staff process them, over the same Dataverse tables."
faqs:
  - q: "Is Power Pages part of Power Apps?"
    a: "It began as a feature called Power Apps portals and was later released as a separate product in the Power Platform. It shares Dataverse and the platform's administration with Power Apps, but it has its own design studio and its own licensing model."
  - q: "Can external users use a Power Apps canvas app?"
    a: "Guests from other organizations can be given access to canvas apps under certain conditions, and each one needs an account in your directory and appropriate licensing. This is workable for a small number of known partners. For many external users or anonymous visitors, Power Pages is the product designed for the purpose."
  - q: "Does Power Pages work with SharePoint lists as the data source?"
    a: "Power Pages is built on Dataverse, and its forms, lists and permissions work against Dataverse tables. It can integrate with SharePoint for document storage. If your data lives only in SharePoint lists, plan for moving it to Dataverse or for a different approach."
  - q: "Which one costs more?"
    a: "They are licensed differently. Power Apps is generally licensed per internal user or per app, and Power Pages by the volume of external users. The right comparison depends on user counts and plans, so check current Microsoft licensing terms before deciding."
---

The comparison of Power Pages vs Power Apps comes up when a company on Microsoft 365 wants to build a business application and finds two products that both produce screens over data. They are aimed at different audiences. Power Apps builds applications for people inside the organization. Power Pages builds websites for people outside it. This article explains each product, compares them on the points that affect a project, and gives criteria for choosing one, both or neither.

## What is Power Apps

Microsoft Power Apps is a low-code tool for building internal business applications. It has two main app types.

- **Canvas apps.** The maker designs each screen freely and connects to data through connectors: SharePoint lists, Dataverse, SQL databases and many other services. Canvas apps are built in Power Apps Studio, in the browser. They suit task-focused tools such as inspections, requests and approvals. See [what is a canvas app](/blog/what-is-canvas-app).
- **Model-driven apps.** The app is generated from a Dataverse data model, with forms, views and business process flows. They suit data-heavy back-office work. See [model-driven app vs canvas app](/blog/model-driven-app-vs-canvas-app).

Users sign in with their work accounts and need a license that covers the app. A fuller introduction is in [what is Power Apps](/blog/what-is-power-apps).

## What is Power Pages

Power Pages is a tool for building external-facing websites on top of Dataverse. A site can have public pages that anyone can read and authenticated areas where signed-in users see and edit their own records. Typical uses are customer self-service portals, supplier registration, permit or grant applications, partner portals and event registration.

Sites are built in a design studio with page layouts, forms and lists bound to Dataverse tables. External users sign in through an identity provider, which can be a Microsoft service or another provider that supports standard protocols. Developers can extend sites with templates, JavaScript, a web API and custom components.

## Side-by-side comparison

| Point | Power Apps | Power Pages |
| --- | --- | --- |
| Primary audience | Employees and other internal users | Customers, suppliers, partners, the public |
| Sign-in | Work account in the organization's directory | External identity providers, or anonymous access |
| Data | Many connectors, including SharePoint and Dataverse | Dataverse |
| Interface | App screens, on desktop and mobile | Website pages in a browser |
| Access control | App sharing plus the data source's own security | Web roles and table permissions on each table |
| Licensing model | Per internal user or per app | By volume of external users |
| Extension | Formulas, components, custom connectors, code components | Templates, JavaScript, web API, code components |

Licensing details change. Confirm the current model and prices in Microsoft's documentation before building a business case.

## The points that decide a project

**Audience.** This settles most cases. If every user is an employee with a Microsoft 365 account, the answer is Power Apps. If users are outside the company and too numerous or too anonymous to manage as guests, the answer is Power Pages.

**Data location.** Canvas apps work with data where it already is, including SharePoint lists. Power Pages needs the data in Dataverse. If the process currently runs on lists, an external portal means a data model in Dataverse and the licensing that comes with it. The article [what is Dataverse](/blog/what-is-dataverse) explains what that involves.

**Security.** An internal app sits behind the organization's sign-in. A Power Pages site is on the internet. Every table exposed on the site needs table permissions that define which rows each web role can read, create and change, for example only the records linked to the signed-in contact or that contact's company. A list on a page without correct permissions can expose data to anyone. Security configuration is the part of a Power Pages project that needs the most care and testing.

**Experience.** A canvas app can be shaped into almost any screen flow, including offline use on mobile within limits. A Power Pages site behaves like a website: pages, forms and lists, with multi-step forms for longer submissions. Highly interactive interfaces need custom development in either product.

## Using both together

A common architecture uses the two products over the same data:

1. An external user submits an application or request through a Power Pages form.
2. The record is created in Dataverse.
3. Staff review and process it in a model-driven or canvas app.
4. Power Automate sends notifications and handles approvals.
5. The external user signs in to the site and sees the updated status.

The comparison of Power Pages vs Power Apps then becomes a question of which front end serves which group, with one data model underneath. The data model and the security roles should be designed once, for both.

## Common mistakes

- Giving guest accounts to hundreds of customers to avoid building a portal, then struggling with account management and licensing.
- Building a Power Pages site and treating table permissions as a final step.
- Assuming a canvas app can be published to anonymous users. It cannot.
- Starting with SharePoint lists and discovering late that the portal requires Dataverse.
- Estimating cost from one product's license without counting the other products the solution depends on.
- Expecting a consumer-grade custom design from standard page templates without front-end development.

## When the platform is enough and when custom code is the better choice

The platform is enough when the solution fits its shape: internal forms and approvals in Power Apps, or an external site that lets known users submit and track records in Power Pages. In those cases the built-in authentication, forms and administration save real effort.

Custom code is the better choice when the external site is a product in its own right, with a designed user experience, high traffic, complex pricing or search, payment flows or public content that must perform well in search engines. It is also the better choice when the user volume makes per-user or per-capacity licensing a poor fit, or when the data and logic need to be independent of a single platform. A custom [web application](/services/web-apps) can still authenticate employees with Microsoft 365 and exchange data with Dataverse or SharePoint.

Kadmoon builds on either side of this line. Our [Microsoft solutions](/services/microsoft-solutions) service delivers Power Apps and Power Automate solutions in the client's own tenant, with custom code where the platform reaches its limit, and our team also builds custom web apps when that is the better fit. Scope and [price](/pricing) are fixed before the build starts, between $15,000 and $100,000, with delivery in up to two months, and the client owns the code. Microsoft licensing is separate and depends on the client's plan.

If you are weighing Power Pages vs Power Apps for a specific process, [book a 30-minute call](/contact). We will ask who the users are, where the data lives and what the volumes are, and tell you which option we would choose.
