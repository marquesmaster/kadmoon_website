---
title: "SharePoint page: how to create, lay out and publish one"
description: "How to create a SharePoint page, choose a layout, add web parts, publish it and control who can edit, with the common mistakes that make pages hard to maintain."
category: "Microsoft"
primaryKeyword: "sharepoint page"
tags: ["sharepoint page", "sharepoint", "microsoft sharepoint", "sharepoint web parts"]
takeaways:
  - "A modern page is built from sections and web parts and stored in the Site Pages library of its site, where it has versions, permissions and properties like any other file."
  - "A page is visible to readers only after it is published. Edits made later stay in draft until they are published again."
  - "Pages stay useful when they pull content from lists and libraries through web parts, so the information is maintained in one place."
faqs:
  - q: "How do I create a page in SharePoint?"
    a: "On a site where you have edit rights, use the New command on the home page or in the Site Pages library and choose Page. Pick a template, give the page a title, add sections and web parts, then publish it."
  - q: "What is the difference between a page and a news post?"
    a: "Both are built the same way and stored in the same library. A news post is a page marked as news, which makes it appear in news web parts, on the SharePoint start page and in other news feeds. A regular page is reached through navigation or links."
  - q: "How do I make a page the home page of a site?"
    a: "In the Site Pages library, select the page and use the command that sets it as the home page. The previous home page stays in the library and can be restored the same way."
  - q: "Can I restrict who sees a single page?"
    a: "Yes. A page can be given unique permissions in the Site Pages library, like a file. Audience targeting is a different feature that controls where content is promoted, and it does not prevent access."
  - q: "Does anyone use SharePoint anymore?"
    a: "Yes. SharePoint is part of Microsoft 365 and is still widely used for intranets, team sites and document storage. Microsoft continues to add page and web part features to it, and the files shared in Microsoft Teams channels are stored in SharePoint sites behind the scenes."
  - q: "What are SharePoint websites?"
    a: "A SharePoint site is a web space inside an organization's Microsoft 365 tenant, with its own pages, document libraries, lists and permissions. Team sites are meant for collaboration within a group, and communication sites are meant for publishing news and information to a wider audience. Most sites are internal and require a company sign-in."
  - q: "What is the downside of SharePoint?"
    a: "The common difficulties are permissions that become hard to follow when they are set item by item, sites and libraries that multiply without governance, and search results that depend on consistent metadata. Pages follow the layouts and web parts the platform provides, so designs or application logic beyond those need custom development."
---

A SharePoint page is a web page inside a SharePoint site, used to present information, news, documents and data to the people who visit that site. Creating a SharePoint page requires no code: the author picks a layout and fills it with building blocks called web parts. This article explains how pages are structured, how to create and publish one, how to control editing, and the mistakes that make pages hard to maintain.

## How pages fit into a site

Every modern site in Microsoft SharePoint has a library called Site Pages. Each SharePoint page is a file in that library. That has practical consequences:

- pages have version history, and an earlier version can be restored
- pages can have metadata columns, used to filter and roll up pages elsewhere
- permissions on the library or on a single page decide who can edit and view
- the home page of the site is one of these pages, marked as the home page

Team sites and communication sites both use pages. A communication site is designed for a small number of authors publishing to many readers, and its pages tend to be wider and more visual. If you are starting from nothing, see [how to create a SharePoint site](/blog/how-to-create-a-sharepoint-site).

## Types of page

- **Site page.** The general type, for reference content such as a department overview, a policy summary or a how-to.
- **News post.** A page flagged as news. It is distributed through news web parts and feeds and normally has a date and an author shown.
- **Home page.** The page that opens when someone visits the site.
- **Page template.** A page saved as a template so that others can start from the same layout.

Older sites may still have classic pages, which work differently and are not covered here. Microsoft renames and adds page features regularly, so some labels below may differ from what you see.

## Creating a page step by step

