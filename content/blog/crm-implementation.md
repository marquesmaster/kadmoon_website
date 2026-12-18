---
title: "CRM implementation: the phases, the work in each and the risks"
description: "A phase-by-phase guide to CRM implementation: discovery, configuration, data migration, integration, testing, training and go-live, with usual failure points."
category: "CRM"
primaryKeyword: "crm implementation"
tags: ["crm implementation", "crm system implementation", "crm implementation services", "data migration"]
takeaways:
  - "A CRM implementation is a sequence of seven kinds of work, and data migration and integration usually take more effort than configuring the software."
  - "Most failed implementations fail on adoption, which is decided by whether the system matches the real process and saves time for the people entering data."
  - "Going live with one team and a limited scope, then extending, exposes problems while they are still inexpensive to fix."
faqs:
  - q: "What are the steps in a CRM implementation?"
    a: "Discovery and process definition, system configuration or build, data cleaning and migration, integration with other systems, testing with real users, training, and go-live followed by a period of close support."
  - q: "How long does a CRM implementation take?"
    a: "It depends on scope, data condition and the number of integrations. A small team on a packaged CRM can be live in weeks. Kadmoon delivers a custom CRM in up to two months. Large platform rollouts with many integrations take longer."
  - q: "Why do CRM implementations fail?"
    a: "The common causes are unclear goals, a process nobody agreed on, dirty data loaded as is, integrations left for later, too much scope in the first release and no owner on the business side."
  - q: "Who should be on the implementation team?"
    a: "An executive sponsor, a business owner from sales or service, an administrator who will run the system, representatives of the users, and whoever handles data and integrations, whether internal or from the vendor."
---

A CRM implementation is the project that takes a company from a signed contract, or a decision to build, to a system that people use every day. The software is only one part of a CRM implementation. The rest is process definition, data, integration and the change in how people work. This article walks through the phases in order, lists the work and the deliverable of each, and points out where projects usually go wrong. It applies to a packaged product and to a custom system, with the differences noted.

## Before the project and phase 1: decisions and discovery

Implementation executes decisions. If the goals, the owner and the scope are undecided, the project stalls in its first weeks. The inputs are:

- The problems the system must solve, with a measure for each.
- A sponsor with authority and a named business owner.
- The scope of the first release.
- A budget and a target date.

These are the subject of [strategy for CRM](/blog/strategy-for-crm). The rest of this article assumes they exist.

### Phase 1: discovery

Discovery documents how the company sells and serves customers today, and how it will do so in the new system. The work is interviews with the people who do the job, review of the spreadsheets and reports in use, and a walk through real deals from start to finish.

Deliverables:

- Process maps for each pipeline, with stage definitions.
- A list of records and fields, marking which are required and when.
- Roles and what each may see and do.
- An inventory of integrations and of data sources to migrate.
- A list of reports the business depends on.

The usual mistake is to interview managers only. The people who enter data know the exceptions, and exceptions are what break a design.

## Phase 2: configuration or build

On a packaged CRM this phase is configuration: objects, fields, stages, page layouts, automation, permissions, templates and reports. On a custom system it is development on top of a base.

Two rules help in either case. Implement the process that was agreed in discovery, and resist adding fields because they might be useful. Show working screens to users early, at least every week or two, so misunderstandings surface while they are easy to correct.

## Phase 3: data migration

Migration is the phase most often underestimated. Existing data lives in an old CRM, spreadsheets, email clients and the accounting system. It contains duplicates, outdated contacts, inconsistent company names and fields used for purposes nobody documented.

The steps:

1. **Inventory.** List every source and decide what moves and what is archived.
2. **Clean.** Remove duplicates, standardize formats, fill or drop incomplete records.
3. **Map.** Define which source field goes to which destination field, including transformations.
4. **Test load.** Load a sample, have users inspect records they know well, and correct the mapping.
5. **Final load and verification.** Compare record counts and spot-check totals against the source.

Decide how much history to bring. Open opportunities and active customers are essential. Activities from ten years ago may be better kept in an archive. The topic has its own article, [CRM migration](/blog/crm-migration).

## Phase 4: integration

A CRM that is disconnected from email, the website and accounting requires double entry, and double entry ends adoption. Common integrations are email and calendar sync, website forms, marketing tools, telephony, quoting, and the accounting or ERP system for customers, invoices and payment status.

For each one, define the direction of the data, the system that is the source of truth, the frequency, and what happens when a record fails to sync. Error handling is the part usually left out. Without it, the first failed sync goes unnoticed until a customer complains. See [CRM integration](/blog/crm-integration) for the patterns.

## Phases 5 and 6: testing with users and training

Testing checks the system against real scenarios, not against a feature list. Select a group of users, give them scripts based on actual situations (a new lead from the website, a deal with two decision makers, a renewal with a price change, a merged duplicate) and record every point where they hesitate or work around the system.

Test with migrated data, with real permissions and with integrations connected. Problems found here cost hours to fix. The same problems found after launch cost the trust of the users.

Training organized by feature teaches people where the buttons are. Training organized by role and task teaches them how to do their job in the system. A sales rep needs to know how to work a lead, update a deal, log a call and prepare a quote. A manager needs the pipeline review and the forecast.

Short sessions per role, a one-page reference per task and recordings for new hires are sufficient for most teams. Managers should be trained first, because adoption depends on whether they run their meetings from the CRM or continue to ask for spreadsheets.

## Phase 7: go-live and the weeks after

There are two approaches to launch.

| Approach | How it works | When it fits |
| --- | --- | --- |
| Single cutover | Everyone moves on one date | Small team, simple process, low risk |
| Phased rollout | One team or one process first, then the others | Several teams, complex data, many integrations |

Whichever is chosen, set a date after which the old system is read-only. Running two systems in parallel for long means neither holds the truth.

Plan intensive support for the first weeks: someone available to answer questions the same day, a visible list of issues and fixes, and weekly adjustments. Then review the measures defined at the start. If lead response time or forecast accuracy has not moved, find out whether the cause is the system, the process or the usage.

## Where implementations go wrong

- **Scope growth.** Each department adds requests and the first release never ships.
- **Data loaded without cleaning.** Users see duplicates on day one and conclude the system is unreliable.
- **Integrations postponed.** Reps enter the same order twice.
- **Excess customization of a packaged product.** Heavy custom code inside a platform is expensive to maintain and complicates upgrades.
- **No business owner after launch.** Fields and stages drift and nobody is responsible for the data.

## Vendor, partner or custom build

Companies can implement a packaged CRM themselves, hire a firm that offers CRM implementation services, or commission a system built for them. Self-implementation suits small teams with standard needs. A partner suits larger platform rollouts.

A custom build is worth considering when discovery shows that the process requires extensive customization of the packaged product. In that case much of the cost is custom work either way, and the question becomes whether to pay for it on top of a packaged product or in a system built around the process. The comparison is laid out in [custom CRM development](/blog/custom-crm-development).

Kadmoon builds a [custom CRM](/services/crm) from a proven base that is roughly half built, so the phases above are compressed: discovery fixes the scope, the build tailors the base, and migration and integrations are part of the same engagement. Advanced AI does the heavy lifting and senior engineers review every step. The scope is fixed in writing before work starts, and delivery takes up to two months following our [process](/method). Kadmoon hosts the system for an implementation fee and then a monthly subscription, with a base per system and an amount per active user (see [pricing](/pricing)), and you own your data.

If you are planning an implementation and want a view on scope and risk, [book a 30-minute call](/contact).
