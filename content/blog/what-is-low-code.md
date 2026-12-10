---
title: "What is low code: how it works, where it fits and where it stops"
description: "What is low code, explained for business readers: how the platforms work, what they build well, their limits and costs, and when custom code fits better."
category: "Custom Software"
primaryKeyword: "what is low code"
tags: ["what is low code", "low code dev platform", "low code platform", "low code no code"]
takeaways:
  - "Low code is a way of building software in which most of the application is assembled from visual components and configuration, with hand-written code used only for the parts the platform does not provide."
  - "It works best for internal applications with standard patterns, such as forms, approvals and record tracking, used by a known group of employees."
  - "The costs to weigh are per-user licensing, dependence on the platform vendor, and the difficulty of building anything the platform's designers did not anticipate."
faqs:
  - q: "What is low code in simple terms?"
    a: "It is a method of building applications by arranging prebuilt parts, such as forms, tables and workflow steps, in a visual editor. Code is still written for special logic and integrations, but far less than in traditional development."
  - q: "What is the difference between low code and no code?"
    a: "No-code tools are aimed at people with no programming background and offer no way, or a very limited way, to add code. Low-code platforms are aimed at developers and technical staff, and allow custom code where the visual tools are not enough. Many products sit somewhere between the two."
  - q: "Is low code suitable for large or critical systems?"
    a: "It can be, for systems that match the patterns the platform supports. For systems with complex transactional logic, very high volume or demanding interfaces, custom development usually gives more control. The decision should follow from the requirements, not from a general preference."
  - q: "Who owns an application built on a low-code platform?"
    a: "The company owns its data and its configuration, but the application runs only on the vendor's platform and under its license terms. This differs from custom software, where the client can own the source code and host it anywhere."
  - q: "What is high code and low-code?"
    a: "High code, also called pro code or traditional development, means programmers write the application in a programming language and control every part of it. Low code means most of the application is assembled visually from prebuilt components, with code written only where needed. High code gives more freedom and ownership, and low code gives faster delivery for standard applications."
---

The question of what is low code comes up as soon as a company looks for a faster way to build an internal application. Low code is an approach to software development in which most of an application is assembled visually from prebuilt components, and traditional code is written only where needed. This article explains how low-code platforms work, what they build well, where their limits and costs are, and how to decide between low code and custom development.

## A plain definition

Vendors describe what is low code in different terms, and the common core is the same.

In traditional development, programmers write the code for every part of an application: the screens, the business rules, the database access, the security and the deployment. A low-code platform supplies most of those parts ready-made. The builder defines the data tables in a visual editor, drags fields onto a form, draws a workflow as a diagram, and sets permissions with checkboxes. The platform generates or interprets the application from that configuration and runs it.

The word low, as opposed to no, matters. These platforms accept code for the cases configuration does not cover: a calculation, a call to an external API, a custom interface component. The builder writes less code, and still needs to think like a developer about data structure, logic and testing.

## What a low-code platform contains

Products differ, and most include the same building blocks.

- **A data layer.** Tables, fields and relationships defined visually, stored in the platform's database or connected from an external one.
- **An interface designer.** Screens and forms built by placing components, often with responsive layouts for mobile.
- **A workflow or process designer.** Steps, conditions, approvals and notifications arranged as a flow.
- **Connectors.** Prebuilt links to common services such as email, storage, accounting packages and CRM products.
- **Security and user management.** Roles and permissions, usually tied to the company's identity provider.
- **Hosting and deployment.** The platform runs the application, so there are no servers to manage.
- **Extension points.** Places where code can be added: formulas, scripts, custom components or API calls.

A low code dev platform is, in effect, a prebuilt application framework with a visual editor on top. Examples of the category include Microsoft Power Apps, OutSystems and Mendix. The article on choosing a [low-code platform](/blog/low-code-platform) covers selection criteria.

## Who builds with it

Two groups use these tools, with different results.

**Professional developers** use low code to deliver standard applications faster. They bring the habits that keep software maintainable: a designed data model, naming conventions, testing, and separate environments for development and production.

