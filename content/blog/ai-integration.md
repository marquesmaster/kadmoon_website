---
title: "AI integration: adding AI to the systems you already run"
description: "How AI integration works in existing business software: the main patterns, the decisions on data, cost and reliability, and how to scope a project."
category: "AI in Development"
primaryKeyword: "ai integration"
tags: ["ai integration", "ai integration services", "ai agent integration", "ai integration specialist"]
takeaways:
  - "Integrating AI means connecting a model to a specific point in an existing system, with defined input, defined output and a defined behavior when the model fails."
  - "The main engineering decisions concern which data reaches the model, how output is validated, how cost and response time are controlled, and how the provider can be replaced."
  - "A first project should target one function with measurable results and should be built so that the model sits behind an internal interface."
faqs:
  - q: "What is AI integration?"
    a: "It is the work of connecting AI models to a company's existing software and data, so that a function such as search, summarization, extraction or drafting becomes available inside the systems people already use."
  - q: "Does the company need to train its own model?"
    a: "In most business cases, no. General models from established providers are used through an API, and the company's data is supplied at the time of each request. Training or fine-tuning is a specialized option for particular cases."
  - q: "Can AI be integrated with a legacy system?"
    a: "Often, yes. If the legacy system has an API or an accessible database, a separate service can read from it and write to it. If it has neither, the integration options are limited and replacement of the system may need to be considered first."
  - q: "What does an AI integration specialist do?"
    a: "The role combines conventional integration engineering with knowledge of model behavior: designing prompts and retrieval, validating output, managing cost and latency, and handling data privacy requirements."
---

AI integration is the engineering work of connecting an AI model to a company's existing software so that a specific function becomes available where people already work. Most of the difficulty in AI integration lies outside the model: in reaching the right data, checking the output, and keeping the function reliable and predictable in cost. This article describes the integration patterns in use, the decisions each project has to make, and a way to scope the first one.

## What is being connected

On one side there is a model, normally provided as a service by a vendor such as OpenAI, Anthropic or Google, or through a cloud platform such as AWS, Microsoft Azure or Google Cloud. A request is sent with instructions and input, and a response comes back.

On the other side there are the company's systems: a CRM, an ERP, a document store, a help desk, a database. They hold the data that makes the model's response relevant and they are where the result has to end up.

The integration is the code between the two. It gathers the input, calls the model, checks what returns and writes the result in the right place.

## Five integration patterns

| Pattern | What the user sees | Example |
| --- | --- | --- |
| Embedded function | A button or field inside an existing screen | "Summarize this account" in the CRM |
| Background processing | Nothing, the result simply appears | Incoming documents are read and filed |
| Retrieval over company content | A search or question box | Staff ask questions about procedures and contracts |
| Conversational interface | A chat window | A customer asks about an order |
| Agent with tools | A task is delegated | A request is resolved across several systems |

The patterns increase in complexity from top to bottom. The first two are the usual starting points, because the input and output are narrow and easy to verify. The last one, AI agent integration, requires the company's systems to expose actions as well-defined, permission-controlled functions, and is treated in [AI agent integration](/blog/ai-agent-integration).

## Decisions 1 and 2: data and provider terms

A model knows nothing about the company until data is included in the request. There are three ways to supply it.

- **Direct context.** The record or document in question is placed in the request. Suitable for summarizing or extracting from one item.
- **Retrieval.** The system searches an index of company content and includes the most relevant passages. Suitable for questions over a large body of documents.
- **Tool calls.** The model asks the system for specific data during the exchange, such as the open orders of a customer.

Two rules apply to all three. Send the minimum needed for the task. And apply the user's permissions before retrieval, so that a person cannot obtain through the AI function what they could not open directly.

The second decision concerns privacy. Sending company data to a model provider is a data transfer to a third party. Before building, the company should establish what categories of data are involved, what the provider's terms say about retention and use, where the processing takes place, and whether customer contracts restrict any of it. For health, payment or other regulated data, the requirements must be confirmed with the company's compliance or legal advisers. Where needed, sensitive fields can be removed or masked before the request is sent.

## Decision 3: validating output

Model output is probabilistic. The same input can produce different responses, and a response can be well formed and wrong. The integration should treat it as untrusted input.

- Request structured output and reject responses that do not match the schema.
- Check values against the system: a customer ID returned must exist, a date must be plausible, totals must add up.
- For generated text shown to customers, apply the rules of the business: no prices outside the price list, no commitments outside policy.
- Decide, per function, whether a person approves the result before it takes effect.
- Keep a set of real test cases with expected results and run it on every change.

## Decisions 4 and 5: cost, response time and failure

Model usage is typically charged by the volume of text processed, so cost follows usage. It should be estimated from real volumes before launch and monitored afterward. Practical controls include sending less context, using a smaller model for simple steps, caching repeated requests and setting limits per user or per function.

Response time is the other constraint. A model call can take seconds. For a background job that is irrelevant. For a function inside a screen, the interface has to be designed for it, by showing progress, streaming the text as it is produced, or running the task asynchronously and notifying the user.

The fifth decision covers failure and replacement. Providers have outages, rate limits and model retirements. A sound integration includes timeouts, retries, a queue for work that can wait, and a clear message to the user when the function is unavailable. The rest of the system should continue to work without it.

Replacement should be planned from the first day. If the application calls the provider's API from many places, changing provider means rewriting all of them. If it calls one internal service that hides the provider, the change is contained, and different models can be tried against the test set.

## Common mistakes

- Choosing the model before defining the function.
- Adding a general chat window to a product when users needed one specific action.
- Indexing every document without cleaning duplicates and outdated versions.
- Skipping the permission check in retrieval.
- Launching without logs, so that a complaint about a wrong answer cannot be investigated.
- Treating a successful demonstration on ten examples as proof for production.

## Scoping a first project

1. Name one function, the screen where it lives and the users who need it.
2. Define the input, the output structure and what happens when the result is rejected.
3. Collect real cases and expected results for the test set.
4. Confirm the data categories and the provider terms.
5. Estimate volume, cost and acceptable response time.
6. Build behind an internal interface, with logging from the first version.
7. Release to a small group, measure, then widen.

Companies that lack the engineers for this can contract it. The ways such work is offered and priced are compared in [AI integration services](/blog/ai-integration-services). The broader practice of connecting systems, which this work depends on, is described in [ERP integration](/blog/erp-integration).

## How Kadmoon handles it

Kadmoon builds business systems with AI functions designed in from the start, and connects new systems to the ones a client keeps. In a [custom CRM](/services/crm), a [custom ERP](/services/erp) or an [internal tool](/services/management-tools), functions such as document extraction, account summaries or search over company content are scoped with the decisions above written down: data, validation, cost limits and fallback. Each build starts from a proven base, roughly half already built, with advanced AI doing the heavy lifting and senior engineers reviewing every step. Scope and price are fixed, from $15,000 to $100,000, delivery takes up to two months in the client's environment, and the client owns the code. The ranges are on the [pricing](/pricing) page.

If you want to add an AI function to your operation and are unsure where it should live, [book a 30-minute call](/contact).
