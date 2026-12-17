---
date: "2026-12-16"
title: "Reactive maintenance: what it is, what it costs and when it makes sense"
description: "Reactive maintenance explained: definition, how it differs from run to failure, the real cost of a breakdown, how to measure reactive work and how to reduce it."
category: "Internal Tools"
primaryKeyword: "reactive maintenance"
tags: ["reactive maintenance", "run to failure maintenance", "breakdown maintenance", "emergency maintenance"]
takeaways:
  - "Reactive maintenance is repair carried out without preparation after equipment has already failed, and it differs from run to failure, which is a decision made in advance for a specific asset."
  - "The cost of a breakdown includes lost production, overtime, expedited parts and secondary damage, which usually exceed the repair itself on critical equipment."
  - "The share of labor hours spent on reactive work is the simplest measure of how much of a department's time is controlled by breakdowns."
faqs:
  - q: "What is reactive maintenance?"
    a: "Reactive maintenance is maintenance performed after equipment has failed, in response to the failure and without prior planning. It is also called breakdown maintenance. The work begins when someone reports that the equipment has stopped or can no longer do its job."
  - q: "What is the difference between reactive maintenance and run to failure?"
    a: "The repair is the same and the decision is different. Run to failure is a strategy chosen in advance for an asset whose failure has little consequence, usually with a spare part or a replacement ready. Reactive maintenance by default is what happens when no strategy was chosen and the failure comes as a surprise."
  - q: "What is the difference between reactive and corrective maintenance?"
    a: "Corrective maintenance is any repair made after a fault is detected. Reactive maintenance is the portion of corrective work that is done urgently and without preparation after a breakdown. A defect found during an inspection and repaired at a scheduled stop is corrective and not reactive."
  - q: "When is reactive maintenance appropriate?"
    a: "It is appropriate, as a deliberate choice, for assets that are cheap to repair or replace, whose failure does not affect safety, production or compliance, and whose failures cannot be prevented economically. Light bulbs, small non-critical motors and inexpensive hand tools are common examples."
  - q: "How do you calculate the percentage of reactive maintenance?"
    a: "Divide the labor hours spent on reactive work orders in a period by the total maintenance labor hours in the same period, and multiply by 100. If 420 of 1,000 hours in a month went to breakdowns, reactive maintenance was 42 percent of the work."
  - q: "How can a team reduce reactive maintenance?"
    a: "Record every breakdown, rank the assets by the downtime and hours they consume, and start preventive tasks or inspections on the few assets at the top of that list. Protect a fixed number of hours each week for that scheduled work, and investigate the cause of any failure that repeats."
---

Reactive maintenance is repair carried out after equipment has already failed, in response to the failure and without preparation. A technician is called, finds out what is wrong, looks for the part and fixes the machine while its users wait. Every maintenance department does some of this work, and a department that does little else has almost no control over its week. This article defines reactive maintenance, separates it from the deliberate strategy called run to failure, works through the cost of a breakdown, shows how to measure the reactive share of the work and sets out how to reduce it.

## What reactive maintenance is

Three things identify reactive work:

- The trigger is a failure that has already interrupted the function of the equipment.
- The job was not prepared. The steps, parts and tools are worked out after the technician arrives.
- The timing is set by the failure and not by a schedule.

The term is narrower than [corrective maintenance](/blog/corrective-maintenance), which covers every repair made after a fault is detected, including repairs that are deferred and prepared. Reactive maintenance is the unprepared part. Its opposite is [planned maintenance](/blog/planned-maintenance), in which the job is defined and scheduled before it starts.

Emergency maintenance is the most urgent form of reactive work, where the failure threatens safety or stops a critical operation and everything else is dropped.

## Reactive by default and run to failure by decision

The same repair can result from two very different situations.

**Run to failure** is a strategy. Someone has considered an asset and decided that it will receive no preventive attention and will be repaired or replaced when it fails. The decision is sound when the conditions below are met, and it is usually accompanied by a spare kept in stock or a known source for one.

**Reactive by default** is the absence of a strategy. Nobody decided anything about the asset. It fails, and the failure is a surprise.

| | Run to failure | Reactive by default |
| --- | --- | --- |
| Was the failure accepted in advance? | Yes | No |
| Is a spare or replacement ready? | Usually | By chance |
| Is the consequence known and tolerable? | Yes | Not assessed |
| What the team does afterward | Replaces the item and carries on | Repairs, and often repeats the repair |

The analysis that leads to a run to failure decision for individual failure modes is part of [reliability centered maintenance](/blog/reliability-centered-maintenance).

### When run to failure makes sense

- The failure has no effect on safety or the environment.
- The failure does not stop production or disturb occupants in any significant way, or a standby unit takes over.
- Repair or replacement is cheap and quick.
- No preventive task would reduce the failures, or the task would cost more than the failures.

Light bulbs in general areas are the standard example. Small fractional-horsepower motors on non-critical duty, inexpensive tools and many items of office equipment fall in the same group.

## What a breakdown costs

On equipment that matters, the repair is the smaller part of the cost. The example below uses invented figures to show the components.

A bearing on a packaging line conveyor is worn.

**Planned replacement.** The wear is found during an inspection, and the bearing is replaced during a scheduled stop.

