---
title: "SaaS app development: what a first version has to include"
description: "SaaS app development covers more than product features: tenancy, billing, onboarding and operations. Learn what each part does and how to scope version one."
category: "Websites"
primaryKeyword: "saas app development"
tags: ["saas app development", "saas development", "saas platform development", "saas software development"]
takeaways:
  - "A SaaS product needs a layer of shared plumbing (tenancy, accounts, roles, subscription billing and an admin console) before its own features have any commercial use."
  - "The tenancy model is the decision hardest to change later, so it should be made deliberately, based on the customers the product will sell to."
  - "A first version should cover one complete workflow for one type of customer, with billing working, and leave secondary features for later releases."
faqs:
  - q: "What is the difference between a SaaS app and a regular web app?"
    a: "A SaaS app is a web application sold by subscription to many customers at once. That adds requirements a single-company application does not have: separation of each customer's data, plans and billing, self-service signup, and tools for the vendor to support accounts."
  - q: "Which tenancy model should a SaaS product use?"
    a: "A shared database with a tenant identifier on every record suits most products with many small customers. Separate databases per customer suit products sold to fewer, larger customers with strict isolation demands. The choice depends on who buys the product."
  - q: "How much does it cost to build a SaaS app?"
    a: "It depends on the number of workflows, roles and integrations in the first version. Kadmoon builds have an implementation fee and then a monthly subscription, with the amounts defined in the proposal after the scope is written."
  - q: "Who owns the code of a SaaS product built by an outside company?"
    a: "That depends on the contract, so it should be stated explicitly. In Kadmoon builds, Kadmoon hosts and licenses the system and the source code belongs to Kadmoon, while the client owns its data and can export it whenever it asks."
---

SaaS app development is the building of a web application that many customers use at the same time under a subscription. Compared with an application built for one company, saas app development adds a commercial and operational layer: each customer's data must be kept separate, plans must be billed, and the vendor needs tools to run the service. This article describes that layer, the decisions that are hard to reverse, and how to scope a first version.

## The parts of a SaaS product

A founder usually describes the product by its core feature: scheduling for clinics, inspections for property managers, quoting for installers. That feature sits on top of components every SaaS product needs.

- **Accounts and organizations.** A customer is an organization with several users, invitations and roles.
- **Tenancy.** The mechanism that guarantees one customer never sees another's data.
- **Plans and billing.** Subscriptions, trials, upgrades, failed payments, invoices and cancellation.
- **Onboarding.** Signup, email verification, initial setup and sample data or import.
- **Administration.** A console for the vendor's own team to see accounts, assist users and handle billing issues.
- **Notifications.** Transactional email and in-app messages.
- **Operations.** Deployment, monitoring, backups and error tracking.

None of this differentiates the product, and all of it must work before the first customer can pay.

## Tenancy: the decision to make early

| Model | Description | Suits |
| --- | --- | --- |
| Shared database, tenant ID on each record | All customers in one database, separated by application rules | Many small or mid-sized customers, simple operations |
| Separate schema per tenant | One database, one schema per customer | Moderate isolation needs, moderate customer count |
| Separate database per tenant | Each customer has its own database | Fewer, larger customers with strict isolation or data residency demands |

The shared model is the simplest to operate and fits most products. Its weakness is that isolation depends on every query being scoped correctly, so it must be enforced in one place in the code and covered by tests. Separate databases give stronger isolation and make per-customer backup and export easier, at the price of more operational work per customer.

Changing the model after customers are live means migrating production data, which is why it deserves a deliberate decision at the start.

## Billing is a feature set of its own

Subscription billing looks simple until the cases are listed: monthly and annual plans, per-user or usage-based pricing, proration when a customer changes plan mid-cycle, trials, coupons, failed card retries, taxes, refunds and what the customer can still access after cancelling. A payment provider with subscription support handles card processing and much of this logic. The application still has to react to the provider's events and restrict or grant access accordingly.

Decide the pricing model before the build, at least in outline. Per-user pricing requires counting seats. Usage pricing requires metering. Feature-based plans require a permission layer tied to the plan.

## Scoping the first version

A first version exists to learn whether customers will pay for the core workflow. A workable definition has these characteristics:

1. One type of customer, described concretely.
2. One complete workflow from start to finish, including the output the customer needs (a report, an invoice, a schedule).
3. Signup, roles and billing working, even if only one plan exists.
4. No integrations except those without which the workflow cannot run.
5. A written list of what is postponed.

Reporting dashboards, a public API, mobile applications, single sign-on for corporate buyers and a marketplace of add-ons are typical second-phase items. They are valuable later and they slow the first release. The same logic applies to any early product, as described in [MVP development for startup](/blog/mvp-development-for-startup).

## Security and customer trust

Business customers ask questions before they put their data in a new product: where it is hosted, how it is backed up, who at the vendor can access it, and whether it can be exported. Prepare for these from the start with encrypted connections, hashed passwords, role-based access, audit logs for sensitive actions, tested backups and a data export function. Formal attestations and regulatory obligations depend on the market served and must be assessed with qualified compliance or legal advisers. Technical practices are covered in [web app security](/blog/web-app-security).

## Ways to get it built

- **An in-house team.** The right long-term structure for a company whose product is software. Hiring takes time, and the first version waits for it.
- **A no-code or app builder platform.** Fast for validating an idea with simple logic. Limits appear with complex rules, performance and ownership, since the product lives on someone else's platform.
- **Freelancers.** Flexible, with quality and continuity depending on the individuals.
- **A saas app development company with a fixed scope.** Suited to getting a production-grade first version live by a known date, after which an internal team can take over.

For a company whose only need is to use the software, not sell it, buying an existing SaaS product is usually better than building one. The reasoning is in [build vs buy software](/blog/build-vs-buy-software).

## How Kadmoon builds a SaaS first version

Kadmoon builds [web applications](/services/web-apps) at a fixed scope, delivered in up to two months. Each build starts from a proven base, roughly half already built. For a SaaS product that base covers the shared layer described above: accounts, organizations, roles, administration and deployment. The tailored half is the product's own workflow. Advanced AI does the heavy lifting and senior engineers review every step.

Each build has an implementation fee and then a monthly subscription. Kadmoon hosts and operates the product and licenses it to the client. The source code belongs to Kadmoon, and the client owns its data and can export it whenever it asks. A SaaS business should weigh this point before signing, because investors and acquirers examine who owns the product. The steps are on the [process](/method) page and the model is explained on the [pricing](/pricing) page.

If you are planning a SaaS product and want to define a first version with a price and a date, [book a 30-minute call](/contact). We will go through the workflow, the tenancy and billing model, and what should wait for a second release.
