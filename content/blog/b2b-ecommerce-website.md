---
title: "B2B ecommerce website: what it handles that a retail store does not"
description: "A B2B ecommerce website has to manage customer-specific prices, company accounts, payment terms and ERP data. This guide covers requirements, options and risks."
category: "Websites"
primaryKeyword: "b2b ecommerce website"
tags: ["b2b ecommerce website", "ecommerce b2b website", "b2b website", "good b2b website"]
takeaways:
  - "Selling online to companies requires customer-specific pricing, company accounts with several users, payment on terms and fast reordering, none of which a standard retail store handles well."
  - "The ERP normally remains the authority for prices, stock, credit and invoices, so the integration with it determines whether the site can be trusted by customers."
  - "A platform's B2B edition fits distributors with standard rules, while a custom build fits companies whose pricing, quoting or product configuration follow rules the platforms cannot express."
faqs:
  - q: "What is a B2B ecommerce website?"
    a: "It is an online ordering site where the buyers are companies. Customers log in to see their own catalog and prices, place orders on agreed payment terms, reorder from history and track orders and invoices."
  - q: "How is it different from a B2C store?"
    a: "Prices vary by customer, accounts have several users with different permissions, orders are large and repeated, payment is often by invoice on terms, and the site has to agree with the ERP on stock, prices and credit."
  - q: "Can a standard ecommerce platform be used for B2B?"
    a: "Several platforms offer B2B editions or extensions that cover price lists, company accounts and payment terms. They work when the company's rules match what the platform supports. Unusual pricing logic, quoting or configuration often needs custom development."
  - q: "Does a B2B ecommerce website need ERP integration?"
    a: "In nearly every case, yes. Without it, staff retype orders into the ERP and the site shows prices and stock that may be out of date. The integration is usually the largest part of the project."
---

A B2B ecommerce website lets business customers place orders online instead of by phone, email or a sales representative's visit. It looks like a store, but a B2B ecommerce website follows rules that a retail store does not have: negotiated prices, credit limits, approvals and orders that repeat every week. This article describes those requirements, the role of the ERP, the options for building the site and the mistakes that most often cause these projects to disappoint.

## How business ordering differs

A retail customer visits, pays by card and may never return. A business customer has a contract or an ongoing relationship. That changes nearly every function of the site.

- **The customer is a company.** Several people order on behalf of the same account, sometimes across branches with different delivery addresses.
- **Prices are negotiated.** Two customers see different prices for the same item, depending on contract, volume or segment.
- **The catalog may be restricted.** Some customers can buy only certain product lines or regional assortments.
- **Orders are large and repetitive.** Buyers know the part numbers and want to enter them quickly, not browse.
- **Payment is on terms.** Many orders are invoiced with payment due in an agreed number of days, subject to a credit limit.
- **Purchases need approval.** Above a certain value, a manager at the customer has to approve the order.

A site that ignores these and behaves like a retail store sends buyers back to the phone.

## Core requirements

The functions below are what separate a B2B ecommerce website from a consumer store.

### Accounts and permissions

The account structure is a company with users under it. Roles commonly include a buyer who can place orders, an approver, and an administrator who manages the company's users and addresses. Larger customers need a parent account with branch accounts beneath it, each with its own addresses and sometimes its own budget.

### Pricing

The pricing engine has to return the correct price for a given customer, item and quantity. Sources of complexity include contract price lists, quantity breaks, customer group discounts, promotions with start and end dates, and prices in different units of measure (each, box, pallet). The price shown on the site must equal the price on the invoice. Any difference destroys the customer's confidence in the site.

### Ordering tools

Functions that matter more here than in retail:

- quick order entry by item code and quantity
- upload of a spreadsheet of items
- reorder from a previous order or a saved list
- minimum order quantities and pack multiples enforced at entry
- stock availability by warehouse, and expected dates for items on backorder
- request for quote, where a buyer submits a cart for pricing and receives an offer that can be converted to an order

