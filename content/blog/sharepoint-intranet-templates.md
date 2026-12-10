---
title: "SharePoint intranet templates: types, limits and how to choose"
description: "A practical guide to SharePoint intranet templates: built-in site templates, custom templates, packaged intranets, what none of them provide, and how to choose."
category: "Microsoft"
primaryKeyword: "sharepoint intranet templates"
tags: ["sharepoint intranet templates", "sharepoint as intranet", "intranet on sharepoint", "sharepoint for intranet"]
takeaways:
  - "SharePoint intranet templates provide page layouts, web parts and sample content, and they do not provide the information architecture, navigation, permissions or governance an intranet needs."
  - "The built-in site templates cover most department and news sites, and custom templates are worth creating when the company will create many similar sites."
  - "Select a template after deciding the site structure and content owners, and judge it by how it handles real content on a phone, not by its demo images."
faqs:
  - q: "Does SharePoint have intranet templates?"
    a: "Yes. SharePoint includes site templates from Microsoft for communication sites and team sites, covering uses such as department sites, leadership news and onboarding. Organizations can also create their own templates, and vendors sell packaged intranets built on SharePoint."
  - q: "Can I apply a template to an existing SharePoint site?"
    a: "In modern SharePoint a site owner can apply a site template to an existing site from the site settings. This adds pages, lists and theme settings. Review what the template will change before applying it to a site that already has content."
  - q: "Are SharePoint intranet templates free?"
    a: "The site templates Microsoft includes with SharePoint carry no additional charge. Packaged intranet products from vendors are sold separately, usually by subscription. Custom templates cost the time of whoever builds them."
  - q: "How do I create my own intranet template?"
    a: "An administrator or developer defines a site template through site scripts, which list actions such as creating lists, applying a theme and setting navigation. More complete structures can be captured and applied with provisioning tools maintained by the SharePoint community."
---

SharePoint intranet templates are predefined site designs that give a new intranet site its pages, layout, web parts and sample content. They shorten the first days of an intranet project, and they are often expected to do more than they can. This article explains the kinds of SharePoint intranet templates available, what a template covers and what it leaves to you, how to choose one, the steps to apply it, and the mistakes that make a templated intranet go stale.

## What a template is in modern SharePoint

In modern SharePoint an intranet is a set of sites, mostly communication sites, connected through hub sites and shared navigation. A site template is a recipe applied to one of those sites. It can create pages with a predefined layout, add lists and libraries, set the theme and populate placeholder content.

A template works at the level of one site. It does not design the collection of sites, which is where most intranet decisions are made. The overall structure is described in our article on building a [SharePoint intranet](/blog/sharepoint-intranet).

## The types available

- **Built-in site templates from Microsoft.** When creating a communication site or team site, or later from the site settings, a site owner can browse templates for common purposes: a department site, leadership communication, new employee onboarding, an event, a project, a crisis communication site. The list changes as Microsoft adds and retires templates.
- **Organization templates.** Templates your own company defines. They appear in a separate tab in the same gallery, so site owners can create sites that follow the company standard.
- **Sample designs published by Microsoft and the community.** Example sites that can be provisioned into a tenant to study and adapt.
- **Packaged intranet products.** Often called intranet in a box. A vendor provides a complete intranet on SharePoint with its own web parts, navigation and administration, sold by subscription.
- **Viva Connections.** This is a way to present the intranet inside Teams with a dashboard and feed, and it sits on top of an existing home site. It complements a template and does not replace one.

## What a template gives you and what it does not

| Provided by a template | Not provided by a template |
| --- | --- |
| Page layouts and section structure | Which sites exist and how they connect |
| Preconfigured web parts | Navigation labels that match how staff think |
| Theme and sample images | Permission groups and who can publish |
| Placeholder text and news posts | Real content and people to maintain it |
| Sometimes lists and libraries | Metadata, search configuration and retention |
| | Integration with HR, ticketing or other systems |

The right-hand column is the actual intranet project. A template can be applied in minutes. Deciding who owns the benefits page and who reviews it every quarter takes meetings.

## How to choose

Decide the structure first, then look for SharePoint intranet templates that fit each kind of site in it.

1. **List the site types you need.** A typical set is a home site, a few department sites, a news or communications site, and resource sites such as HR policies or IT help.
2. **Match built-in templates to those types.** For most department and news sites the built-in templates are sufficient.
3. **Test with real content.** Replace the placeholder text and stock images with your own material. Layouts that look good with professional photography can look empty with what a department really has.
4. **Check the phone view.** A large share of intranet reading happens on phones, especially for staff without a desk.
5. **Check accessibility and language.** Confirm contrast, heading structure and, if needed, multilingual page support.
6. **Count the sites.** If you will create one department site, customize it by hand. If you will create thirty, invest in an organization template.

For a packaged product, also ask how it is licensed, whether its components use the current SharePoint Framework, what happens to your pages if you cancel, and how quickly the vendor follows Microsoft's changes. Reviewing a few [SharePoint intranet examples](/blog/sharepoint-intranet-examples) helps set realistic expectations before choosing.

## Applying and customizing a template

The usual sequence when using SharePoint as intranet platform is:

1. Create the hub structure and the home site.
2. Create each site as a communication site and apply the chosen template.
3. Replace all placeholder content. Delete sample pages and news posts that will not be used.
4. Set the navigation at hub level so it is consistent across sites.
5. Configure permissions: a small group of owners and authors, and read access for everyone else.
6. Apply the company theme and logo.
7. Publish, and assign an owner and a review date to every page.

To create an organization template, an administrator writes site scripts that list the actions to perform, such as creating a library with certain columns, applying a theme or joining a hub. These scripts are registered in the tenant and then appear in the template gallery. For more complex structures, the community-maintained provisioning tools can capture an existing site and apply it elsewhere. This is configuration and scripting work that an administrator with some technical background can do.

## Common mistakes

- Launching with placeholder text or stock photos still on some pages.
- Applying a different template to every department, so each site has its own layout and staff have to relearn navigation each time.
- Applying a template to a site with existing content without checking what it adds or changes.
- Customizing heavily with third-party web parts and then being unable to follow platform updates.
- Treating the launch as the end. An intranet on SharePoint needs content owners and a review routine, or it is out of date within months.
- Copying the organization chart into the navigation, when staff look for tasks and topics, not departments.

## When the platform is enough and when custom code is better

For most companies, built-in templates plus careful configuration are enough for the content side of an intranet: news, policies, department pages, document libraries and a people directory. A packaged intranet product is a reasonable choice when the company wants a finished design and vendor support and accepts the subscription.

Custom development becomes the better choice when the intranet has to run processes in addition to publishing information. Examples are a request center connected to line-of-business systems, dashboards that pull from an ERP, an onboarding process with tasks and approvals across departments, or a portal for people outside the company. These are applications, and a template does not contain them. Options include SharePoint Framework components, Power Apps embedded in pages, or a separate [internal tool](/blog/internal-tools) linked from the intranet.

Kadmoon builds [business software on Microsoft 365](/services/microsoft-solutions) in the client's own tenant, including intranets with working applications inside them, and adds custom code where the platform reaches its limit. Scope and [price are fixed](/pricing) before work starts, between $15,000 and $100,000, with delivery in up to two months and the client owning what is built. Microsoft licensing is separate and depends on the client's plan. To plan an intranet that goes past a template, [book a 30-minute call](/contact).
