---
title: "Legacy modernization: the options and how to choose between them"
description: "A practical guide to legacy modernization: rehosting, refactoring, wrapping, replacing or rebuilding an old system, and how to select the approach for each one."
category: "Custom Software"
primaryKeyword: "legacy modernization"
tags: ["legacy modernization", "legacy modernization services", "legacy system modernization services", "legacy software modernization services"]
takeaways:
  - "Modernization covers several different approaches, from moving a system to new infrastructure unchanged to rebuilding it, and each solves a different problem."
  - "The approach should follow from the actual problem: infrastructure risk, difficulty of change, missing integrations or a process the system no longer fits."
  - "The business rules buried in the old code and the data it holds are the two assets to protect, and both need to be documented before any approach is chosen."
faqs:
  - q: "What is legacy modernization?"
    a: "It is the work of updating or replacing an old software system so that it can keep serving the business. It ranges from moving the system to current infrastructure, to restructuring its code, to replacing it with a packaged product or a new build."
  - q: "Is it better to modernize a system gradually or replace it at once?"
    a: "Gradual replacement, one module at a time with the old system still running, carries less risk and is the usual recommendation. A single cutover can work for small systems with few integrations and a clear fallback plan."
  - q: "How long does a modernization project take?"
    a: "It depends on the approach and the size of the system. Moving a system to new infrastructure can be short. A rebuild is scoped by module. Kadmoon sets the schedule after an assessment of the current system, and a large system is split into several scopes."
  - q: "What do legacy modernization services include?"
    a: "They normally include an assessment of the current system, documentation of its business rules and data, a recommended approach, the technical work itself, data migration, parallel running and cutover, and support after go-live."
  - q: "What does legacy data mean?"
    a: "Legacy data is information stored in an old system or format that is hard to access with current tools, such as records in an obsolete database, files in a proprietary format or data on a retired application. In a modernization project it has to be extracted, cleaned, mapped to the new structure and verified."
  - q: "What are the disadvantages of using legacy systems?"
    a: "Legacy systems cost more to maintain each year, depend on skills that are hard to hire, and may run on platforms that no longer receive security updates. They integrate poorly with newer software, and changes are slow and risky because documentation is often missing and few people know how the system works."
---

Legacy modernization is the work of updating or replacing software that a business still depends on and can no longer maintain comfortably. The term is used for very different projects, from moving an application to a new server to rebuilding it from the first line. This article describes the approaches that fall under legacy modernization, the problem each one solves, and a way to choose between them.

## Start with the problem, not the technology

A system being old is not a reason to begin a legacy modernization project. The reasons are specific, and each points to a different approach.

- **Infrastructure risk.** The server, operating system or database version is no longer supported by its vendor.
- **Difficulty of change.** Every modification takes weeks and breaks something else, or only one person can make it.
- **Isolation.** The system cannot exchange data with the tools around it.
- **Poor fit.** The business has changed and people work around the system with spreadsheets.
- **Access.** It runs only on office machines, with no web or mobile access.

Write down which of these apply and what each one costs the business in practical terms. A system with only an infrastructure problem needs far less work than one that no longer fits the process.

## The approaches

| Approach | What changes | Solves | Leaves unsolved |
| --- | --- | --- | --- |
| Rehost | Infrastructure only | Unsupported hardware or hosting | Code that is hard to change, poor fit |
| Replatform | Infrastructure plus database or runtime version | Unsupported platform components | Structure of the application |
| Refactor | Internal structure of the code | Difficulty of change | Poor fit, outdated interface |
| Wrap | An API or new interface placed around the system | Isolation, access | Everything inside the system |
| Replace with a product | The whole system | Standard processes, maintenance burden | Rules that are specific to the company |
| Rebuild | The whole system, to current requirements | Poor fit, difficulty of change, isolation | Nothing by design, at the highest effort |

**Rehosting** is the least invasive. The application moves to current infrastructure as it is. It buys time and removes the most urgent risk.

**Refactoring** keeps the application and improves its internal structure. It makes sense when the system fits the business well and the problem is confined to the code. The related topic of how to [reduce technical debt](/blog/reduce-technical-debt) covers this work.

**Wrapping** leaves the core alone and adds a layer that other systems or a new interface can talk to. It is a practical middle step when the core is stable and the complaint is that nothing can connect to it.

**Replacing with a packaged product** is right when the process the old system supports is standard. Accounting, payroll and email are examples where a product does the job and building again would be wasteful.

**Rebuilding** produces a new system designed for how the company works now. It is the choice when the old system encodes rules that no product offers and the code is past the point where refactoring pays.

## What must be understood before choosing

Two assets sit inside every old system, and both are easy to lose.

The first is the business rules. Years of decisions are written into the code: how a discount is calculated, when an order is held, which customers are exempt from a fee. Often nobody remembers all of them. Before any approach is chosen, the rules need to be extracted from the code and confirmed with the people who use the system.

The second is the data. The old database holds the company's history, usually with inconsistencies that accumulated over time. The data needs to be profiled early: which tables matter, how clean they are, how far back the business needs to go. The practical steps are covered in the article on [data migration](/blog/data-migration).

An assessment that documents rules and data is useful whichever approach follows. Any provider of legacy system modernization services should begin there, and a proposal that skips it is priced on guesswork.

## Gradual replacement

For anything larger than a small tool, replacing the whole system on one date is the riskiest plan. The alternative is to replace it in pieces. A new module is built and put into use while the old system continues to handle everything else. Data is synchronized between the two during the transition. When the module is stable, the next one follows, and the old system shrinks until it can be switched off.

This approach has a cost, which is the temporary integration between old and new. In return, each step is small enough to test fully and to reverse if needed. The sequence and the cutover steps are described in [migrating off a legacy system](/blog/migrating-off-a-legacy-system).

## Common mistakes

- **Copying the old system screen by screen.** The rebuild then carries forward every workaround, including those that existed only because of old limitations.
- **Underestimating the data.** Migration is often the longest part of the project and is the part most often left to the end.
- **Losing the reports.** People depend on specific reports and exports that nobody listed in the requirements.
- **No parallel period.** Running old and new side by side for a period, and comparing their output, is how errors are found before they reach customers.
- **Choosing by technology preference.** The approach should come from the problem list, not from a wish to use a particular platform.

## When a rebuild is the right approach, and how we do it

A rebuild is justified when the process is specific to the company, the code can no longer be changed safely, and no product covers the rules without heavy customization. When the process is standard, a packaged product is the better answer and we say so.

When a rebuild is right, Kadmoon scopes and prices it after an assessment of the current system. Modernization is not sold in the fixed-price packages, which apply to new systems, because the effort depends on what the assessment finds in the old code and data. Each build starts from a proven base, roughly half already built, so the effort goes into the company's rules, its data and its integrations. Advanced AI does the heavy lifting, including reading old code to document the rules it contains, and senior engineers review every step. The new system runs in the client's environment, the client owns the code, and there is no per-seat license. Most rebuilds take the form of a [custom ERP](/services/erp) or an [internal tool](/services/internal-tools). A large system is divided into scopes that are replaced one after another.

The prices of new systems are on the [pricing](/pricing) page and the method is in [how we work](/method). If you are weighing the options for an old system, [book a 30-minute call](/contact) and we will go through the problem list with you.
