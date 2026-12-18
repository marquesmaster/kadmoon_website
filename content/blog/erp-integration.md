---
title: "ERP integration: connecting your ERP, CRM and the tools you already run"
description: "How ERP integration and CRM integration work in practice: what to connect, the methods available, where projects fail, and how a custom integration is scoped."
category: "Custom Software"
primaryKeyword: "erp integration"
tags: ["erp integration", "crm integration", "custom api integration", "software integration services", "system integration services"]
takeaways:
  - "An integration is defined by four decisions: which system owns each record, which direction data moves, how often, and what happens when a transfer fails."
  - "Connector tools handle simple, common flows. A custom API integration is needed when the data has to be transformed, validated or matched by business rules."
  - "Most integration failures are silent. Monitoring, retries and a log of every transfer are part of the work, not an extra."
faqs:
  - q: "What is ERP integration?"
    a: "It is the connection between an ERP and the other systems a company uses, such as a CRM, an online store, a warehouse system or a payment provider, so that records created in one appear in the others without being typed again."
  - q: "What is the difference between a connector tool and a custom API integration?"
    a: "A connector tool links two products through a prebuilt recipe and works well for standard flows. A custom API integration is code written for your case. It can transform data, apply business rules, handle errors precisely and connect systems that have no ready connector."
  - q: "How long does an integration take to build?"
    a: "It depends on the number of flows and the quality of each system's API. A single well-documented flow is short work. Several two-way flows with matching rules take longer. We scope each flow before starting. In a new system the flows are part of the agreed scope. Integration between systems already in place is priced after an assessment."
  - q: "Can a legacy system without an API be integrated?"
    a: "Usually, yes. Options include scheduled file exports and imports, reading from the database where that is permitted, or a small service placed in front of the legacy system. The method is chosen after looking at what the system allows."
  - q: "Is ERP still a thing?"
    a: "Yes. Companies still rely on an ERP as the system of record for finance, inventory, purchasing and orders. What has changed is that the ERP is now rarely the only system: it works alongside CRM, e-commerce, warehouse and other applications, which is why integration between them has become a standard part of ERP projects."
  - q: "What are the five ERP modules?"
    a: "There is no fixed list, but the modules most often cited are finance and accounting, human resources, supply chain and inventory, manufacturing, and customer relationship management. For integration, the modules matter because each one owns certain data, such as customers, items, prices or stock, that other systems must read or update."
---

ERP integration is the work of making the ERP exchange data with the other systems a company runs. Without it, the same order is typed into the CRM, the ERP and the shipping tool by different people, and the three versions drift apart. With it, a record is created once and appears where it is needed. This article explains what is usually connected, the methods available, where these projects fail, and how an integration is scoped.

## What gets connected

The common flows in a small or mid-sized company are:

- **CRM to ERP.** A deal marked as won becomes a sales order, and the customer record is created or updated. Order status and invoices flow back so sales can see them. This is the core of CRM integration.
- **Online store to ERP.** Orders, stock levels and prices stay in agreement between the store and the system of record.
- **ERP to accounting.** Invoices, payments and journal entries reach the ledger without rekeying.
- **ERP to warehouse and shipping.** Pick lists go out. Tracking numbers and delivery confirmations come back.
- **Payments and banking.** Payments received are matched to open invoices.

Each of these is a flow with a source, a destination and a rule for what triggers it.

## Four decisions that define an integration

Before choosing a tool, four questions need answers for every flow.

1. **Which system owns the record?** If the customer's address can be edited in both the CRM and the ERP, one of them has to be the authority. Without that rule, the two systems overwrite each other.
2. **Which direction does data move?** One-way flows are simpler and more reliable. Two-way flows need conflict rules.
3. **How often?** Some flows must be immediate, such as stock levels on a store. Others can run every hour or overnight.
4. **What happens when a transfer fails?** The other system may be down, or a record may be rejected. The integration needs to retry, record the failure and notify someone.

Projects that skip these decisions tend to work in a demonstration and fail in production.

## Methods

**Native connectors.** Many products include integrations with popular systems. They are quick to enable and limited to the flows the vendor designed.

**Integration platforms.** Tools in this category connect many products through configurable recipes. They suit standard flows with light transformation, and are billed by usage.

**Custom API integration.** Code written for the specific case, using each system's API. It is the right method when data has to be transformed or validated by business rules, when records must be matched by logic the tools cannot express, when volumes are high, or when one of the systems has no ready connector.

**File and database methods.** Older systems without an API can often be integrated through scheduled exports and imports, or through direct database access where it is permitted.

Most companies use a mix: native connectors where they are sufficient, and custom integration for the flows that carry the operation.

## Where integrations fail

- **Mismatched identifiers.** The same customer exists under different IDs or spellings in each system, and records are duplicated instead of matched.
- **Silent failures.** A transfer stops and nobody is told. The problem is discovered weeks later, in a reconciliation.
- **Unhandled changes.** A field is added or an API version is retired, and the integration breaks.
- **No owner.** The integration was configured by someone who left, and nobody knows how it works.

The protections are standard engineering practice: a log of every transfer, automatic retries, alerts on failure, a clear mapping document, and code that the company owns and can read.

## Integration as part of a built system

Integration is often the reason a company starts looking at custom software. When several products have to be connected with complex rules, the integrations become a system of their own. At that stage it can be simpler to build one system that holds the core records and connects outward, instead of maintaining a web of connections between products that were not designed to work together.

Every system we build, whether a [custom ERP](/services/erp), a [custom CRM](/services/crm) or an [internal tool](/services/internal-tools), includes the integrations it needs as part of the scope: accounting, payments, shipping, email and the other tools the client depends on. The decision between connecting products and building a central system follows the same reasoning as any [build vs buy software](/blog/build-vs-buy-software) analysis.

## How we scope it

For each flow we document the owner of the record, the direction, the frequency, the transformation rules and the failure handling. We check the API of each system involved before committing. With that, when the integration is part of a new system, it is included in the scope agreed before work starts, under the model on the [pricing](/pricing) page, and the build ships in up to two months. Integration between systems already in place is scoped and priced after an assessment. Integrations and data migration are among the main factors in [custom software development cost](/blog/custom-software-development-cost), so they are identified at the start and not discovered midway.

If your systems are not exchanging data reliably, or your team is retyping records between them, [book a 30-minute call](/contact). We will map the flows with you and tell you which can be solved with a connector and which need to be built. The delivery steps are in [how we work](/method).
