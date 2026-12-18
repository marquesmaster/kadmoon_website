---
title: "SaaS development services: what a provider should deliver"
description: "What SaaS development services cover beyond ordinary web development: tenancy, subscription billing, onboarding and operations, and how to choose a provider."
category: "Websites"
primaryKeyword: "saas development services"
tags: ["saas development services", "saas development", "saas product development services", "saas platform development"]
takeaways:
  - "A SaaS product is a web application plus the machinery for serving many customers from one system: tenant separation, subscription billing, self-service onboarding and continuous operation."
  - "The tenancy model is the earliest and most consequential technical decision, because it determines how customer data is separated and how the product scales."
  - "A founder should own the customer data from the first day, and should confirm in the contract who owns the code and who holds the cloud accounts before work starts."
faqs:
  - q: "What do SaaS development services include?"
    a: "Product definition, interface design, development of the application and its multi-tenant foundation, subscription billing integration, onboarding flows, an internal admin console, deployment, and usually support after launch."
  - q: "How is SaaS development different from building a regular web app?"
    a: "A regular web app serves one organization. A SaaS product serves many customers from the same system, so it needs tenant isolation, plans and billing, self-service signup, usage limits and operations that support frequent releases without downtime."
  - q: "How long does it take to build a SaaS product?"
    a: "A focused first version takes less time than a broad one, and scope is the main factor. Kadmoon delivers fixed-scope builds in up to two months, which suits a first release that does a defined set of things completely."
  - q: "Should a startup hire developers or use a SaaS development company?"
    a: "A company can reach a first release sooner with an experienced outside team and avoid hiring before the product is proven. Once the product has customers and continuous development is needed, an internal team usually becomes necessary. The contract should say what happens to the code and the data in that transition."
---

SaaS development services are offered by companies that design and build software sold by subscription and delivered through the browser. Buyers of SaaS development services are usually founders with a product idea, or established companies that want to turn an internal system or a body of expertise into a product. This article explains what distinguishes a SaaS build from other web development, the decisions that must be made early, what a provider's scope should contain, and how to assess whether a provider is suited to the work.

## What makes software SaaS

A SaaS product is a web application with four additional properties.

**Many customers, one system.** All customers use the same running software. Each customer, called a tenant, sees only its own data and users.

**Subscription revenue.** Customers pay on a recurring basis, by plan, by user, by usage or by a combination. The product has to know what each customer is entitled to.

**Self-service.** Ideally a customer can sign up, configure the product, invite colleagues and begin working without help from the vendor.

**Continuous operation.** The vendor runs the software. Updates are released for everyone at once, and availability, backups and security are the vendor's responsibility.

Each property adds work that an internal business application does not need. A provider offering SaaS platform development should be able to describe how it handles all four.

## The tenancy decision

How customer data is separated is the first architectural choice, and it is difficult to change later.

| Model | How it works | Advantages | Drawbacks |
|---|---|---|---|
| Shared database, shared tables | Every row carries a tenant identifier, and every query filters by it | Simplest to operate, efficient for many small customers | Isolation depends entirely on correct code |
| Shared database, separate schemas | Each tenant has its own set of tables | Clearer separation, easier per-tenant export | More complex migrations as tenants grow in number |
| Separate database per tenant | Each tenant has its own database | Strongest isolation, per-tenant backup and location | Highest operating effort |

Products aimed at many small customers usually use the first model, with tenant filtering enforced at one central point in the code and verified by automated tests. Products sold to large or regulated customers sometimes need the third. The choice should follow from who the customers are and what they will ask about data separation during their own purchasing review.

## The parts that are not the product

A founder naturally focuses on the features that customers will pay for. A large share of a first SaaS build is infrastructure around those features.

