---
title: "Custom ecommerce development: when a platform is not enough"
description: "When custom ecommerce development is justified, what gets built, the middle options such as headless and platform extensions, and what determines the effort."
category: "Websites"
primaryKeyword: "custom ecommerce development"
tags: ["custom ecommerce development", "ecommerce custom development", "custom ecommerce website development", "development of custom software"]
takeaways:
  - "A hosted ecommerce platform is the correct choice for a standard catalog and checkout, and custom development is for the parts of selling that the platform cannot model."
  - "Custom does not have to mean building everything, since a platform can be kept for catalog and payments while the configurator, pricing or order logic is built separately."
  - "The effort in a custom store is concentrated in product and pricing rules, order processing after checkout and integrations, far more than in the storefront pages."
faqs:
  - q: "What is custom ecommerce development?"
    a: "It is the building of online selling software for one company's specific products, pricing and order processes, either as a complete store or as custom components added to an existing platform."
  - q: "When should a business choose custom ecommerce over a platform?"
    a: "When the products are configured or made to order, when pricing follows rules the platform cannot express, when the order process after checkout is unusual, or when the store has to work closely with internal systems the platform does not connect to."
  - q: "Is custom ecommerce more secure than a platform?"
    a: "Not automatically. Security depends on how the system is built and operated. Card payments should be handled by a payment provider's hosted fields or checkout so that card data does not pass through the store's servers. PCI obligations should be confirmed with the provider and compliance advisers."
  - q: "Can we keep our current platform and add custom features?"
    a: "Often, yes. Most platforms expose APIs and extension points. A custom application can handle the configurator, pricing or fulfillment logic and exchange data with the platform, which keeps the catalog and checkout where they are."
---

Custom ecommerce development means building online selling software around a specific company's products and order process, instead of configuring a standard store. For most merchants a hosted platform is sufficient, so the practical question in custom ecommerce development is which parts of the business the platform cannot handle and whether those parts justify a build. This article explains where platforms stop fitting, the options between a standard store and a full custom system, what a custom build consists of, and what determines its size.

## Start by assuming a platform is enough

Hosted ecommerce platforms provide a catalog, a cart, a checkout, payments, taxes, shipping rates and a large set of extensions. A company selling finished products at list prices to consumers, with ordinary shipping, should use one. Building these standard functions again costs money and produces something less mature than what the platforms offer.

The case for custom work begins only when a specific requirement cannot be met by configuration or by an existing extension. Identifying that requirement precisely keeps the project small.

## Where platforms stop fitting

**Configured and made-to-order products.** A product defined by dimensions, materials and options with dependencies between them (a choice of frame limits the choice of glass) does not fit a model of fixed variants. The store needs a configurator with rules, a price calculated from the configuration, and an output the workshop can produce from.

**Pricing logic.** Prices that depend on the customer, the quantity, the combination of items, a contract or a calculation (area, weight, print run) exceed simple price lists.

**Unusual order processes.** Orders that need a quote and approval before payment, deposits and staged payments, rentals with return dates, bookings tied to capacity, or orders split across suppliers who ship directly.

**Subscriptions with specific rules.** Pausing, swapping items, changing frequency and proration that go beyond what subscription extensions support.

**Marketplaces.** Several sellers, commissions, separate payouts and seller administration, a model covered in [multi-vendor marketplace software](/blog/multi-vendor-marketplace-software).

**Deep integration with internal systems.** Real-time stock from several warehouses, prices held in an ERP, production scheduling, or an older system without a ready connector.

**Sales to other companies.** Company accounts, negotiated prices and payment terms, described in [B2B ecommerce website](/blog/b2b-ecommerce-website).

## The options between standard and fully custom

Custom ecommerce development comes in degrees. From least to most:

1. **Platform with a custom theme.** The design is tailored and all logic remains standard. This is design work and carries little risk.
2. **Platform with custom extensions.** Small applications add functions through the platform's APIs: a special shipping rule, a custom field, an export to another system.
3. **Platform plus a separate custom application.** The platform keeps catalog, checkout and payments. A custom application handles the hard part, for example the configurator or the order processing after payment, and exchanges data with the platform.
4. **Headless commerce.** The storefront is a custom front end, and a commerce platform or commerce API provides cart, checkout and order management behind it. This gives full control of the customer experience and keeps the transactional functions on a tested service.
5. **Fully custom.** The company owns every layer: catalog, pricing, cart, order management and administration, with payments delegated to a payment provider.

