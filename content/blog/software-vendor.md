---
title: "Software vendor: types, evaluation criteria and contract terms"
description: "What a software vendor is, the types a company deals with, how to evaluate one, which contract terms deserve attention, and how to reduce dependence."
category: "Custom Software"
primaryKeyword: "software vendor"
tags: ["software vendor", "vendor software", "vendor lock-in", "vendor evaluation"]
takeaways:
  - "A company deals with several kinds of software vendor (product publishers, resellers, implementers, custom developers), and each one is accountable for a different thing."
  - "Evaluation should test the vendor on the company's own process and data, and should include reference calls, a review of the contract and a plan for leaving."
  - "Dependence on a vendor is controlled by contract terms: data export, ownership of custom work, renewal pricing and termination assistance."
faqs:
  - q: "What is a software vendor?"
    a: "It is a company that supplies software or software services to another company. The term covers publishers that license a product, resellers that distribute it, firms that implement it, and developers that build software to order."
  - q: "What is vendor lock-in?"
    a: "It is the situation in which leaving a vendor is so costly or difficult that the client stays even when the product no longer fits. It comes from data that cannot be exported cleanly, customizations that only work on the vendor's platform, and contracts with long terms."
  - q: "How many vendors should be evaluated?"
    a: "Enough to see real differences, and few enough to evaluate each one properly. A long list reduced by written criteria to a short list of two to four, each tested with the same scenarios, is a common and workable approach."
  - q: "Who owns software built by a custom development vendor?"
    a: "It depends entirely on the contract. The contract should state who owns the code, who owns the data, where the system runs and how the data can be exported. In Kadmoon's model, Kadmoon hosts and licenses the system, and the client owns its data."
---

A software vendor is a company that supplies software, or services around software, to other businesses. Choosing a software vendor is a longer commitment than choosing most suppliers, because the product becomes part of daily operations and replacing it later is expensive. This article describes the types of vendor, how to evaluate them, the contract terms that matter, and how to keep the relationship from becoming a dependency the company cannot manage.

## Types of software vendor

The word is used for businesses that do quite different things, and it helps to know which one is in the room.

- **Product publishers.** They develop and license a product, such as an ERP, a CRM or an accounting package. They decide the roadmap and the price list. Most now sell by subscription, commonly per user.
- **Resellers and distributors.** They sell a publisher's product, sometimes bundled with their own services. The license terms still come from the publisher.
- **Implementation partners.** They configure a publisher's product for a client, migrate data and train users. Their work is billed separately from the license.
- **Custom software developers.** They build a system to the client's specification. The terms of ownership, hosting and licensing are set by contract.
- **Managed service providers.** They operate software on behalf of the client, covering hosting, monitoring and support.

A single project often involves three of these. When something fails, each one may point to another, so the contract should say who is accountable for the working result.

## What you are actually buying

Vendor software is delivered under one of a few arrangements, and each one gives the client different rights.

| Arrangement | What the client receives | What the client does not control |
| --- | --- | --- |
| Subscription product | The right to use the product while paying | Roadmap, price changes, the data format |
| Perpetual license | The right to use a version indefinitely | Updates without a maintenance contract |
| Custom build with the code assigned to the client | The system and its source code | Set by the contract; the client also takes on the operation |
| Custom build hosted and licensed by the vendor | The right to use a system built for it, operated by the vendor, and its own data | The code and the hosting, so the data export terms matter |

The fourth row deserves attention. Some vendors build to order on a proprietary platform or framework that the client cannot take elsewhere. The work is custom, but the dependence is the same as with a product.

## How to evaluate a vendor

A structured evaluation takes a few weeks and avoids most later regret.

1. **Write the requirements first.** List the processes the software must support, the systems it must connect to, the number and type of users, and the constraints. Mark each requirement as essential or optional.
2. **Use scripted scenarios, not the vendor's demonstration.** Give each vendor the same three or four real cases, for example an order with a partial shipment and a return, and ask to see them performed.
3. **Test with your own data.** A sample of real customers, items and transactions exposes problems that prepared data never shows.
4. **Speak to references of similar size and industry.** Ask what went wrong during implementation and how the vendor responded.
5. **Meet the people who will do the work.** The team presented during the sale is sometimes not the team assigned afterward.
6. **Calculate the cost over several years.** Include licenses at the expected future user count, implementation, integrations, training and support.
7. **Read the contract before the final decision**, not after it.

Financial stability and the age of the product matter too, since a vendor that is acquired or closes leaves its clients with a forced migration.

## Contract terms that deserve attention

These clauses decide how much control the company keeps. Legal counsel should review the full agreement; the list below indicates where to look.

- **Data ownership and export.** The contract should state that the data belongs to the client and can be exported in a documented, usable format at any time and at termination.
- **Renewal and price increases.** Look for automatic renewal, notice periods, and any limit on increases at renewal.
- **Service levels.** Availability commitments, response times for support, and what the client receives when they are missed.
- **Ownership of custom work.** For configuration, integrations and custom code, the contract should say who owns them. This topic is covered in [who owns the code and why it matters](/blog/who-owns-the-code-and-why-it-matters).
- **Termination assistance.** The vendor's obligations during a move to another system, and for how long.
- **Subcontracting and security.** Who else has access to the data, and what security practices are committed to in writing.

## Reducing dependence on a vendor

Some dependence is unavoidable and acceptable. It becomes a problem when the company can no longer change course. Practical measures:

- Keep a regular export of the data in a format the company can read without the vendor.
- Document integrations and customizations internally, so the knowledge is not held only by the supplier.
- Avoid placing core business logic in a platform-specific scripting language when a neutral alternative exists.
- Review the fit of each major system once a year, before the renewal notice period starts.
- Keep administrative access and credentials in the company's own name.

## Red flags during selection

- The vendor will not provide the contract until late in the process.
- Requirements are answered with "it can be configured" and no demonstration.
- References are unavailable or are all from a different type of company.
- The proposal has a total with no breakdown of what is included.
- Pressure to sign before a quarter ends in exchange for a discount that expires.

None of these proves a bad vendor, but each one is a reason to slow down and ask more.

## When the vendor is a custom developer

A packaged product is the right choice when the company's process is close to what the product assumes, which is usually the case for accounting, payroll and email. A custom developer becomes the better option when the process is specific to the company, or when several products would have to be connected to do one job. The comparison is developed in [build vs buy software](/blog/build-vs-buy-software), and the difference between delivery models is explained in [software on demand vs software house](/blog/software-on-demand-vs-software-house).

Kadmoon is a vendor of this second kind. We build [custom CRM](/services/crm), [ERP](/services/erp) and internal systems from a proven base that is roughly half built, tailored to how the client works, with advanced AI doing the heavy lifting and senior engineers reviewing every step. The scope is fixed before work starts, with delivery in up to two months. Each system has an implementation fee and then a monthly subscription, hosted by Kadmoon. The client owns its data and can export it whenever it asks, including when the subscription ends, which addresses the data side of the exit question. Details are on the [pricing](/pricing) and [process](/method) pages.

If you are comparing vendors for a core system and want a custom option on the table, [book a 30-minute call](/contact). We will tell you plainly whether a built system or a packaged product fits your case.
