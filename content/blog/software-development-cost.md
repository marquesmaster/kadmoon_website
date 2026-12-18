---
title: "Software development cost: what you pay for and how it is priced"
description: "What makes up software development cost, how hourly, retainer and fixed-price contracts allocate risk, and how to compare quotes that look nothing alike."
category: "Custom Software"
primaryKeyword: "software development cost"
tags: ["software development cost", "cost of software development", "custom software development cost", "cost for software development"]
takeaways:
  - "The cost of a software project is mostly people's time, spread across discovery, design, engineering, testing, data migration, deployment and project management."
  - "The pricing model decides who carries the risk of an underestimate: the client in hourly work, the supplier in fixed-price work."
  - "Quotes can only be compared after they are normalized to the same scope, the same included activities and the same ownership terms."
faqs:
  - q: "Why do quotes for the same project differ so much?"
    a: "Suppliers assume different scopes, include or exclude activities such as testing and data migration, use different team compositions, and start from different amounts of existing code. Two quotes are rarely for the same thing until the scope is written down in detail."
  - q: "Is fixed price always better than hourly?"
    a: "No. Fixed price works when the scope can be defined before work starts. Hourly work is more honest when the problem is exploratory and nobody can describe the result yet. A fixed price on an undefined scope leads to disputes over what was included."
  - q: "What costs continue after the software is delivered?"
    a: "Hosting, third-party services such as email or payment providers, security updates, and changes requested as the business evolves. They should be estimated before the build starts so the total over several years is known."
  - q: "How much does a business system cost with Kadmoon?"
    a: "Our builds have a fixed scope and are delivered in up to two months. Each system has a one-time implementation fee and a monthly subscription, with a base per system and an amount per active user. The amounts are set in the proposal after scoping."
---

Software development cost is the sum of the time of the people who define, build, test and deploy a system, plus the services it runs on. The figure on a quote depends as much on the contract model and on what is included as on the size of the project. This article breaks the cost into its parts, explains how each pricing model distributes risk, and gives a method for comparing proposals. A companion article, [custom software development cost](/blog/custom-software-development-cost), covers the price ranges and drivers for business systems specifically.

## Where the money goes

A quote that shows only a total hides the structure of the work. In most projects the cost for software development is distributed across these activities:

- **Discovery and scoping.** Interviews, process mapping, and the written description of what will be built.
- **Design.** Screen layouts, navigation, and the data model.
- **Engineering.** Backend, frontend, integrations with other systems.
- **Quality assurance.** Test planning, manual and automated tests, fixing what the tests find.
- **Data migration.** Moving records out of the old system or spreadsheets.
- **Deployment.** Environments, security configuration, release.
- **Management.** Coordination, status reporting, decisions.

Engineering is the largest part, but the others together are substantial. A quote that looks much lower than the rest has often removed one of these lines, most commonly testing or migration, and the client finds out later.

## What makes a project larger or smaller

Software development cost follows the size of the project, and size is driven by a short list of factors that can be counted before any estimate is made.

1. **Number of distinct workflows.** Each process the system supports (quoting, order entry, approval, invoicing) is a unit of work.
2. **Number of user roles and permission rules.** A system where everyone sees everything is simpler than one with regional managers, external partners and auditors.
3. **Integrations.** Each connection to accounting, payments, shipping or a legacy system adds work and adds dependence on someone else's API.
4. **Data volume and history.** Years of records with inconsistent formats take time to clean and load.
5. **Regulatory constraints.** Systems that hold health, payment or other regulated data need controls whose requirements must be confirmed with the company's compliance advisers.
6. **Starting point.** A team that begins from an existing, tested base has less to write than one that starts from an empty repository.

The last factor explains much of the spread between suppliers. It is also the least visible in a proposal, so it is worth asking about directly.

## Pricing models and who carries the risk

| Model | How it is billed | Who carries estimate risk | Fits when |
| --- | --- | --- | --- |
| Time and materials | Hours worked at an agreed rate | Client | Scope is unknown or changing |
| Monthly retainer or dedicated team | A fixed monthly amount for a team | Client | Ongoing product development |
| Fixed scope, fixed price | An agreed amount for a defined result | Supplier | Scope can be written down in advance |

In time and materials, the supplier is paid for effort. If the work takes longer than expected, the client pays for the difference. This is appropriate for research and for products that are being discovered as they are built.

In a retainer, the client is buying capacity. The cost is predictable per month, but the total depends on how many months the work takes.

In fixed price, the supplier commits to a result. This requires a detailed scope before signing and a formal way to handle changes. The model is described in more depth in [fixed scope, fixed price software](/blog/fixed-scope-fixed-price-software).

None of these is correct in general. The mistake is using a model that does not match how well the result can be defined.

## Cost after delivery

The cost of software development does not stop at release. A realistic budget covers several years and includes:

- **Hosting and infrastructure**, which scale with usage.
- **Third-party services** such as email delivery, maps, document signing or payment processing.
- **Maintenance**, meaning security updates and fixes to keep the system current.
- **Evolution**, meaning new features requested as the business changes.
- **Licenses**, where the system depends on licensed components.

For packaged products, the equivalent recurring cost is the subscription, usually charged per user, plus the consultants who configure it. Comparing a built system with a subscription only makes sense over the same period and with the expected user count at the end of that period. The reasoning is laid out in [build vs buy software](/blog/build-vs-buy-software).

## How to compare quotes

Proposals arrive in different formats, and the totals are not comparable until they are normalized. A workable method:

1. Write one scope document and send the same document to every supplier.
2. Ask each supplier to state what is included for testing, migration, deployment and post-launch support.
3. Ask who owns the code and whether any part depends on the supplier's proprietary platform.
4. Ask who will do the work and how senior they are.
5. Ask what happens when a requirement changes midway.
6. Add the expected recurring costs for three years to each quote.

After this, the differences that remain reflect real differences in approach, and the decision can be made on those.

## Common budgeting mistakes

These errors distort software development cost estimates more than any other.

- Setting the budget before the scope, and then cutting testing to fit.
- Counting only the build and forgetting hosting, maintenance and internal staff time.
- Accepting an hourly estimate as if it were a commitment.
- Paying for a large first release when a smaller one would answer whether the system is used at all.
- Ignoring ownership terms, which determine what it costs to change supplier later.

## How Kadmoon prices its builds

Kadmoon builds business systems with a fixed scope, delivered in up to two months. Two things make that possible. Each build starts from a proven base in which roughly half of the system already exists, and advanced AI does the heavy lifting of the remaining work while senior engineers review every step. Each system has an implementation fee and then a monthly subscription, hosted by Kadmoon, and the client owns its data. The model is explained on the [pricing](/pricing) page, and the steps are on the [process](/method) page.

This model fits companies that can describe the system they need, such as a [custom CRM](/services/crm), an ERP or an [internal tool](/services/internal-tools). It does not fit open-ended research, and for a company whose needs match a packaged product closely, the packaged product is usually the better purchase.

To get a proposal for a specific system, [book a 30-minute call](/contact). We will go through the workflows, roles and integrations and tell you what the scope would include.