### Payment and credit

Options usually include payment by invoice on terms, card, and bank transfer methods. The site checks the customer's available credit before accepting an order on terms, and may hold the order for review if the limit is exceeded. Card data handling is subject to PCI requirements, which should be confirmed with the payment provider and the company's compliance advisers. Sales tax and exemption certificates also have to be handled, with rules confirmed by the company's tax advisers.

### Self-service after the order

Customers expect to see order status, shipments with tracking, invoices, statements and open balances, and to download documents without calling. This part overlaps with what [customer portal software](/blog/customer-portal-software) provides.

## The ERP is the system of record

In most companies that sell to other companies, the ERP holds the items, price lists, stock, customers, credit limits, orders and invoices. The site is a channel on top of it. This makes the integration the central engineering task.

| Data | Authority | Direction | Timing |
|---|---|---|---|
| Items and descriptions | ERP or product information system | To site | Scheduled, or on change |
| Customer price lists | ERP | To site | On change, or calculated on request |
| Stock availability | ERP or warehouse system | To site | Near real time |
| Customers and credit | ERP | To site | On change |
| Orders | Site | To ERP | Immediately |
| Order status, shipments, invoices | ERP | To site | On change |

Two design decisions follow. The first is whether prices are copied to the site or requested from the ERP at the moment of display. Copying is faster and can go out of date. Live requests are always correct and depend on the ERP's speed and availability. The second is what the site does when the ERP is unavailable: accept the order and queue it, or stop taking orders. These decisions and the failure handling are covered in more detail in [ERP integration](/blog/erp-integration).

## Options for building it

**A B2B edition of an ecommerce platform.** Several established platforms have editions or extensions with company accounts, price lists and payment terms. This is the right choice for a distributor whose rules are standard and whose ERP has a supported connector. The company pays the platform's fees and works within its data model.

**A storefront module from the ERP vendor.** Some ERPs offer their own web store. The integration is native. The storefront's design flexibility and user experience vary and should be evaluated with real buyers.

**A custom build.** A site developed for the company, with its own pricing logic and its own integration with the ERP. This fits when the pricing or quoting rules cannot be configured in a platform, when products are configured to order, when the ERP is older or heavily customized, or when the ordering site is part of a larger customer portal. Trade-offs of this route are discussed in [custom ecommerce development](/blog/custom-ecommerce-development).

A company with a simple catalog, one price list per customer group and a modern ERP should start by evaluating the platforms. Building from scratch for standard requirements would duplicate what those products already provide.

## Mistakes that undermine these projects

- **Launching without the integration.** Orders arrive by email from the site and are retyped. Staff work increases and errors continue.
- **Prices that disagree with invoices.** The site calculates in a different way from the ERP. Customers stop trusting it.
- **Designing for browsing.** Large images and marketing pages where buyers wanted a fast order form.
- **Ignoring the sales team.** Representatives who fear losing commission discourage customers from using the site. The commission rules and the representative's role (for example, ordering on behalf of customers) have to be defined.
- **No plan for onboarding customers.** Accounts are not created in advance, and buyers do not know the site exists. Adoption requires invitations, preloaded accounts and support in the first weeks.

## How Kadmoon builds B2B ordering sites

We build [websites and web apps](/services/web-apps) from a proven base that already includes authentication, company accounts with roles, catalog and order structures, and the administrative interface. The work specific to each client is the pricing logic, the ordering tools its buyers need and the integration with its ERP, which we examine before committing to a scope. Where the client also needs the operational system behind the site, that can be part of a [custom ERP](/services/erp) build.

The scope is agreed in writing before work starts and the build is delivered in up to two months. Each system has an implementation fee and then a monthly subscription, hosted by Kadmoon, as explained on the [pricing](/pricing) page. The client owns its data. If your customers still order by phone and email and the platforms do not fit your pricing rules, [book a 30-minute call](/contact). We will review the rules and the ERP with you and say plainly whether a platform would serve you better.
