---
title: "OEE (overall equipment effectiveness): the one number for how well a line runs"
description: "OEE combines availability, performance, and quality into a single measure of how effectively equipment runs. How the three factors multiply, why the components matter more than the headline, and how a governed Power BI model tracks it live."
category: "Power BI"
primaryKeyword: "oee"
date: "2026-12-06"
tags: ["OEE", "overall equipment effectiveness", "manufacturing", "operations", "Power BI"]
takeaways:
  - "OEE is availability times performance times quality: a single percentage for how effectively a machine or line turns planned production time into good output."
  - "Because the three factors multiply, a high OEE requires all three to be strong, and the components tell you where the loss is."
  - "World-class OEE is often cited around 85%, but the trend and the loss breakdown matter more than hitting a benchmark."
  - "A governed Power BI model computes OEE from machine and production data in near real time, so losses surface while they can still be acted on."
faqs:
  - q: "How is OEE calculated?"
    a: "OEE is the product of three factors. Availability is the share of planned production time the equipment was actually running, reduced by downtime and changeovers. Performance is how fast it ran versus its ideal rate, reduced by slow cycles and minor stops. Quality is the share of output that was good, reduced by scrap and rework. You multiply them: if availability is 90%, performance is 95%, and quality is 98%, OEE is 0.90 x 0.95 x 0.98, about 84%. Because they multiply, OEE is always lower than any single factor, and a weak factor drags the whole number down, which is the point: it forces all three losses into one view."
  - q: "What is a good OEE score?"
    a: "A figure around 85% is widely cited as world-class for discrete manufacturing, with 60% considered typical and below 40% signaling significant room to improve. But these benchmarks are rough and vary by industry and process, so chasing a universal number is less useful than watching your own trend and, more importantly, the loss breakdown. An OEE of 65% that is trending up with falling downtime is a healthier situation than a flat 75%. The value of OEE is not the score itself but that it is comparable over time and across lines, and that it decomposes into the specific losses, availability, performance, or quality, you can actually attack."
  - q: "Why do the three OEE components matter more than the headline?"
    a: "Because the same OEE can come from very different problems, and the fix depends on which factor is weak. An OEE of 70% driven by low availability means downtime and changeovers, a maintenance and scheduling problem. The same 70% driven by low performance means the line is running slow, a process or staffing issue. Driven by low quality, it means scrap and rework, a quality-control issue. Reporting only the headline tells you the line is underperforming; reporting the three factors tells you where and why. That is why a useful OEE report always shows the decomposition and, ideally, the specific downtime reasons and defect types behind each factor."
  - q: "How does Power BI help track OEE?"
    a: "By pulling machine and production data into a governed model and computing OEE and its three factors consistently, close to real time. OEE often lives in a mix of machine logs, downtime spreadsheets, and quality records, so a manual OEE report is slow and stale by the time it is assembled. A governed Power BI model, fed from the production systems, defines availability, performance, and quality once, computes OEE by line, shift, and product, and lets operations drill from a low score into the downtime reasons or defect types driving it. Because it is current, the losses surface while there is still a shift left to act on them, not at the end of the month."
---

OEE is the single number manufacturing uses to answer how well a line is actually running, and its strength is that it refuses to let any one kind of loss hide. Overall equipment effectiveness multiplies three factors, availability, performance, and quality, so a strong score demands all three. The headline is useful for comparison; the components are where the action is. A governed model is what turns OEE from a month-end spreadsheet into a live signal operations can act on.

## How it is built

OEE is availability times performance times quality. Availability is the share of planned time the line ran. Performance is actual speed versus ideal. Quality is the share of good output. Multiply 90% x 95% x 98% and you get about 84%. Because they multiply, OEE sits below every single factor, and one weak factor drags the whole number down, which forces all three losses into one view.

## The score versus the trend

Around 85% is cited as world-class, 60% typical, but benchmarks vary by process and the trend matters more. A rising 65% with falling downtime beats a flat 75%. OEE earns its keep by being comparable over time and across lines, and by decomposing into losses you can attack.

## The components are the story

The same 70% means different things: low availability is downtime and changeovers (maintenance and scheduling); low performance is a slow line (process or staffing); low quality is scrap and rework. The headline says the line underperforms; the three factors say where and why. A useful report always shows the decomposition, and the downtime reasons and defect types behind it, which connects to [inventory](/blog/inventory-turnover-in-power-bi) and [cost of goods](/blog/cost-of-goods-sold-cogs-in-power-bi) downstream.

## Tracking it live in a governed model

OEE lives across machine logs, downtime sheets, and quality records, so a manual report is stale on arrival. A governed Power BI model, fed from the production systems, defines the three factors once, computes OEE by line, shift, and product, and drills from a low score into the downtime reasons or defects driving it, close to real time, while there is still a shift left to act.

This is part of what we build for [manufacturers](/blog/power-bi-for-manufacturing) in [Power BI for finance](/power-bi-for-finance) and operations. A short [Power BI assessment](/pricing/power-bi-assessment) builds a first governed model on your own production data in about two weeks.
