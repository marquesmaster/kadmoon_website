---
title: "Utilization and realization: the two numbers a services business runs on"
description: "Utilization measures how much of your people's time is billable; realization measures how much of that you actually collect. Why both are needed, how they combine into yield, and how a governed Power BI model tracks them."
category: "Power BI"
primaryKeyword: "utilization rate"
date: "2026-12-06"
tags: ["utilization rate", "realization rate", "professional services", "project profitability", "Power BI"]
takeaways:
  - "Utilization is the share of available time that is billable; realization is the share of billable value you actually bill and collect."
  - "High utilization with low realization means your people are busy on work you are discounting or writing off, which looks productive and is not profitable."
  - "Multiplying utilization by realization (and the bill rate) gives the effective yield per hour, which is the number that actually drives services margin."
  - "A governed Power BI model computes both from time and billing data, by person, project, and client, so the leaks are visible."
faqs:
  - q: "What is the difference between utilization and realization?"
    a: "Utilization measures how much of your people's available time is spent on billable work: billable hours divided by available (or standard) hours. Realization measures how much of the value of that billable work you actually convert to revenue: billed (or collected) value divided by the standard value of the hours worked. Utilization is about keeping people busy on client work; realization is about getting paid for it at rate. A consultant can be fully utilized, every hour on billable projects, while realization is poor because those hours were discounted, written down, or written off. You need both: utilization without realization is busywork that does not pay."
  - q: "Why track both instead of just utilization?"
    a: "Because utilization alone can hide a profitability problem and even reward the wrong behavior. If you only watch utilization, a team looks healthy as long as everyone is busy, regardless of whether the work is billed at rate or heavily discounted. Realization exposes the leaks: scope creep absorbed without billing, fixed-fee projects that ran long, rate concessions, and write-offs. A services business that chases utilization without watching realization can be fully booked and still miss margin, because the effective rate per hour has quietly collapsed. Tracking both, and their product, is what connects day-to-day resourcing to the financial result."
  - q: "How do utilization and realization combine into yield?"
    a: "Multiply them together with the standard bill rate and you get the effective yield, the actual revenue earned per available hour. For example, 80% utilization times 90% realization times a $200 standard rate gives an effective yield of $144 per available hour. That single number captures both whether people are busy and whether the work pays, and it is what ultimately drives services gross margin alongside the cost of the people. Breaking yield back into its components shows where to act: a low yield from low utilization is a resourcing or pipeline problem, while a low yield from low realization is a scoping, pricing, or delivery problem."
  - q: "How does Power BI help track services metrics?"
    a: "By joining time-tracking and billing data into a governed model and computing utilization, realization, and yield consistently by person, role, project, and client. These metrics usually live between a time system and a billing or finance system, so a manual report is slow and the definitions drift. A governed Power BI model defines available hours, billable hours, and realized value once, computes the metrics across every cut, and lets you drill from a low realization into the specific projects and write-downs causing it, or from low utilization into who has availability. Tied to project profitability and the income statement in the same model, it connects resourcing decisions to margin."
---

A professional services business runs on its people's time, and two numbers tell you whether that time is paying: utilization and realization. Utilization asks whether people are busy on billable work; realization asks whether you actually get paid for it at rate. Watch only the first and a fully booked team can still miss margin, because the effective rate per hour quietly collapsed. A governed model is what makes both, and the yield they combine into, visible by person, project, and client.

## The two numbers

Utilization is billable hours over available hours: are people on client work. Realization is billed or collected value over the standard value of hours worked: are you getting paid at rate. A consultant can be fully utilized while realization is poor because the hours were discounted, written down, or written off. Utilization without realization is busywork that does not pay.

## Why both

Utilization alone rewards being busy regardless of whether the work bills at rate. Realization exposes the leaks: absorbed scope creep, fixed-fee projects that ran long, rate concessions, write-offs. Chasing utilization without realization leaves you fully booked and short on margin.

## Yield ties them together

Utilization times realization times the standard rate is the effective yield, revenue earned per available hour. 80% x 90% x $200 is $144 an hour. That single number drives services [gross margin](/blog/gross-margin-analysis-in-power-bi) with the cost of the people. Low yield from low utilization is a resourcing or pipeline problem; from low realization, a scoping, pricing, or delivery one.

## Tracking it in a governed model

These metrics live between a time system and billing or finance, so manual reports drift. A governed Power BI model defines available hours, billable hours, and realized value once, computes utilization, realization, and yield by person, role, project, and client, and drills from a low realization into the projects and write-downs behind it, tied to project profitability and the [income statement](/blog/net-income-in-power-bi) in the same model.

This is part of what we build for [professional services](/blog/power-bi-for-professional-services) firms in [Power BI for finance](/power-bi-for-finance) and operations. A short [Power BI assessment](/pricing/power-bi-assessment) builds a first governed model on your own data in about two weeks.
