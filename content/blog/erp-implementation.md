---
title: "ERP implementation: phases, roles and where projects go wrong"
description: "A practical guide to ERP implementation: the phases from scoping to go-live, who does what, data migration, cutover options and causes of overruns."
category: "ERP"
primaryKeyword: "erp implementation"
tags: ["erp implementation", "erp system implementation", "implementation of an erp system", "erp migration", "custom erp"]
takeaways:
  - "An implementation has six phases: scope, process design, configuration or build, data migration, testing and training, and cutover with a support period."
  - "Most overruns come from decisions made late: unclear scope, dirty data found during migration, and customizations requested after configuration has started."
  - "The client's own roles (a sponsor, a project owner and one key user per area) determine the outcome as much as the vendor does."
faqs:
  - q: "How long does an ERP implementation take?"
    a: "It varies with the product, the number of modules and sites, and the amount of customization. Projects for packaged suites are commonly planned in months. A Kadmoon build has a fixed scope and is delivered in up to two months."
  - q: "What is the difference between a big bang and a phased go-live?"
    a: "In a big bang, every module and site starts on the same day and the old system is switched off. In a phased go-live, modules or sites start in sequence. Phasing lowers risk and requires temporary integrations between old and new."
  - q: "Who should lead the project inside the company?"
    a: "A project owner from operations or finance with authority to decide how processes will work, supported by an executive sponsor. Leading it from IT alone tends to leave process decisions unmade."
  - q: "What is the most underestimated part of the work?"
    a: "Data migration. Cleaning, mapping and verifying customers, items, open orders and balances takes more time than most plans allow, and it depends on people who know the data."
  - q: "What is the ERP implementation lifecycle?"
    a: "It is the sequence of phases an ERP project passes through. A common version has six: scope and selection, process design, configuration or build, data migration, testing and training, and cutover with a support period. Vendors and consultancies use different names and counts, but the same work appears in each version, and data migration usually runs in parallel with the other phases."
  - q: "Is ERP still a thing?"
    a: "Yes. ERP systems remain the core record system for finance, purchasing, inventory, sales and production in most mid-sized and large companies. What has changed is delivery: many are now offered as cloud subscriptions, and companies often combine a smaller ERP core with specialized or custom applications connected through integrations."
  - q: "What are the five ERP modules?"
    a: "There is no fixed list of five, because vendors divide their products differently. The modules most often named are finance and accounting, purchasing, inventory, sales and order management, and production or manufacturing. Human resources, CRM, warehouse management and project accounting are also common modules, depending on the product and the industry."
---

ERP implementation is the project that takes a company from its current systems to a working ERP: deciding the scope, designing the processes, configuring or building the software, moving the data, training people and switching over. The software is only one part of an ERP implementation. Most of the effort and most of the risk sit in decisions about how the company will work and in the quality of its data. This article describes the phases, the roles, the cutover options and the usual causes of delay.

## The six phases

**1. Scope and selection.** The company defines which processes and sites are included, what the system must do in each, and which product or approach will be used. The output is a written scope with priorities. Anything left vague here becomes a change request later.

**2. Process design.** For each process (quote to cash, purchase to pay, plan to produce, record to report), the team decides how it will run in the new system. This is where the gap between the product's standard flow and the company's practice appears. Each gap has three possible answers: change the practice, configure the product, or customize it.

**3. Configuration or build.** The system is set up: chart of accounts, items, warehouses, price lists, approval rules, document layouts, user roles and integrations. In a custom build, this is the development phase.

**4. Data migration.** Master data (customers, suppliers, items, bills of materials) and open transactions (orders, invoices, stock, balances) are extracted, cleaned, mapped and loaded. Migration is rehearsed more than once before the real load.

**5. Testing and training.** Key users run complete scenarios with migrated data, including month-end and the unusual cases. Training follows the roles people will have, using the company's own data.

**6. Cutover and support.** The old system is frozen, final data is loaded, balances are verified and the new system starts. A support period follows, with the project team available to fix issues quickly.

## Who does what

The implementation of an ERP system fails more often for lack of client roles than for lack of vendor skill.

- **Executive sponsor.** Decides priorities, removes obstacles and settles disputes between departments.
- **Project owner.** Runs the project inside the company day to day and has authority over process decisions.
- **Key users.** One per area (sales, purchasing, warehouse, production, finance). They define requirements, test and train their colleagues. Their time has to be freed from daily work.
- **Vendor or partner team.** Configures or builds, migrates data and guides the method.
- **Data owner.** A named person responsible for the quality of each data set.

Some companies also hire independent ERP implementation consulting to represent their side in selection and project management, which helps when the internal team has never run this kind of project.

## Data migration in practice

Migration deserves its own plan. The practical sequence is:

1. Decide what will be migrated. Open transactions and current master data are needed. Years of history are usually better kept in the old system as a read-only archive or in a reporting database.
2. Clean at the source. Merge duplicate customers, retire obsolete items, fix units of measure.
3. Map every field, including the ones that have no destination.
4. Load into a test environment and reconcile: record counts, stock value, receivables and payables totals against the old system.
5. Repeat until the reconciliation is exact, then schedule the final load.

The article on [ERP migration](/blog/erp-migration) covers this in detail, and [migrating off a legacy system](/blog/migrating-off-a-legacy-system) covers the case where the old system has little documentation.

## Choosing the cutover approach

| Approach | How it works | Main risk |
| --- | --- | --- |
| Big bang | All modules and sites start together | Any serious problem affects the whole company at once |
| Phased by module | Finance first, then inventory, then production, for example | Temporary integrations between old and new systems |
| Phased by site | One site or business unit starts, others follow | A long period with two ways of working |
| Parallel run | Old and new systems run together for a period | Double data entry, which staff rarely sustain for long |

The cutover date should avoid month-end, peak season and periods when key users are absent.

## Where projects go wrong

- **Scope that grows.** Requirements discovered in testing are added without adjusting time or budget.
- **Customization by default.** Every difference from the standard is coded, which raises cost and complicates upgrades. Each customization should need a business reason.
- **Testing with clean sample data.** Problems appear only when real, imperfect data is used.
- **Training too early or too generic.** People forget what they learned weeks before go-live on data that is not theirs.
- **No plan for the first weeks.** Errors in the first days are normal. Without a fast support channel, users return to spreadsheets.
- **Reports left for later.** Management loses visibility exactly when the change makes it most needed.

The cost side of these risks is covered in [ERP implementation cost](/blog/erp-implementation-cost).

## How a custom build changes the project

In a packaged ERP system implementation, much of the work is fitting the company to the product and deciding what to customize. In a custom build, the process design is the specification and the system is built to it. The gap analysis disappears, and the scope definition has to be more precise, because nothing exists by default.

A packaged product remains the right choice when the company's processes are standard and it wants to adopt the product's way of working. It also carries a design proven across many companies, which matters in finance and tax.

Kadmoon builds a [custom ERP](/services/erp) with a method designed to remove the usual causes of overrun. The scope is written and agreed first, and the [price is fixed](/pricing) against it, from $15,000 to $100,000. The build starts from a proven base with roughly half already built, so the project time goes into the client's specific processes, integrations and migration. Advanced AI does the heavy lifting and senior engineers review every step. Delivery takes up to two months, in the client's environment, and the client owns the code with no per-seat license. Each step has a gate, described in [how we work](/method), and the reasoning behind fixed terms is in [fixed scope, fixed price software](/blog/fixed-scope-fixed-price-software).

If you are planning an implementation and want a second opinion on scope and approach, [book a 30-minute call](/contact). We will tell you whether your case fits a packaged product or a build.
