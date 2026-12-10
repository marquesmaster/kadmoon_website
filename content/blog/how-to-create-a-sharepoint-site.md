---
title: "How to create a SharePoint site: steps, choices and mistakes"
description: "How to create a SharePoint site step by step: choosing team or communication site, naming, permissions, access requests, and setup before inviting users."
category: "Microsoft"
primaryKeyword: "how to create a sharepoint site"
tags: ["how to create a sharepoint site", "sharepoint site", "how to start a sharepoint site", "request access to sharepoint site"]
takeaways:
  - "The first decision is the site type: a team site for a group that works together, or a communication site for content that most people only read."
  - "The site name sets the web address and, for team sites, a group email alias, so it should be chosen carefully before creation."
  - "Permissions, access request settings and the library structure should be configured before the first users are invited."
faqs:
  - q: "Who can create a SharePoint site?"
    a: "By default, most licensed users in a Microsoft 365 tenant can create sites from the SharePoint start page. Administrators can restrict this. If you do not see the option to create a site, your organization has probably limited it and you need to ask your IT administrator."
  - q: "What is the difference between a team site and a communication site?"
    a: "A team site is for a group of people who all contribute, and it is usually connected to a Microsoft 365 group with a shared mailbox and calendar. A communication site is for publishing: a small number of authors and a large number of readers."
  - q: "Why do users see a message that they need permission to access the site?"
    a: "The message appears when a signed-in user opens a site, library or file they have not been granted. Depending on the site settings, they can send an access request to the owners, who approve or decline it."
  - q: "Can a SharePoint site be used as a public website?"
    a: "SharePoint Online is designed for internal sites and controlled external sharing, not for public websites open to anonymous visitors. A public site is normally built on a web platform intended for that purpose."
  - q: "What is the difference between a SharePoint page and a site?"
    a: "A site is the container: it has its own address, permissions, document libraries, lists and navigation. A page is one piece of content inside a site, built from web parts such as text, images and document views. A site normally holds many pages, and each page inherits the permissions of its site unless they are changed."
  - q: "Can I create my own personal SharePoint site?"
    a: "It depends on the organization's settings. If the administrator allows self-service site creation, any licensed user can create a team or communication site and becomes its owner. If it is disabled, sites are requested through IT. For personal files, each user already has a OneDrive, which is the individual storage space in Microsoft 365."
  - q: "What are the two types of SharePoint sites you can create?"
    a: "The two main types are team sites and communication sites. A team site is for a group that works together on documents and lists, and is usually connected to a Microsoft 365 group. A communication site is for publishing news and information to a wide audience where few people edit and many read."
---

This guide explains how to create a SharePoint site in SharePoint Online, from the choice of site type to the settings worth configuring before anyone is invited. Knowing how to create a SharePoint site takes a few minutes. Creating one that stays organized takes a little planning, and most of this article is about that part. Microsoft renames buttons and rearranges screens fairly often, so the steps describe what you do and where, without relying on exact labels.

## Decide before you click

Three decisions are hard to change later.

**Site type.** A team site is for a group that works on shared files and lists. It is normally connected to a Microsoft 365 group, which also provides a shared mailbox, a calendar and, optionally, a team in Microsoft Teams. A communication site is for content that a few people publish and many people read, such as an HR portal or a company news site. Converting one type into the other is not a simple switch.

**Name and address.** The name you type becomes the site's web address and, for a team site, the group's email alias. Renaming the title later is easy. Changing the address is possible for administrators but can break saved links. Use a short name that will still make sense in two years, and follow a naming convention if the company has one.

**Whether a site is needed at all.** If a team already exists in Microsoft Teams, it already has a site in SharePoint. Creating a second one for the same group splits the files across two places.

## How to create a SharePoint site: the steps

1. Sign in to Microsoft 365 and open SharePoint from the app launcher. This opens the SharePoint start page.
2. Choose the option to create a site, near the top of the start page. If the option is missing, site creation has been restricted by your administrator.
3. Select the site type: team site or communication site. Current versions of SharePoint then offer a set of templates. A template only adds starter pages and web parts, so the choice is not critical.
4. Enter the site name. Check the address and group email that SharePoint proposes, and edit them if needed.
5. Set the privacy option for a team site. Private means only members can open it. Public means anyone in the organization can. Choose a language if asked, since the default language of a site cannot easily be changed afterward.
6. Add owners and members, or skip this and add them once the site is prepared.
7. Finish. The site opens with a home page, a default document library and a few standard lists.

People searching for how to create a SharePoint website often expect a public site. What these steps produce is an internal site, visible only to signed-in people who have been granted access.

## Set up the structure before inviting people

An empty site invites everyone to create folders in their own way. Spend an hour on structure first.

- **Libraries.** Create separate document libraries for content with different permissions or different metadata, for example contracts, procedures and working files. Avoid one library with a deep folder tree.
- **Columns.** Add metadata columns such as document type, client or status, and create views that filter and group by them.
- **Lists.** Add the lists the team needs, such as an issue log or a request tracker. The steps are in [how to create a SharePoint list](/blog/how-to-create-a-sharepoint-list).
- **Navigation.** Edit the site navigation so the main libraries, lists and pages are one click away, and remove links nobody will use.
- **Home page.** Replace the template content with what the team needs to see first. Building and editing pages is covered in [SharePoint page](/blog/sharepoint-page).

## Permissions and access requests

Every site in SharePoint has three default groups: owners with full control, members who can edit, and visitors who can read. On a group-connected team site, membership of the Microsoft 365 group drives the first two.

Keep at least two owners so the site is not orphaned when one person leaves. Grant access to groups of people, not to a long list of individuals, where possible. Break permission inheritance on a library or folder only when there is a clear reason, and write down where you did it.

When someone without access opens a link, they see a message that they need permission to access the site. Site settings control what happens next: whether the person can request access to the SharePoint site, and who receives the request. Point the requests to the owners or to a monitored mailbox. If the request goes to a person who has left, nobody answers and users assume the site is broken.

External sharing with people outside the company is governed first at the tenant level and then per site. If the site will hold regulated or confidential data, confirm the sharing settings with your IT administrator and your compliance advisers before opening it.

## Common mistakes

- **Creating a site per person or per small task.** The result is hundreds of sites with no owner. A list or a library inside an existing site is often enough.
- **Choosing public privacy by accident.** A public team site is readable by the whole organization.
- **Unique permissions everywhere.** Item-level permissions on many files make the site slow to administer and hard to audit.
- **Skipping the hub.** In a company with many sites, associating related sites to a hub gives shared navigation and search. Planning this is part of a [SharePoint intranet](/blog/sharepoint-intranet).
- **No lifecycle.** Project sites should have an end: archive or delete them when the project closes, according to the company's retention rules.

## When the platform is enough and when custom code is better

For a team that needs shared documents, a few lists and a home page, a site created through the steps above is enough, and no development is required. When the site has to carry a process, such as requests with approvals or a client onboarding checklist, Power Apps forms and Power Automate flows on top of its lists usually cover the need.

Custom code is the better choice when the process needs a relational data model, complex rules, high volumes or access for external customers. Then the site remains the place for documents, and the application runs on its own database with integration to Microsoft 365.

Kadmoon builds these solutions inside the client's own tenant through its [Microsoft solutions](/services/microsoft-solutions) service, adding custom code where the platform reaches its limit. Scope and price are fixed before work begins, as described on the [pricing](/pricing) page, and delivery follows the steps in [how we work](/method). Microsoft licensing is separate and depends on your plan.

If you are planning a set of sites or an application on SharePoint, [book a 30-minute call](/contact) and we will review the structure with you.
