---
title: "SharePoint intranet: structure, governance and where it stops"
description: "How a SharePoint intranet is put together: site types, hubs, navigation, news, permissions and governance, plus the mistakes that leave intranets unused."
category: "Microsoft"
primaryKeyword: "sharepoint intranet"
tags: ["sharepoint intranet", "microsoft sharepoint", "sharepoint", "sharepoint software"]
takeaways:
  - "An intranet on SharePoint is a set of communication sites grouped under hubs, with one home site, shared navigation, news and search, all inside the Microsoft 365 tenant."
  - "The technical setup is the short part of the project. Content ownership, a review schedule and a clear navigation model decide whether employees keep using it."
  - "Standard pages and web parts cover publishing and document access. Transactional features such as requests, bookings and dashboards over business data usually need Power Apps or custom code."
faqs:
  - q: "Is SharePoint good for an intranet?"
    a: "For a company that already uses Microsoft 365, it is the natural choice, because the sites, permissions, search and Teams integration are already included in the plan. It is less suitable when most employees have no Microsoft 365 account or when the intranet must work as a heavily branded, custom-designed site."
  - q: "What is the difference between a communication site and a team site?"
    a: "A communication site is for publishing to a wide audience, with few authors and many readers. A team site is for a group working together, and is normally connected to a Microsoft 365 group and often a team in Teams. An intranet is mostly built from communication sites."
  - q: "How long does it take to build an intranet in SharePoint?"
    a: "A basic structure with a home site, a few hubs and department sites can be set up quickly. Most of the elapsed time goes to deciding the structure, collecting and rewriting content, and assigning owners. The schedule depends far more on the organization than on the platform."
  - q: "Can the intranet be opened inside Microsoft Teams?"
    a: "Yes. Microsoft provides a way to surface the home site and its navigation inside Teams. The product and feature names in this area have changed several times, so check the current Microsoft documentation for how it is configured today."
  - q: "Is Microsoft SharePoint an intranet?"
    a: "SharePoint is a platform, and an intranet is one of the things commonly built on it. A new SharePoint environment is not an intranet by itself. It becomes one when the company sets up a home site, communication sites, navigation, news and permissions for its own structure and content."
  - q: "How do you log in to SharePoint?"
    a: "You sign in with your Microsoft 365 work or school account. Open the address of the SharePoint site in a browser, or sign in to the Microsoft 365 home page and select SharePoint from the app launcher. Access to each site then depends on the permissions your account has been given."
  - q: "How to get a SharePoint site in Teams?"
    a: "Every team in Microsoft Teams already has a SharePoint site behind it, where the channel files are stored. To show other SharePoint content in a channel, add a tab and choose the SharePoint option, then select the page, list or document library. Members still need permission on the source site to see the content."
---

A SharePoint intranet is an internal website built from the sites, pages and libraries that come with Microsoft 365. For companies already on Microsoft SharePoint it is usually the first option considered, because the content, the permissions and the search are already in the same tenant as email and Teams. This article explains the building blocks, how to plan the structure, what governance is needed, and where the standard platform stops.

## What an intranet has to do

Before looking at features, it helps to list the jobs the intranet has. In most companies they are:

- Publish company news and announcements to the right audience.
- Give one place to find policies, procedures, templates and forms.
- Help people find a colleague, a department or the owner of a process.
- Provide entry points to the tools employees use, such as HR, expenses and IT support.
- Give each department a space to publish what the rest of the company needs from it.

An intranet that does these five things reliably is useful. Most failures come from trying to do more before these work.

## The building blocks

**Communication sites.** These are the publishing sites. A small group of authors creates pages and news, and a large group reads them. Each department or topic normally gets one.

**The home site.** One communication site is designated by an administrator as the home of the intranet. It becomes the landing page and the default search scope for the organization.

**Hub sites.** A hub groups related sites. Sites associated with a hub share its navigation and theme, and news and search can roll up across them. A company might have hubs for HR, operations and each business unit. Association can be changed later, which is the main advantage over the nested subsites used in older versions.

