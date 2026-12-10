---
title: "SharePoint list permissions: how they work and how to set them"
description: "A practical guide to SharePoint list permissions: inheritance, permission levels, unique permissions on a list, item-level access and the mistakes to avoid."
category: "Microsoft"
primaryKeyword: "sharepoint list permissions"
tags: ["sharepoint list permissions", "sharepoint list", "list in sharepoint", "item-level permissions"]
takeaways:
  - "A list inherits its permissions from the site by default. Breaking inheritance gives the list its own settings and also makes it your responsibility to maintain them."
  - "Views, hidden columns and Power Apps screens filter what people see. They are not security, because the underlying data stays readable to anyone with access to the list."
  - "When different people must see different rows, the options are separate lists, the built-in item-level setting, or unique permissions applied by a flow, each with a cost."
faqs:
  - q: "How do I give someone access to only one list in a SharePoint site?"
    a: "Open the list settings, go to the permissions page for the list, stop inheriting permissions from the site, and grant the person or group a permission level on the list. The person can then open the list by its link without having access to the rest of the site."
  - q: "Can I hide a column from some users?"
    a: "Not with permissions. SharePoint lists do not have column-level security. A column can be hidden from forms and views, but its values remain available through other views, exports and the API. Sensitive columns should be moved to a separate list with its own permissions."
  - q: "Can users see only the items they created?"
    a: "Yes. A list has an advanced setting that limits users to reading and editing only their own items. It applies to everyone except people with rights to manage the list, and it does not cover cases such as a manager seeing a team's items."
  - q: "Do permissions set in SharePoint apply in Power Apps and Power Automate?"
    a: "Yes for Power Apps, because the app connects with the user's own account and can only read and write what that user is allowed to. A flow runs with the account behind its connection, which may have more access than the person who triggered it."
---

SharePoint list permissions control who can see, add, edit and delete the items in a list. They follow the same model as the rest of SharePoint, which is simple at the site level and becomes difficult once exceptions accumulate. This article explains how inheritance works, how to give a list its own permissions, how to restrict access to individual items, and the mistakes that expose data or lock people out.

## How permissions are structured

Three concepts explain most of how SharePoint list permissions behave.

- **Permission levels.** A level is a named set of rights. The usual ones are Read (view items), Contribute (add, edit and delete items), Edit (Contribute plus managing lists) and Full Control. Custom levels can be created, for example add and edit without delete.
- **Groups.** Each site has default groups, normally named Owners, Members and Visitors, each tied to a level. People are added to groups, and the groups receive access. Microsoft 365 groups and security groups can be used in the same way.
- **Inheritance.** A site passes its permissions to every list and library inside it, and each list passes them to its items. Whoever can read the site can read every list in it, until someone changes that.

A new SharePoint list therefore starts with the same access as its site. If you need the steps for creating one, see [how to create a SharePoint list](/blog/how-to-create-a-sharepoint-list).

## Giving a list its own permissions

To set access on one list that differs from the site:

1. Open the list and go to its settings page.
2. Open the page for the list's permissions.
3. Choose to stop inheriting permissions. The list now has a copy of the site's permissions that can be edited independently.
4. Remove the groups that should not have access.
5. Grant access to the people or groups that should, and choose the permission level for each.
6. Use the option that checks a named person's permissions to confirm the result.

The exact labels of these commands change between versions of SharePoint, so look for the equivalent if the wording differs. The inheritance can be restored later with a single command on the same page, which discards the unique settings.

Two details catch people. First, site owners with Full Control keep their access unless they are removed explicitly. Second, a person with access to a list and not to the site reaches the list only through its direct link, and some page elements that belong to the site may not display for them.

## Item-level access

Sometimes the requirement is about rows: each employee sees only their own requests, or each regional manager sees only their region. There are three ways to do it.

**The built-in setting.** In the advanced settings of a list in SharePoint, there is an option that restricts users to reading only the items they created, and another for editing only their own. It takes a minute to turn on. Its limit is that the rule is fixed: creator only. People with rights to manage the list still see everything.

**Unique permissions per item.** Any item can stop inheriting from the list and receive its own permissions. Doing this by hand is impractical, so it is normally done by a Power Automate flow that runs when an item is created, breaks inheritance and grants access to the right people, such as the requester and their manager. This is flexible and has real costs. Each item with unique permissions adds load, SharePoint supports only a limited number of them per list (check the current Microsoft documentation), and there is a short interval between creation and the flow running in which the item still has the list's permissions.

**Separate lists.** Split the data so that each list has one audience: one list per region, or a public list and a restricted list linked by an ID. Permissions stay at the list level, which is the easiest to review. Reporting across the lists takes more work.

| Approach | Effort | Flexibility | Maintenance |
|---|---|---|---|
| Built-in creator-only setting | Minimal | Low | None |
| Unique permissions by flow | Moderate | High | Ongoing, flow must be monitored |
| Separate lists | Moderate | Medium | Low |

## What is not security

Several features change what people see without changing what they can access.

- **Views.** A view filtered to the current user's items is a convenience. Any user can create another view or open the list in grid or export mode.
- **Hidden columns.** A column removed from the form and the views is still returned by the API and by exports.
- **Power Apps screens.** An app that shows only some fields or some rows is filtering in the interface. The user's account still has access to the full list behind it and can open it directly.
- **Hiding the list from navigation.** The address still works.

If the data must be protected, the protection has to be in the SharePoint list permissions or in the permissions of the items.

## Sharing links and Microsoft Lists

Lists can be shared with a link from the list itself, and individual items can be shared as well. Depending on the settings of the tenant and the site, sharing an item may create unique permissions on it without the owner noticing. Review who is allowed to share and what kind of links are allowed in the site's sharing settings.

Lists created from the Microsoft Lists app and saved to a personal space follow the same model, with the creator as owner. Lists that hold team data belong in a team site, where ownership does not depend on one person.

## Common mistakes

- **Granting access to individuals.** When permissions are given person by person, nobody can say who has access a year later. Use groups.
- **Breaking inheritance everywhere.** A site with dozens of lists and folders with unique permissions cannot be audited in practice.
- **Using Edit where Contribute is meant.** The default Members group often has the Edit level, which allows members to change list settings and delete lists. Lower it where that is not intended.
- **Forgetting flows.** A flow that reads restricted items with an owner's connection and emails the content to a wide audience bypasses the list's permissions.
- **No periodic review.** People change roles and keep access. Review SharePoint list permissions on a schedule, starting with the lists that hold personal or financial data.

Related list features are described in [SharePoint lists](/blog/sharepoint-lists).

## When SharePoint is enough and when custom code is better

List-level permissions, the creator-only setting and a small number of unique item permissions are enough for most internal lists: requests, registers, trackers and logs with a few audiences.

The model becomes strained when access depends on data, for example by role and region and status at once, when some columns must be hidden from some users, or when external people need to see their own records. These rules are easier to express and to audit in Dataverse, which has role-based and column-level security, or in a custom application where access rules are written in code and tested.

We design both in our [Microsoft solutions](/services/microsoft-solutions) work, inside the client's tenant, with scope and [price](/pricing) agreed before the build. If a list holds data that the wrong people can currently read, [book a 30-minute call](/contact) and we will review the structure with you.
