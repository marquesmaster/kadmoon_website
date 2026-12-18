---
title: "Best practice ERP implementation: a checklist by project stage"
description: "Best practice ERP implementation by stage: preparation, design, build, testing, cutover and the first months of use, with the checks to pass before moving on."
category: "ERP"
primaryKeyword: "best practice erp implementation"
tags: ["best practice erp implementation", "erp implementation", "erp system implementation", "implementation of erp"]
takeaways:
  - "Most implementation problems originate before the build starts: unclear goals, no single project owner, and a scope described by module names instead of processes."
  - "Each stage should end with a gate, a short list of conditions that must be true before the next stage begins."
  - "Testing with the company's real data by the people who will use the system is the practice that most reliably prevents problems at go-live."
faqs:
  - q: "What are the best practices for ERP implementation?"
    a: "Define measurable goals, appoint one project owner with authority, document processes before configuring, limit customization, clean data early, test with real data and real users, train by role, plan the cutover in detail, and support users closely after go-live."
  - q: "Who should lead an ERP implementation inside the company?"
    a: "A senior person from the business side, usually operations or finance, who understands the processes and can make decisions across departments. IT or the vendor's project manager supports this person but should not replace them."
  - q: "Should the company change its processes or customize the ERP?"
    a: "Adopt the standard behavior for processes that are common to most companies, such as paying suppliers. Keep or build specific behavior for the processes that distinguish the business. Each customization should have a written justification."
  - q: "How is the success of an implementation measured?"
    a: "Against the goals set at the start, checked some months after go-live: for example, time to close the month, stock accuracy, orders entered without rekeying, or invoices issued on the day of shipment."
---

Advice on best practice ERP implementation is usually presented as a list of principles that everyone agrees with and few projects follow. This article arranges the practices by project stage and attaches a gate to each: the conditions that should be true before the project moves forward. The stages apply to the implementation of an ERP system whether it is a packaged product configured by a partner or a system built for the company.

## Stage 1: Preparation

The decisions made here set the limits of everything after.

- **State the goals in operational terms.** Examples: one entry of each order, stock accuracy sufficient to stop physical checks before promising delivery, month-end close in fewer days. Vague goals cannot guide trade-offs later.
- **Appoint one project owner.** A senior person from the business with authority to decide between departments, and enough time released from regular duties.
- **Name a lead per area.** Finance, sales, purchasing, warehouse, production or services each need one person who knows the daily work and can speak for the team.
- **Define the scope by process.** List the processes in scope and those explicitly out. Note every system that will remain and must be integrated.
- **Begin data cleaning.** Duplicates and obsolete records can be addressed before any software is chosen.

**Gate:** goals, owner, area leads and process scope are written and approved by management.

## Stage 2: Design

Design translates the scope into how each process will work in the new system.

- **Document current processes briefly, and target processes in detail.** The purpose of studying the current state is to find the rules and exceptions people depend on, not to reproduce the old system.
- **Decide standard versus specific, process by process.** For each difference between the company's way and the system's standard way, record the decision and the reason.
- **Define master data standards.** Naming and coding rules for items, customers, suppliers and accounts.
- **Specify integrations.** For each one: owner of the record, direction, frequency and error handling, as described in [ERP integration](/blog/erp-integration).
- **Design roles and approvals.** Who can do what, and which transactions need a second person.
- **List the reports people need on day one.** Include documents sent to customers and suppliers.

**Gate:** a design document signed by each area lead, with an agreed list of customizations and integrations.

## Stage 3: Build and configuration

- **Deliver in visible increments.** Area leads should see working processes every week or two and give feedback while changes are still inexpensive.
- **Control changes.** New requests are written, assessed for effort and effect, and approved by the project owner before being added.
- **Run the first trial data load early.** It exposes mapping and quality problems while there is time to fix them.
- **Keep a decision log.** Each decision, with date and reason, saves repeated discussion and helps people who join later.

**Gate:** every process in scope can be executed from start to finish in the test environment with migrated data.

## Stage 4: Testing

In a best practice ERP implementation, testing is where a project either finds its problems or passes them on to go-live.

- **Test complete cycles.** Order to cash, procure to pay and the company's specific cycle, each from first document to ledger entry.
- **Use real data and real users.** The people who will operate the system should run the tests, using actual customers, items and price lists.
- **Include the exceptions.** Partial deliveries, returns, credit notes, price overrides, cancelled orders and corrections of mistakes.
- **Test integrations with failures.** Disconnect a system and confirm the integration records the error, retries and alerts.
- **Reconcile a full trial migration.** Counts, balances and open documents against the source.
- **Test permissions.** Confirm that each role can do its work and cannot do what it should not.

**Gate:** all critical test cases pass, no open defect blocks a core process, and the trial migration reconciles.

## Stage 5: Training and cutover

- **Train by role, on the company's own processes.** Generic product training is less effective than showing a warehouse receiver exactly how a receipt is recorded in this company's setup.
- **Provide short written guides.** One page per task, written with the area leads.
- **Write a cutover plan by the hour.** Freeze of the old system, final data load, reconciliation, verification and opening, with a named person for each step.
- **Define the conditions for postponing.** Decide in advance what would stop the go-live and who makes the call.
- **Choose the date deliberately.** A period start with low open activity, away from peak season.
- **Keep the old system readable.** Users will need to consult history.

**Gate:** users trained, cutover plan rehearsed at least once, final migration reconciled, project owner approves opening.

## Stage 6: The first months

- **Provide close support.** People from the project team should be present with users in the first weeks and answer questions immediately.
- **Triage issues daily.** Separate defects, training gaps and new requests. Fix the first, address the second, and schedule the third.
- **Watch for workarounds.** A spreadsheet reappearing beside the system indicates a process that does not work as designed.
- **Close the first month deliberately.** The first period close confirms that the financial postings are correct.
- **Measure against the goals.** Review the measures set in stage one after a few months and decide on improvements.

## Mistakes that the gates are meant to prevent

| Mistake | Consequence | Gate that catches it |
| --- | --- | --- |
| Scope defined by module names | Disputes about what was included | Preparation |
| Reproducing the old system screen by screen | Unnecessary customization | Design |
| Data cleaning left to the end | Delayed or inaccurate go-live | Build |
| Testing only the simple path | Exceptions fail in production | Testing |
| Training too early or too generic | Users forget or do not relate it to their work | Cutover |
| Project team disbands at go-live | Issues accumulate, confidence drops | First months |

A general overview of the stages and roles is in our article on [ERP implementation](/blog/erp-implementation), and the budget side is in [ERP implementation cost](/blog/erp-implementation-cost).

## How these practices apply to a built ERP

A best practice ERP implementation follows the same stages when the system is built for the company. Two things change. The standard-versus-specific decision becomes a scope decision, since the system is written to the designed process and there is no vendor default to adapt to. And the scope has to be complete before the price is set, which forces the preparation and design practices to happen at the start.

Kadmoon delivers each [custom ERP](/services/erp) through a method with a gate at every step, described in [how we work](/method). The build starts from a proven base, about half already built, with advanced AI doing the heavy lifting and senior engineers reviewing every step. The client sees working software during the build, tests with its own migrated data, and receives the system in up to two months, at a fixed scope. Each system has an implementation fee and then a monthly subscription, hosted by Kadmoon, and the client owns its data. For a company whose processes are standard for its industry, a packaged ERP implemented with the practices above remains the right choice. See [pricing](/pricing) for how the model works.

If you are planning an implementation and want a second view of the scope and the plan, [book a 30-minute call](/contact).
