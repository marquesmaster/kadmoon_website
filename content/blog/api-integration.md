---
title: "API integration: how it works and what makes it reliable"
description: "API integration explained for business and technical readers: requests, webhooks, authentication, limits, error handling and the steps to build one well."
category: "Custom Software"
primaryKeyword: "api integration"
tags: ["api integration", "integration api", "api for integration", "api and integration"]
takeaways:
  - "An integration through an API is a program that calls another system on a schedule or in response to an event, and it needs the same care as any other program."
  - "Reliability comes from handling the cases the happy path ignores: duplicates, timeouts, rate limits, partial failures and version changes."
  - "Reading the API documentation and testing real calls before committing to a design avoids most surprises later in the project."
faqs:
  - q: "What is API integration?"
    a: "It is the connection of two or more software systems through their application programming interfaces, so that one system can read or write data in another automatically, without a person exporting files or retyping records."
  - q: "What is the difference between an API and a webhook?"
    a: "With an API call, your system asks the other system for data or sends it an instruction. With a webhook, the other system calls yours when something happens, such as a payment being received. Many integrations use both."
  - q: "Do I need a developer to integrate two systems?"
    a: "For simple, standard flows a connector tool can be configured without programming. When the data needs transformation, matching by business rules, precise error handling or high volume, the integration should be written and maintained as code."
  - q: "What can go wrong with an integration after it is live?"
    a: "Credentials expire, the other system changes or retires a version, rate limits are reached as volume grows, and records are rejected for reasons that did not appear in testing. Logging, alerts and a retry mechanism are what keep these from becoming data problems."
  - q: "What is an API with an example?"
    a: "An API is a set of operations one system offers to other software. A payment provider is a common example: an online store sends a request to the provider's API with the amount and card token, and the API responds with an approval or a decline. The store never handles the bank's internal systems directly."
  - q: "Is ChatGPT an API?"
    a: "No. ChatGPT is an application that people use through a browser or a mobile app. OpenAI separately offers an API that gives programs access to the same kind of models, so a company's software can send text and receive a response. An integration uses that API, with its own keys, limits and billing."
  - q: "Is API difficult to learn?"
    a: "The basics are not difficult. A person with some programming experience can learn to send a request, read a JSON response and handle authentication in a few days of practice. The harder part is building an integration that stays correct over time, which requires handling errors, retries, duplicates, rate limits and version changes."
---

API integration is the practice of connecting software systems through the interfaces they expose for other programs. When a paid order in an online store appears in the accounting system a few seconds later, an API integration did that work. This article explains the mechanics in plain terms, the design questions that determine reliability, the ways to build one, and what to check before starting.

## What an API is

An application programming interface is a set of operations a system offers to other software. The documentation lists the operations (for example, create a customer, list invoices, update an order status), the data each one accepts and returns, and the rules for using them.

Most business software today exposes a web API. A program sends a request over HTTPS to an address called an endpoint, with data usually formatted as JSON, and receives a response with a status code and a body. REST is the most common style. Others exist, such as GraphQL and the older SOAP, but the reasoning in this article applies to all of them.

## Two directions: calls and webhooks

There are two ways for data to move.

**Polling.** Your system calls the other system at intervals and asks what changed. It is simple to build and works with any API, but changes arrive with a delay, and many calls return nothing new.

**Webhooks.** The other system sends a message to an address you provide when an event occurs. Changes arrive almost immediately and no calls are wasted. In return, your side must be available to receive them, must verify that each message is authentic, and must cope with messages that arrive twice or out of order.

A common design combines the two: webhooks for speed, plus a periodic poll that catches anything the webhooks missed.

## The parts that decide reliability

A first version of an API integration that moves a record from A to B is quick to write. The difficulty is in the cases that occur a few times in every thousand.

