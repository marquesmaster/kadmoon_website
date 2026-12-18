---
title: "How to build web app software: decisions before the code"
description: "A practical guide for companies that need to build web app software: defining scope, choosing a route, the build stages and the common ways projects fail."
category: "Websites"
primaryKeyword: "build web app"
tags: ["build web app", "how to build web app", "web app", "web application development"]
takeaways:
  - "Most of what determines whether a web app succeeds is decided before development starts: who uses it, what records it holds and what the first version leaves out."
  - "A web app has a predictable set of parts, including accounts, permissions, data, business rules, integrations and hosting, and each one needs an explicit decision."
  - "The three practical routes are a no-code tool, an in-house team and an outside builder, and the right one depends on how specific the process is and how long the app must last."
faqs:
  - q: "What is the first step to build a web app?"
    a: "Write down who will use it, what each type of user needs to do, and what records the app must keep. That document, even at two pages, is what every later decision is checked against."
  - q: "How long does it take to build a web app?"
    a: "It depends on scope. A focused internal tool is shorter work than a customer-facing product with payments and integrations. Kadmoon delivers fixed-scope web apps in up to two months because each build starts from a base that is roughly half complete."
  - q: "Can a web app be built without code?"
    a: "Yes, for simple cases. No-code tools suit forms, basic databases and simple workflows. They become limiting when the app needs complex rules, heavy integrations, fine-grained permissions or performance at volume."
  - q: "Do I need a mobile app as well as a web app?"
    a: "Often not at first. A responsive web app works in the browser on phones, tablets and computers. A native mobile app is justified when the app needs device features or offline use beyond what a browser provides."
  - q: "Are PWA still a thing?"
    a: "Yes. Progressive web apps are still supported by the main browsers and remain a valid way to give a web app an installable icon, offline behavior and notifications without publishing to an app store. Support for individual features varies by browser and operating system, so the required features should be tested on the target devices."
  - q: "Can ChatGPT create a web app?"
    a: "It can generate working code for parts of a web app, and for a simple one it can produce most of it. Someone still has to define the requirements, review the code, set up hosting, the database, authentication and security, and test the result. For a business system, the generated code is a starting point."
  - q: "Can I build a web app for free?"
    a: "You can start for free. Open source frameworks and databases cost nothing to use, and many hosting providers and no-code tools have free tiers that are enough for a prototype. A web app used by a business has real costs: the time to build it, hosting at production capacity, and maintenance."
---

A company that decides to build web app software for its customers or its own staff faces a set of decisions long before anyone writes code. A web app is software that runs in the browser and lets users sign in, enter data and complete tasks, in contrast to a site that only presents information. This article covers how to define what to build, the parts every such application contains, the routes for getting it built, the stages of the work and the mistakes that most often cause delay.

## Start with users, tasks and records

Three lists define a web app better than any description of features.

The first is the list of user types. A scheduling app for a service company might have dispatchers, technicians, customers and an administrator. Each sees different screens and has different permissions.

The second is the list of tasks each user type must complete. A dispatcher assigns jobs. A technician views the day's jobs and marks them complete. A customer requests a visit and sees its status.

The third is the list of records the app holds and how they relate. Customers have locations. Locations have jobs. Jobs have a technician, a status, notes and photos.

With these lists written, the scope can be discussed concretely. Each proposed feature either supports a task on the list or it does not. Our articles on [software requirements](/blog/software-requirements) and on writing a [scope of work](/blog/scope-of-work) describe how to take this further.

## Decide what the first version excludes

The first version should do a small number of tasks completely. A common error is to include every idea, which delays launch and buries the important functions among minor ones.

A workable method is to sort tasks into those the app is useless without, those that make it better, and those that can wait. The first version contains the first group and a careful selection from the second. The remaining items are recorded for later, so the data model can allow for them without building them now.

## The parts every web app has

Whatever the subject, a web app needs decisions on the same components.

| Component | The decision to make |
|---|---|
| Accounts and sign-in | Email and password, single sign-on, or both, and how accounts are created |
| Roles and permissions | What each user type may see and change |
| Data model | The records, their fields and their relationships |
| Business rules | Calculations, validations, approvals and status changes |
| Interface | Screens for each task, on the devices users actually have |
| Integrations | Payments, email, accounting, maps or other systems the app must exchange data with |
| Notifications | What triggers a message, to whom, by which channel |
| Reporting | The lists, totals and exports that users and managers need |
| Hosting and operations | Where it runs, backups, monitoring and who responds to problems |
| Security | Encryption, access control, audit logging and testing |

People asking how to build web app projects tend to think first about the interface. In practice, the data model and the business rules take the most thought, and errors in them are the most expensive to correct later. Security deserves its own attention and is covered in [web app security](/blog/web-app-security).

## Three routes to getting it built

**No-code and low-code tools.** These let a non-programmer assemble an app from forms, tables and prebuilt logic. They are a good choice for a simple internal tool or for testing an idea. Their limits appear with complex rules, unusual integrations, large data volumes or strict permission requirements. The app also lives on the vendor's platform under its pricing.

**An in-house team.** Hiring developers gives the most control and suits a company for which the app is the product and will be developed continuously. It requires recruiting, management and time before anything ships.

**An outside builder.** An agency or software company builds the app under contract. The quality of the result depends heavily on how the scope is defined and on who owns the code at the end. Fixed-scope, fixed-price arrangements move the risk of overruns to the builder, as explained in [fixed scope, fixed price software](/blog/fixed-scope-fixed-price-software).

There is also the option not to build. If a packaged product already does the job, using it is faster and carries less risk. Building is justified when the process is specific to the company or when the app itself is what the company sells.

## The stages of a build

1. **Discovery.** The lists of users, tasks and records are turned into a specification, with screens sketched and rules written out.
2. **Design.** The data model and the interface are designed. Users review the screens before they are built.
3. **Development.** The application is built in increments that can be demonstrated, so misunderstandings surface early.
4. **Testing.** Each task is tested against the specification, including error cases and permissions.
5. **Data and integration.** Existing data is migrated and connections to other systems are verified with real records.
6. **Launch.** The app is deployed to production, users are trained, and the first weeks are monitored closely.
7. **Operation.** Backups, updates and small improvements continue for as long as the app is in use.

Skipping the first stage does not save time. It moves the same decisions into development, where changing them costs more.

## Common mistakes

- Starting development from a verbal description, with no written scope.
- Designing screens before deciding what records the app holds.
- Leaving permissions until the end, then finding the data model cannot support them.
- Treating data migration as a minor task.
- Testing only the expected path and not what happens when input is wrong.
- Signing a contract that leaves the code with the builder.
- Launching with no plan for who maintains the app.

## How Kadmoon builds web apps

Kadmoon builds [websites and web apps](/services/web-apps) from a proven base, roughly half already built. The remaining half is tailored to the client's users, tasks and rules. Advanced AI does the heavy lifting in development, and senior engineers review every step. That combination is why a complete application can ship in up to two months.

Scope is fixed before work begins. Each app has an implementation fee and then a monthly subscription, with a base per system and an amount per active user, as explained on the [pricing](/pricing) page. Kadmoon hosts and operates the app, and the client owns its data. Each stage has a gate, described in [how we work](/method).

If you are planning to build web app software and want to test the scope before committing, [book a 30-minute call](/contact). We will go through your users, tasks and records and tell you what a first version should contain and whether a packaged product would serve you instead.