- Labor: 2 hours x $80 = $160.
- Bearing at the normal price: $300.
- Lost production: none, because the line was already stopped.
- Total: $460.

**Breakdown.** The wear is not found, and the bearing seizes during a production run on the night shift.

- Labor: 6 hours at an overtime rate of $120 = $720. The job takes longer because the technician must be called in, diagnose the fault and locate the part.
- Bearing with overnight shipping: $300 + $150 = $450.
- Secondary damage: the seized bearing scored the shaft, which must be replaced: $900.
- Lost production: 6 hours x $2,000 = $12,000.
- Total: $720 + $450 + $900 + $12,000 = $14,070.

| | Planned | Breakdown |
| --- | --- | --- |
| Labor | $160 | $720 |
| Parts | $300 | $1,350 |
| Lost production | $0 | $12,000 |
| Total | $460 | $14,070 |

The figures are illustrative, and the proportions will differ in every operation. The structure is general: a breakdown adds waiting, diagnosis under pressure, premium prices and damage to neighboring parts, and the lost output usually outweighs all of them. The same example on a conveyor that nobody is waiting for would show a much smaller gap, which is why the choice depends on the asset.

There are costs the table does not show. Breakdowns expose technicians to hurried work on equipment that failed in an unsafe state. They interrupt the scheduled preventive tasks, which are postponed and in turn lead to more breakdowns. And the repair is often a temporary one that must be redone.

## Why departments stay reactive

Few managers choose to run a department on breakdowns. It usually persists for reasons that reinforce each other.

- **Breakdowns consume the hours that prevention needs.** Every urgent call postpones a scheduled task, and each postponed task raises the chance of the next breakdown.
- **Urgent repairs are visible and prevention is not.** The technician who restores a line at night is noticed. The inspection that avoided the same stoppage leaves nothing to see.
- **There are no records.** Without a history of failures by asset, nobody can show which equipment causes the trouble or what it costs, so the case for changing anything is hard to make.
- **Parts are not on hand.** Each breakdown then lasts longer, and the pressure on the team grows.
- **Temporary repairs stay in place.** A patch made to restart production is seldom revisited, and it fails again.

Recognizing which of these apply is the first step, because each has a different remedy.

## Measuring reactive maintenance

The basic measure is the share of labor hours spent on reactive work.

**Reactive maintenance percentage = reactive labor hours / total maintenance labor hours x 100**

In one month, a team records 1,000 labor hours. Of these, 420 were on breakdown work orders.

Reactive maintenance percentage = 420 / 1,000 x 100 = 42 percent.

The remaining 580 hours, or 58 percent, went to work that was scheduled in advance.

The measure requires that each work order be classified when it is created. A simple rule serves: a job is reactive if it had to start before the next weekly schedule could include it. Without a rule, urgent jobs tend to be relabeled as planned after the fact.

No single target suits every operation, and published benchmarks should be read with caution. What matters is the direction. A share that falls over several quarters shows that scheduled work is taking hold.

Other measures help to interpret the figure:

- The number of emergency work orders per week.
- Downtime caused by failures, by asset.
- The average interval between failures of critical assets, MTBF.
- PM compliance, since missed preventive tasks and rising breakdowns usually appear together.

These are described together in [maintenance KPIs](/blog/maintenance-kpis).

## How to reduce reactive maintenance

A team that spends most of its time on breakdowns cannot stop and write a complete preventive program. The change has to be made in stages, with the hours available.

1. **Record every breakdown.** Each one gets a work order with the asset, the downtime, the hours and the cause as far as it is known. Until this exists, the rest is guesswork.
2. **Find the worst assets.** After two or three months, rank the assets by breakdown hours and downtime. A small number of assets usually accounts for a large part of the total.
3. **Decide a strategy for each of them.** For some, a preventive task or an inspection will address the failure. For others, the answer is a spare on the shelf or a repair that removes a recurring cause.
4. **Protect the scheduled hours.** Reserve a fixed part of the week for preventive and prepared work, and assign breakdowns to the rest of the team. If every technician is available for every call, the scheduled work is always the first to be dropped.
5. **Prepare for the breakdowns that will still occur.** Keep critical spares in stock and write down the repair steps for the failures that recur.
6. **Investigate repeats.** A failure that returns after repair needs its cause found.
7. **Extend gradually.** As breakdown hours fall, use the freed time to cover the next group of assets.

How to select and schedule the preventive tasks is covered in our article on [preventive maintenance](/blog/preventive-maintenance).

The early months are the hardest, because the preventive work is added before the breakdowns decline. The inspections also find defects, so corrective work rises for a time. This is the expected course: faults are being repaired on the team's schedule and not on the equipment's.

## Kadmoon CMMS

Kadmoon CMMS is Kadmoon's maintenance management software. Breakdowns are reported as work requests and handled as work orders with priorities, labor, parts and failure codes, recorded against assets identified by QR codes, so that the history needed to rank the worst assets builds up as the work is done. Preventive plans run by calendar and by meter, with checklists. The product also covers spare parts inventory, purchase orders, reports for MTTR, MTBF and PM compliance, and a mobile app for technicians. It is sold per seat, with a free plan and paid plans, and it is in early access. See [CMMS software](/products/cmms-software).

To go through where your team's hours go today, [book a 30-minute call](/contact).
