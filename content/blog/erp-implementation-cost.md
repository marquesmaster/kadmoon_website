---
title: "ERP implementation cost: the lines of the budget and what drives them"
description: "A breakdown of ERP implementation cost by budget line: design, configuration, data migration, integrations, training and internal time, and how to control it."
category: "ERP"
primaryKeyword: "erp implementation cost"
tags: ["erp implementation cost", "erp implementation", "erp system implementation", "implementation of an erp system"]
takeaways:
  - "Implementation cost is separate from the software price and is made up of services, data work, integrations, training and the time of the company's own staff."
  - "The largest drivers are the number of processes in scope, the distance between those processes and the product's standard behavior, and the state of the existing data."
  - "Cost is controlled mainly before the project starts, through a written scope, decisions about what will not be customized, and data cleaned in advance."
faqs:
  - q: "What is included in ERP implementation cost?"
    a: "Discovery and design, configuration, customization, data migration, integrations, testing, training, go-live support and project management, plus the internal time of the company's staff. Software licenses or subscriptions are a separate line."
  - q: "Why do ERP implementations go over budget?"
    a: "The common causes are a scope that was not fully defined at the start, customizations added during the project, data that needed more cleaning than expected, integrations discovered late, and services billed by the hour with no cap."
  - q: "Is a fixed-price implementation possible?"
    a: "Yes, when the scope is written in enough detail before the price is set. Some implementation partners offer it, and custom builds can be contracted the same way. The buyer should check what is excluded and how changes are priced."
  - q: "How should internal staff time be budgeted?"
    a: "List the people who must take part in design, data cleaning, testing and training, estimate the hours each will spend per week during the project, and plan how their normal work will be covered. This time is real cost even though no invoice is issued for it."
---

ERP implementation cost is the money and time needed to make an ERP work for a specific company, apart from the price of the software itself. It is the part of the budget that varies most between companies and the part most often underestimated. This article goes through the budget line by line, explains what drives each, describes how services are contracted, and sets out what a company can do before and during the project to keep the total under control. It gives no market figures, because honest figures depend on the scope of each project.

## Implementation cost versus software cost

The subscription or license pays for the right to use the product. The implementation pays for turning that product into the company's system: its chart of accounts, its items and customers, its approval rules, its documents and its connections to other software. The structure of software pricing is covered in our article on [enterprise resource planning pricing](/blog/erp-pricing). Here the subject is the project.

## The budget lines

**Discovery and design.** Workshops to document current processes and decide how each will work in the new system. The output is a design document that the rest of the project follows. Cutting this line tends to raise all the others.

**Configuration.** Setting up the product with the company's structures: entities, locations, accounts, tax settings, item categories, pricing, workflows, user roles and document templates.

**Customization.** Changes beyond configuration: custom fields with logic, scripts, modified screens, additional reports, and extensions written by the partner. Each has a build cost and a continuing cost, since it must be retested when the product is updated.

**Data migration.** Extracting data from the old systems, cleaning it, mapping it, loading it and reconciling the result. Several trial loads are normal. The detail is in our [ERP migration](/blog/erp-migration) article.

**Integrations.** Connections to the online store, CRM, bank, payroll provider, shipping carriers and any specialized system that stays in place.

**Testing.** Scripted tests of each process with migrated data, performed by the company's own users, with corrections and retests.

**Training.** Sessions by role, reference material, and time for people to practice before go-live.

**Go-live and stabilization.** Cutover planning, the cutover itself, and a period of close support afterward when questions and corrections are frequent.

**Project management.** Planning, coordination, status reporting and decision tracking on both sides.

**Internal time.** The hours of the finance lead, operations manager, warehouse supervisor and others who define requirements, clean data, test and learn. This line does not appear on any quote.

## What drives each line

| Driver | Lines it affects most |
| --- | --- |
| Number of modules and processes in scope | Design, configuration, testing, training |
| Number of entities, locations and currencies | Configuration, migration, testing |
| Distance from the product's standard process | Customization, design, testing |
| Quality and volume of existing data | Migration, internal time |
| Number and complexity of integrations | Integrations, testing |
| Number of users and roles | Training, configuration of permissions |
| Availability of key staff | Duration of the project, and therefore management cost |
| Decision speed | Duration and rework |

Two of these have more effect on ERP implementation cost than the rest. The first is distance from standard: a company that accepts the product's way of handling a process pays for configuration, and a company that requires its own way pays for customization. The second is data quality: duplicated customers, inconsistent item codes and unreconciled balances must be fixed by someone, and that work is slow.

## How services are contracted

**Time and materials.** The partner estimates hours and bills what is used. The buyer pays for actual effort and carries the risk of overrun.

**Fixed price.** The partner commits to a price for a written scope. Changes are priced separately. This requires a thorough definition before signing, which is useful in itself.

**Phased.** A paid discovery phase produces the design and a firm price for the remainder. This reduces uncertainty for both sides.

Whatever the model, read the assumptions and exclusions. Typical exclusions are data cleaning, integrations beyond a named list, custom reports and post-go-live support beyond a few weeks.

## Controlling the cost

Most control over ERP implementation cost is exercised before the project begins.

1. **Write the scope by process.** For each process, state what is included and the expected result. A module name is not a scope.
2. **Decide what will be standard.** For every request to customize, ask what would be lost by adopting the product's standard behavior. Reserve customization for the processes that distinguish the business.
3. **Clean data early.** Start deduplicating customers, suppliers and items before the partner is engaged. Decide how much history will move.
4. **List integrations completely.** Include the small ones: bank files, tax services, label printing.
5. **Name decision makers.** One person per area with authority to decide, and one project owner who resolves conflicts.
6. **Free the key people.** Arrange coverage for their regular work during design and testing.
7. **Stage the rollout where possible.** Start with the core cycle and add modules after it is stable.
8. **Control changes.** Any addition after the scope is signed is written, priced and approved before work is done.

A fuller treatment of project method is in [best practice ERP implementation](/blog/practice-erp-implementation).

## Where the cost profile differs in a custom build

For a packaged ERP, implementation is a project layered on top of a recurring license. For a custom system, the build and the implementation are the same project: the system is written to follow the designed processes, so the configuration and customization lines merge into the build. Migration, integrations, testing, training and internal time still apply.

A packaged ERP implemented by a competent partner is the right choice for companies whose processes are close to the product's standard, and in that situation the customization line stays small. When the design phase shows a long list of customizations, it is reasonable to compare a build, as discussed in [custom ERP vs off-the-shelf](/blog/custom-erp-vs-off-the-shelf).

Kadmoon delivers a [custom ERP](/services/erp) at a fixed scope, in up to two months. The build starts from a proven base, roughly half already in place, with advanced AI doing the heavy lifting and senior engineers reviewing every step. Migration and the integrations named in the scope are included in the implementation fee. After that, a monthly subscription covers hosting, monitoring, backups, security updates, support and new versions, and the client owns its data. The model is explained on the [pricing](/pricing) page and the stages, each with a gate, are in [how we work](/method).

If you are preparing an ERP budget or have an implementation quote you want to compare, [book a 30-minute call](/contact). We will go through the lines above for your case and state what a fixed-scope build would cover.
