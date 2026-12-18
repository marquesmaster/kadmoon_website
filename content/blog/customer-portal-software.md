---
title: "Customer portal software: functions, options and how to choose"
description: "What customer portal software does, the types on the market, the security and integration points to check, and when a portal built for your company fits better."
category: "Websites"
primaryKeyword: "customer portal software"
tags: ["customer portal software", "customer portal", "client portal", "self-service portal"]
takeaways:
  - "A portal is useful only when it shows current data from the systems that hold it, so the integrations matter more than the list of portal features."
  - "Portal modules included with a CRM or help desk suit standard needs, and a custom portal suits companies whose customers need to see data from several internal systems."
  - "Access control has to be designed around companies, contacts and roles, and tested for the case where one customer could see another customer's records."
faqs:
  - q: "What is customer portal software?"
    a: "It is software that gives customers a secure login where they can see information about their own account and act on it: orders, invoices, documents, support requests, project status or bookings, without contacting staff."
  - q: "What features should a customer portal have?"
    a: "Secure login, a view of the customer's own records, document exchange, the ability to submit and track requests, payment or approval where relevant, notifications, and an administrative side for staff. The exact list depends on what customers currently call or email about."
  - q: "Should we buy portal software or build a portal?"
    a: "Buy when the portal is an extension of one product you already use, such as a help desk or an accounting system, and its standard views are enough. Build when the portal must combine data from several systems or follow processes specific to your business."
  - q: "How do customers get access to a portal?"
    a: "Usually by invitation. Staff or an automated rule creates the user and sends an email link to set a password or sign in with a one-time code. Larger customers may ask for single sign-on with their own identity provider."
---

Customer portal software gives a company's customers a private, logged-in area where they can see their own information and handle routine tasks without calling or emailing. The market for customer portal software is broad, because a portal for a law firm, a distributor and a software company have little in common beyond the login. This article defines what a portal has to do, describes the types of product available, lists the points to check when evaluating them, and explains when building one is the better decision.

## What a portal is for

A portal exists to move repetitive exchanges out of inboxes and phone lines. The clearest way to define its scope is to list what customers contact the company about most often. Common items are:

- the status of an order, job, case or project
- copies of invoices and statements, and the balance owed
- documents: contracts, reports, certificates, drawings
- a request for support or service, and the progress of earlier requests
- changes to their own details, contacts and delivery addresses
- approvals: a quote, a proof, a change order
- booking or rescheduling an appointment

If the portal answers these with current information, customers use it and staff time is freed. If it shows stale or partial information, customers check it once and return to email.

## Functions by area

| Area | What the customer does | What it depends on |
|---|---|---|
| Account | Views and updates company details and contacts | CRM |
| Orders and jobs | Sees status, history and expected dates | ERP or operations system |
| Billing | Downloads invoices, sees balances, pays | Accounting system, payment provider |
| Documents | Downloads files, uploads requested ones | Document storage with permissions |
| Support | Opens requests, follows responses | Help desk or ticketing system |
| Approvals | Accepts quotes or changes, with a record | Quoting or project system |
| Messages | Receives notifications, writes to the team | Email and notification service |

The right column is the important one. Each function depends on a system that holds the data. The portal is a view onto those systems.

## Types of product

Customer portal software is sold in five main forms.

**Portal modules of a CRM or help desk.** Many CRM and support products include a customer-facing portal or offer one as an add-on. Customers can open tickets, read a knowledge base and sometimes view records from the CRM. This is the natural choice when support requests are the main use and the company already runs the product.

**Portal features of accounting, ERP or industry software.** Billing systems often provide a page where customers view and pay invoices. Industry products, such as practice management systems for professional firms, include client portals for document exchange. They do one job well within that product's data.

**Standalone client portal products.** These offer a branded space for files, messages, tasks and sometimes billing. They are quick to set up and suit service businesses that mainly exchange documents and messages with clients.

**Portals built on a low-code or website platform.** A membership area or a low-code tool connected to a database. Flexible for simple cases, with limits on permissions and integration depth.

**A custom portal.** A web application built for the company, reading from and writing to its systems through their APIs.

Vendors commonly charge by internal user, by portal user or by tier. The pricing model should be checked against the expected number of customers who will log in, since a per-user charge behaves differently for a company with fifty clients and one with five thousand.

## Points to check when evaluating

**Data sources.** List each piece of information customers need and the system that holds it. Then check whether the product can show it, how fresh it will be, and whether the connection is native, through a connector, or requires development.

**Access model.** Business customers are companies with several contacts. The product should support a company account with multiple users, roles (for example, one who sees invoices and one who does not), and parent and subsidiary relationships if those exist.

**Security.** Multi-factor authentication, single sign-on options, password policy, session expiry, an audit log of who viewed and downloaded what, and encryption in transit and at rest. If the portal will hold health, financial or other regulated information, the requirements must be confirmed with the company's compliance or legal advisers before a product is selected.

**Branding and domain.** Whether the portal can run under the company's own domain and design, so customers recognize it.

**Administration.** How users are invited and removed, how staff see what a customer sees, and how permissions are reviewed.

**Exit.** How data and documents can be exported if the company changes product.

## The failure to test for

The most serious defect a portal can have is showing one customer another customer's data. It typically arises from permission rules applied on screens and missed in an API, a file link or a report. Whatever the product or builder, testing should include a deliberate attempt, logged in as customer A, to reach customer B's records by changing identifiers in addresses and requests. File downloads should require an authenticated, authorized request, and should not rely on links that anyone holding them can open indefinitely.

## Adoption

A portal that customers do not use produces no return. Three practices raise adoption.

1. Launch with the information customers ask for most. For many companies that is order status and invoices.
2. Create accounts in advance and invite customers with a direct link, so they do not have to register and wait.
3. Make notifications point into the portal. An email that says the report is ready and links to it teaches the habit.

## When a custom portal makes sense

A packaged option is right when the portal extends one system and the standard views fit. A company that needs customers to open support tickets should use the portal of its help desk product.

Building is the better route when:

- customers need a single view combining data from several systems, such as orders from the ERP, tickets from support and documents from a project system
- the process is specific to the business, such as multi-step approvals, configured quotes or regulated document exchange
- the per-user pricing of packaged products becomes disproportionate for a large customer base
- the portal is part of the service the company sells and has to carry its brand and its logic
- there is no API-ready product behind it, and the portal is being built together with the internal system it reads from

That last case is common. A company replacing spreadsheets with a [custom CRM](/services/crm) or operations system can include the customer-facing side in the same build, so both use one database. The general reasoning is in [build vs buy software](/blog/build-vs-buy-software), and the integration questions in [ERP integration](/blog/erp-integration). Portals that take orders are covered in [B2B ecommerce website](/blog/b2b-ecommerce-website).

## How Kadmoon builds portals

We build customer portals as [web apps](/services/web-apps) from a proven base that already includes authentication, company accounts with roles, permission checks at the data level, audit logging, document handling and the administrative interface. The work specific to each client is the set of views and actions its customers need and the integrations with the systems that hold the data, which we examine before the scope is set.

The scope is agreed before work starts, and delivery takes up to two months. Each portal has an implementation fee and then a monthly subscription, hosted by Kadmoon, as explained on the [pricing](/pricing) page. To review what your customers ask for most and whether a packaged portal would cover it, [book a 30-minute call](/contact).
