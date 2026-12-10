---
title: "How to reduce technical debt in a system the business depends on"
description: "A practical method to reduce technical debt: inventory it, rank it by business effect, pay it down alongside feature work, and know when to rebuild."
category: "Custom Software"
primaryKeyword: "reduce technical debt"
tags: ["reduce technical debt", "technical debt", "how to reduce technical debt"]
takeaways:
  - "Technical debt is the accumulated set of shortcuts and outdated decisions in a system that make each future change slower and riskier."
  - "Debt should be ranked by how often the affected code changes and what a failure there would do to the business, and the items in rarely touched, stable code can wait."
  - "Sustained reduction comes from tests around the areas being changed, small improvements made alongside regular work and a fixed share of capacity, and a rebuild only makes sense under specific conditions."
faqs:
  - q: "What is technical debt?"
    a: "It is the extra work created when software is built or changed in a way that is quick now and harder to maintain later. Examples are duplicated logic, missing tests, outdated libraries and structure that no longer matches what the system does."
  - q: "How do you measure technical debt?"
    a: "There is no single reliable number. Useful indicators are the time taken to deliver a typical change, how often changes cause faults elsewhere, the areas of code developers avoid, the count of outdated dependencies and the share of the system covered by automated tests."
  - q: "Is all technical debt bad?"
    a: "No. Taking a shortcut to meet a real deadline or to test an idea can be a sound decision, if it is recorded and repaid. Debt becomes a problem when it is taken without anyone noticing and left to compound."
  - q: "When is it better to rewrite a system than to fix its technical debt?"
    a: "When the technology is no longer supported, the data model no longer matches the business, nobody understands the code well enough to change it safely, and the system is small enough to replace in defined stages."
---

To reduce technical debt, a team first has to see it, then decide which parts are worth paying, and then pay them in a way the business can sustain. Most attempts to reduce technical debt fail because they are run as a one-time cleanup that is cancelled when the next deadline arrives. This article defines the term, shows how to inventory and rank debt, describes the techniques that work in a live system, and sets out when replacement is the more sensible course.

## What technical debt is, in operational terms

The term borrows from finance. A shortcut taken in the code is like a loan: it delivers something sooner, and from then on every change in that area carries an extra charge in time and risk. The charge is the interest. Paying the principal means doing the work properly.

A manager does not see the code, and the effects are visible anyway.

- Changes that used to take days now take weeks.
- Fixing one thing breaks another.
- Estimates are unreliable, because developers cannot predict what they will find.
- Certain parts of the system are avoided, and new features are built around them.
- New developers need months before they can work safely.
- Only one person will touch certain modules.

## Types of debt

Different kinds need different remedies, so it helps to name them.

- **Code debt.** Duplication, very long functions, unclear names, logic scattered across places.
- **Design debt.** A structure that fit the original product and no longer fits what it has become. A common case is a data model built for one customer type now stretched to cover three.
- **Test debt.** Few or no automated tests, so every change has to be checked by hand or not at all.
- **Dependency debt.** Libraries, frameworks and platforms several versions behind, some no longer receiving security fixes.
- **Infrastructure debt.** Manual deployments, servers configured by hand, no reproducible environments.
- **Documentation debt.** Knowledge that exists only in people's heads.

## Step 1: make an inventory

List the known problems in one place. The sources are the developers, who know where the difficult areas are, and the system's history: modules with the most defects, files changed most often, changes that took far longer than estimated, dependencies flagged as outdated.

For each item record what it is, where it is, what it causes and a rough size for the fix. The list will be long. That is expected, and the list is not the plan.

## Step 2: rank by business effect

Not all debt deserves repayment. Code that is ugly and stable, and that nobody needs to change, costs nothing while it is left alone. Rank each item on two questions.

| | Area changes often | Area rarely changes |
| --- | --- | --- |
| **Failure would hurt the business** | Fix first | Add tests and monitoring, fix when touched |
| **Failure would be minor** | Improve gradually during regular work | Leave alone |

Security exposure from unsupported dependencies is ranked separately and near the top, since its consequences do not depend on how often the code changes.

Presenting the ranked list in business terms matters. A request for time to refactor the billing module is hard for an owner to evaluate. A statement that invoice changes currently take three weeks and carry a risk of billing errors, with a proposal to bring that down, is a decision an owner can make.

## Step 3: techniques that work in a live system

**Put tests around what you are about to change.** Before altering a risky area, write tests that capture its current behavior. They make the change safe and remain as protection afterward.

**Improve as you go.** Each time a developer works in an area, they leave it somewhat better: a duplicated block removed, a function split, a name clarified. Spread across months, this reaches the code that changes most, which is where it pays most.

**Reserve a fixed share of capacity.** Agree with the business on a steady portion of each work cycle for debt items from the ranked list. A fixed share survives deadlines better than a promised cleanup phase that keeps being postponed.

**Update dependencies in small, regular steps.** Moving one version at a time is routine work. Jumping many versions at once is a project with surprises.

**Automate build and deployment.** A deployment that runs the same way every time removes a whole class of errors and makes every later improvement safer to release.

**Replace a module behind a stable interface.** For an area too tangled to improve in place, define what it receives and returns, build a new implementation behind that boundary, run both, compare results, and switch. The rest of the system does not change.

**Write down what is learned.** Short notes on why a rule exists save the next person from rediscovering it.

## Step 4: stop adding to it

A plan to reduce technical debt changes nothing if new debt accumulates at the same rate. A few practices limit new debt: code review by a second engineer, automated tests as part of the definition of done, a written record when a shortcut is taken deliberately with a date to revisit it, and realistic deadlines.

AI coding tools affect both sides. They help with repetitive refactoring, with writing tests for existing code and with explaining unfamiliar modules. They also generate code quickly, and code that nobody reviewed is new debt. The balance is discussed in [AI in custom software delivery](/blog/ai-in-custom-software-delivery).

## When repayment is not the answer

Sometimes the debt exceeds the value of the asset. Replacement is worth considering when several of these hold together:

- The platform or language is no longer supported, or few engineers work with it.
- The data model no longer represents the business, and every feature fights it.
- There are no tests and nobody who fully understands the behavior.
- The business process has changed so much that the system would need new requirements anyway.
- The system is small enough to replace module by module.

A full rewrite of a large system on one cutover date is risky and should be the exception. Staged replacement, with the old system running in parallel, is the safer form. The options are compared in [legacy modernization](/blog/legacy-modernization), and the sequence is in [migrating off a legacy system](/blog/migrating-off-a-legacy-system).

For most systems with moderate debt and a sound structure, steady repayment is the right course and a rebuild would be wasteful.

## Where Kadmoon fits

Kadmoon does not sell ongoing refactoring of other teams' code. Where an assessment shows that replacement is the better course, we rebuild the system, or a defined part of it, in the client's environment. That work is scoped and priced after the assessment and is not part of the fixed-price packages, which apply to new systems. Each build starts from a proven base, roughly half already built, and is tailored to the client's rules and data. Advanced AI does the heavy lifting and senior engineers review every step, which is how the new system avoids starting life with unreviewed code. The client owns the code and pays no per-seat license. Typical replacements are a [custom ERP](/services/erp) or an [internal tool](/services/internal-tools).

The ranges are on the [pricing](/pricing) page and the delivery steps are in [how we work](/method). If you are unsure whether your system should be repaired or replaced, [book a 30-minute call](/contact).
