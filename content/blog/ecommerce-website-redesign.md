---
title: "Ecommerce website redesign: how to plan it without losing sales"
description: "An ecommerce website redesign changes templates, catalog and checkout while orders keep coming in. This guide covers scope, SEO, data and launch planning."
category: "Websites"
primaryKeyword: "ecommerce website redesign"
tags: ["ecommerce website redesign", "website redesign", "ecommerce website redesign services", "redesign a website"]
takeaways:
  - "A store redesign has three possible scopes: a new theme on the same platform, a new front end on the same back end, or a full replatform, and each carries different risk."
  - "Search traffic and order history are the assets most often damaged in a redesign, so URL redirects and data migration need their own plan and test."
  - "Launching outside peak season, with a rollback path and a checkout tested with real payment methods, reduces the chance of lost orders."
faqs:
  - q: "When should an online store be redesigned?"
    a: "When measurable problems exist that the current design or platform cannot fix: a checkout that fails on mobile, a catalog that customers cannot filter, slow pages, or back-office work done by hand because the store does not connect to inventory or accounting."
  - q: "Will an ecommerce redesign hurt SEO?"
    a: "It can if URLs change without redirects, if category and product content is removed, or if page speed gets worse. A redirect map, preserved content and a crawl of the staging site before launch reduce that risk."
  - q: "Do we need to change platforms to redesign the store?"
    a: "No. Many redesigns keep the platform and change the theme or the front end. A platform change is justified when the limits are in the platform itself, such as pricing rules, catalog structure or integrations it cannot support."
  - q: "How long does an ecommerce redesign take?"
    a: "A theme change on the same platform is the shortest. A replatform with data migration and integrations takes longer. Kadmoon delivers custom builds at a fixed scope in up to two months."
---

An ecommerce website redesign differs from other site projects because the store keeps taking orders while it is being rebuilt, and every part of it is connected to money: catalog, cart, checkout, payment, tax, shipping and customer accounts. This article explains how to decide the scope of an ecommerce website redesign, what to protect during the work, and how to launch with a low risk of lost sales.

## Start from the problem, not the look

A redesign motivated only by taste tends to produce a store that looks newer and sells the same. A useful starting point is a list of specific, observed problems:

- Customers leave at a particular checkout step.
- Mobile visitors cannot use the filters or the size selector.
- Product pages load slowly because of heavy images or too many scripts.
- Site search returns poor results, so support receives questions about products that exist.
- Staff re-enter orders into the accounting or warehouse system by hand.
- Wholesale customers need their own prices and the store cannot show them.

Each problem points to a part of the store. Some are design problems, some are platform limits and some are missing integrations. The list determines the scope.

## Three scopes of redesign

| Scope | What changes | What stays | Main risk |
| --- | --- | --- | --- |
| New theme | Templates, layout, visual identity | Platform, data, URLs, checkout | Limited: mostly speed and content regressions |
| New front end on the same back end | The whole customer-facing interface | Catalog, orders, payments, admin | Integration between the new front end and the platform |
| Replatform | Platform, data, integrations, design | The brand and the products | Data migration, SEO, payment and tax setup |

Choose the smallest scope that fixes the listed problems. A replatform is the right decision when the limits are structural, for example pricing rules or catalog models the current platform cannot represent. It is the wrong decision when the complaint is about appearance.

## Protecting search traffic

Organic search often brings a large share of an established store's visitors, and it is the easiest asset to damage. The protective work is specific:

1. Export every indexed URL: products, categories, filtered pages that rank, blog posts, policy pages.
2. Map each old URL to its new equivalent and implement permanent redirects.
3. Keep category descriptions, product copy and structured data. Removing text to make pages look cleaner removes what search engines read.
4. Keep title tags and meta descriptions unless there is a reason to change them.
5. Crawl the staging site before launch to find broken links, missing redirects and pages blocked from indexing.
6. Check page speed on mobile with real product pages, not an empty template.

The article on [website redesign SEO](/blog/website-redesign-seo) covers this process in more depth, and the [redesign website checklist](/blog/redesign-website-checklist) lists the tasks in order.

## Catalog, customers and order history

Design discussions tend to skip the data. In a replatform, the data is the largest task:

- **Products and variants.** Options such as size and color, their SKUs, images and inventory levels must map to the new catalog model.
- **Categories and attributes.** The redesign is a good moment to fix a category tree that grew without a plan, provided the redirects follow.
- **Customer accounts.** Passwords usually cannot be moved between platforms in readable form, so customers may need to reset them. This needs a clear email and a simple reset flow.
- **Order history.** Customers expect to see past orders, and support needs them for returns.
- **Gift cards, store credit, subscriptions and loyalty balances.** These are liabilities. They must be migrated exactly.

Run the migration at least once into a test environment and compare counts and samples against the source before the real cutover.

## Checkout, payments and integrations

The checkout deserves more testing than any other part. Test each payment method with real transactions and refunds, each shipping option with addresses in different regions, discount codes, tax calculation and the order confirmation email. Tax and payment card rules should be confirmed with your accountant and your payment provider, since the store's configuration has to follow them.

Then test what happens after the order: the record reaching the accounting system, inventory decreasing in the warehouse system, the shipping label being generated, the tracking number reaching the customer. A redesign that breaks one of these links creates manual work on launch day.

## Launch planning

- Pick a date outside peak season and away from large campaigns.
- Freeze catalog changes for a short period before the cutover so the migrated data matches.
- Keep the old store available for rollback until the new one has processed orders correctly.
- Watch orders, payment failures, search queries with no results and error logs closely during the first days.
- Compare conversion and revenue by device with the same period before the launch, allowing for seasonality.

## When a custom build is the better route

For most consumer stores with a standard catalog, a hosted commerce platform with a well-made theme is the right choice, and ecommerce website redesign services from an agency that knows that platform will serve well. Building from scratch would add cost without adding value.

A custom storefront or a fully custom store makes sense in narrower cases: customer-specific price lists and credit terms, products configured from many options, ordering tied to live inventory in an ERP, quote-based selling, or a buying process the platform's checkout cannot represent. These cases are common in business-to-business selling and are discussed in [custom ecommerce development](/blog/custom-ecommerce-development).

Kadmoon builds [websites and web apps](/services/web-apps), including custom stores and ordering portals, at a fixed scope, delivered in up to two months. Each build starts from a proven base, roughly half already built, and is tailored to the catalog, pricing rules and integrations of the client. Advanced AI does the heavy lifting and senior engineers review every step. Each build has an implementation fee and then a monthly subscription, hosted by Kadmoon, and the client owns its data. Details are on the [pricing](/pricing) and [process](/method) pages.

If your store has outgrown its platform, or you are unsure whether the problem is design or structure, [book a 30-minute call](/contact). We will look at the problems you have listed and say which of the three scopes fits, including when staying on your current platform is the better decision.
