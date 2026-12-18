---
title: "Vendor lock in and code ownership: who owns your software"
description: "How vendor lock in happens with custom software, how client-owned and vendor-hosted arrangements differ, and what to check in the contract before the build."
category: "Custom Software"
primaryKeyword: "vendor lock in"
tags: ["vendor lock in", "software intellectual property", "source code ownership", "source code escrow"]
takeaways:
  - "Custom software is delivered under two main arrangements: the code is assigned to the client, or the vendor keeps the code, hosts the system and licenses it."
  - "Vendor lock in comes from terms that were never written down: who owns the code, who owns the data, where the system runs and what the recurring fees cover."
  - "In a vendor-hosted arrangement, the buyer is protected by owning its data and being able to export it on request, including when the contract ends."
faqs:
  - q: "If a developer builds custom software for us, don't we automatically own it?"
    a: "Not necessarily. Ownership depends on the contract. Some arrangements assign the code to the client, and others keep the intellectual property with the developer, who hosts the system and licenses it. It is worth confirming in writing, before the build starts, who owns the code and who owns the data."
  - q: "What is the risk of not owning the code?"
    a: "You depend on the vendor for changes, pricing and continuity. That is the normal position with any hosted or licensed software. The risk is managed through the contract: your data belongs to you, it can be exported in a usable format whenever you ask, and the recurring fees and what they cover are written down."
  - q: "What exactly do we get at handover?"
    a: "It depends on the arrangement. When the contract assigns the code, you receive the source code and the documentation needed to run and extend it. When the vendor hosts and licenses the system, you receive access to the running system, user documentation and the right to export your data."
  - q: "What do you mean by vendor lock-in?"
    a: "Vendor lock-in is the situation in which a company cannot move away from a supplier without high cost or disruption. With software, it happens when the supplier controls something the company depends on and the contract gives the company no way out, most often data that cannot be exported in a usable format."
  - q: "What is a SaaS vendor?"
    a: "A SaaS vendor is a company that provides software as a service. The vendor hosts and maintains the application, and customers use it over the internet for a recurring fee. The customer owns its data but not the software, so the practical questions are how the data can be exported and what happens if prices or terms change."
---

When you pay for custom software, it is reasonable to assume you own it. That is not always the case. Ownership depends on how the work is set up and what the contract says. Vendor lock in appears when those terms were never made explicit, and the difference matters most later, when you want to change something or change who maintains the system.

## What ownership actually means

Ownership of a software system has separate parts, and a contract can assign each one differently:

- **The source code.** Either it is assigned to the client, or the vendor keeps it and licenses the system.
- **The data.** The records the company enters and produces in the system.
- **The environment.** Where the system runs and who operates it: the client's own cloud account, or the vendor's infrastructure.
- **The documentation.** What is written down about how the system works and how it is run.

A buyer who knows the answer for each part knows what it holds, what it licenses and what leaving would involve.

## The common alternatives

Custom software is usually delivered under one of two arrangements:

- **Client-owned code.** The contract assigns the code to the client, and the system runs in the client's environment. The client can change developers or bring maintenance in-house. It also takes on the operation: hosting, monitoring, backups, security updates and support have to be done by its own staff or by a contractor.
- **Licensed and vendor-hosted.** The vendor keeps the code, hosts and operates the system, and licenses it for a recurring fee. The client does not run infrastructure or maintain the software. It depends on the vendor for changes and continuity, so the terms on data and fees carry the weight.

Neither arrangement is lock in by itself. Lock in happens when the company cannot leave without losing its records, or when it discovers the terms only after a disagreement.

## Why it protects you

What protects the buyer differs between the two arrangements.

With client-owned code, the protection is the code and the documentation. If the relationship ends, another developer or an internal team can continue, provided the documentation is good enough to do so.

With a licensed and vendor-hosted system, the protection is the data. The contract should state that the data belongs to the client, that it can be exported in a documented, usable format whenever the client asks, and that this includes the end of the contract. With those terms, the company can move its records to another system if it has to.

## Check it before you start

Avoiding vendor lock in is decided by the contract, so it is worth confirming before the build, not after. Before you commit, check that the agreement states:

- who owns the source code;
- that the data is yours, and how and in what format it can be exported, including when the contract ends;
- where the system runs and who operates it;
- what the recurring fees cover and how they change;
- what documentation is part of the delivery.

Kadmoon states its model before the build. Kadmoon hosts and operates each system and licenses it for an implementation fee and a monthly subscription, and the source code belongs to Kadmoon. The client owns its data and can export it whenever it asks, including when the subscription ends. The monthly fee covers hosting, monitoring, backups, security updates, support and new versions. The model is explained on the [pricing](/pricing) page.

If you want to see the terms for a system of your own, [book a 30-minute call](/contact). We will scope it, price it, and set out exactly what you own and what you license.
