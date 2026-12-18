---
title: "Vendor lock in and code ownership: who owns your software"
description: "How vendor lock in happens with custom software: you pay for the build but do not control it. What code ownership means in practice and how to check it."
category: "Custom Software"
primaryKeyword: "vendor lock in"
tags: ["vendor lock in", "software intellectual property", "source code ownership", "source code escrow"]
takeaways:
  - "Owning the code means you have the source, it runs in your environment, and you can change vendors or developers without rebuilding from scratch."
  - "The common alternatives, a platform you rent or a build you cannot take elsewhere, leave you dependent on one vendor for changes, pricing, and continuity."
  - "Ownership is a contract and a handover, not a promise. Check that the source code, the documentation, and the environment are yours before you start."
faqs:
  - q: "If a developer builds custom software for us, don't we automatically own it?"
    a: "Not necessarily. Ownership depends on the contract. Some arrangements keep the intellectual property with the developer, or build on a platform you can only rent, so you paid for the work but cannot take it elsewhere. It is worth confirming ownership in writing before the build starts."
  - q: "What is the risk of not owning the code?"
    a: "You depend on one vendor for every change, their pricing, and their continuity. If they raise prices, slow down, or stop operating, you have limited options, because the system cannot easily move. Ownership removes that dependency."
  - q: "What exactly do we get at handover?"
    a: "When the contract transfers ownership, the full source code, the system running in your own environment, and the documentation needed to run and extend it. That is what lets another developer, or your own team, take it forward without rebuilding it."
  - q: "What do you mean by vendor lock-in?"
    a: "Vendor lock-in is the situation in which a company cannot move away from a supplier without high cost or disruption. With software, it happens when the supplier controls something the company depends on, such as the source code, the hosting accounts, the data format or the knowledge of how the system works."
  - q: "What is a SaaS vendor?"
    a: "A SaaS vendor is a company that provides software as a service. The vendor hosts and maintains the application, and customers use it over the internet for a recurring fee. The customer owns its data but not the software, so the practical questions are how the data can be exported and what happens if prices or terms change."
---

When you pay for custom software, it is reasonable to assume you own it. That is often not the case. Ownership depends on how the work is set up and what the contract says, and a lot of arrangements leave you paying for a system you cannot fully control. The result is vendor lock in: the difference matters most later, when you want to change something or change who maintains it.

## What ownership actually means

Owning the software means three concrete things:

- You have the source code, not just access to a running application.
- The system runs in your own environment, not only on the builder's infrastructure.
- You have the documentation needed for someone else to run and extend it.

With those three, you can change developers, bring maintenance in-house, or move the system, without rebuilding it. Without them, you have paid for the work but not for control of it.

## The common alternatives

Two arrangements leave you without ownership, and both are common:

- **A platform you rent.** The software is built on a proprietary platform you pay to keep using. The features are there, but you cannot take the system off the platform, and you are exposed to its pricing and its future.
- **A build you cannot move.** The software is custom, but the contract keeps the intellectual property with the developer, or the system is tied to their infrastructure. You can use it, but only through them.

Both are forms of vendor lock in. In both cases you depend on one vendor for every future change, for the price of those changes, and for the vendor continuing to operate. That dependency is fine while the relationship is good and expensive when it is not.

## Why it protects you

Ownership is a form of insurance. It means a disagreement over price, a drop in responsiveness, or the vendor going out of business does not strand your system. You can take the code to another developer, or to your own team, and carry on.

It also keeps the leverage balanced. A vendor who knows you cannot leave has little reason to stay competitive on price or speed. A vendor who hands you the code has to earn the next piece of work on its merits.

## Check it before you start

Avoiding vendor lock in is decided by the contract and delivered by the handover, so it is worth confirming before the build, not after. Before you commit, check that the agreement gives you the source code, that the system will run in [your own environment](/services), and that the documentation is part of the delivery.

Kadmoon works under a different model and states it before the build. Kadmoon hosts and operates each system and licenses it for an implementation fee and a monthly subscription, and the source code belongs to Kadmoon. The client owns its data and can export it whenever it asks, including when the subscription ends. The monthly fee covers hosting, monitoring, backups, security updates, support and new versions. The model is explained on the [pricing](/pricing) page.

If you want to see the terms for a system of your own, [book a 30-minute call](/contact). We will scope it, price it, and set out exactly what you own and what you license.
