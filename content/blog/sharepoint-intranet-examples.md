---
title: "SharePoint intranet examples: eight page patterns that work"
description: "SharePoint intranet examples by page pattern: home page, HR hub, policy center, IT help, onboarding and project sites, with the parts each one uses."
category: "Microsoft"
primaryKeyword: "sharepoint intranet examples"
tags: ["sharepoint intranet examples", "sharepoint as intranet", "intranet on sharepoint", "sharepoint for intranet"]
takeaways:
  - "Useful intranet examples are patterns: a page with a defined audience, a defined job and a specific set of lists, libraries and web parts behind it."
  - "Most of the patterns need only standard features. The ones that take requests or show data from other systems need Power Apps, Power Automate or custom code."
  - "A pattern copied without an owner and a review date becomes outdated within months, whatever it looked like at launch."
faqs:
  - q: "Where can I see real SharePoint intranets?"
    a: "Intranets are internal, so companies seldom publish theirs. Microsoft offers sample sites and templates that can be provisioned into a tenant to see how pages are assembled. Patterns like the ones in this article are a more reliable guide than screenshots, because they explain what sits behind the page."
  - q: "Do these examples require custom development?"
    a: "Most do not. News, document libraries, lists, quick links and people web parts are standard. Development is needed for request tools, data pulled from other systems and layouts outside the standard page sections."
  - q: "How many sites does a small company intranet need?"
    a: "A company of modest size can start with a home site and a handful of communication sites, for example HR, IT and operations, grouped under one hub. It is easier to add sites later than to merge sites that were created too early."
  - q: "Can the same intranet serve several countries or business units?"
    a: "Yes. Hubs group sites by unit or region, audience targeting shows each group its own news and links, and pages can be published in more than one language. The structure should be agreed before content is written."
---

Searches for SharePoint intranet examples usually return screenshots of polished home pages. A screenshot shows the surface and says nothing about the lists, libraries and permissions that make the page useful. This article describes eight patterns found in working intranets, each with its purpose, the components behind it and the point where standard features stop. None of them describes a specific company. They are common structures that can be built in any Microsoft 365 tenant.

## How to read these SharePoint intranet examples

Each pattern answers three questions: who the page is for, what the person is trying to do, and where the content comes from. When using SharePoint as intranet platform, the page is only a view. The content lives in a library, a list or a news post that someone owns. If you cannot name the source and the owner for a section of a page, that section will go out of date.

For the underlying structure of sites and hubs, see [SharePoint intranet](/blog/sharepoint-intranet).

## Publishing patterns

### 1. The company home page

**Audience:** every employee. **Job:** see what is new and reach the tools used each day.

The top of the page carries company news from a news web part, limited to a few current items. Below it, quick links point to the tools employees use most: time off, expenses, IT support, the directory. A third section shows upcoming events from a calendar list.

What makes it work is restraint. The home page links to departments and does not try to hold their content. Audience targeting shows location-specific news to the people in that location.

### 2. The HR hub

**Audience:** every employee, with HR staff as authors. **Job:** find the answer to an HR question without sending an email.

The page is organized by life event and task: starting, pay, time off, benefits, performance, leaving. Each section links to a page with the explanation, the policy document and the form. Policies come from a single library with metadata for topic and review date. A frequently asked questions section is fed by a list, so HR can edit an answer without editing the page.

Confidential HR case files do not belong on this site. They go in a separate, restricted site.

### 3. The policy and procedure center

**Audience:** every employee, plus auditors. **Job:** find the current, approved version of a document.

One document library holds all controlled documents, with columns for document type, owner, department, approval date and next review date. Content approval is turned on, so a draft is not visible to readers until it is approved. Views show documents by department and by type, and a view for owners lists documents whose review date is approaching. A flow reminds each owner before that date.

This pattern is a small document management process. Larger versions are covered in [SharePoint document management system](/blog/sharepoint-document-management-system).

### 4. The department site

**Audience:** the rest of the company. **Job:** understand what the department does and how to work with it.

The typical page has a short description of the department's services, a people web part with the contacts by role, the documents other teams need from it, and its news. The department's internal working files stay in its team site, connected to Teams, and are not mixed into the public site. Keep the two apart when building an intranet on SharePoint.

## Patterns that carry a process

### 5. The IT help center

**Audience:** every employee. **Job:** fix a common problem or open a request.

The page starts with how-to articles grouped by topic. Service status is a short list that IT updates when there is an incident. The request button is where the standard platform ends. A simple version links to a list form. A proper version is an app with categories, assignment and status tracking, which is described in [Power Apps help desk](/blog/powerapps-help-desk).

### 6. The onboarding site

**Audience:** new hires and their managers. **Job:** know what to do in the first days and weeks.

Pages are arranged by time: before the first day, first day, first week, first month. Each has a checklist, the people to meet and links to training. A list tracks onboarding tasks per new hire, with the responsible person and due date. When a new-hire item is created, a flow generates the tasks for IT, facilities and the manager.

The pages are standard. The task generation is automation, and account creation or equipment ordering requires integration with other systems.

### 7. The project or client directory

**Audience:** managers and delivery teams. **Job:** find a project, its status, its owner and its workspace.

A list holds one item per project with the client, manager, phase, dates and a link to the project's team site. Views group projects by phase or by manager, and formatting marks the ones at risk. In a more advanced version, creating a new item triggers a flow that provisions the project site from a template with standard libraries and permissions.

Status that is typed by hand goes stale. If project data already lives in another system, the directory should read from it, which needs an integration.

### 8. The forms and requests center

**Audience:** every employee. **Job:** start a request and see where it stands.

A page lists the available requests by category: purchasing, travel, facilities, access. Each opens a form. Behind each form is a list and an approval flow, and a view filtered to the current user shows that person's own requests and their status.

With a few request types, lists and flows are enough. With many, each with its own routing rules, a single request application is easier to maintain.

## Pattern summary

| Pattern | Standard features cover it | Needs apps, flows or code |
| --- | --- | --- |
| Company home page | Yes | Only for live business data |
| HR hub | Yes | For leave and benefits requests |
| Policy center | Yes, with content approval | Review reminders and acknowledgment tracking |
| Department site | Yes | No |
| IT help center | Articles and status | Ticketing |
| Onboarding site | Pages and checklists | Task generation, account setup |
| Project directory | List and views | Site provisioning, data from other systems |
| Requests center | Simple forms | Routing, tracking, many request types |

## Mistakes these examples avoid

- The same document uploaded to several sites.
- Pages without a named owner or review date.
- Request forms that send an email and leave no record.

Ready-made layouts are covered in [SharePoint intranet templates](/blog/sharepoint-intranet-templates).

## When the platform is enough and when custom code is the better choice

For the publishing patterns in this list (home page, HR hub, policy center, department sites), the standard platform is enough. Choosing SharePoint for intranet publishing and adding nothing else is a reasonable decision.

Custom work is the better choice for the transactional patterns: help desk, onboarding automation, project directories fed by other systems and request centers with complex routing. These are applications with their own data, rules and roles.

Kadmoon builds those applications through its [Microsoft solutions](/services/microsoft-solutions) service, in the client's own tenant, using SharePoint, Power Apps and Power Automate and adding custom code where the platform reaches its limit. Each project has a fixed scope and a [fixed price](/pricing), from $15,000 to $100,000, with delivery in up to two months, and the client owns what is delivered. Microsoft licensing is separate and depends on the client's plan.

To discuss which of these SharePoint intranet examples fit your company and which ones require a build, [book a 30-minute call](/contact).