**Pages and web parts.** Pages are built from sections and web parts: text, images, document lists, news, quick links, people, embedded lists and others. The catalog changes often, so check what is currently available. The article on the [SharePoint web parts list](/blog/sharepoint-web-parts-list) describes the common ones.

**News.** A news post is a page with publishing dates that appears in news web parts, in the hub and on the home site. Posts can be targeted so that an audience sees the items relevant to it.

**Libraries and lists.** Policies and templates live in document libraries, with metadata and version history. Structured information such as office locations or a contacts directory lives in lists.

## Planning the structure of a SharePoint intranet

The usual mistake is to copy the organization chart. Employees look for information by task, such as requesting leave or finding the travel policy, and seldom by the department that owns it. A structure that works tends to follow these rules:

1. Keep the site structure flat. Create one site per department or major topic, and group them with hubs.
2. Design the global navigation around what employees need to do, with links into the sites that own the content.
3. Decide where each type of document lives once. A policy should exist in one library and be linked from other places, never copied.
4. Use audience targeting for news and navigation where content applies only to some groups, such as one country or one business unit.
5. Use metadata on libraries for document type, owner and review date, so pages can show filtered lists of current documents.

If you are starting from zero, [how to create a SharePoint site](/blog/how-to-create-a-sharepoint-site) covers the first steps, and [SharePoint intranet examples](/blog/sharepoint-intranet-examples) shows page patterns by department.

## Permissions

An intranet is mostly read-only for most people. The simple model is that all employees are visitors on every communication site, a small group of members can edit each site, and one or two owners manage it. Restricted content, such as management or HR case material, belongs in a separate site with its own membership. Breaking inheritance on individual pages and folders inside a public site makes the intranet hard to audit and produces search results that confuse people.

Search respects permissions, so a user only sees results for content the user can open. This also means that content shared too widely anywhere in the tenant will show up in search. A permissions review before launch is worth the time.

## Governance

Governance is a short set of decisions written down and applied:

- Who can create sites, and how a new site is requested.
- Who owns each site and each main page, by name.
- How often content is reviewed, and what happens to pages nobody has reviewed.
- Naming, branding and page layout standards.
- Who approves news before it is published to the whole company.

Without these, the intranet fills with outdated pages, employees stop trusting it, and they go back to asking in chat. The platform supports the process with page approval, scheduling and version history, but the ownership has to be assigned by the company.

## Where the standard platform stops

Standard SharePoint software covers publishing, documents and navigation well. The limits appear when the intranet is expected to behave like an application:

- **Requests and transactions.** A leave request, an equipment order or an expense claim needs a form, routing, status and history. That is a list with Power Apps and Power Automate, or a separate system, linked from the intranet.
- **Business data.** A page that shows live orders, project status or stock from another system needs an integration and usually a custom web part.
- **Design freedom.** Pages follow the platform's section layouts and themes. A fully custom visual design requires development with the SharePoint Framework and continuing maintenance.
- **External audiences.** Partners and customers can be invited as guests, but a portal for many external users is a different product decision.
- **Employees without accounts.** Frontline staff without a Microsoft 365 license cannot sign in, which changes the licensing and the design.

For a comparison with other product categories, see [intranet software](/blog/intranet-software).

## When the platform is enough and when custom code is the better choice

If the goal is news, policies, department pages and links to the tools people use, the standard platform is enough, and adding custom development would only add maintenance. A packaged intranet product layered on SharePoint can also be the right decision for a company that wants prebuilt templates and has no internal owner for the design.

Custom work is justified when the intranet has to carry processes: request and approval tools, onboarding that creates accounts and tasks, a project or client directory fed by other systems, or dashboards over operational data. Those are applications that happen to be opened from the intranet.

Kadmoon builds that application layer as part of its [Microsoft solutions](/services/microsoft-solutions) service, in the client's own tenant, with custom code where SharePoint, Power Apps and Power Automate reach their limit. Projects have a fixed scope and a [fixed price](/pricing) between $15,000 and $100,000, and are delivered in up to two months following the steps in [our method](/method). The client owns everything that is built. Microsoft licensing is separate and depends on the client's plan.

To review a SharePoint intranet plan or an existing site that employees are not using, [book a 30-minute call](/contact).
