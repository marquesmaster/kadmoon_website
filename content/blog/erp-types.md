---
title: "Enterprise resource planning types: how ERP systems are classified"
description: "The enterprise resource planning types explained by deployment, scope, company size and origin, with the trade-offs of each and a method to choose between them."
category: "ERP"
primaryKeyword: "enterprise resource planning types"
tags: ["enterprise resource planning types", "enterprise resource planning systems", "enterprise resource planning system erp", "types of erp"]
takeaways:
  - "ERP systems are classified along four separate axes: where they run, how broad or industry-specific they are, the company size they target, and whether they are licensed, open source or custom built."
  - "The deployment type decides who operates the system and how updates arrive, and the scope type decides how closely the system fits the business."
  - "A choice is made by fixing the constraints first, such as data location, in-house IT capacity and process fit, and then eliminating the types that fail them."
faqs:
  - q: "What are the main types of ERP systems?"
    a: "By deployment: on-premises, cloud and hybrid. By scope: general-purpose and industry-specific. By company size: products for small, mid-sized and large enterprises. By origin: proprietary packaged products, open source products and custom-built systems."
  - q: "What is the difference between cloud ERP and on-premises ERP?"
    a: "A cloud ERP runs on infrastructure operated by the vendor or a cloud provider and is accessed through a browser, usually by subscription. An on-premises ERP is installed on servers the company operates, which gives more control and requires the company to handle maintenance, backups and upgrades."
  - q: "What is a two-tier ERP?"
    a: "It is an arrangement in which a large company keeps one ERP at headquarters and runs a second, lighter ERP at subsidiaries or divisions, with integration between them for consolidation."
  - q: "Is a custom ERP a type of ERP?"
    a: "Yes. It is a system built for one company's processes instead of licensed from a vendor. It can be deployed in the cloud or on the company's own servers, and who owns the code depends on the contract with the builder."
---

Articles about enterprise resource planning types often mix categories that answer different questions, listing cloud ERP next to manufacturing ERP as if they were alternatives. They are not: one describes where the system runs, and the other what it is designed for. This article separates the enterprise resource planning types into four independent axes, explains the trade-offs on each, and gives a method for narrowing the choice.

## Four axes, one system

Any ERP can be described by one position on each of these axes:

1. **Deployment**: where it runs and who operates it.
2. **Scope**: general-purpose or built for an industry.
3. **Target size**: the size and complexity of company it is designed for.
4. **Origin**: proprietary product, open source product or custom build.

A given system might be cloud, industry-specific, mid-market and proprietary. Another might be on-premises, general, small-business and open source. Treating the axes separately makes comparisons clearer.

## Axis one: deployment

**On-premises.** The software is installed on servers the company owns or rents and operates. The company controls the data location, the upgrade timing and the level of customization. It also carries the work: hardware, backups, security patches and upgrades. This type suits companies with an IT team and with reasons to keep systems inside their own network.

**Cloud, multi-tenant.** The vendor runs one version of the software for all customers, each with separated data. Access is by browser, updates arrive on the vendor's schedule, and payment is by subscription. The company needs little infrastructure knowledge. Deep customization is limited, since everyone shares the same code.

**Cloud, single-tenant or hosted.** Each customer has its own instance, run by the vendor, a partner or a cloud provider. This allows more customization and control over update timing than multi-tenant, at a higher operating cost.

**Hybrid.** Some parts run in the cloud and others on-premises. A typical case is a factory system kept on site for reliability, connected to cloud finance.

Our article on a [cloud based ERP system](/blog/cloud-based-erp-system) examines this axis in more depth.

## Axis two: scope

**General-purpose ERP.** Covers finance, sales, purchasing and inventory in a way meant to apply to many industries. Industry needs are met by configuration, add-ons or customization.

