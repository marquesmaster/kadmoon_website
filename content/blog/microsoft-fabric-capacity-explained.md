---
title: "Microsoft Fabric capacity explained: CUs, SKUs, and sizing it right"
description: "A Fabric capacity is the shared pool of compute every workload draws from. How capacity units and F SKUs work, what smoothing and throttling mean for the bill, and how to size a capacity to the work instead of guessing."
category: "Data Engineering"
primaryKeyword: "microsoft fabric capacity"
date: "2026-12-05"
tags: ["Microsoft Fabric", "capacity", "capacity units", "F SKU", "sizing"]
takeaways:
  - "A capacity is a shared pool of compute measured in capacity units; every Fabric workload in the tenant draws from the same pool, so pipelines, models, and reports compete for it."
  - "F SKUs double as they rise, from F2 to the large sizes, and the number after the F is the capacity units, so an F8 has four times the compute of an F2."
  - "Fabric smooths short bursts over time rather than billing spikes instantly, which makes a capacity more forgiving, but sustained overload leads to throttling, where everything slows down."
  - "Capacities can be paused, scaled up or down, and sized from real usage metrics, so the right approach is to start small, watch the load, and adjust from evidence."
faqs:
  - q: "What is a capacity unit in Microsoft Fabric?"
    a: "A capacity unit, or CU, is the measure of compute in a Fabric capacity. It is an abstraction over processing power rather than a count of cores or memory, and it is shared across every Fabric workload: data pipelines, the lakehouse and warehouse, dataflows, and Power BI all consume CUs from the same capacity. The F SKU names the amount: an F2 is 2 capacity units, an F64 is 64, and the sizes double as they climb. More CUs means more work can run at once and more people can use the reports before performance drops. Because it is one shared pool, a heavy pipeline run and a busy reporting morning draw from the same budget, which is why sizing considers the whole workload, not one part of it."
  - q: "What do smoothing and throttling mean for my capacity?"
    a: "Smoothing is Fabric spreading the cost of short, heavy bursts over a period of time instead of charging the full spike at the instant it happens. It means an occasional heavy job does not immediately overwhelm a capacity, which makes a smaller capacity more usable than the raw numbers suggest. Throttling is what happens when demand stays above what the capacity can supply for long enough: Fabric starts delaying operations, and interactive things like report loading slow down. A healthy capacity rides out bursts through smoothing and rarely throttles. Frequent throttling is the signal to move up a SKU or move heavy jobs to off-peak times, and the capacity metrics app shows exactly when it is happening."
  - q: "Can I pause or resize a Fabric capacity?"
    a: "Yes, and both are useful cost controls. A pay-as-you-go capacity can be paused when it is not needed, overnight or on weekends, and it stops billing compute while paused. You can also scale a capacity up or down between F SKUs as your needs change, so you are not locked into the size you started with. The common pattern is a smaller capacity for development and a larger one for production, or a reserved baseline for steady work with pay-as-you-go headroom for spikes. The flexibility is the point: you size from what the workload actually does, seen in the metrics, rather than committing to a large capacity up front in case you need it."
  - q: "How do I know what size capacity I need?"
    a: "Start from the workload and measure, rather than picking a SKU from a table. The load depends on how much data you move, how often and how heavily you transform and refresh it, and how many people open the reports at the same time. The practical method is to begin on a small capacity or the free trial, run your real pipelines and reporting on it, and read the capacity metrics for how much headroom you have and whether you throttle. Then size up or down from that evidence. The license threshold matters too: if you have many report viewers, an F64, where viewing is free, may be the right size for licensing reasons even if the compute alone would fit a smaller SKU."
---

A Fabric capacity is the engine the whole platform runs on, and most confusion about Fabric performance and cost comes from not picturing it clearly. A capacity is a single shared pool of compute. Everything you do in Fabric, loading data, building the model, serving the reports, draws from that one pool. Understand how the pool works and both the performance and the bill stop being mysterious.

## One shared pool

Capacity is measured in capacity units, or CUs. The key word is shared: a pipeline loading your accounting system, the warehouse transforming it, and the Power BI reports people open all pull from the same CUs. They are not separate budgets. A heavy overnight data load and a busy Monday reporting session compete for the same capacity, which is why sizing looks at the whole workload rather than one piece of it.

F SKUs name the size, and they double as they rise: F2, F4, F8, F16, F32, F64, and on up to the large enterprise sizes. The number is the capacity units, so an F8 has four times the compute of an F2 and an F64 thirty-two times. A larger capacity runs heavier jobs and serves more concurrent users before it strains.

## Smoothing and throttling

Fabric does two things that make capacity behave differently from a fixed server, and both are worth knowing.

Smoothing spreads the cost of a short, heavy burst over a window of time instead of charging the whole spike at once. In practice this means an occasional big job does not instantly swamp the capacity, so a smaller SKU is more usable than its raw size suggests. It is why you do not have to buy for your single worst peak.

Throttling is the other side. When demand stays above what the capacity can supply for long enough, Fabric starts delaying operations, and interactive work like report loading slows down. Occasional smoothing is normal and healthy. Regular throttling is the signal that the capacity is undersized for the work, or that heavy jobs should move to quieter hours. The capacity metrics app shows precisely when either is happening, which is what turns sizing from guesswork into reading a graph.

## Pause, scale, adjust

A capacity is not a fixed commitment to one size. A pay-as-you-go capacity can be paused when idle and stops billing compute while paused, which is the simplest way to cut the cost of development or off-hours. You can scale up or down between SKUs as the workload grows or settles. Teams often run a smaller capacity for development and a larger one for production, or hold a reserved baseline for steady work and add pay-as-you-go headroom for spikes. The flexibility is the reason you do not need to over-buy at the start. For how pausing and reservations affect the bill, see the guide on [Fabric pricing](/blog/microsoft-fabric-pricing-explained).

## Sizing from evidence

The right size comes from the work, not a table. Begin small, on a modest capacity or the free trial, run your real pipelines and reporting, and read the metrics for headroom and throttling. Size up or down from that. Factor in the [licensing](/blog/microsoft-fabric-licensing-explained) threshold as well: with many report viewers, an F64, where viewing is free, can be the right size for licensing reasons even when the compute alone would fit something smaller.

Sizing a capacity to the actual workload, and setting it against the license model, is part of what we do in a [Microsoft Fabric](/services/microsoft-fabric) build. A short [Power BI assessment](/pricing/power-bi-assessment) runs your own data through a capacity and sizes it from what really happens, so you commit to a size you can defend.
