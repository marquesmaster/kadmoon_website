---
title: "AI coding agent: how it works and how to supervise one"
description: "How an AI coding agent is built, which development tasks can be delegated to it, how to write a task it can complete, and how engineers supervise its output."
category: "AI in Development"
primaryKeyword: "ai coding agent"
tags: ["ai coding agent", "ai coding", "ai for coding", "coding agents"]
takeaways:
  - "A coding agent is a language model connected to tools (file access, a shell, search) and run in a loop, and its results depend heavily on the task description and the feedback it can obtain."
  - "Delegation works for tasks with a clear specification and an automatic way to check success, and works poorly for design decisions and ambiguous requirements."
  - "Supervision consists of a written task brief, protected tests, small reviewable changes and approval by an engineer who understands the affected code."
faqs:
  - q: "What is an AI coding agent?"
    a: "It is a system in which a language model can read and modify a codebase, run commands and react to the results, in order to complete a development task with limited human intervention during the work."
  - q: "How is an agent different from a coding assistant?"
    a: "An assistant responds to each request and the developer performs the steps. An agent receives a goal and performs the steps itself, deciding what to read, what to change and what to run, and presents the finished change for review."
  - q: "What kind of tasks can be given to an agent?"
    a: "Tasks that are well specified and verifiable: implementing a feature that follows an existing pattern, writing tests, fixing a reproducible bug, upgrading a dependency, or applying a mechanical change across many files."
  - q: "Who is responsible for code written by an agent?"
    a: "The engineer who approves it and the company that ships it. An agent has no accountability, so every change needs a named human reviewer."
---

An AI coding agent is a system that takes a development task and carries it out by reading code, editing files and running commands until the task is done. Working with an AI coding agent is closer to delegating to a colleague than to using an autocomplete feature, and it succeeds or fails for similar reasons: the clarity of the brief and the quality of the review. This article describes how an agent is put together, which tasks to delegate, how to write a task, and how to supervise the result.

## Anatomy of an agent

Four components make up every AI coding agent, whatever the product.

- **The model.** A large language model that reads text and produces text, including decisions about which tool to call next.
- **The tools.** Functions the model can invoke: read a file, write a file, search the repository, run a shell command, fetch documentation, open a pull request.
- **The context.** What the model can see at a given moment: the task, the project instructions, the files it has opened and the output of the commands it ran. The context is limited in size, so the agent has to choose what to load.
- **The loop.** The program that sends the context to the model, executes the tool call the model requests, appends the result and repeats.

An agent has no memory of the project beyond what is in its context and what is written in the repository. This is why written conventions and a clear directory structure improve its work so much. Whatever is not written down, it cannot know.

## Why feedback decides quality

A model that writes code without running it is guessing. An agent that can run the tests, read the failure and try again is working the way a developer does. The difference between a mediocre and a good result often comes down to what the agent can check by itself:

- A test suite that runs quickly and covers the behavior being changed.
- A type checker and a linter with the team's rules.
- A way to start the application and exercise the changed screen or endpoint.
- Clear error messages.

A project with none of these gives the agent no signal, and its output has to be verified entirely by hand. Investment in automated checks pays twice in a team that uses agents.

## What to delegate

| Task | Suitable for an agent | Reason |
| --- | --- | --- |
| New endpoint that follows an existing pattern | Yes | A clear example exists, and tests can confirm it |
| Tests for existing, defined behavior | Yes | Success is measurable |
| Reproducible bug with a failing test | Yes | The goal is unambiguous |
| Dependency upgrade and resulting fixes | Yes | Mechanical, verified by the build |
| Renaming or restructuring across many files | Yes | Repetitive, verified by the compiler |
| Choosing a data model for a new module | No, as a decision | Needs knowledge of the business and its future |
| An intermittent production problem | With close guidance | The agent lacks access and history |
| A requirement stated as "make it better" | No | No definition of done |

An agent can still assist with the rows marked "no", for example by listing options for a data model and their consequences. The decision stays with an engineer.

## Writing a task an agent can finish

The task brief is the main instrument of control. A good one fits in a few paragraphs and contains:

1. **The goal in one sentence.** "Add a credit limit field to customers and block order confirmation when the open balance plus the order exceeds it."
2. **The business rule in full.** What counts as open balance, who may override the block, what message the user sees.
3. **Where to work.** The modules involved and an existing feature to use as a model.
4. **What must not change.** Public interfaces, existing tests, unrelated files.
5. **How success is checked.** The tests that must exist and pass, and the commands to run.
6. **When to stop and ask.** For example, if a migration would alter existing data.

Writing this takes a few minutes and requires the engineer to have thought the task through. That thinking is the part of the work that AI coding does not remove.

## Supervising the output

Review of agent work has some particular points beyond ordinary code review.

- **Read the tests first.** Confirm that they express the business rule and were not weakened to pass.
- **Check the boundaries of the change.** Files outside the stated area need a justification.
- **Look for invented interfaces.** Calls to functions, configuration keys or library features should be confirmed to exist.
- **Review security-relevant paths by hand.** Authentication, permissions, input handling and anything that touches money or personal data.
- **Ask for the reasoning.** A good agent run includes a summary of what was done and why, which speeds up review.
- **Run it.** Exercise the feature as a user would before approving.

The practice of reviewing machine-written code is covered in more depth in [AI coding review](/blog/ai-coding-review).

## Risks specific to agents

An AI coding agent executes commands, so access must be limited deliberately. Sensible defaults are a working copy without production credentials, a restricted list of permitted commands, no ability to push directly to the main branch, and an isolated environment when the agent runs unattended. Instructions embedded in files or web pages the agent reads can also influence it, so untrusted content should not be combined with broad permissions.

The question of whether agents change the need for engineers is discussed in [will coding be replaced by AI](/blog/will-coding-be-replaced-by-ai). In daily practice, the engineer's work shifts toward specification and review, and the amount of judgment required does not decrease.

## Agents in Kadmoon's delivery

Kadmoon delivers business systems with advanced AI doing the heavy lifting and senior engineers reviewing every step. The engineers who scope a build write the task briefs, and each build starts from a proven base, roughly half already built, with tests and conventions the agents follow. The result is a [custom CRM](/services/crm), ERP or [internal tool](/services/internal-tools) delivered with a fixed scope in up to two months. Each system has an implementation fee and then a monthly subscription, hosted by Kadmoon, and the client owns its data. The steps and their review gates are on the [process](/method) page, and the pricing model is on the [pricing](/pricing) page.

If you have a system to build and want to discuss scope, [book a 30-minute call](/contact).