**Business staff with technical aptitude**, often called citizen developers, build tools for their own teams. This can remove a backlog of small requests from the IT department. It also produces applications that nobody else understands, built on personal accounts, with company data in them. Companies that encourage this need rules about what may be built, where, and who supports it.

## Where low code fits well

The approach is strongest when the application follows patterns the platform was designed for.

- **Forms and approvals.** Expense requests, purchase requests, time off, access requests.
- **Record tracking.** Assets, incidents, inspections, contracts, simple case management.
- **Replacing spreadsheets and email processes.** A shared workbook that has become a system is a good candidate.
- **Departmental applications.** A defined group of internal users, moderate data volume, and requirements that a form, a list and a workflow can express.

In these cases the speed claim is real: the screens, security and hosting already exist, and the work is mostly defining data and rules.

## Where it stops

An explanation of what is low code is incomplete without its constraints.

**Requirements outside the platform's patterns.** Every platform makes the common case easy and the uncommon case hard. A complex pricing engine, an interface optimized for rapid data entry, or an unusual data structure can take longer on the platform than in code, because the builder is working around the tool.

**Licensing that grows with use.** Most platforms charge per user, per application or by usage. An application for twenty employees and the same application for two thousand people, or for external customers, are very different costs. Model the licensing for the expected number of users over several years before starting.

**Dependence on the vendor.** The application exists only on the platform. If the vendor changes prices, retires a feature or changes its terms, the options are to accept or to rebuild elsewhere. Data can be exported. The application logic generally cannot be moved.

**Performance and scale.** Platforms impose limits on data volume per query, on request rates and on execution time. These limits are reasonable for departmental use and can be a barrier for high-volume operations.

## Low code and custom code compared

| Factor | Low code | Custom code |
|---|---|---|
| Speed for standard patterns | High | Moderate, higher when starting from a prebuilt base |
| Flexibility | Bounded by the platform | Unrestricted |
| Ongoing cost | Platform licenses, usually per user | Hosting and maintenance |
| Ownership | Configuration on the vendor's platform | Source code owned by the client, if the contract says so |
| Skills needed | Platform knowledge | Software engineering |
| External users at scale | Often costly or restricted | No per-user constraint from the tooling |
| Fit for complex logic | Limited | Strong |

Neither column is better in general. The right choice depends on the application.

## How to decide

Work through these points for the specific application:

1. **Fit with forms, records and workflows.** If the requirements match these patterns, low code is a strong candidate.
2. **The users and their number.** Internal and limited favors low code. External or very numerous users change the licensing picture.
3. **Platforms already licensed.** If the tools are already paid for and the data is already there, the case for using them is stronger.
4. **How unusual the logic or the interface is.** The more specific to the business, the more custom code is worth.
5. **Lifespan and rate of change.** A core system that will evolve for a decade deserves an architecture the company controls.
6. **Maintenance.** A platform application needs someone who knows the platform. Custom software needs access to engineers.

Many companies end up with both: low code for departmental processes and custom software for the systems that carry the operation. The reasoning is the same as in any [build vs buy software](/blog/build-vs-buy-software) analysis.

## Where Kadmoon fits

Kadmoon is a US custom-software company that works on both sides of this line. For companies on Microsoft 365, it builds business applications on SharePoint, Power Apps and Power Automate in the client's own tenant, with custom code where the platform reaches its limit, as described under [Microsoft solutions](/services/microsoft-solutions). For systems that do not fit a platform, it builds custom CRM, ERP and [internal tools](/services/internal-tools) from a proven base that is roughly half built, which is how custom work is delivered in up to two months.

In both cases the scope and the price are fixed before work starts, from $15,000 to $100,000, and the client owns the code. Kadmoon charges no per-seat license of its own, and any platform licensing remains separate. See [pricing](/pricing) for how a scope becomes a price.

To discuss an application and whether it belongs on a platform or in custom code, [book a 30-minute call](/contact).
