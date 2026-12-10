---
title: "SharePoint web parts list: the standard web parts and what each does"
description: "A SharePoint web parts list grouped by purpose, with what each standard web part does, how the List web part works, and when a custom web part is justified."
category: "Microsoft"
primaryKeyword: "sharepoint web parts list"
tags: ["sharepoint web parts list", "list of sharepoint web parts", "sharepoint list web part", "sharepoint list web parts"]
takeaways:
  - "Modern SharePoint pages are assembled from web parts, and the standard set covers text and media, documents and lists, news and events, people, and embedded content."
  - "The List web part and the Document library web part display existing lists and libraries on a page, with a chosen view, and respect the permissions of the underlying data."
  - "The available web parts change as Microsoft adds and retires them, so the toolbox on a page in your own tenant is the authoritative list."
faqs:
  - q: "How do I see the list of web parts available in SharePoint?"
    a: "Edit a modern page and select the plus sign that appears between or inside sections. The toolbox that opens shows every web part available in your tenant, with a search box. Custom web parts installed by your administrators appear there too."
  - q: "What is the List web part in SharePoint?"
    a: "It is a web part that displays a list from the same site on a page. You choose the list, the view, and options such as whether the command bar is shown. Users see only the items they have permission to see."
  - q: "Can I show a list from another site in the List web part?"
    a: "The List web part is designed for lists in the same site. To show content from other sites, the usual options are the Highlighted content web part, which gathers content by query, or a custom web part."
  - q: "Can I add custom web parts to SharePoint?"
    a: "Yes. Developers build custom web parts with the SharePoint Framework, and an administrator deploys them through the tenant's app catalog. Once deployed, they appear in the same toolbox as the standard ones."
---

A SharePoint web parts list is a useful reference when planning an intranet or a team site, because a modern page is built entirely from web parts placed in sections. This article gives a SharePoint web parts list grouped by purpose, explains what the most used ones do, looks closely at the List web part that many searches for this term are really about, and describes when a custom web part is justified.

Microsoft adds, renames and retires web parts regularly, and some depend on licensing or tenant settings. Treat the groups below as a guide, and use the toolbox in your own tenant as the authoritative source.

## How web parts and pages fit together

A modern page is divided into sections. Each section has a layout of one or more columns, and each column holds web parts. To add one, the page author edits the page, selects the plus sign where the web part should go, and picks from the toolbox. Each web part has a property pane where its options are set.

Web parts display content. They do not store it. A document web part shows files that live in a library, and a news web part shows pages that live in the site pages library. For background on pages themselves, see [SharePoint page](/blog/sharepoint-page).

## Text, media and layout

- **Text.** Formatted paragraphs, headings, tables and links.
- **Image.** A single picture with optional caption and link.
- **Image gallery.** A set of images in a grid or carousel.
- **Hero.** A prominent block of tiles or layers with images and links, typically at the top of a home page.
- **File and media.** Displays a document or media file inline on the page. Its name has changed over time.
- **Stream or video web parts.** Play a video stored in Microsoft 365.
- **Divider** and **Spacer.** A line or vertical space between web parts.
- **Button** and **Call to action.** A single link presented as a button, with or without a background image.
- **Quick links.** A set of links in a choice of layouts, such as tiles, a list or buttons.
- **Link.** A single link with a preview.

## Documents, lists and data

- **Document library.** Shows a library from the site with a selected view or folder.
- **List.** Shows a list from the site with a selected view. Covered in detail below.
- **List properties.** Shows chosen columns of the item selected in a List web part on the same page.
- **Highlighted content.** Displays documents, pages, news or other content gathered by criteria such as type, source site, or managed properties. It is the standard way to roll up content from several places.
- **Recent documents.** Shows documents the current user worked on recently.
- **Page properties.** Shows the metadata columns of the page itself.
- **Quick chart.** A simple bar or pie chart from numbers typed in or read from a list on the site.

## News, events and people

- **News.** Displays news posts from the site, from a hub or from selected sites, in several layouts.
- **Events.** Shows upcoming events from the site's events list.
- **Group calendar.** Shows the calendar of a Microsoft 365 group.
- **Countdown timer.** Counts down or up to a date.
- **Viva Engage web parts.** Show conversations or highlights from a community. These were previously named after Yammer.

- **People.** Shows profile cards for chosen people.
- **Organization chart.** Shows the reporting line around a chosen person.
- **Site activity** and **Sites.** Show recent activity on the site and a set of related or frequently visited sites.

## Embedded content and other Microsoft 365 apps

- **Embed.** Displays content from another website through an embed code or address, subject to which domains the site allows.
- **Microsoft Forms.** Shows a form for people to fill in, or its results.
- **Planner.** Shows a plan's board or charts.
- **Power Apps.** Embeds a canvas app in the page.
- **Maps, weather and world clock web parts.** Small informational components.
- **Markdown** and **Code snippet.** Display formatted text written in Markdown, or code as readable text.

## The List web part in detail

Because a list often holds the data a team works with every day, the SharePoint list web part is one of the most useful components on a team site.

**Setting it up.** Add the web part, choose a list from the site, then open its properties to select the view, decide whether the command bar and the view switcher are visible, and set the size. Showing the command bar lets users add and edit items from the page. Hiding it makes the web part a read-only display.

**Views do the work.** The web part shows whatever the selected view defines: columns, filters, sorting, grouping and formatting. A common approach is to create views specifically for pages, such as "Open requests, my department", with few columns so they fit the section width.

**Dynamic filtering.** One List web part can filter another on the same page. For example, selecting a project in the first list shows only that project's tasks in the second. The connection is configured in the property pane of the web part being filtered, and it requires a column in common.

**Permissions.** The web part never grants access. A user without permission on the list sees an access message or nothing, and a user with access to some items sees only those.

**Limits.** It shows lists from the same site. It displays one view at a time. Very large lists are subject to the list view threshold, so views shown on pages should be filtered on indexed columns. For the data side, see [SharePoint lists](/blog/sharepoint-lists).

## Choosing web parts for a page

Having a full SharePoint web parts list at hand is no reason to use many of them on one page. These guidelines help.

- **Start from what the reader needs to do.** A department home page usually needs news, a few links, key documents and contacts. Four or five web parts are enough.
- **Prefer web parts that update themselves.** News, Highlighted content and List web parts show new content without anyone editing the page. Text web parts with manually maintained links go out of date.
- **Check the mobile view.** Multi-column sections stack on a phone. Put the most important web part first.
- **Use audience targeting where it applies.** Several web parts can show different content to different groups, when the feature is enabled for the site.
- **Avoid heavy pages.** Many web parts, each loading data, slow the page down.

Worked page designs are shown in [SharePoint intranet examples](/blog/sharepoint-intranet-examples).

## When the platform is enough and when custom code is the better choice

The standard web parts are enough for most intranet and team site pages: publishing news, presenting documents and lists, linking to tools and showing people.

A custom web part, built with the SharePoint Framework, is justified when the page must show data from a system outside Microsoft 365, combine data from several sites with logic the Highlighted content web part cannot express, or offer an interaction that no standard component has, such as a guided request form or a searchable directory with business-specific filters. Custom web parts are code. They need an owner, source control and updates when the platform changes, so each one should answer a clear need.

Kadmoon builds [Microsoft 365 solutions](/services/microsoft-solutions) in the client's tenant, using standard components first and custom code where the platform reaches its limit. Scope and [price](/pricing) are fixed before work starts, and Microsoft licensing is separate. To plan an intranet or a set of team sites, [book a 30-minute call](/contact).