- **Accounts and organizations.** Signup, email verification, password reset, invitations, roles within a tenant, and often single sign-on for larger customers.
- **Billing.** Integration with a payment provider such as Stripe for plans, trials, upgrades, downgrades, failed payments, invoices and cancellation. Sales tax handling depends on where the company sells and should be confirmed with a tax adviser.
- **Entitlements.** The logic that enables features and enforces limits based on the customer's plan.
- **Onboarding.** The first-run experience that takes a new customer from an empty account to a useful one, including data import where relevant.
- **Admin console.** An internal tool for the vendor's own staff to view tenants, assist users, adjust plans and investigate problems.
- **Notifications.** Transactional email and in-app messages.
- **Operations.** Automated deployment, monitoring, error tracking, backups and logs.
- **Security.** Access control, audit logging and testing, as described in [web app security](/blog/web-app-security).

Because these parts are similar from one product to the next, a provider that starts from an existing foundation can spend more of the budget on the features that make the product distinct.

## Scoping the first release

The purpose of a first release is to put a working product in front of paying or prospective customers and learn from their use of it. It should do a narrow set of things completely.

A sound scope names one type of customer, the main task that customer needs to complete, and the minimum surrounding functions needed to complete it and pay for it. Features for other customer types, advanced reporting and integrations beyond the essential one are recorded for later releases. The method is covered in [MVP software development](/blog/mvp-software-development).

Two things should not be cut from a first release even when the feature list is short. Tenant isolation has to be correct from the beginning, since a data leak between customers damages trust in a way that is hard to repair. And the data model should anticipate the planned later features, so that adding them does not require restructuring customer data.

## What a provider's proposal should state

SaaS product development services are sold under several commercial models, including hourly billing, monthly retainers and fixed price. Whatever the model, the proposal should be explicit on the following.

- The features in scope, described as user tasks.
- The tenancy model and the reasons for it.
- The billing provider and which billing scenarios are handled.
- Who owns the source code and when ownership transfers.
- Whose cloud, domain, payment and email accounts the product runs under.
- What documentation and handover are included.
- What support is provided after launch and on what terms.
- How changes to scope are handled.

Ownership deserves particular care. The product is the company's main asset. The contract should state who owns the code, who owns the customer data, where the application runs and who operates it, and how the data can be exported. If the provider keeps the code and hosts the application, the data ownership and export terms are what protect the founder. See [who owns the code and why it matters](/blog/who-owns-the-code-and-why-it-matters).

## Assessing a provider

- Ask to see how the provider enforces tenant isolation and how it tests it.
- Ask which parts are built new and which come from an existing foundation.
- Ask who will do the work and whether the people in the sales conversation are involved in the build.
- Ask how AI tools are used in development and how their output is reviewed.
- Ask what happens if you want to move the product to an internal team after launch.
- Ask how the provider would handle the first production incident.

Clear and specific answers indicate experience with SaaS development services. A general assurance that everything will be handled does not.

## When SaaS is not the right form

Some ideas presented as SaaS are better delivered differently. If there will be a handful of customers, each requiring heavy customization, separate deployments may be simpler than multi-tenancy. If the system is for the company's own use and will never be sold, it is an internal tool and needs none of the subscription machinery. The simpler form avoids building subscription features that would go unused.

## How Kadmoon builds SaaS products

Kadmoon builds [websites and web apps](/services/web-apps), including subscription products, from a proven base, roughly half already built. The tailored half is the product's own features and rules. Advanced AI does the heavy lifting in development and senior engineers review every step, and the people who scope the build are the people who ship it.

The engagement has a fixed scope and is delivered in up to two months. That format suits a first release or a defined major version. Kadmoon's commercial model is a hosted one, and a founder should weigh that: each system has an implementation fee and then a monthly subscription, Kadmoon hosts and operates it and owns the source code, and the client owns its data and can export it whenever it asks, as explained on the [pricing](/pricing) page. The delivery gates are described in [how we work](/method), and a related overview is in [SaaS app development](/blog/saas-app-development).

If you have a SaaS product to scope, [book a 30-minute call](/contact). We will discuss the customer, the first release and the tenancy model, and tell you what can be delivered within a fixed scope.
