---
title: "AI integration services: scope, providers and how to buy them"
description: "What AI integration services include, the kinds of provider that offer them, how the work is scoped and priced, and what to settle in the contract."
category: "AI in Development"
primaryKeyword: "ai integration services"
tags: ["ai integration services", "ai integration service", "system integration services", "ai integration platform"]
takeaways:
  - "An AI integration service adds a model-based capability to software the company already runs, and most of the effort is in data access, validation and error handling around the model call."
  - "Scope each capability as a defined input, a defined output, an accuracy target on real cases and a rule for what happens when the output is wrong."
  - "Contract terms should cover ownership of code and prompts, data handling by the model provider, running costs and who maintains the integration when models change."
faqs:
  - q: "What are AI integration services?"
    a: "They are professional services that connect a language model or another AI capability to a company's existing software, so that functions such as document extraction, classification, summarization or question answering work inside the applications people already use."
  - q: "How are AI integration services different from system integration services?"
    a: "System integration services connect applications so that data moves between them reliably. AI integration adds a step whose output is not fully predictable, which brings extra work on evaluation, review of results and handling of uncertain answers."
  - q: "How much does an AI integration cost to run after it is built?"
    a: "Running cost depends on the volume of requests, the length of the content sent to the model and the model chosen. A provider should estimate this from your real volumes before the build, because it is a recurring cost separate from the project price."
  - q: "Do we need to train our own model?"
    a: "In most business cases, no. Existing models accessed through an API, combined with the company's own documents and records supplied at the time of each request, are sufficient. Training a model is a larger undertaking and is justified only in specific situations."
---

AI integration services connect an AI capability, usually a language model reached through an API, to the software a company already operates. Buyers of AI integration services are generally not looking for a new product. They want an existing process to gain a function: invoices read automatically, support requests classified, long records summarized, a search box that understands a question. This article describes what the service includes, who provides it, how it should be scoped, and what to settle in the contract.

## What the service includes

The model call itself is a small piece of code. The service consists of the work around it.

- **Use case definition.** Agreement on the exact input, the exact output and the place in the process where the result is used.
- **Data access.** Getting the right records to the model at the right time, with permissions respected.
- **Prompt and context design.** The instructions, examples and reference material sent with each request.
- **Output handling.** Checking that the response has the expected structure, validating values against business rules, and deciding what to do with a doubtful result.
- **Integration with the application.** Writing the result into the system of record or showing it to a user for confirmation.
- **Evaluation.** A set of real cases with known correct answers, used to measure accuracy before launch and after each change.
- **Operations.** Logging, cost tracking, alerts and a process for updating the integration when the model provider releases or retires a version.

A proposal that covers only the prompt and the API call leaves most of the project unaddressed.

## Common integration patterns

Four patterns account for much of the demand for AI integration services.

**Document extraction.** A model reads an invoice, a purchase order, a contract or an intake form and returns structured fields. The fields are validated and written to the ERP or CRM, with a person reviewing those that fail validation.

**Classification and routing.** Incoming emails, tickets or leads are assigned a category, a priority and an owner. This replaces manual triage and is easy to check.

**Retrieval and answering.** Users ask questions in ordinary language and receive answers drawn from the company's documents or records, with references to the sources.

**Drafting.** The system prepares a reply, a summary of an account, a proposal section or a status report from the underlying data, and a person edits and sends it.

Each pattern can be embedded in an existing screen. The user sees a button, a prefilled form or a suggested response, and the model remains in the background.

## Who provides the service

| Provider type | Typical strength | Point to check |
| --- | --- | --- |
| The vendor of your current software | Features already built into the product | Whether the built-in feature fits your process or only the standard one |
| Large consultancies and system integrators | Capacity for multi-department programs | Team seniority and the length of the engagement |
| Specialist AI agencies | Depth in models and evaluation | Experience with business systems and data integration |
| Custom software companies | Ability to change the application itself | Whether they have delivered AI features in production |
| Integration platform vendors | Prebuilt connectors and a hosted runtime | Recurring charges and dependence on the platform |

An AI integration platform is a reasonable choice when the flow is standard and the applications involved are common. Traditional system integration services remain relevant, because an AI feature still depends on records moving correctly between applications. The fundamentals are covered in [ERP integration](/blog/erp-integration).

## How to scope an engagement

A well-scoped AI integration service defines four things for each capability.

1. **Input.** For example: vendor invoices received as PDF attachments at a specific mailbox.
2. **Output.** For example: vendor, invoice number, date, line items and totals, written as a draft bill in the accounting system.
3. **Acceptance measure.** The share of fields that must be correct on an agreed set of real documents, and how the set was chosen.
4. **Exception path.** What happens to a document the model cannot read or whose totals do not reconcile.

The acceptance measure is the part most often omitted. Without it, there is no objective basis for saying the work is finished. Because model output varies, the measure should be a rate on a sample and not a promise of perfection.

The scope should also state volumes, because they determine running cost, and response time requirements, because a function used during a live conversation has different constraints from one that runs overnight.

## Contract points to settle

- **Ownership.** The contract should state who owns the code, prompts, evaluation sets and configuration, who owns the data and how it can be exported. See [who owns the code and why it matters](/blog/who-owns-the-code-and-why-it-matters).
- **Model provider account.** The contract should state whose account with the model provider is used and what happens to the integration if the relationship with the service provider ends.
- **Data handling.** Which data is sent to the model provider, under which terms, and whether any of it must be masked first. Where regulated data is involved, the requirements must be confirmed with the company's compliance or legal advisers.
- **Maintenance.** Model versions are retired over time. The contract should say who tests and updates the integration when that happens.
- **Pricing structure.** A fixed price for a defined scope gives the client a known cost. Time-and-materials contracts are common in this field and shift the risk of overruns to the buyer.

## When integration turns into a build

Adding AI to a packaged application is limited by what the application allows. Some products offer a complete API and extension points. Others allow little more than reading data out. Where the process itself runs on spreadsheets and email, there is no application to integrate with.

In those situations the practical route is a system built for the process, with the AI function designed in from the start. The extraction step writes to a review screen made for it. The classification feeds an assignment rule in the same application. Logs and evaluation live alongside the rest of the data.

Kadmoon builds these systems: [management and internal tools](/services/internal-tools), [ERP](/services/erp) and CRM, starting from a proven base and tailored to the client's operation. Integrations are part of the scope. The scope is fixed in writing before work begins, and delivery takes up to two months. Each system has an implementation fee and then a monthly subscription, with a base per system and an amount per active user. Kadmoon hosts and operates the system, and the client owns its data. Details are on the [pricing](/pricing) page, and the steps are in [how we work](/method).

If the capability you need is already offered by your current software vendor and fits your process, use it. If it does not fit, or the process has no proper system behind it, [book a 30-minute call](/contact) and we will help you define the scope. The technical side of the topic is covered in [AI integration](/blog/ai-integration).
