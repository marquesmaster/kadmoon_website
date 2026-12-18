---
title: "AI workflow: how to design one, step by step"
description: "What an AI workflow is, the building blocks it uses, a worked example for supplier invoice intake, and the design rules that keep results predictable."
category: "AI in Development"
primaryKeyword: "ai workflow"
tags: ["ai workflow", "workflow ai", "ai workflow automation", "ai workflows automation"]
takeaways:
  - "A workflow with AI is a fixed sequence of steps in which a few steps are performed by a model and the rest by ordinary code, with defined inputs and outputs at each point."
  - "Each model step should do one narrow job and return structured output that the next step can validate."
  - "Human review belongs at the points where a mistake would be costly, and the workflow should record enough to explain any result afterward."
faqs:
  - q: "What is an AI workflow?"
    a: "It is a defined sequence of steps that processes a business case from a trigger to a result, where one or more steps use an AI model to interpret, classify, extract or write, and the other steps are conventional logic and system actions."
  - q: "How is a workflow different from an AI agent?"
    a: "In a workflow the path is decided by the designer and is the same for every case of a given type. In an agent the model chooses the steps. Workflows are more predictable and easier to test, and they are the better choice when the process is known."
  - q: "Do I need a special platform to build one?"
    a: "No. Workflow platforms make simple flows quick to assemble. The same structure can be written as code inside a company's own system, which gives more control over validation, testing and data."
  - q: "How do you test a workflow that includes a model?"
    a: "With a fixed set of real past cases and their correct results. The set is run whenever a prompt, a model or a step changes, and the results are compared with the expected ones."
  - q: "How do you use AI in your workflow?"
    a: "Start with one repetitive step that involves reading or writing text, such as classifying incoming requests, extracting fields from documents or drafting replies. Give the model a defined input, a defined output format and rules to check the result, and keep a person reviewing cases where the model is uncertain."
  - q: "Is ChatGPT an example of agentic AI?"
    a: "Not in its basic use. A chat assistant that answers one prompt at a time is conversational AI. A system is called agentic when the model plans several steps, calls tools or other systems and decides what to do next on its own. Chat products can include features of that kind, but answering questions alone is not agentic."
  - q: "What are examples of workflow automation?"
    a: "Common examples are routing an invoice for approval, creating a support ticket from an email, sending a welcome sequence to a new customer, onboarding an employee across several systems, and copying an order from a web store into the ERP. Adding a model lets the workflow also read unstructured input such as documents and free text."
---

An AI workflow is a defined sequence of steps, from a trigger to a result, in which some steps are carried out by an AI model and the others by conventional code. Designing an AI workflow well is mainly a matter of deciding which steps need a model, what each one receives and returns, and where a person checks the work. This article lists the building blocks, works through one example in full, and gives design rules that apply to any process.

## Building blocks

Every workflow of this kind is assembled from the same six elements.

- **Trigger.** The event that starts a case: an email arrives, a form is submitted, a file is uploaded, a record changes status, a schedule fires.
- **Deterministic step.** Ordinary logic with a predictable result: a lookup, a calculation, a format check, a database write.
- **Model step.** A call to an AI model with a specific instruction and specific input, returning a result in a defined structure.
- **Branch.** A condition that sends the case down one path or another.
- **Human step.** A task assigned to a person, with the information needed to decide.
- **Action.** A change in a business system or a message sent.

The term workflow AI is sometimes used as if the whole chain were intelligent. In a sound design, the model steps are a minority, and they sit between deterministic steps that prepare their input and verify their output.

## A worked example: supplier invoice intake

A distributor receives supplier invoices by email as PDF files. A clerk opens each one, types it into the purchasing system, compares it with the purchase order and sends it for approval. The redesigned process has nine steps.

