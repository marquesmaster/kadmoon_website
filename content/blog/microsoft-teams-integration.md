---
title: "Microsoft Teams integration: methods for connecting business systems"
description: "How Microsoft Teams integration works: notifications, tabs, bots, message extensions and Graph, with criteria for choosing a method and the mistakes to avoid."
category: "Microsoft"
primaryKeyword: "microsoft teams integration"
tags: ["microsoft teams integration", "microsoft teams app", "microsoft teams web app", "microsoft teams desktop app"]
takeaways:
  - "Teams integration takes five main forms: notifications into channels, tabs that show an application, bots, message extensions, and back-end automation through Microsoft Graph."
  - "The right method depends on whether people need to be informed, to act on a single item, or to work in a full application without leaving Teams."
  - "Teams should present and route work while the business system remains the system of record, because chat messages are a poor place to store decisions and data."
faqs:
  - q: "What is a Microsoft Teams integration?"
    a: "It is a connection between Teams and another system so that information or actions from that system are available inside Teams. Examples are an alert posted to a channel, an approval card, a tab showing a CRM, or a bot that answers questions from a database."
  - q: "Can a custom application be embedded in Teams?"
    a: "Yes. A web application can be added as a tab in a channel, chat or as a personal app. With single sign-on configured, users open it inside Teams with their Microsoft 365 identity and do not sign in again."
  - q: "Do Teams integrations need a developer?"
    a: "Simple notifications and approvals can be built with Power Automate by a trained business user. Tabs with single sign-on, bots, message extensions and Graph automation require software development and administrator approval."
  - q: "Do integrations work in all Teams clients?"
    a: "Apps built on the Teams platform generally work in the desktop, web and mobile clients, but some capabilities behave differently by client. Test each integration on the devices your staff use, especially phones."
---

Microsoft Teams integration means connecting Teams with the other systems a company runs, so that people can see information and take actions without switching applications. For many employees Teams is open all day, which makes it a practical place to deliver alerts, approvals and small tasks from a CRM, an ERP or an internal tool. This article describes the integration methods, how to choose among them, how apps are deployed and governed, and the mistakes that reduce an integration to noise.

## What is being integrated

A Microsoft Teams integration can serve three different goals, and each leads to a different method.

- **Inform.** People need to know something happened: an order was delayed, a ticket was assigned, a server alarm fired.
- **Act.** People need to make a small decision or enter a small amount of data: approve a request, acknowledge an alert, log a call.
- **Work.** People need the full application: browse records, edit them, run reports.

A fourth goal runs in the opposite direction: other systems controlling Teams itself, such as creating a team with standard channels for each new project.

## The five methods

1. **Notifications to channels and chats.** A system posts a message when an event occurs. The simplest route is a flow in Power Automate that is triggered by the event and posts a message or card. Systems outside the Microsoft ecosystem can call a webhook address that a flow listens on. Microsoft has been moving the older incoming webhook connectors toward flows, so check the current documentation before building on webhooks.

2. **Adaptive cards with actions.** A card is a structured message with fields and buttons. A flow or bot posts a card, a person presses approve or fills in a field, and the response goes back to the source system. The Approvals app in Teams works this way. Cards suit decisions that can be made from the information shown in the message.

3. **Tabs.** A tab displays a web page inside Teams. It can be a SharePoint page or list, a Power Apps app, or a custom web application. A tab can be attached to a channel, shared in a chat or meeting, or installed as a personal app in the left rail. With single sign-on, the application receives the user's Microsoft 365 identity and applies its own permissions.

4. **Bots and message extensions.** A bot is a service that converses in a chat or channel. It can answer questions from a database, collect information step by step, and send proactive messages to a specific person. A message extension adds commands to the message box and to the menu on a message, so a user can search a business system and insert a record as a card, or turn a message into a ticket.

5. **Microsoft Graph automation.** Graph is the API for Microsoft 365. A back-end service uses it to create teams and channels from a template, add members, post messages, schedule meetings, or send a notification to the activity feed. This is how a project system creates a workspace for each new project automatically.

## Choosing a method

| Requirement | Method |
| --- | --- |
| Tell a group that something happened | Channel notification |
| Tell one person and get them to act | Card in a chat or activity feed notification |
| Collect a yes or no decision | Adaptive card or Approvals |
| Use a full application without leaving Teams | Tab with single sign-on |
| Look up records while writing a message | Message extension |
| Guided questions and answers | Bot |
| Create teams, channels or meetings from another system | Graph automation |

Most real integrations combine two or three. A common design has a tab for the full application, cards for approvals, and a personal notification that links directly to the relevant record in the tab.

## Packaging, deployment and governance

In a Microsoft Teams integration, anything beyond a simple flow is delivered as a Microsoft Teams app. An app is a package containing a manifest, which declares the tabs, bots, extensions and permissions, plus icons. The functionality itself is hosted elsewhere: in SharePoint, in Power Apps or on a web server. The package only tells Teams where to find it.

A custom app for one company is published to that organization's app catalog. An administrator reviews it, approves the permissions it requests and uses policies to decide which users see it and whether it is pinned for them. Apps that call Graph with application permissions need administrator consent, and those permissions should be as narrow as possible.

Two practical points:

- **Clients.** The same app runs in the Microsoft Teams desktop app, the web app and the mobile clients, but layout and some features differ. A tab designed for a wide screen may be unusable on a phone.
- **Guests and external users.** Access to apps for guests is more restricted than for employees. If partners or customers must use the integration, verify what they can open.

## Design principles

- **Keep the system of record outside chat.** A decision made on a card must be written to the business system with the user and time. The message is only the interface.
- **Send fewer, better notifications.** A channel that receives every event is muted within a week. Notify on exceptions and on items that need action, and send them to the person responsible.
- **Make every message actionable.** Include the key facts and a link that opens the exact record.
- **Use the user's identity.** Single sign-on and the application's own permission rules prevent a card or tab from showing data the person should not see.
- **Plan for failure.** If the source system cannot post to Teams, the event should be retried and logged, and the user should still find the item in the application.

The broader principles of connecting systems are covered in [system integration](/blog/system-integration).

## Common mistakes

- Posting sensitive data into a broad channel where membership is wider than the audience allowed to see it.
- Building a bot for a task that a form in a tab would handle more simply.
- Posting through a personal account, so notifications stop when that employee leaves.
- Treating a channel conversation as the approval record, with no entry in the underlying system.
- Skipping mobile testing for staff who work mostly on phones.
- Requesting broad Graph permissions for convenience, which an administrator then rightly refuses.

## When the platform is enough and when custom code is better

The platform is enough for notifications, simple approvals and showing existing SharePoint or Power Apps content in a tab. A flow that posts to a channel and the built-in [Teams Approvals app](/blog/microsoft-teams-approvals-app) cover many needs with no development, and many packaged business products already ship their own Teams app, which is the right choice when it does what you need.

Custom code is the better choice when the integration must show data from a system with its own permission rules, when users need a full application inside Teams with single sign-on, when a bot or message extension must search and write to business records, or when teams and channels must be created automatically by another system. These are software projects with authentication, hosting and testing.

Kadmoon builds [business software on Microsoft 365](/services/microsoft-solutions), including applications that run inside Teams in the client's own tenant, and custom [internal tools](/services/internal-tools) that connect to it. Scope and [price are fixed](/pricing) before work starts, from $15,000 to $100,000, with delivery in up to two months and the client owning the code. Microsoft licensing is separate and depends on the client's plan. To plan a Teams integration for one of your systems, [book a 30-minute call](/contact).
