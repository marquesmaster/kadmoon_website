---
title: "Legacy system: what it is, the risks, and when to act"
description: "What a legacy system is, how to recognize one, the risks of keeping it running, how to assess its condition, and the signs that it is time to replace it."
category: "Custom Software"
primaryKeyword: "legacy system"
tags: ["legacy system", "legacy software system", "legacy-system"]
takeaways:
  - "A system is legacy when the business depends on it and it has become difficult or risky to change, support or connect, regardless of its age."
  - "The main risks are dependence on a few people, unsupported components, isolation from other systems and the growing effort of every change."
  - "Keeping an old system is a valid decision when it is stable, fits the process and its risks are contained, and that decision should be reviewed on a schedule."
faqs:
  - q: "What is a legacy system?"
    a: "It is a software system that a business still relies on and that is built on outdated technology or has become hard to maintain. The definition depends on the difficulty of supporting and changing it, not on a specific age."
  - q: "What are examples of legacy systems?"
    a: "Common examples are a desktop database application built years ago for one department, an on-premises ERP several versions behind, software written in a language few developers still use, and a web application running on a framework that is no longer supported."
  - q: "Why do companies keep legacy systems?"
    a: "Because they work, they contain years of business rules, and replacing them carries risk and cost. Many are kept simply because nobody is sure what would break if they were changed."
  - q: "How do I know when to replace a legacy system?"
    a: "The signals are concrete: a key component loses vendor support, the last person who understands it is leaving, changes the business needs cannot be made, or the staff time spent on workarounds exceeds what a replacement would require."
  - q: "What are the disadvantages of using legacy systems?"
    a: "The main disadvantages are rising maintenance cost, security exposure when the vendor no longer issues updates, difficulty finding people who know the technology, and poor integration with newer systems. Changes take longer and carry more risk, and knowledge of how the system works is often held by a few people."
---

A legacy system is software that a business still depends on and that has become hard to change, support or connect to anything else. Most companies with more than a few years of history run at least one legacy system, often at the center of operations. This article explains how to recognize one, why such systems stay in use, the risks they carry, how to assess the one you have, and the signals that it is time to act.

## What makes a system legacy

Age alone is a weak test. A ten-year-old application on a supported platform, with documentation and several people able to maintain it, is simply mature software. A three-year-old application whose only developer has left, with no documentation and no tests, already behaves like a legacy software system.

The useful test is a set of practical conditions. A system is legacy when several of these are true:

- One or more of its components (operating system, database, language version, framework) is no longer supported by the vendor.
- Few people understand how it works, and that knowledge is not written down.
- Changes take a long time and often cause faults in unrelated areas.
- It cannot exchange data with newer systems except through manual exports.
- It runs only in a specific place, such as certain office computers or one server in a closet.
- The original supplier no longer exists or no longer supports that version.

## Typical forms

The term brings mainframes to mind, and in small and mid-sized companies it usually looks more modest.

- A desktop database application, built by an employee or a local contractor, that became the order system for the whole company.
- An on-premises ERP or accounting package that was customized heavily and can no longer be upgraded without losing the customizations.
- A set of interlinked spreadsheets with macros, which is a system in everything except name.
- A web application on a framework version that stopped receiving security updates.
- A piece of industry software from a vendor that was acquired, with the product placed in maintenance mode.

## Why these systems stay

Old systems survive for good reasons. They work. They contain rules that took years to get right, such as pricing exceptions, approval paths and the way a particular customer wants invoices formatted. The staff know them thoroughly. Replacing them carries real risk, and the risk is easier to see than the cost of staying.

The cost of staying is spread thin. It shows up as an hour a day of retyping, a report that takes two days to assemble, a new sales channel that cannot be added, or a customer request declined because the system cannot support it. Because no single item is large, the total is rarely added up.

## The risks, stated plainly

**Dependence on people.** If one employee or contractor is the only person who can fix the system, their departure or illness becomes an operational risk.

**Unsupported components.** When a vendor ends support for a platform, security fixes stop. The system keeps running, and its exposure grows over time. For systems holding regulated data, the implications should be reviewed with the company's compliance advisers.

**Isolation.** A system with no way to connect to others forces people to act as the integration. Every manually copied record is a chance for error. The methods for connecting old systems are covered in [ERP integration](/blog/erp-integration).

**Hardware and environment.** Some old software runs only on specific hardware or operating system versions. When that machine fails, a replacement may not run the software.

**Rising effort for change.** Each modification is harder than the last, so the business stops asking, and the process freezes around what the system allows.

## How to assess the one you have

An assessment does not need to be a large project. A short document that answers the following is enough to make a decision.

1. **What does it do?** List the functions and who uses each.
2. **What depends on it?** List other systems, reports and processes that need its data.
3. **Who can maintain it?** Name them, and note what is documented.
4. **What is it built on?** Record each component and whether it is still supported.
5. **What does it hold?** Describe the data, how far back it goes, and whether it can be exported.
6. **What does it prevent?** List the changes the business has wanted and could not make.
7. **What happens if it stops?** State how long the company can operate without it and how it would be restored.

The answers to the last two questions carry the most weight. A stable system that prevents nothing and can be restored quickly is a low priority. One that blocks the business and has no recovery plan is urgent.

## Keep, contain or replace

Three responses are available, and keeping is a legitimate one.

**Keep.** If the system is stable, fits the process and its risks are low, leave it, document it, and review the assessment once a year.

**Contain.** If the system works and carries specific risks, address those directly: back it up properly, move it to supported infrastructure, document the rules, train a second person, or place an integration layer around it so that other systems can read its data.

**Replace.** If the system blocks the business or its risks cannot be contained, replace it with a packaged product where the process is standard, or with a system built for the company where it is not. The approaches are compared in [legacy modernization](/blog/legacy-modernization), and the sequence for moving off safely is in [migrating off a legacy system](/blog/migrating-off-a-legacy-system).

## Replacing one with a built system

When the old system encodes a process that is specific to the company, a packaged product often brings the same poor fit in a newer form. In that case a build is the more direct route. Kadmoon builds replacements such as a [custom ERP](/services/erp), a [custom CRM](/services/crm) or an [internal tool](/services/internal-tools). A new system is built at a fixed scope, in up to two months. Work that modernizes or migrates the existing system is scoped and priced after an assessment. Each starts from a proven base, roughly half already built, and is tailored to the rules the old system carried. Advanced AI does the heavy lifting and senior engineers review every step. Kadmoon hosts the new system as a monthly subscription after an implementation fee. The fee covers hosting, security updates, support and new versions, and the client owns its data and can export it whenever it asks.

The model is explained on the [pricing](/pricing) page and the delivery method is described in [how we work](/method). If you want a second opinion on whether to keep, contain or replace a system, [book a 30-minute call](/contact).
