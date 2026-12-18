---
title: "Microsoft Lists vs SharePoint lists: what actually differs"
description: "Microsoft Lists vs SharePoint lists compared: the same list engine behind two entry points, with differences in storage location, ownership and older features."
category: "Microsoft"
primaryKeyword: "microsoft lists vs sharepoint lists"
tags: ["microsoft lists vs sharepoint lists", "microsoft lists", "sharepoint lists", "microsoft sharepoint online", "lists in sharepoint"]
takeaways:
  - "Microsoft Lists and SharePoint lists use the same engine, so columns, views, formatting, rules and automation behave the same in both."
  - "The real decision is where a list is stored, since a list in personal storage depends on one account and a list in a site belongs to the team."
  - "Some older list types and settings are reached only through a SharePoint site, which matters for calendars, classic templates and site-level configuration."
faqs:
  - q: "Are Microsoft Lists and SharePoint lists the same thing?"
    a: "The underlying list is the same. Microsoft Lists is an app that creates and displays lists with a modern interface and templates. A SharePoint list is that same kind of list seen from inside a SharePoint site."
  - q: "Where is a list stored when I create it in the Lists app?"
    a: "You choose at creation. Saved to a team or site, it is stored in that SharePoint site. Saved under your own name, it is stored in your personal storage area and is private until you share it."
  - q: "Can I move a personal list to a SharePoint site later?"
    a: "There is no simple move command for the data in every tenant. The common method is to create a new list in the site from the existing list, which copies the structure, and then transfer the items. It is easier to choose the site at the start."
  - q: "Do flows and Power Apps work the same with both?"
    a: "Yes. Power Automate and Power Apps connect through the SharePoint connector in both cases, using the address of the site, or of the personal storage site, where the list is stored."
---

The comparison of Microsoft Lists vs SharePoint lists confuses people because it sounds like a choice between two products. It is a choice between two entry points to the same thing. Once that is clear, the question of Microsoft Lists vs SharePoint lists becomes a practical one about where a list should be stored and who should own it. This article explains the relationship, the real differences, and how to decide for a given list.

## One engine, two entry points

A list is a table of items with typed columns, views, permissions and version history. Microsoft Lists is an app added to Microsoft 365 later. It gives lists a dedicated home page, a set of templates, quick creation from a spreadsheet, and a place to see recent and favorite lists from every site you have access to.

When the Lists app creates a list, it creates a SharePoint list. When you open a list from a site in Microsoft SharePoint Online, you see the same interface the Lists app shows. A feature added to one appears in the other, because there is only one list engine behind them.

So the items below are identical regardless of entry point:

- Column types, including choice, person, lookup and calculated columns.
- Views: grid, gallery, calendar and board.
- Column and view formatting.
- Rules for notifications.
- Comments, attachments and version history.
- Connections to Power Automate and Power Apps.
- Use as a tab in Teams.

A general introduction to each side is in [what is Microsoft Lists](/blog/what-is-microsoft-lists) and [SharePoint lists](/blog/sharepoint-lists).

## Where the differences are

| Aspect | Created from the Lists app | Created from a SharePoint site |
| --- | --- | --- |
| Storage options | A site you choose, or your personal storage | That site |
| Default visibility | Private if saved under your name | Follows the site's permissions |
| Starting points | Blank, templates, spreadsheet, existing list | The same, plus older list apps offered by the site |
| Navigation | Appears in your recent and favorite lists | Appears in the site contents, and in navigation if added |
| Context | Stands alone | Sits beside the site's pages, libraries and other lists |
| Site-level features | Not applicable to personal lists | Site columns, content types, site permissions and page web parts |

Three of these rows deserve explanation.

**Storage and ownership.** A list saved under your name lives in the storage attached to your account, the same place OneDrive uses. It is yours. If your account is removed, the list goes through the same retention and deletion process as the rest of your personal storage. A list saved to a site belongs to the site and survives changes in staff.

**Older list types.** A SharePoint site still offers some list apps from earlier generations, such as the classic calendar, through its option to add an app. These behave differently from modern lists and are not offered as templates in the Lists app. The calendar case is described in [SharePoint calendar list](/blog/sharepoint-calendar-list).

**Site-level structure.** Inside a site, a list can use site columns and content types defined once and shared across several lists and libraries. It can be placed on a page with a web part, linked by lookup columns to other lists in the same site, and governed by the site's permission groups. A personal list has none of that context. Lookup columns in particular work between lists in the same site, which is a reason to keep related lists together.

## Deciding where a list belongs

Use these questions for each new list.

1. **Is the list for me or for a team?** A personal reading list or a private tracker fits personal storage. Anything a team uses belongs in the team's site.
2. **Will the process continue if I leave?** If yes, it belongs in a site.
3. **Does it relate to other lists or libraries?** Related data should be in the same site so lookups and pages can connect it.
4. **Will a flow or an app depend on it?** Automation should point at a site address that is stable and owned by the organization.
5. **Who needs access?** If the audience matches an existing team or site, store it there and inherit the permissions.

A workable convention for a company is short: personal lists are for personal use and prototypes, and every list that supports a business process is created in a site, with at least two owners.

## Moving from one to the other

Lists often start as personal experiments and become important. Moving them takes some care.

- **Recreate the structure.** In the destination site, create a new list from an existing list and select the personal list as the source. This copies columns, views and formatting, not the items.
- **Transfer the items.** For a small list, copy rows between the two lists in grid editing mode, or export to a spreadsheet and import. For a larger list or one with attachments and history, use a flow or a migration tool, and accept that version history may not carry over with simple methods.
- **Repoint automation.** Flows and apps refer to the list by site address and list identifier. They have to be edited to point at the new list.
- **Tell the users.** Old links and Teams tabs point to the old list. Remove or archive it once the new one is in use, so nobody updates the wrong copy.

## Permissions

Permission behavior follows the storage location. A list in a site inherits the site's groups by default: owners, members and visitors. Inheritance can be broken for a list, or for individual items, to restrict access, and each break adds something to maintain. A personal list starts with one person, and access is granted by sharing the list with named people or groups.

For lists that hold sensitive records, such as HR cases, check who administers the site, because site owners and administrators can reach the list. Details are in [SharePoint list permissions](/blog/sharepoint-list-permissions).

## Common mistakes

Most problems attributed to Microsoft Lists vs SharePoint lists are problems of placement and ownership.

- **Running a team process on a personal list.** It works until the creator's account changes.
- **Creating a new site for every list.** Related lists end up scattered and cannot use lookups to each other.
- **Assuming the Lists app is a separate database.** Backup, retention and compliance settings are those of SharePoint and of personal storage, and they should be reviewed with the administrator.

## When the platform is enough and when custom code is the better choice

Whichever entry point is used, a list is enough for a shared table of records with a form, views, notifications and light automation. That covers a large share of the tracking needs of a department.

Custom code is the better choice when the data has many related tables, when access rules depend on the content of each record, when several records must be updated together, or when the list has grown to the point where views and flows need constant tuning. A database-backed application handles those requirements directly and can still use SharePoint for documents and Microsoft 365 for sign-in.

Kadmoon builds business software on [Microsoft 365](/services/microsoft-solutions) in the client's own tenant, with custom code where the platform reaches its limit, at a fixed scope, charged as explained on the [pricing](/pricing) page. If your lists have become the system a team runs on, [book a 30-minute call](/contact) and we will review the structure with you.
