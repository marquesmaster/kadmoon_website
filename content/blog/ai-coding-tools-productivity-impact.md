---
title: "AI coding tools productivity impact: how to assess it honestly"
description: "Why the AI coding tools productivity impact varies so much between teams, which measures mislead, which ones hold up, and how to run your own evaluation."
category: "AI in Development"
primaryKeyword: "ai coding tools productivity impact"
tags: ["ai coding tools productivity impact", "ai impact on coding", "ai coding tools", "developer productivity"]
takeaways:
  - "Writing code is one part of delivering software, so faster code generation shortens a project only as far as specification, review, testing and deployment keep pace."
  - "Lines of code and suggestion acceptance rates measure activity. Lead time, defect rates and rework measure whether delivery actually improved."
  - "The effect depends on the type of task, the state of the codebase and the experience of the people reviewing, which is why published figures disagree and a team should measure its own."
faqs:
  - q: "Do AI coding tools make developers more productive?"
    a: "On many tasks they reduce the time needed to produce working code, especially conventional code with clear requirements. Whether that makes the team deliver faster depends on the rest of the process, since review, testing and unclear requirements can absorb the time saved."
  - q: "Why do reports on AI coding productivity disagree?"
    a: "They measure different things under different conditions: isolated tasks or real projects, new code or mature systems, junior or senior developers, perceived speed or recorded time. Each of those choices changes the result."
  - q: "What is the best way to measure the impact in our team?"
    a: "Record a baseline for lead time, defects found after release and time spent in review, introduce the tools on real work for a defined period, and compare the same measures. Supplement the numbers with a review of a sample of changes."
  - q: "Can AI tools make a team slower?"
    a: "Yes, in some conditions. Large generated changes take longer to review, plausible but wrong code takes time to debug, and code merged without understanding creates rework later."
---

The AI coding tools productivity impact is one of the most debated questions in software, and the public figures on it point in different directions. Some reports describe large gains and others find small or negative effects. This article does not add another number. It explains why the AI coding tools productivity impact differs so much from one team to another, which measures mislead, which hold up, and how a company can evaluate the effect on its own work.

## Where development time goes

A feature passes through several stages before it reaches users:

1. understanding the requirement and resolving ambiguities
2. designing the change
3. writing the code
4. writing and running tests
5. code review
6. fixing what review and testing found
7. integration, deployment and verification

AI coding tools act most directly on the third and fourth stages. They help with parts of the others. If writing code accounts for a minority of the total elapsed time on a feature, then even a large acceleration of that stage produces a modest change in the whole.

The remaining stages can also become the bottleneck. When developers produce changes faster, the review queue grows. If reviewers are already stretched, work waits longer for approval than before, and the lead time for a feature does not improve. A realistic assessment looks at the full path from request to release.

## Why results vary

Four factors explain most of the disagreement in what teams observe.

**Type of task.** Generating a standard data entry screen, a set of unit tests or a conversion between formats is fast and reliable. Diagnosing an intermittent fault in a distributed system or implementing a rule that depends on unwritten business knowledge benefits far less. A team whose work is mostly of the first kind sees a larger effect.

**State of the codebase.** A consistent, well-tested codebase with clear conventions gives a model good examples to follow and gives the team a quick way to verify output. A tangled codebase with weak tests produces suggestions that fit poorly and are hard to check.

**Experience of the developer.** Experienced engineers specify tasks more precisely and detect flawed solutions sooner. Less experienced developers may produce code faster and spend longer finding out why it does not work, or may not notice that it is wrong.

**How the tool is used.** Small, well-defined requests with tests produce usable results. Large, vague requests produce code that needs substantial rework.

## Measures that mislead

| Measure | Why it misleads |
| --- | --- |
| Lines of code written | More code is not more value, and generated code tends to be verbose |
| Suggestions accepted | Acceptance says nothing about whether the code was correct or kept |
| Number of commits or pull requests | Easily inflated, unrelated to outcome |
| Self-reported speed | People are unreliable judges of how long work took them |
| Time on an isolated exercise | A short task with a clear answer is unlike work in a real system |

These measures are popular because they are easy to collect. They describe activity, and activity can increase while delivery stays the same.

## Measures that hold up

The following measures connect to outcomes the business cares about.

- **Lead time.** The elapsed time from the start of work on a change to its release. This is the measure a client or internal customer experiences.
- **Defects after release.** Problems found in production, relative to the amount of work shipped.
- **Rework.** The share of recently written code that is modified or removed shortly afterward. A rise suggests code is being merged before it is right.
- **Review time.** How long changes wait for review and how long review takes.
- **Scope delivered per period.** Completed, accepted features, compared over periods of similar work.

No single measure is sufficient. Lead time can fall while defects rise, which is a transfer of cost and not a gain. The measures should be read together.

## Quality and maintenance

The discussion of AI impact on coding often stops at the moment the code is written. Software costs continue long after that. A system that is fast to build and hard to change is expensive over its life.

Three effects deserve attention. Generated code can duplicate logic that already exists elsewhere in the system, because the model did not see it. Code that the team did not write line by line is understood less deeply, which slows future changes. Tests generated alongside the code may confirm what the code does and miss what it should do.

These effects are manageable through consistent structure, strict review and tests derived from requirements. They need to be managed deliberately, and they are part of any honest account of productivity. The cost side of the question is examined in [AI coding tools cost analysis](/blog/ai-coding-tools-cost-analysis).

## Running your own evaluation

A company can reach a sound conclusion for its own context in a few months.

1. **Record a baseline.** Collect lead time, post-release defects and review time for the period before adoption.
2. **Choose real work.** Use the tools on normal projects, not on a demonstration task.
3. **Run for long enough.** The first weeks include a learning period and are not representative.
4. **Compare similar work.** A quarter of new development and a quarter of maintenance are not comparable.
5. **Review a sample.** Have senior engineers examine a selection of AI-assisted changes for correctness, clarity and fit with the system.
6. **Ask the team.** Developers can say where the tools helped and where they wasted time, which the numbers will not show.

The result is the AI coding tools productivity impact for that team, on that codebase. That is more useful than a general figure, because the general figures were produced under conditions that may not resemble yours.

## What a software buyer should take from this

A company commissioning software does not experience its supplier's productivity directly. It experiences the price, the delivery date and the quality of the system. Those are the terms in which a supplier's use of AI should show up.

A vendor billing by the hour has little reason to pass efficiency on to the client. A vendor that commits to a fixed scope and price carries the delivery risk itself, so any real gain in efficiency is reflected in what it can commit to. Questions worth asking a supplier include how AI output is reviewed, what tests are delivered with the system, and who owns the code at the end. The pricing model is discussed in [fixed scope, fixed price software](/blog/fixed-scope-fixed-price-software).

## How this applies to our work

Kadmoon's delivery combines two sources of speed. The first is a proven base, roughly half of each system already built, which removes work entirely for the common parts of business software. The second is advanced AI doing the heavy lifting on the tailored part, with senior engineers reviewing every step. The base matters as much as the AI: it gives generated code a consistent structure to follow, which addresses the codebase factor described above. The method is described in [AI in custom software delivery](/blog/ai-in-custom-software-delivery).

We state the outcome as a commitment and not as a productivity claim: a fixed scope agreed in writing before work starts, delivered in up to two months. Each system has an implementation fee and then a monthly subscription, hosted and operated by Kadmoon, as explained on the [pricing](/pricing) page. This applies to the [internal tools](/services/internal-tools), CRM, ERP and other systems we build. The steps are in [how we work](/method).

If you are weighing a build and want to understand how the timeline is achieved, [book a 30-minute call](/contact).
