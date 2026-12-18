---
title: "Low code platform: what it is, how to evaluate one, and its limits"
description: "What a low code platform is, the categories on the market, how to evaluate one on data, licensing, governance and exit, and when custom software fits better."
category: "Custom Software"
primaryKeyword: "low code platform"
tags: ["low code platform", "low code dev platform", "low code app development platform"]
takeaways:
  - "A low code platform trades flexibility and ownership for speed: applications are assembled from visual components and run only on the vendor's runtime."
  - "The evaluation should focus on the data model, the licensing model at your real user count, governance, and what you could take with you if you left."
  - "Low code suits internal, form-based applications with employee users. Core systems, external users and complex logic usually favor custom software built for the company."
faqs:
  - q: "What is a low code platform?"
    a: "It is a product for building applications mostly through visual tools, such as a screen designer, a data modeler and a workflow editor, with code needed only for the parts the visual tools cannot express. The platform also hosts and runs the applications."
  - q: "Who uses low code platforms?"
    a: "Two groups. Business users with technical aptitude build departmental apps for their own teams. Professional developers use the same platforms to deliver internal applications faster than with conventional code."
  - q: "What are the disadvantages of a low code platform?"
    a: "The main ones are licensing that grows with users or usage, dependence on the vendor's runtime, limits on interface and logic, difficulty with testing and version control, and uncontrolled growth of apps when there is no governance."
  - q: "Can an application be moved off a low code platform later?"
    a: "The data can usually be exported. The application itself generally cannot, because screens and logic are stored in the platform's own format. Leaving a platform normally means rebuilding the application."
  - q: "Can ChatGPT build me an app?"
    a: "ChatGPT and similar AI assistants can generate working code for parts of an application, and for simple complete apps, from a written description. They do not by themselves host, secure, test or maintain the application. Someone still has to run the code, check it, connect it to data and keep it working, so for a business application the output needs review by an engineer."
---

A low code platform is a product that lets people build business applications mostly through visual tools, with handwritten code reserved for the parts those tools cannot express. The vendor supplies the designer, the hosting, the security framework and the connectors, and the customer assembles applications on top. This article explains what a low code platform contains, the categories on the market, how to evaluate one, the limits that appear after the first applications are live, and how the option compares with packaged software and custom development.

## What a platform contains

Products differ, but most include the same building blocks:

- **A data layer.** A place to define tables and relationships, either the platform's own database or connections to external ones.
- **A screen designer.** Forms, lists and dashboards built by placing components and binding them to data.
- **A logic layer.** Formulas, rules and visual workflows for validation, calculations and process steps.
- **Connectors.** Prebuilt links to common products and a way to call other APIs.
- **A runtime.** The hosted environment where applications execute, with sign-in, permissions and auditing.
- **Administration.** Environments, deployment between them, usage monitoring and policies.

The runtime is the point to understand. An application built on a platform is a set of definitions that only that platform can execute. This is what makes development fast, and it is also what ties the application to the vendor.

## The categories on the market

The label covers products with different purposes.

- **Suite platforms.** For apps on top of an office or CRM suite the company already uses. Built by business users and IT.
- **Enterprise application platforms.** For large internal systems with professional governance. Built by development teams.
- **Internal tool builders.** For admin panels and dashboards over existing databases and APIs. Built by developers.
- **Database and spreadsheet style builders.** For trackers and lightweight team apps. Built by business users.
- **Workflow and automation platforms.** For processes and integrations between products. Built by operations and IT.

Microsoft Power Apps is an example of the first category and is licensed per user or per app. The term low code dev platform usually refers to the second and third categories, where the audience is professional developers who want to skip repetitive work. Before comparing products, decide which category your need belongs to, because products from different categories are not substitutes for each other.

## How to evaluate one

Demonstrations show a form being built in minutes. The questions that determine whether the platform will serve you are less visible.

