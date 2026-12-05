---
title: "Microsoft Fabric licensing explained: capacity, users, and the F64 line"
description: "Fabric licensing has two layers that people confuse: the capacity license and the per-user license. How Free, Pro, and Premium Per User fit, why F64 is the line that changes everything, and whether Fabric is ever free."
category: "Data Engineering"
primaryKeyword: "microsoft fabric license"
date: "2026-12-05"
tags: ["Microsoft Fabric", "licensing", "Power BI", "Pro", "Premium Per User"]
takeaways:
  - "Fabric licensing has two separate layers: the capacity license you buy for the platform, and the per-user license each person needs on top of it."
  - "People who build content always need a Power BI Pro or Premium Per User license; the free user license is for viewing, not creating."
  - "F64 is the line that changes the math: on F64 or larger, report viewers can use a free license, while below F64 each viewer needs Pro or PPU."
  - "Fabric is not free in general, but a 60-day trial lets you test it without paying, and a free user license lets people consume content on a paid F64 or larger capacity."
faqs:
  - q: "What licenses do you need to use Microsoft Fabric?"
    a: "Two things at once. First, a capacity license: an F SKU that powers the platform, bought per capacity rather than per person. Second, a per-user license for each individual, which is one of Fabric (Free), Power BI Pro, or Power BI Premium Per User. The capacity runs the compute; the per-user license governs what each person can do. People who build and publish content need Pro or PPU. People who only view content may be able to use the free license, depending on the size of the capacity, which is where the F64 threshold comes in. This is Microsoft's model, documented on its Fabric licensing page, and it is worth getting right because it drives a large part of the total cost."
  - q: "Why does F64 matter so much?"
    a: "Because it is the line where report viewing becomes free per user. On an F64 or larger capacity, people with only a free user license and a viewer role can open and read Power BI content. On any capacity smaller than F64, each person who views that content needs a Pro or Premium Per User license of their own. So for an organization with many report readers, an F64 can be cheaper overall than a smaller capacity plus a paid license for every viewer, even though the capacity itself costs more. The break-even depends on how many viewers you have; past roughly a couple of hundred viewers, F64 with free viewing usually wins. Creators still need Pro or PPU either way."
  - q: "Is Microsoft Fabric free?"
    a: "Not in general, but with two real exceptions. There is a 60-day free trial that gives you a trial capacity to test the full platform without paying, and new users need a Fabric (Free) license to join it. And the free user license itself is genuinely free, but it only lets people consume content on a paid F64 or larger capacity; it is not free capacity. So the honest answer is that you can try Fabric for free and you can let viewers consume for free once you are on F64 or larger, but running Fabric in production means paying for capacity. Anyone describing Fabric as simply free is usually talking about the trial or the free viewer license, not a free platform."
  - q: "What is the difference between Power BI Pro and Premium Per User in Fabric?"
    a: "Both are per-user licenses for people who build or need premium features. Pro lets a user create, publish, and share standard Power BI content and is the baseline for creators. Premium Per User adds the premium capabilities, such as larger models, more frequent refresh, and advanced features, for that individual without needing a capacity large enough to unlock them tenant-wide. PPU suits a small team that needs premium features before the organization is ready for an F64 or larger capacity. Once you are on F64 or larger, many of those premium features come from the capacity, and the question shifts to who needs to build (Pro or PPU) versus who only needs to view (free)."
---

Fabric licensing confuses people because two different things are both called a license, and they answer different questions. One is the license for the platform, the capacity you buy. The other is the license for each person, what they are allowed to do once the platform is running. Keeping those two layers straight is most of understanding Fabric licensing, and it is where the real cost decisions are made.

## Two layers, not one

The first layer is the capacity license: an F SKU, bought per capacity, that powers every Fabric workload in the tenant. We cover how that is sized and billed in the guide on [Fabric pricing](/blog/microsoft-fabric-pricing-explained). The capacity does not, on its own, say who may do what.

The second layer is the per-user license. Every person interacting with Fabric content has one of three: Fabric (Free), Power BI Pro, or Power BI Premium Per User. This is the layer that decides whether someone can build reports, or only read them, and it is the one that catches teams out, because it is counted per person on top of the capacity they already paid for.

## Creators need Pro or PPU

The simple rule for people who build is that they need a paid per-user license. Anyone who authors and publishes Power BI content needs Pro or Premium Per User, whatever the capacity size. The free license does not let someone create and share content; it is a viewing license. So when you count cost, count your creators separately: each one is a Pro or PPU seat regardless of anything else.

## F64 is the line

For people who only view reports, the capacity size decides whether they need to pay. This is the F64 threshold, and it is the most important number in Fabric licensing.

On an F64 or larger capacity, a person with only a free user license and a viewer role can open and read Power BI content. On any capacity below F64, each viewer needs their own Pro or PPU license. So the math flips at F64. For a team with a handful of viewers, a smaller capacity plus a few Pro licenses is cheaper. For an organization with many report readers, an F64, where viewing is free, usually comes out ahead even though the capacity costs more. The break-even lands somewhere around a couple of hundred viewers, depending on the licenses you would otherwise buy. This is why F64 is a real decision point and not just another step in the SKU ladder.

## So is Fabric free?

Not as a platform, but there are two honest yeses. There is a 60-day free trial that gives you a trial capacity to test the whole platform at no cost, and a new user needs a Fabric (Free) license to join it. And the free user license is genuinely free, but it only lets people consume content on a paid F64 or larger capacity. It is a free seat, not free compute. Running Fabric in production means paying for capacity; the free pieces are the trial and the viewer seats on a large enough capacity.

These are Microsoft's rules, set out on its Fabric licensing documentation, and they move over time, so confirm the current detail there before you plan around a specific threshold.

## Getting the model right

The licensing choice is really a question about your people: how many build versus how many only read. That ratio, set against the capacity size, decides the cheapest correct setup, and it is easy to get wrong in a way that quietly doubles the bill. We settle it early in a [Microsoft Fabric](/services/microsoft-fabric) build, sizing the capacity and the license mix together so you are not paying for seats you do not need or throttling a capacity that is too small. A short [Power BI assessment](/pricing/power-bi-assessment) is where that starts, on your real team and workload.
