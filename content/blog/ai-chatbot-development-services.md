---
title: "AI chatbot development services: what you are buying"
description: "What AI chatbot development services include, from knowledge sources and system actions to testing and handoff, how to evaluate a provider and what it costs."
category: "AI in Development"
primaryKeyword: "ai chatbot development services"
tags: ["ai chatbot development services", "ai chatbot development company", "chatbot development services", "generative ai development services", "ai chatbot development"]
takeaways:
  - "The language model is a small part of the work. Most of the effort goes into the knowledge the chatbot reads, the systems it can act on, the rules it must follow and the tests that prove it behaves."
  - "A chatbot that only answers questions and a chatbot that performs actions in business systems are different projects with different risk, and the scope should say which one is being built."
  - "A provider should deliver an evaluation set, conversation logs, a human handoff path and a written statement of who owns the code, the prompts and the data, in addition to the chat window."
faqs:
  - q: "What do AI chatbot development services include?"
    a: "They normally include defining the use cases, preparing the knowledge sources, building retrieval so answers come from company content, connecting the chatbot to business systems, writing the rules and prompts, testing against a set of real questions, building the handoff to a person and deploying to the chosen channels with logging."
  - q: "How long does it take to build an AI chatbot?"
    a: "A question-answering chatbot over a clean set of documents is short work. A chatbot that looks up orders, books appointments or changes records takes longer because each action needs an integration, permission checks and tests. Kadmoon scopes each build to ship in up to two months."
  - q: "Should we use a chatbot product or have one built?"
    a: "A packaged chatbot product is the right choice when the need is answering common questions from a help center on a website. A built chatbot fits when it must act inside your own systems, follow business rules the product cannot express, or run under data controls the product does not offer."
  - q: "Who owns the chatbot after it is built?"
    a: "That depends on the contract, so confirm it before signing. With Kadmoon, Kadmoon hosts and licenses the system and owns the source code, and the client owns its data and can export it whenever it asks."
---

AI chatbot development services cover the design, building and deployment of a chatbot that uses a large language model to understand questions and respond in natural language. Companies that buy AI chatbot development services usually have one of two goals: answer customers or employees from the company's own content, or let people complete a task by conversation. This article explains what the work consists of, the main design decisions, how to evaluate a provider and where a packaged product is enough.

## What the work consists of

A demonstration chatbot can be assembled in an afternoon. A chatbot that a company can put in front of customers requires several pieces of engineering around the model.

- **Use case definition.** A list of the questions and tasks in scope, and a list of what is out of scope and how the chatbot should respond to it.
- **Knowledge preparation.** Collecting the documents, help articles, policies and product data the chatbot will rely on, removing outdated versions and deciding who keeps them current.
- **Retrieval.** The component that finds the relevant passages for each question and gives them to the model, so the answer is based on company content and can cite its source.
- **System actions.** Connections to the CRM, the order system, the calendar or the ticketing tool, each with its own permission checks.
- **Rules and prompts.** Instructions on tone, what the chatbot may not say, when it must ask for confirmation and when it must hand off.
- **Evaluation.** A set of real questions with expected answers, run every time something changes.
- **Handoff and logging.** A path to a person with the conversation attached, and a record of every exchange for review.
- **Deployment.** The website widget, the customer portal, a messaging channel or an internal tool such as Microsoft Teams.

A proposal for AI chatbot development services that prices only the chat interface and the model connection has left out most of the list.

## Two kinds of chatbot

The first decision in scope is whether the chatbot answers or acts.

| | Answering chatbot | Acting chatbot |
| --- | --- | --- |
| What it does | Replies from documents and published data | Looks up and changes records in business systems |
| Example | Explains the return policy | Starts a return for a specific order |
| Main risk | A wrong or outdated answer | A wrong action on a real record |
| Main effort | Content quality and retrieval | Integrations, identity checks, confirmations |
| Testing | Answer accuracy on a question set | Accuracy plus each action under normal and error conditions |

