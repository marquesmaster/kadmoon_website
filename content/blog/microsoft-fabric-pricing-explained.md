---
title: "Microsoft Fabric pricing explained: what you actually pay for"
description: "Microsoft Fabric is billed by capacity, not by user, which trips up teams used to per-seat software. How the F SKU model works, what pay-as-you-go and reserved capacity cost, and what sits outside the capacity bill."
category: "Data Engineering"
primaryKeyword: "microsoft fabric pricing"
date: "2026-12-05"
tags: ["Microsoft Fabric", "pricing", "capacity", "F SKU", "licensing"]
takeaways:
  - "Fabric is billed by capacity, not per user: you buy a pool of compute measured in capacity units, and everyone in the tenant shares it, which is a different model from per-seat software."
  - "Capacity comes in F SKUs that double in size, from F2 upward; pay-as-you-go bills by the hour while a one-year reservation cuts the rate by roughly 40 percent."
  - "A capacity meter runs while the capacity is on, whether or not you are using it, so pausing idle capacity is one of the simplest ways to control the bill."
  - "The capacity fee covers compute only; OneLake storage and the per-user Power BI licenses for creators are billed separately, and F64 is the size where report viewers can use a free license."
faqs:
  - q: "How is Microsoft Fabric priced?"
    a: "Fabric is priced by capacity rather than by user. You buy a capacity, which is a pool of compute measured in capacity units (CUs), and every Fabric workload in the tenant, data pipelines, the lakehouse and warehouse, and Power BI, draws from that same pool. Capacities come as F SKUs that double in size: F2, F4, F8, F16, F32, F64, and up. You can buy pay-as-you-go, billed by the hour, or reserve a capacity for a year at a lower rate. At the time of writing, pay-as-you-go runs around $0.18 per capacity unit-hour in US regions, with a one-year reservation about 40 percent cheaper, but rates change, so Microsoft's Azure pricing page and the Fabric cost calculator are the figures to trust."
  - q: "What is the difference between pay-as-you-go and reserved capacity?"
    a: "Pay-as-you-go bills the capacity by the hour and can be paused, so you pay only for the hours it runs. It suits uneven or early-stage workloads and anyone still sizing their needs. A reservation commits you to a capacity for a year in exchange for a lower rate, roughly 40 percent less at the time of writing, and it bills whether or not the capacity is paused. The common pattern is to start pay-as-you-go while you learn your real usage, then move the steady baseline to a reservation once the size is clear. You can also run a reserved baseline and handle spikes with pay-as-you-go on top."
  - q: "What is not included in the Fabric capacity price?"
    a: "The capacity fee covers compute, the processing that runs your pipelines, models, and queries. Two things sit outside it. First, OneLake storage is billed separately, by the amount of data you store, similar to other cloud storage. Second, the people who build content still need a per-user Power BI license, Pro or Premium Per User. The important threshold is F64: on an F64 or larger capacity, people who only view Power BI reports can do so with a free license, while below F64 each viewer needs a Pro or PPU license. That threshold often matters more to the total cost than the capacity rate itself, and we cover it in the guide on Fabric licensing."
  - q: "How do I estimate what Fabric will cost us?"
    a: "Start from the work, not the SKU. The capacity you need depends on how much data you move, how often you refresh, how heavy the transformations are, and how many people hit the reports at once. A sensible path is to begin on a smaller pay-as-you-go capacity or the free trial, watch the capacity metrics for real usage, and size up or down from evidence rather than guessing. Then factor in the license threshold: if you have many report viewers, an F64 with free viewing can be cheaper overall than a smaller capacity plus a Pro license for everyone. This sizing is part of what a Fabric build settles early, so the bill matches the workload instead of a round number someone picked."
---

Teams evaluating Microsoft Fabric usually come from per-seat software, where the question is simple: how many people, times the price per seat. Fabric does not work that way, and the mismatch is the first thing to understand before any number makes sense. Fabric is billed by capacity, a shared pool of compute, not by user. Get that model right and the pricing is predictable. Miss it and the first invoice is a surprise.

## Capacity, not seats

When you buy Fabric, you buy a capacity: a pool of compute measured in capacity units, or CUs. Every Fabric workload in your tenant draws from that same pool, the data pipelines that load your systems, the lakehouse and warehouse that model the data, and the Power BI reports that sit on top. It is one meter for the whole platform, shared across the team, rather than a license counted per person.

Capacities come as F SKUs that double as they grow: F2, F4, F8, F16, F32, F64, and up through the large sizes. A bigger SKU is simply more compute, so it runs heavier workloads and serves more concurrent users before it slows down. The number after the F is the capacity units, so an F8 has four times the compute of an F2.

## Pay-as-you-go and reserved

There are two ways to pay for a capacity. Pay-as-you-go bills by the hour and can be paused, so you pay only for the hours the capacity is switched on. A reservation commits you to the capacity for a year at a lower rate, around 40 percent less at the time of writing, and it bills continuously whether or not you pause.

At the time of writing, pay-as-you-go runs roughly $0.18 per capacity unit-hour in US regions, which puts a small F2 in the low hundreds of dollars a month if it runs all month and an F64 in the mid four figures. Those are approximate and they change, so treat Microsoft's Azure pricing page and the Fabric cost calculator as the source of truth, not this post. The useful point is the shape: pay-as-you-go for uneven or early usage, a reservation for the steady baseline once you know its size.

## The meter runs while it is on

A capacity bills for the time it is running, not for the work it does. An idle pay-as-you-go capacity still costs money until you pause it. This is the single easiest lever on the bill: pause capacity that is not needed overnight or on weekends, or keep development on a smaller capacity than production. Fabric also smooths short bursts of heavy use over time rather than charging a spike all at once, which makes the hourly rate more forgiving than it looks, but the base rule holds. On means billing.

## What sits outside the capacity price

Two costs are easy to forget because they are not in the capacity rate.

Storage is separate. Your data in OneLake is billed by volume, like other cloud storage, on top of the compute capacity. For most finance and operations workloads the storage cost is small next to the capacity, but it is a line of its own.

Per-user licenses still apply to creators. The people who build reports need a Power BI Pro or Premium Per User license regardless of the capacity. The threshold that matters is F64: on an F64 or larger capacity, people who only view Power BI content can do so with a free license, while on any smaller capacity each viewer needs Pro or PPU. If you have a lot of report viewers, that threshold can decide the cheapest overall setup, and it often matters more than the capacity rate. The guide on [Fabric licensing](/blog/microsoft-fabric-licensing-explained) covers it in full.

## Sizing it to the work

The right capacity depends on the workload: how much data you move, how often you refresh, how heavy the modeling is, and how many people open the reports at once. The sensible path is to start small, on a pay-as-you-go capacity or the free trial, watch the [capacity](/blog/microsoft-fabric-capacity-explained) metrics for real usage, and size from evidence. Picking an SKU before you know the workload tends to mean paying for headroom you do not use, or throttling a capacity that is too small.

Getting this right is part of what we settle early in a [Microsoft Fabric](/services/microsoft-fabric) build: size the capacity to the actual work, set the license model against how many people read versus build, and keep the bill matched to the workload. A short [Power BI assessment](/pricing/power-bi-assessment) is where that sizing starts, on your own data and your own usage, before you commit to a capacity.