**Industry-specific (vertical) ERP.** Designed for one sector, with its terminology and processes built in. Examples of what this means in practice: lot traceability and expiry for food, job costing and subcontract management for construction, matter-based billing for professional services, or bills of materials and routings for manufacturing. A vertical product fits its sector closely and may be weaker outside it.

**Best-of-breed combination.** Strictly this is an alternative to a single ERP: separate specialized products for accounting, inventory, CRM and so on, connected by integration. It gives depth in each area and makes the integrations a permanent responsibility.

## Axis three: target size

Vendors group their products by the size of customer they are designed for.

| Tier | Typical characteristics | Trade-off |
| --- | --- | --- |
| Small business | Accounting-centered, few modules, quick setup | Limited process depth and multi-entity support |
| Mid-market | Full module set, multiple locations and entities, partner-led implementation | Significant implementation project |
| Large enterprise | Global operations, many entities and currencies, extensive configuration | Long projects and dedicated internal teams |

The tier names describe design assumptions, not strict limits. The practical question is whether the product's assumptions about volume, entities, users and process complexity match the company's.

**Two-tier ERP** belongs here. A group keeps a large system at headquarters and uses a lighter product at subsidiaries, which is faster to deploy locally and feeds consolidated results upward.

## Axis four: origin

**Proprietary packaged ERP.** Licensed from a vendor that develops and maintains it. The company benefits from a mature product and a network of implementers, and accepts the vendor's roadmap, pricing and structure.

**Open source ERP.** The source code is available, sometimes with a community edition and a paid edition. The company can modify the code and avoid some license fees. Implementation, hosting and support remain costs, and modifications must be maintained across versions.

**Custom-built ERP.** Developed for one company. The data model and screens follow that company's processes. Ownership of the code, hosting and the way the system is charged depend on the contract with the builder. It requires a clear scope and a capable builder, and maintenance is handled by the company or by the builder under contract.

## Postmodern, composable and other labels

Several labels describe architecture trends and do not form separate types. Terms such as composable or modular refer to building the company's enterprise resource planning systems from smaller connected applications instead of one large suite. The underlying choice is still between one integrated product and several integrated ones, with the same trade-off between depth per function and integration effort that applies to best-of-breed.

## A method for choosing

To choose among the enterprise resource planning types, work through constraints in this order.

**Start with hard constraints.** Are there contractual or regulatory requirements about where data is stored or how the system is validated? These should be confirmed with your compliance or legal advisers, and they may eliminate some deployment types immediately.

**Assess in-house capacity.** A company without IT staff should not operate its own servers. It can still own a custom system if hosting and maintenance are arranged.

**Measure process fit.** List the processes that define the business and check them against a vertical product for your industry, then against a general one. If a vertical product covers them with standard configuration, that is usually the right choice.

**Count the exceptions.** If the list of required customizations is long in every packaged product, a custom build should be compared on equal terms, as discussed in [custom ERP vs off-the-shelf](/blog/custom-erp-vs-off-the-shelf).

**Compare cost over several years.** Use the same user growth and change assumptions for each candidate. The structure of that comparison is described in [enterprise resource planning pricing](/blog/erp-pricing).

## Where a custom ERP fits

On the four axes, a system built by Kadmoon is custom in origin, scoped to the client's own processes, deployed in the cloud and hosted by Kadmoon, and sized for the company as it operates. Each [custom ERP](/services/erp) starts from a proven base, roughly half already built, which supplies the common structures. The rest is tailored, including integrations with the accounting package and other tools the client keeps. Scope is fixed beforehand, with delivery in up to two months. Each system has an implementation fee and then a monthly subscription, and the client owns its data. See [pricing](/pricing) and [how we work](/method).

This type is the better option for companies whose key processes are poorly served by packaged products, or who want a system built around how they work. For a company with standard processes, a packaged product of the right tier and scope is the sensible choice, and an overview of the packaged market is in our article on [vendors for ERP](/blog/vendors-for-erp).

To place your own requirements on these axes with someone who builds these systems, [book a 30-minute call](/contact).