| # | Step | Type | Output |
| --- | --- | --- | --- |
| 1 | Email with attachment arrives in the payables inbox | Trigger | A new case with the file |
| 2 | Convert the PDF to text and images | Deterministic | Readable content |
| 3 | Extract supplier, invoice number, date, PO number, lines, totals | Model | Structured fields |
| 4 | Check that lines add up to the total and required fields exist | Deterministic | Pass or fail |
| 5 | Find the supplier and the purchase order in the system | Deterministic | Matched records or none |
| 6 | Compare invoice lines with PO lines, including descriptions worded differently | Model, then deterministic check of quantities and prices | List of differences |
| 7 | Route: no differences and within tolerance, or exceptions | Branch | Path A or B |
| 8 | Exceptions go to a clerk with the PDF beside the extracted data | Human | Corrected or confirmed data |
| 9 | Create the invoice record and start the normal approval | Action | Record in the system |

Several design decisions are visible here. The model is used in two places only, where reading varied documents and comparing loosely worded descriptions is required. Arithmetic is never left to the model: step 4 recalculates. The model does not look up the supplier, since the database does that exactly. And the existing approval by a manager is unchanged, so the workflow removes typing without removing control.

## Rules for model steps

1. **One job per step.** Extraction and comparison are separate calls. A single prompt asked to do both is harder to test and fails in less visible ways.
2. **Structured output.** The step returns named fields in a fixed format, not prose. The next step can then check types, ranges and required values.
3. **Give the step only what it needs.** Smaller, relevant input produces better results and limits the data sent to the provider.
4. **Allow "not found".** The instruction should let the model return an empty value. Otherwise it will fill the field with a guess.
5. **Validate after every model step.** A rule, a lookup or a second check confirms that the output is usable.
6. **Version the prompts.** A prompt is part of the system. Changes are recorded and tested like code changes.

## Where to place people

A human step is justified in three kinds of position.

- **Exceptions.** Cases that fail validation or fall outside tolerances.
- **Irreversible actions.** Before a payment is released, a contract is sent or a record is deleted.
- **Sampling.** A share of cases that passed automatically, reviewed to confirm that the workflow is still accurate.

The review screen matters as much as the placement. The reviewer should see the source next to the proposed result, with the doubtful fields marked, and should be able to correct and continue in one action. A reviewer who has to open three systems to check a case will approve without looking.

## Failure handling

Workflows fail in ordinary ways, and the design should name each one.

- The model provider is unavailable or slow: retry with a delay, then queue the case.
- The output does not match the expected structure: retry once, then send to a person.
- The same email arrives twice: detect duplicates by invoice number and supplier before creating anything.
- A downstream system rejects the record: keep the case open with the error, and alert the owner.
- Input volume spikes: process through a queue instead of all at once.

Every case should leave a trail: the input, each step's output, who intervened, and the final result. Without it, a wrong record cannot be explained.

## Workflow or agent

When the route through a process is known, a workflow is the correct instrument. It behaves the same way every time and can be tested case by case. When the route varies from case to case and cannot be drawn in advance, an agent that chooses its own steps may fit better, at the price of less predictability. Many systems combine them: a workflow with one step in which an agent investigates. The comparison is developed in [agentic AI workflow](/blog/agentic-ai-workflow) and in [AI agents for business](/blog/ai-agents-for-business).

## Platform or code

Tools for AI workflow automation let a team assemble flows visually and connect common products. They are quick for simple cases and are covered in [AI workflow builder](/blog/ai-workflow-builder). Their limits show when validation rules multiply, when cases need a custom review screen, when volume makes usage charges significant, or when the data should not pass through an additional vendor.

Writing the workflow as part of the company's own system removes those limits. The steps are code with tests, the review queue is a screen in the same application the staff already use, and the records are written directly to the database. This is the usual choice for workflows at the center of the operation, as discussed in [AI workflow automation](/blog/ai-workflow-automation).

## How Kadmoon builds them

Kadmoon builds business systems, and workflows like the one above are part of their scope when the process calls for it. In a [custom ERP](/services/erp) or a set of [management and internal tools](/services/internal-tools), the intake, matching and approval steps are designed with the client's team, including tolerances, review screens and the case log. Each build starts from a proven base, roughly half already built, with advanced AI doing the heavy lifting and senior engineers reviewing every step. Scope is fixed in writing before work starts, and delivery takes up to two months. Each system has an implementation fee and then a monthly subscription, hosted by Kadmoon. See [pricing](/pricing) and [process](/method).

If you have a process you would like mapped this way, [book a 30-minute call](/contact).