1. **Data model.** Check whether the platform supports real relationships, transactions and constraints, and how it performs with your expected number of records.
2. **Licensing at your scale.** Model the cost with your actual numbers: all internal users, occasional users, external users, environments and data storage. Then model it again at the size you expect in three years.
3. **Limits of the visual tools.** Ask to see how a complex rule, a custom interface component and a bulk operation are implemented. Find out what the escape hatch to code looks like.
4. **Integration.** List the systems you must connect and check whether connectors exist, which are charged separately, and how errors are handled.
5. **Governance.** Look at environments, deployment pipelines, version history, access control over who can build, and monitoring of what exists.
6. **Security and compliance.** Review authentication options, permission granularity, audit logs and data residency. Requirements for regulated data must be confirmed with your compliance or legal advisers.
7. **Exit.** Establish what you can export: data, definitions, generated code or nothing. Assume the application must be rebuilt if you leave, and judge the platform with that assumption.
8. **Skills.** Identify who will build and maintain the applications, and whether people with experience on that platform can be hired.

## Where a low code platform works well

The model fits applications with these traits:

- Users are employees who already have accounts in the company's identity system.
- Screens are forms, lists and approvals.
- Data volume is moderate.
- The process is important to a department and is not the company's core differentiator.
- The company already licenses the platform as part of a suite.

Examples are equipment requests, inspection checklists, contract registers, onboarding trackers and simple case management. For these, building on a platform is faster than custom code and more fitting than forcing the process into a spreadsheet. The concept is introduced in [what is low code](/blog/what-is-low-code).

## Where the limits appear

Problems tend to show up in the second year, not the first month.

- **Licensing growth.** An application that becomes popular needs a license for every user. Opening it to field staff, contractors or customers can multiply the cost.
- **Complex logic.** Rules that would be a tested function in code become long formulas spread across screens and workflows.
- **Performance.** Platforms impose limits on queries and requests. Designs that ignore them work with test data and slow down with real data.
- **Interface constraints.** The application looks and behaves the way the platform allows. Unusual interactions range from difficult to impossible.
- **Quality practices.** Automated testing, code review and branching are weaker than in conventional development, which makes large applications risky to change.
- **Sprawl.** Without governance, a company accumulates hundreds of small apps built by individuals, some holding important data, with no owner after the builder moves on.

None of these make platforms a bad choice. They define the range in which platforms are a good choice.

## Low code, packaged software and custom software

| Question | Packaged product | Low code platform | Custom software |
| --- | --- | --- | --- |
| Fit to your process | You adapt to the product | Good for simple processes | Built for your process |
| Time to first use | Shortest | Short | Weeks to months |
| Recurring cost | Subscription per user | Platform license per user or app | Hosting and maintenance |
| Ownership | Vendor | Vendor runtime, your definitions | Set by the contract |
| Ceiling on complexity | Fixed by the product | Fixed by the platform | Set by budget and design |

When a packaged product already does what you need, buy it. A mature accounting or payroll product should not be rebuilt on any platform. When the need is a simple internal process and you already have a platform, use it. When the system is central to operations, has rules of its own, serves people outside the company or will have many users, custom software is usually the sound choice. The full reasoning is in [build vs buy software](/blog/build-vs-buy-software).

## How Kadmoon approaches the decision

The main argument for a low code platform is speed. Custom development has historically meant long projects with uncertain budgets. That gap is narrower than it was. Kadmoon builds custom [internal tools](/services/internal-tools), CRM and ERP systems starting from a proven base, roughly half already built, and tailors it to how the client works. Advanced AI does the heavy lifting and senior engineers review every step. The result is a complete system with a fixed scope, delivered in up to two months. Each system has an implementation fee and then a monthly subscription, hosted by Kadmoon, as explained on the [pricing](/pricing) page, and the client owns its data.

We also build on a platform when it is the right answer. For companies on Microsoft 365, we deliver applications on SharePoint, Power Apps and Power Automate in the client's tenant, and add custom code where the platform stops. For general reading on ownership terms in software contracts, see [who owns the code and why it matters](/blog/who-owns-the-code-and-why-it-matters).

If you are weighing a platform against a built system for a specific process, [book a 30-minute call](/contact). We will look at the users, the data and the rules, and tell you which option fits.
