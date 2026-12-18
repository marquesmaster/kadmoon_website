---
title: "MVP software development: deciding what goes in the first version"
description: "How MVP software development works in practice: choosing the one workflow to build, what to leave out, what must not be skipped, and how to plan version two."
category: "Custom Software"
primaryKeyword: "mvp software development"
tags: ["mvp software development", "mvp development", "mvp in product development", "ai mvp development"]
takeaways:
  - "An MVP is the smallest version of a product that lets real users complete one full workflow, so that the team learns from actual use."
  - "Scope is reduced by cutting whole features and user roles, and never by lowering the quality of security, data handling or the main workflow."
  - "A first version built on a sound data model can be extended. One built as a throwaway usually has to be rewritten once it succeeds."
faqs:
  - q: "What is an MVP in software development?"
    a: "MVP stands for minimum viable product. It is the first version of a product that real users can use to complete one complete task. It exists to test whether the product solves the problem before more money is spent on it."
  - q: "What is the difference between an MVP and a prototype?"
    a: "A prototype demonstrates an idea and is usually not meant for real use. It may be clickable screens with no data behind them. An MVP is working software with real accounts, real data and real consequences, limited to a narrow scope."
  - q: "How long does it take to build an MVP?"
    a: "It depends on the scope. A first version limited to one workflow and one or two user roles is weeks of work, not quarters. Kadmoon builds ship in up to two months because each starts from a base that is roughly half built."
  - q: "Should an MVP be built with no-code tools or custom code?"
    a: "No-code tools are a reasonable choice for testing demand when the product is simple and the logic is standard. Custom code is the better choice when the product depends on specific rules, integrations or data that those tools do not handle, or when the company needs to own what it builds."
---

MVP software development is the practice of building the smallest version of a product that real users can use for a real purpose. The point of MVP software development is to find out, with working software and actual use, whether the product solves the problem it was designed for. This article covers how to choose what goes into the first version, what to leave out, what cannot be skipped, and how to plan for the version that follows.

## What minimum and viable mean

The two words pull in opposite directions, and most failed first versions give up one of them.

A product that is minimum and not viable is a demo. It shows screens and cannot complete a task from start to finish. Users try it once and leave, and the team learns nothing, because nobody could tell whether the idea was wrong or the product was simply unfinished.

A product that is viable and not minimum is a full product built before anyone confirmed the need. It takes long enough that the budget is spent before the first user gives feedback.

The working definition is this: one workflow, complete from the first step to the last, for one type of user. A scheduling product for clinics, for example, might launch with booking, confirmation and a daily agenda for the front desk. Billing, reporting and the patient mobile app can wait, because none of them is needed to learn whether clinics will book through the product.

## Choosing the workflow

The MVP in product development terms is a test of a hypothesis, so the workflow chosen should be the one that carries the hypothesis. A few questions help select it.

- Which single task, if the product did it well, would make a user come back the next day?
- Which task is done today with the most manual effort or the most errors?
- Which task can be measured, so that the team can tell whether it worked?

Write the workflow as a sequence of steps a user takes, and mark each step as required or optional. The required steps are the scope. A step is required only if the workflow cannot be completed without it.

## What to leave out

Cutting scope is the main skill in MVP software development, and in MVP development of any kind. The cuts that work are whole features and whole roles. The following are commonly deferred with little cost.

- **Secondary user roles.** If the product serves buyers and sellers, one side can often be handled by the team manually at first.
- **Administration screens.** Early on, the team can change settings directly, with care, in place of a full admin console.
- **Reports and dashboards.** A data export covers the first weeks.
- **Edge cases with a manual fallback.** A rare refund scenario can be handled by a person until volume justifies automating it.
- **Integrations that are not on the main path.** Connect the one system the workflow depends on and defer the rest.
- **Configurability.** Hard-coding a rule for the first customers is acceptable when the rule is isolated in the code and easy to change.

## What must not be skipped

Some things look optional and are expensive to add later.

- **The data model.** The tables and relationships are the foundation. Screens can be redrawn in days. A wrong data model affects every feature built on it.
- **Authentication and access control.** Real users mean real accounts and real data. Access rules need to be correct from the first day.
- **Backups and a deployment process.** Losing the first customers' data ends the test.
- **Basic logging.** Without a record of what users did, the team cannot learn from the first version, which was the reason for building it.
- **Ownership of the code, data and accounts.** The contract should state from the start who owns the code and the data, who holds the hosting account and the domain, and how the data can be exported. The article on [who owns the code](/blog/who-owns-the-code-and-why-it-matters) explains what to check.

Where the product handles payments, health information or other regulated data, the applicable requirements should be confirmed with compliance or legal advisers before the scope is closed, because they can change what the first version must include.

## Ways to build it

There are four common routes, and each fits a different situation.

**No-code and app-builder tools.** Fast for simple products with standard logic. The limits appear with complex rules, heavy integration or the need to own and move the product.

**A freelancer.** Works for a narrow, well-defined build. The risk is dependence on one person for design, code, testing and continuity.

**An in-house team.** The right choice when the product is the company and funding allows hiring. Hiring takes time before any code is written.

**A software company on a defined scope.** The company gets a complete team for a set period. The quality of the result depends on how well the scope is written. The comparison in [in house vs outsource software development](/blog/in-house-vs-outsource-software-development) goes through this decision.

AI has changed the effort side of all four. In AI MVP development, generation tools produce much of the routine code, which shortens the build. It does not remove the need for experienced engineers to decide the structure and review what is produced, as described in [AI in custom software delivery](/blog/ai-in-custom-software-delivery).

## Planning the second version before the first ships

A first version generates a list of requests within days. It helps to decide in advance how that list will be handled: which measurements will tell you the workflow is working, which requests would change the hypothesis, and which are polish. Keep a written backlog and resist adding to the first version once the scope is closed. Anything that arrives after that point goes to the next version with its own estimate.

## How Kadmoon builds a first version

We build first versions under a fixed scope, delivered in up to two months. Each build starts from a proven base, roughly half already built, which covers the parts every product needs: accounts, roles, permissions, data structure and administration. The remaining effort goes into the workflow that makes the product specific. Advanced AI does the heavy lifting and senior engineers review every step. Each product has an implementation fee and then a monthly subscription, hosted by Kadmoon, and the client owns its data. Most first versions we build are [web apps](/services/web-apps) or [internal tools](/services/internal-tools).

The commercial model is on the [pricing](/pricing) page and the delivery steps are in [how we work](/method). To talk through what belongs in your first version, [book a 30-minute call](/contact).