- **Authentication.** APIs use keys or tokens, frequently through OAuth, where a token expires and must be refreshed. An integration that does not refresh correctly stops working some days after launch.
- **Rate limits.** Providers restrict how many calls a client can make in a period. The integration has to pace itself and back off when told to slow down.
- **Timeouts and retries.** A call can fail with no answer. Retrying is necessary, but a blind retry can create the same order twice.
- **Idempotency.** This is the property that makes a repeated operation safe. Many APIs accept an idempotency key so that the second attempt is recognized as a repeat. Where they do not, the integration must check whether the record already exists.
- **Pagination.** Large lists come in pages. Code that reads only the first page appears to work in testing with small data and loses records in production.
- **Data mapping.** Fields rarely match. One system has a single name field and the other has two. One stores amounts in cents and the other in decimals. Status values, time zones and tax codes need explicit translation rules.
- **Partial failure.** If an order has ten lines and the ninth is rejected, the integration needs a defined behavior: roll back, hold the order for review, or proceed and flag it.
- **Versioning.** Providers release new versions and retire old ones. Someone has to receive those notices and plan the update.

## Ways to build it

| Method | How it works | Fits when |
|---|---|---|
| Native connector | A setting inside one of the products | The flow is standard and the vendor already supports it |
| Integration platform | Flows configured in a third-party tool | Several simple flows with light transformation |
| Custom code | A service written for the case | Business rules, matching logic, volume or unusual systems |
| File exchange | Scheduled export and import | One side has no usable API |

The first two are the right choice for many needs, and choosing them is not a compromise. Custom code is justified when the logic between the systems is the hard part. The integration API offered by a product sets a ceiling on any method: if an operation is not exposed, no tool can perform it.

## Steps to a dependable integration

1. **Define each flow.** State the trigger, the source, the destination, the fields and which system is the authority for each record.
2. **Read the documentation and test real calls.** Use a sandbox account if the provider offers one. Confirm that the operations needed exist, what the limits are and how errors are reported.
3. **Design the mapping.** Write the field-by-field translation, including default values and what to do with data that does not fit.
4. **Design the failure handling.** Decide what is retried, how many times, where failed items wait and who is notified.
5. **Build with logging.** Every transfer should leave a record: what was sent, what came back and when.
6. **Test with production-like data.** Include the awkward records: missing fields, special characters, very long values, duplicates.
7. **Monitor after launch.** An alert on failures and a daily count of records on each side catch problems while they are small.

## Security basics

An API integration holds credentials that can read or change business data, so it deserves the same protection as a user account with wide permissions. Store secrets in a secrets manager and not in code. Request only the permissions the flow requires. Verify the signature on incoming webhooks. Avoid writing personal or payment data to logs. Where the data is regulated, for example health or card data, confirm the applicable requirements with the company's compliance or legal advisers before design begins.

## Where this fits in a larger system

Integrations are rarely a project in themselves. They belong to a system: a CRM that must send won deals to the ERP, an internal tool that reads orders from a store, a portal that shows customers their invoices. For the business view of these flows, see [ERP integration](/blog/erp-integration), and for the architecture question of how many systems to connect and in what pattern, see [system integration](/blog/system-integration). Connecting AI services through their APIs raises additional questions covered in [AI integration](/blog/ai-integration).

When Kadmoon builds a system, the integrations it needs are part of the fixed scope. Each one is specified by flow, with its mapping and failure handling, after checking the API on the other side. The base that every build starts from, roughly half already built, includes the common machinery: credential storage, a job queue with retries, a transfer log and alerts. The work specific to the client is the mapping and the business rules. This applies to a [custom ERP](/services/erp), a CRM, an internal tool or a platform alike. Projects have an implementation fee and then a monthly subscription, as described on the [pricing](/pricing) page, and are delivered in up to two months following the steps on the [process](/method) page. Kadmoon hosts and monitors the integrations along with the rest of the system, and the client owns its data.

If you have systems that should be exchanging data and are not, [book a 30-minute call](/contact). We will go through the flows and tell you which can be handled by a connector and which need code.
