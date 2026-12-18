---
title: "CRM for SaaS: subscriptions, product usage and renewals in one view"
description: "What a CRM for SaaS companies must handle beyond deals: trials, product usage, subscription and billing data, renewals, expansion and churn risk signals."
category: "CRM"
primaryKeyword: "crm for saas"
tags: ["crm for saas", "saas crm", "subscription revenue", "customer success"]
takeaways:
  - "A subscription business keeps selling to the same account after the first deal, so the CRM has to model the account, its subscription and its usage in addition to the opportunity."
  - "Three data sources have to meet on the account record: the sales history, the billing system and the product's usage data."
  - "A packaged CRM is the right start for most SaaS companies, and custom work becomes relevant when pricing, usage or the account hierarchy no longer fit the standard objects."
faqs:
  - q: "What makes a CRM for SaaS different from a regular CRM?"
    a: "It has to represent recurring revenue, trials, plan changes, renewals and product usage. A regular CRM centers on a one-time deal with a single amount and a close date."
  - q: "Should product usage data be in the CRM?"
    a: "A summary should be. Sales and customer success need indicators such as active users, key feature adoption and last activity on the account record. The raw event data belongs in the product database or a data warehouse."
  - q: "How should a SaaS company track renewals?"
    a: "Each subscription should have a renewal date, value and owner, with a renewal record created automatically ahead of that date. Renewal forecasts should be separate from new business forecasts."
  - q: "Can a SaaS company build its own CRM?"
    a: "It can, and some do when the account model is unusual. The build should be scoped and delivered by a team dedicated to it, so that product engineers are not pulled away from the product."
---

A CRM for SaaS has to follow a customer through trial, purchase, onboarding, renewal and expansion, because the first sale is a small part of the revenue from an account. Most CRM products were designed around a deal that closes once. This article explains what a CRM for SaaS needs to model, the data it has to bring together, how the requirements change with the sales motion, and when a custom system is worth considering.

## Why subscription revenue changes the data model

In a one-time sale, the opportunity is the central record. In a subscription business, the central record is the account and its subscription.

The model needs at least these entities:

- **Account.** The paying organization, sometimes with parent and child entities.
- **Workspace or tenant.** The instance of the product the customer uses. One account may have several.
- **Users.** The people in the workspace, with roles. They are not always the buyers.
- **Subscription.** Plan, quantity, price, billing period, start date, renewal date and status.
- **Opportunities by type.** New business, expansion, renewal and, where relevant, downgrade.

Revenue reporting follows from this. Monthly recurring revenue for a period is explained by new subscriptions, expansion, contraction and cancellations. A CRM that stores only won deals with a total amount cannot produce that breakdown.

## Three sources of data that have to meet

**Sales and communication history.** Contacts, emails, meetings, proposals and contracts. This is what any CRM holds.

**Billing data.** The subscription and invoice records live in a billing system or payment provider such as Stripe. The CRM needs the current plan, the amount, the payment status and failed payments. The billing system should remain the authority for these fields, and the CRM should display them read-only to avoid two versions of the truth.

**Product usage.** Sign-ups, active users, adoption of important features, volume against plan limits and the date of last activity. This data sits in the product's own database or analytics tool.

Bringing the three together on the account record is the main integration task, and it is where most SaaS companies spend their CRM effort. The general method is described in [CRM integration](/blog/crm-integration).

## Requirements by sales motion

| Motion | How customers buy | What the CRM must do |
| --- | --- | --- |
| Self-serve | Sign up and pay by card without talking to anyone | Receive every sign-up automatically, identify accounts worth human contact, stay out of the way otherwise |
| Product-led with sales assist | Start free or on trial, then a salesperson engages larger accounts | Score accounts by usage and company fit, route to a rep at the right moment, show usage during the conversation |
| Sales-led | Demo, evaluation, proposal and contract | Standard pipeline, plus quotes with subscription terms and a clean handoff to onboarding |
| Enterprise | Long evaluation, security review, procurement, multi-year contracts | Multiple stakeholders, contract terms, account hierarchy, renewal and expansion planning |

Many companies run two of these at once. The system then needs separate pipelines and routing rules, and a shared account record underneath.

## Trials and product-qualified accounts

In a product-led motion, a lead is often an account that is already using the product. The signal that it deserves attention comes from behavior: the number of users invited, a key integration connected, a plan limit approached.

To act on that, the CRM needs a scheduled or event-based feed from the product, a score or flag calculated from agreed criteria, and a routing rule that creates a task for a rep. The criteria should be reviewed against accounts that converted. Starting with a few clear signals is better than a complex model that nobody can explain. Guidance for earlier-stage companies is in [CRM for startups](/blog/crm-for-startups).

## After the sale

**Onboarding.** A won deal should create an onboarding plan with an owner, milestones and a target date for first value. The information collected during the sale, such as goals and technical requirements, should transfer without a separate handoff document.

**Health.** A health indicator combines usage trend, support tickets, payment status and stakeholder changes. Its purpose is to direct attention. It should be simple enough that the customer success team trusts it.

**Renewals.** A renewal record created automatically ahead of each renewal date, with the current value, the proposed value and an owner.

**Expansion.** Opportunities for more seats, a higher plan or an additional product, linked to the existing subscription so that revenue reports classify them correctly.

**Support.** Open and recent tickets visible on the account, so an account manager does not propose an upgrade during an unresolved outage.

## Common mistakes

- Recording a renewal as a new deal, which inflates new business figures.
- Editing subscription values by hand in the CRM, so that it disagrees with billing.
- Treating the user who signed up as the buyer, when the budget holder is someone else.
- Sending raw event streams into the CRM, which slows it and adds cost, when a daily summary would do.
- Having no rule for which system owns the account name, domain and hierarchy.
- Letting sales, success and finance each keep their own definition of recurring revenue.

## Packaged CRM or custom

For most companies, the right CRM for SaaS is a packaged product with integrations to billing and product data, especially early. The products are capable, the integrations for common billing systems exist, and the team's time is better spent on the product.

The limits appear later and in specific forms. Pricing becomes usage-based or hybrid, and quotes and forecasts no longer fit a quantity multiplied by a price. The account hierarchy is complex, with resellers, partners or multi-entity customers. Customer success, support and finance each add a tool, and the account view fragments. The number of people who need access grows beyond sales, and per-user licensing grows with it. The evaluation of that trade-off follows [build vs buy software](/blog/build-vs-buy-software).

A [custom CRM](/services/crm) for a SaaS company models accounts, workspaces, subscriptions and usage as the business defines them, reads billing and product data directly, and gives sales, success and finance one account view with reports built on shared definitions. How those reports are designed is covered in [dashboard for CRM](/blog/dashboard-for-crm).

## How Kadmoon approaches the build

SaaS companies have engineers, and the usual objection to building an internal system is that it takes them away from the product. Kadmoon delivers the system as a separate, fixed-scope project. The build starts from a proven base, roughly half already built, with advanced AI doing the heavy lifting and senior engineers reviewing every step. Delivery takes up to two months. Each system has an implementation fee and then a monthly subscription, with a base per system and an amount per active user, as explained on the [pricing](/pricing) page. Kadmoon hosts and operates the system, so the internal team does not have to maintain it, and the client owns its data. The steps are on the [process](/method) page.

If account, billing and usage data sit in separate tools and reports are assembled by hand, [book a 30-minute call](/contact). We will review the data model and say whether integration work on the current CRM is enough or a build is justified.
