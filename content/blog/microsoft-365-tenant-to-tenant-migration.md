---
title: "Microsoft 365 tenant to tenant migration: workloads, phases, risks"
description: "A planning guide to Microsoft 365 tenant to tenant migration: how identities, mail, files, Teams and business apps move, the cutover order and common mistakes."
category: "Microsoft"
primaryKeyword: "microsoft 365 tenant to tenant migration"
tags: ["microsoft 365 tenant to tenant migration", "microsoft 365 migration tools", "microsoft 365 migration services", "microsoft 365 migration manager"]
takeaways:
  - "A tenant to tenant migration is several migrations run together, because identities, mail, files, Teams and applications each move by a different method."
  - "A domain can be verified in only one tenant at a time, so the domain move defines the cutover and has to be rehearsed."
  - "Power Apps, flows, list-based applications and integrations do not move with user data and need their own inventory, rebuild or redeployment plan."
faqs:
  - q: "What is a Microsoft 365 tenant to tenant migration?"
    a: "It is the move of users and their data from one Microsoft 365 tenant to another: accounts, mailboxes, OneDrive files, SharePoint sites, Teams and applications. It usually follows a merger, an acquisition, a divestiture or a consolidation of several tenants."
  - q: "Does Microsoft provide tools for moving between tenants?"
    a: "Microsoft provides native cross-tenant options for some workloads, including mailboxes and OneDrive, with their own prerequisites and licensing. Coverage has been expanding, so check the current documentation. Third-party tools are commonly used for Teams content and for central reporting."
  - q: "How long does a tenant to tenant migration take?"
    a: "It depends on the number of users, the volume of data, how many workloads are involved and how much coexistence is needed. Planning and discovery often take longer than the data copy itself. A pilot gives the first reliable estimate of throughput."
  - q: "What happens to Power Apps and Power Automate flows?"
    a: "They do not move with mailboxes or files. Apps and flows are exported as solutions and imported into an environment in the target tenant, connections are recreated, and references to sites, lists and users are corrected. Some are better rebuilt."
---

A Microsoft 365 tenant to tenant migration moves an organization's users and data from one Microsoft 365 tenant to another. It is most often triggered by a merger, an acquisition, the sale of a business unit, or a decision to consolidate tenants that grew separately. This article describes what has to move, the methods for each workload, the usual sequence of phases, the mistakes that cause trouble, and the handling of business applications, which is the part most plans leave out.

## Why it is harder than a first move to the cloud

A Microsoft 365 tenant to tenant migration differs from a first move to the cloud. Moving from an on-premises server has a source that can keep running unchanged until the switch. Between two tenants, both sides are live cloud services with their own directories, policies and licenses, and users in both expect to keep working. Three constraints shape every plan:

- **A domain belongs to one tenant at a time.** The email domain must be removed from the source tenant before it can be added to the target. For a period, mail for that domain needs special handling.
- **Identity is new.** Users receive accounts in the target tenant. Everything tied to the old account, such as permissions, sharing links, group membership and device registration, has to be mapped or recreated.
- **Workloads are interlinked.** A team in Teams is a group, a mailbox, a SharePoint site and chat data together. Moving one part without the others breaks it.

## Workloads and how each moves

| Workload | Typical method | Points to check |
| --- | --- | --- |
| Identities and groups | Create or synchronize accounts in the target, map source to target | Naming conflicts, guest accounts, group ownership |
| Mailboxes | Native cross-tenant mailbox migration or a third-party tool | Prerequisites, licensing, archive mailboxes, shared mailboxes |
| OneDrive | Native cross-tenant migration or a third-party tool | Sharing links, sync clients on devices |
| SharePoint sites | Native cross-tenant options where available, or a third-party tool | Customizations, permissions, links between sites |
| Teams | Usually third-party tools | Chats, channel messages, private channels, meeting links |
| Devices | Re-enrollment in the target tenant's management | User profiles, application redeployment |
| Power Platform | Export and import of solutions, or an environment move | Connections, environment variables, data |
| Domains | Remove from source, verify in target | Timing, mail routing during the gap |