1. **Start a new page.** From the site's home page or the Site Pages library, use the New command and choose Page. You need edit rights on the site.
2. **Choose a template.** A blank template is fine for most pages. Templates saved by your organization appear in the same picker.
3. **Set the title area.** Enter the title, which also becomes the basis of the file name and address. Choose whether to show an image, the author and the date.
4. **Add sections.** A section is a horizontal band with a column layout: one column, two, three, or a wide column with a narrow one beside it. Some site types also offer a full-width section and a vertical section that runs down the side.
5. **Add web parts.** In each column, use the add control to insert a web part and configure it in its property pane.
6. **Save as draft** while you work. The page is not visible to readers yet.
7. **Preview** how it looks, including on a narrow screen.
8. **Publish.** The page becomes visible to everyone with read access to the site. If you want it in the menu, add it to the site navigation when prompted or afterwards.

## The web parts that do most of the work

The catalog is long, and a full reference is in [SharePoint web parts list](/blog/sharepoint-web-parts-list). A small set covers most needs.

| Web part | Use |
|---|---|
| Text | Headings, paragraphs, simple tables and links |
| Image and Hero | Visual entry points to key content |
| Quick links | A maintained set of links to tools and pages |
| Document library and List | A live view of a library or list from the site |
| Highlighted content | Automatic roll-up of documents, pages or news by filter |
| News | Recent news posts from this site or others |
| Events | Upcoming entries from a calendar |
| Embed | Content from another service that permits embedding |

The important distinction is between web parts that hold content, such as Text, and web parts that display content stored elsewhere, such as Document library or Highlighted content. Pages built mainly from the second kind stay current without anyone editing them.

## Editing, drafts and versions

After publishing, choosing to edit a page creates a draft that only editors see. Readers continue to see the last published version until the changes are published again. If two people try to edit at once, the second is told the page is in use.

The version history in the Site Pages library lists every published and draft version with its author and date. A previous version can be viewed and restored.

Sites can require approval before a page is published, using a page approval flow configured from the library. With that in place, authors submit the page and a designated approver publishes it.

## Who can edit and who can see

By default, members of a team site can edit every page in it, and visitors can read. On a communication site, the usual arrangement is a small owners and members group and a large visitors group.

Where a narrower rule is needed, the Site Pages library or a single page can be given unique permissions. Use this sparingly, since each exception has to be remembered and reviewed.

Audience targeting is often confused with permissions. It lets authors mark pages, news and navigation links for particular groups so that those items are promoted to them. A person outside the audience who has the link and read access can still open the page.

## Common mistakes

- **Text pasted where a list belongs.** A table of contacts or contracts typed into a Text web part goes out of date. Put the data in a list and display it with the List web part.
- **Documents attached to pages.** Files uploaded through an image or file web part land in the site assets and are forgotten. Store documents in a library and link to them.
- **Too much on the home page.** Long pages with many web parts load slowly and bury what people came for. Lead with the few tasks visitors perform most.
- **Unpublished edits.** An author saves changes and never publishes, then wonders why readers see the old text.
- **No owner.** Each page needs a person responsible for reviewing it. A page details property with an owner and a review date makes this visible.
- **Ignoring mobile.** Multi-column sections stack on a phone in an order the author did not expect. Check the preview.

## When the platform is enough and when custom code is better

A standard SharePoint page with the built-in web parts is enough for communication, reference content, department sites and most of an intranet. No development is needed, and content owners can maintain their own pages.

Custom code is the better choice when a page must do something the standard web parts cannot: display data from a business system with specific rules, provide an interactive tool such as a calculator or a request tracker, or follow a visual design the standard layouts do not allow. Custom web parts are built with the SharePoint Framework and deployed to the tenant, and they sit on a page beside the standard ones. An application with heavier requirements may be better built as a Power Apps app or a separate web application linked from the page.

We build these in our [Microsoft solutions](/services/microsoft-solutions) line, in the client's own tenant, for a fixed scope, with the pricing model explained on the [pricing](/pricing) page. If your site needs more than the standard web parts provide, [book a 30-minute call](/contact).