An acting chatbot must know who it is talking to before it shows or changes anything. That means authentication, and it means the chatbot uses the user's permissions and not a general administrator account. Actions that cannot be undone, such as cancelling an order or issuing a refund, should require explicit confirmation or be reserved for a person. The broader pattern of connecting models to business systems is covered in [AI agent integration](/blog/ai-agent-integration).

## Design decisions that determine quality

**Grounding.** The chatbot should answer from retrieved company content and say so when it has no source. A chatbot that fills gaps from general model knowledge will eventually state something untrue about the company's prices or policies.

**Content ownership.** Answers are only as current as the documents. Someone has to own each source, and the build should include a simple way to update content without a developer.

**Refusal and handoff.** A good chatbot declines questions outside its scope and transfers to a person when the customer asks, when confidence is low or when the topic is sensitive. The handoff should carry the transcript so the customer does not repeat the story.

**Data handling.** Decide which data may be sent to the model provider, how long conversations are stored and who can read them. Where personal, health or payment data is involved, the requirements must be confirmed with the company's compliance or legal advisers before design.

**Cost control.** Model usage is billed by the volume of text processed. Long retrieved passages and long conversation histories raise the cost of each reply, so the design should set limits and measure usage from the first day.

**Measurement.** Useful measures are the share of conversations resolved without a person, the share handed off, the questions that had no answer in the content and the ratings users give. The unanswered questions are a work list for the content owner.

## How to evaluate an AI chatbot development company

The pages that rank for this search are mostly lists of providers, so buyers are comparing. These questions separate providers who have put chatbots into production from those who have built demonstrations.

1. **How will you test it?** Ask to see an evaluation set from a previous project in anonymized form, and ask how regressions are caught when a prompt or a model version changes.
2. **What happens when the chatbot does not know?** The answer should describe a specific behavior, with examples.
3. **How are actions secured?** Look for per-user permissions, confirmations and an audit log.
4. **Which model, and can it be changed?** The build should not be tied so closely to one model that switching requires a rewrite.
5. **What do we own?** The contract should state who owns the code, the prompts and the evaluation set. The conversation logs and other data should belong to the client and be exportable.
6. **How is the price structured?** Separate the build price from ongoing model usage and from any platform license.
7. **Who maintains it?** Content changes, model updates and new use cases will come. Ask what is included and what a change costs.

Be cautious with a provider that promises a specific resolution rate before seeing your content and your conversations.

## When a packaged product is enough

Many companies need a help-center chatbot on a website that answers common questions and creates a ticket when it cannot. Customer support platforms and chatbot products provide this with little setup, and that is the sensible choice for the need. The use cases and limits of those tools are described in [AI chatbot for business](/blog/ai-chatbot-for-business), and the support-specific view is in [AI agents for customer service](/blog/ai-agents-for-customer-service).

AI chatbot development services are justified when the chatbot must work inside the company's own systems, apply rules specific to the business, serve employees with internal data, or run under data controls a hosted product does not offer.

## How Kadmoon builds chatbots

Kadmoon builds chatbots as part of its [AI development](/services/ai-development) work, usually connected to a system the client already runs or one Kadmoon is building, such as a CRM, a client portal or an internal tool. Each build starts from a proven base, roughly half already built, that includes retrieval, conversation logging, an evaluation runner and handoff. It is then tailored to the client's content, systems and rules. Advanced AI does the heavy lifting in the build and senior engineers review every step.

The scope lists the use cases, the knowledge sources, each action with its permission rule and the acceptance tests. The scope is fixed before work starts, and delivery takes up to two months. Each system has an implementation fee and then a monthly subscription, hosted by Kadmoon, as explained on the [pricing](/pricing) page. The client owns its data. Model usage fees go directly to the model provider chosen. The steps and gates are in [how we work](/method).

To review a chatbot use case and see whether it should be bought or built, [book a 30-minute call](/contact).