Microsoft has been extending its native options and bundling them into a guided experience. Because this area changes often, confirm in the current documentation which workloads are covered, what each requires and how it is licensed. The broader categories of Microsoft 365 migration tools are compared in [Microsoft 365 migration tool](/blog/microsoft-365-migration-tool).

## Phases

A Microsoft 365 tenant to tenant migration is normally run in the following phases, repeated for each wave of users.

**1. Discovery.** Inventory both tenants: users, mailboxes and sizes, sites, teams, licenses, domains, conditional access policies, retention policies, applications registered in the directory, and Power Platform environments. Record who owns each item.

**2. Design.** Decide the target structure. Decide which policies win where the two tenants differ, how names and addresses will be formed, and whether users need to see each other's calendars and directory during the transition.

**3. Target preparation.** Create accounts, assign licenses, configure security and compliance policies, and set up the trust between tenants that the native tools require.

**4. Pilot.** Move a small group with representative data, including one heavy mailbox, one complex team and one business application. Measure throughput and collect the problems.

**5. Pre-staging.** Copy the bulk of mail and files while users still work in the source. Incremental passes keep the target close to current.

**6. Cutover.** Run the final incremental copy, move the domain, switch mail routing, and direct users to sign in to the target. This is usually done over a weekend for each wave.

**7. Stabilization.** Support users through new sign-ins, reconfigured devices, Outlook profiles and broken links. Keep the source available in read-only form for an agreed period.

**8. Decommissioning.** Remove licenses and data from the source in line with retention obligations, which should be confirmed with legal and compliance advisers.

## Mistakes that cause trouble

**Underestimating Teams.** Chat history, channel conversations, private and shared channels, tabs and apps each behave differently in a move. Decide early what will be carried over and what will be archived, and tell users.

**Leaving the domain move to the end of planning.** The gap between removing and adding the domain affects mail flow and sign-in names. It needs a written runbook and a rehearsal with a test domain.

**Ignoring devices.** Laptops joined to the source tenant's directory and managed by its policies do not follow the user automatically. Re-enrollment has to be scheduled and supported.

**Skipping policy comparison.** One tenant may require multi-factor authentication under certain conditions, block certain sharing or retain mail for a set period. Users moved to a tenant with different rules will notice, and regulators may too.

**Treating applications as someone else's problem.** This deserves its own section.

## Business applications and automation

User data is the visible part of a tenant. The less visible part is everything people have built on it:

- Power Apps apps and Power Automate flows, often created by business users and unknown to IT.
- SharePoint lists and libraries that act as databases for a process, with lookups, custom forms and permissions.
- Integrations that sign in with an application registration in the source directory.
- Scheduled scripts and reports that call the source tenant's addresses.
- Third-party products connected through consent granted in the source tenant.

None of this moves with a mailbox or a file. A flow imported into the target still points at the old site address, the old list identifier and connections that do not exist. Person columns in a migrated list may refer to accounts that have new identities. Each application needs to be inventoried, assigned an owner and given one of four outcomes: retire, redeploy as is, redeploy with corrections, or rebuild.

## Who does what

The identity, mail, file and device work is infrastructure work. It belongs with the internal IT team, often supported by a provider of Microsoft 365 migration services that performs these projects routinely. For that part, a migration specialist is the right choice.

The application layer is software work, and it is where Kadmoon fits. We rebuild or redeploy the list-based applications, Power Apps apps and flows in the target tenant, and replace the ones that were already strained with a proper system. The work is done on [Microsoft 365](/services/microsoft-solutions) in the client's own tenant, with a fixed scope agreed before work starts. The commercial model is on the [pricing](/pricing) page. How records are carried across is described in [data migration](/blog/data-migration).

## When the platform is enough and when custom code is the better choice

For most applications found in the inventory, the platform is enough. A list with a form and an approval flow is recreated in the target site, its flow is imported in a solution, and its references are corrected.

Custom code is the better choice for applications that were already at the platform's limits before the move: lists stretched into multi-table databases, flows with hundreds of steps, apps slowed by data volume. Rebuilding those as a web application with its own database, signed in through the target tenant, avoids migrating a problem. If your tenant consolidation includes applications that need a plan, [book a 30-minute call](/contact).