Options three and four meet most needs for which companies believe they must build everything. A fully custom system is reasonable when the selling model differs from a standard store at its core, or when the store is one face of an operational system that is also being built.

## What a custom build contains

The storefront pages are the visible part and usually the smaller part. A complete custom store includes:

- **Product model.** Items, attributes, options, rules, bundles and the product information workflow for staff.
- **Pricing engine.** The rules that return a price for a customer, configuration and quantity, with a record of how each price was calculated.
- **Cart and checkout.** Including address validation, shipping options, tax calculation through a tax service, and payment through a provider's hosted components.
- **Order management.** States from placed to delivered, partial shipments, cancellations, returns, refunds and credit notes.
- **Customer accounts.** Order history, saved addresses, reorders, subscriptions.
- **Administration.** Screens for staff to manage products, prices, orders, promotions and content.
- **Integrations.** Payment provider, tax service, shipping carriers, email, accounting or ERP, warehouse.
- **Search and navigation.** Filters and search that handle the catalog's size and attributes.
- **Operations.** Monitoring, backups, fraud checks, performance under peak load.

Returns, refunds and partial shipments are often missing from early plans and take a meaningful share of the work. A plan that describes only the path from product page to payment is incomplete.

## Payments, tax and compliance

A custom store should not store or process card numbers itself. Payment providers offer hosted fields or hosted checkout pages that keep card data off the merchant's servers, which reduces the merchant's PCI scope. The exact obligations should be confirmed with the payment provider and the company's compliance advisers.

Sales tax rules vary by jurisdiction and product type. A tax calculation service is the usual approach, and the configuration should be reviewed by the company's tax advisers. Privacy and consent requirements for customer data likewise need review by legal advisers. A development team implements these controls. It does not determine the company's legal obligations.

## What determines the effort

| Factor | Lower effort | Higher effort |
|---|---|---|
| Product model | Fixed items with simple variants | Configured products with dependent rules |
| Pricing | List prices and basic discounts | Calculated or contract pricing |
| After checkout | Ship and invoice | Quotes, deposits, production, split fulfillment |
| Integrations | Payment, tax, one carrier | ERP, several warehouses, legacy systems |
| Data migration | New store | Existing customers, orders, subscriptions |
| Traffic profile | Steady | Sharp peaks during promotions |

A general treatment of cost drivers for any build is in [custom software development cost](/blog/custom-software-development-cost).

## Mistakes to avoid

- **Rebuilding standard commerce for no specific reason.** If the only complaint is the platform's fee or the theme, a custom system will cost more than it saves.
- **Underestimating administration screens.** Staff use the back office all day. If it is weak, they return to spreadsheets.
- **Ignoring search engine continuity.** Moving stores changes addresses. Product and category URLs need redirects, as explained in [website redesign SEO](/blog/website-redesign-seo).
- **No plan for peaks.** A store that works on a normal day and fails during a promotion loses its most valuable hours.
- **No written terms on ownership and export.** The contract should state who owns the code and the data, where the store runs, who operates it and how the data can be exported.

## How Kadmoon approaches ecommerce builds

We build [websites and web apps](/services/web-apps) from a proven base, roughly half already built, which includes accounts, roles, administration, order structures and the deployment setup. In an ecommerce project, the client-specific work is the product model, the pricing rules, the order process and the integrations. Where a platform already serves the client well for catalog and checkout, we recommend keeping it and building only the missing component. Where the store depends on an operational system that does not exist yet, that system can be built alongside it as a [custom ERP](/services/erp).

The scope is agreed before work starts, and delivery takes up to two months. Each system has an implementation fee and then a monthly subscription, hosted by Kadmoon, as explained on the [pricing](/pricing) page, and the client owns its data. To go through your products and order process and find out which option applies, [book a 30-minute call](/contact).
