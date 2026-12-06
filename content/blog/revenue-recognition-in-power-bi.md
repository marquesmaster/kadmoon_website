---
title: "Revenue recognition: when revenue is earned, not when cash arrives"
description: "Revenue recognition decides when you can report revenue, under the five-step ASC 606 model. Why it matters beyond accounting, how it differs from billing and cash, and how a governed Power BI model reports it reliably."
category: "Power BI"
primaryKeyword: "revenue recognition"
date: "2026-12-06"
tags: ["revenue recognition", "ASC 606", "deferred revenue", "SaaS", "Power BI"]
takeaways:
  - "Revenue recognition determines when revenue is earned and can be reported, which is often not when the contract is signed or the cash is collected."
  - "The standard (ASC 606 / IFRS 15) uses a five-step model built around transferring promised goods or services to the customer."
  - "It matters most for subscriptions, long contracts, and bundled deals, where billing, cash, and earned revenue all diverge."
  - "A governed Power BI model reports recognized revenue alongside billings, cash, and deferred revenue, so the full picture reconciles."
faqs:
  - q: "What is revenue recognition?"
    a: "Revenue recognition is the accounting principle that determines when a business can record revenue as earned. The core idea is that revenue is recognized when the promised goods or services are transferred to the customer, not necessarily when the contract is signed or when cash is received. For a simple cash sale these all happen at once. For a subscription, a project, or a bundle, they diverge: you might collect a year's payment up front but recognize it month by month as you deliver the service. Getting recognition right is what makes reported revenue a true measure of performance rather than just a record of cash coming in."
  - q: "What is the five-step model (ASC 606)?"
    a: "ASC 606 (and its international twin IFRS 15) sets a five-step framework: (1) identify the contract with the customer; (2) identify the distinct performance obligations in it; (3) determine the transaction price; (4) allocate that price to the performance obligations; and (5) recognize revenue as each obligation is satisfied. The practical effect is that a single contract can split into several obligations recognized on different timelines, a software license recognized up front, support recognized over the term, implementation recognized as delivered. The standard exists to make revenue comparable across companies and to stop revenue being pulled forward or pushed back to flatter results."
  - q: "How does revenue recognition differ from billing and cash?"
    a: "They are three separate events that a simple sale collapses into one. Billing is when you invoice the customer. Cash is when they pay. Recognized revenue is when you have earned it by delivering. For a subscription billed annually in advance, you bill and collect in month one but recognize one-twelfth each month; the unearned portion sits as deferred revenue. For a project billed on milestones, billing and recognition may not line up at all. Confusing the three is a common and serious error: counting billings or cash as revenue overstates performance, which is exactly what the recognition rules prevent, and why the three are reported side by side."
  - q: "How does Power BI help with revenue recognition reporting?"
    a: "By reporting recognized revenue alongside billings, cash, and deferred revenue from one governed model, so the full picture reconciles and drills down. Recognition schedules, especially for subscriptions and multi-element contracts, are complex, and when they live in a billing system or a spreadsheet separate from finance, the numbers disagree. A governed Power BI model holds the contracts and their recognition schedules, reports recognized revenue by period, product, and cohort, and reconciles it to billings, cash, and the deferred-revenue balance. It does not replace the accounting determination of how revenue should be recognized, but it makes the resulting numbers visible, current, and consistent, which is where recognition reporting usually breaks down."
---

Revenue recognition answers a question that sounds simple and is not: when can you actually count revenue as yours. The answer is when you have earned it by delivering, which is often neither when you signed the deal nor when the cash arrived. For subscriptions, long projects, and bundled contracts, billing, cash, and earned revenue all move on different clocks, and keeping them straight is what makes reported revenue mean something. A governed model is what keeps the three reconciled.

## What it is

Revenue is recognized when the promised goods or services are transferred to the customer, not at signing or payment. For a cash sale these coincide; for a subscription or project they diverge, you may collect a year up front but recognize it over the term. Recognition is what makes revenue a measure of performance rather than of cash timing.

## The five-step model

ASC 606 (and IFRS 15) sets five steps: identify the contract, identify the distinct performance obligations, determine the transaction price, allocate it to the obligations, and recognize revenue as each is satisfied. A single contract can split into obligations recognized on different timelines, license up front, support over the term, implementation as delivered. The standard exists to make revenue comparable and prevent pulling it forward or back.

## Recognition versus billing and cash

Billing is the invoice, cash is payment, recognized revenue is delivery. An annually-billed subscription is billed and collected in month one but recognized monthly, the unearned part sitting as [deferred revenue](/blog/deferred-revenue-in-power-bi). Counting billings or cash as revenue overstates performance, which the rules prevent.

## Reporting it in a governed model

A governed Power BI model holds contracts and recognition schedules, reports recognized revenue by period, product, and cohort, and reconciles it to billings, cash, and deferred revenue. It does not make the accounting determination, but it makes the resulting numbers current and consistent, reconciled to the [income statement](/blog/income-statement-in-power-bi), which is where recognition reporting usually breaks.

This is part of what we build in [Power BI for finance](/power-bi-for-finance), especially for [SaaS businesses](/blog/power-bi-for-saas-and-subscription-businesses). A short [Power BI assessment](/pricing/power-bi-assessment) builds a first governed model on your own data in about two weeks.
