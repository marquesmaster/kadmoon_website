---
date: "2026-12-16"
title: "MTTF: what mean time to failure is and how to calculate it"
description: "MTTF explained: the mean time to failure formula, two worked examples, how it differs from MTBF and MTTR, and how to use it for spare parts and replacement plans."
category: "Internal Tools"
primaryKeyword: "mttf"
tags: ["mttf", "mean time to failure", "mttf formula", "mttf vs mtbf"]
takeaways:
  - "MTTF is the average operating time of a non-repairable item before it fails: total operating hours divided by the number of failures."
  - "MTTF applies to parts that are replaced, such as bearings, belts and sensors. Equipment that is repaired and returned to service is measured with MTBF."
  - "An MTTF is an average, not a guaranteed life. Many units fail well before it, so replacement intervals and spare parts stock should not be set at the MTTF itself."
faqs:
  - q: "What does MTTF stand for?"
    a: "MTTF stands for mean time to failure. It is the average time a non-repairable item operates before it fails and has to be replaced."
  - q: "How do you calculate MTTF?"
    a: "Add the operating hours of all the units observed and divide by the number of units that failed. Eight belts that ran a combined 32,000 hours before all eight failed have an MTTF of 4,000 hours."
  - q: "What is the difference between MTTF and MTBF?"
    a: "MTTF is used for items that are discarded and replaced when they fail. MTBF, mean time between failures, is used for equipment that is repaired and put back into service. A pump has an MTBF. The mechanical seal inside it has an MTTF."
  - q: "Is a higher MTTF better?"
    a: "Yes. A higher MTTF means the item lasts longer on average before it fails. When comparing two parts, check that both figures were measured under similar load, speed and environment, since those conditions change the result."
  - q: "Does an MTTF of 40,000 hours mean the part will last 40,000 hours?"
    a: "No. MTTF is an average across many units. Under the common assumption of a constant failure rate, about 63 percent of units fail before reaching the MTTF. A single part can fail much earlier or much later."
  - q: "Can MTTF be calculated before every unit has failed?"
    a: "Yes. Divide the total operating hours of all units, including those still running, by the number of failures observed so far. The estimate is less certain when few failures have occurred."
---

MTTF, mean time to failure, is the average time a non-repairable item operates before it fails. It is the reliability measure for the parts a maintenance team throws away and replaces: bearings, belts, seals, lamps, fuses, sensors. For equipment that is repaired and returned to service the measure is MTBF, and the time the repair takes is MTTR. The three are often confused because they share most of their letters. This article gives the definition and formula of MTTF, works through two examples, separates it from the other two measures and shows what a maintenance department can do with the number.

## Definition and formula

Mean time to failure is the total operating time of a group of identical items divided by the number of items that failed.

**MTTF = total operating time / number of failures**

The item in question is one that is not repaired. When it fails, its life is over and a new unit takes its place. That is the whole difference from MTBF: there is no "between" because each unit fails only once.

Operating time is normally counted in hours, but any measure of use works if it is applied consistently. Cycles suit a solenoid valve or a relay, miles suit a tire, and starts suit a motor contactor.

## A worked example with every unit run to failure

A plant uses the same V-belt on eight identical exhaust fans. Over two years the maintenance team recorded the running hours of each belt at the moment it failed.

| Belt | Hours at failure |
| --- | --- |
| 1 | 3,200 |
| 2 | 4,100 |
| 3 | 2,800 |
| 4 | 5,000 |
| 5 | 3,600 |
| 6 | 4,400 |
| 7 | 3,900 |
| 8 | 5,000 |
| Total | 32,000 |

MTTF = 32,000 hours / 8 failures = 4,000 hours.

The average is 4,000 hours, but the shortest life was 2,800 hours and three of the eight belts failed before 4,000. A team that planned to change every belt at 4,000 hours would still have had those three failures in service.

## A worked example with units still running

Waiting for every unit to fail is rarely practical. A long-lived part may take years, and the team needs an estimate sooner. The usual method counts all the hours accumulated, by failed units and by survivors, and divides by the failures seen so far.

A facility installs 50 identical proximity sensors on a conveyor system and observes them for 4,000 operating hours. Five sensors fail during that time, at 500, 1,200, 2,000, 2,900 and 3,400 hours. For this calculation the failed positions are left out after the failure.

- Hours from the five failed sensors: 500 + 1,200 + 2,000 + 2,900 + 3,400 = 10,000 hours
- Hours from the 45 survivors: 45 x 4,000 = 180,000 hours
- Total operating time: 190,000 hours

MTTF = 190,000 hours / 5 failures = 38,000 hours.

No single sensor has run anywhere near 38,000 hours. The figure is an estimate built from many units running for a short time, and it holds only if the failure rate stays about the same as the units age. With only five failures behind it, the estimate will move noticeably as more data arrives.

## MTTF and failure rate

When failures occur at a steady rate over the life of the item, the failure rate is the inverse of the MTTF.

**Failure rate = 1 / MTTF**

For the sensors, 1 / 38,000 is about 0.0000263 failures per hour, or roughly 26 failures per million operating hours. Component manufacturers often publish reliability data in this form.

The constant-rate assumption has a consequence that surprises many people. Under it, the share of units still working at a time equal to the MTTF is about 37 percent. About 63 percent have already failed. The MTTF is not the point where half the units are gone, and it is far from a minimum life.

The assumption suits many electronic components during their normal service life. It suits mechanical wear parts less well. A belt or a bearing has a low failure rate when new and a rising one as it wears, so its failures cluster around a typical life. Reliability engineers describe that pattern with a Weibull distribution and often quote a B10 life, the time by which 10 percent of units are expected to have failed. For wear parts, a B10 life is usually a better basis for a replacement interval than the MTTF.

## MTTF vs MTBF vs MTTR

| Measure | Full name | Applies to | Question it answers |
| --- | --- | --- | --- |
| MTTF | Mean time to failure | Items replaced on failure | How long does this part last on average? |
| MTBF | Mean time between failures | Equipment repaired and returned to service | How often does this machine stop? |
| MTTR | Mean time to repair | Repairs | How long does it take to get the machine back? |

One machine can involve all three. A centrifugal pump fails four times in a year and is repaired each time, so the pump has an MTBF. Two of those failures were the mechanical seal, which is discarded and replaced, so seals of that model have an MTTF. Each repair took a certain number of hours, and their average is the MTTR. The full treatment of the other two measures is in our articles on [MTBF](/blog/mtbf) and [MTTR](/blog/mttr).

Some reliability texts also use MTTF for repairable systems, to mean the average running time from the end of one repair to the next failure, and define MTBF as that time plus the repair time. Maintenance departments rarely make this distinction. If a supplier or a report uses the terms that way, ask which interval is meant.

## What a maintenance team does with MTTF

### Estimating spare parts consumption

MTTF converts directly into expected usage. Take the 50 sensors with an MTTF of 38,000 hours, on a line that runs 8,760 hours a year, with each failed sensor replaced at once. The 50 positions accumulate 50 x 8,760 = 438,000 operating hours a year. Dividing by 38,000 gives about 11.5 expected failures a year, close to one a month.

That number sets a starting point for the reorder point and the stock level of the part. It is an average, so some months will see none and others two or three, and the stock should allow for the supplier's lead time. The stock side is covered on the [spare parts inventory](/products/cmms-software/spare-parts-inventory-management-software) page.

### Setting replacement intervals

For a part that wears out, life data supports a scheduled replacement before the typical failure point. The belt example shows why the interval should be shorter than the MTTF: replacing at 4,000 hours would have missed three of eight failures, while replacing at 2,500 hours would have prevented all of them at the cost of discarding some remaining life. The right interval depends on what a failure in service costs compared with an early replacement. Once chosen, it becomes a time-based or meter-based task in the [preventive maintenance schedule](/blog/preventive-maintenance-schedule).

For a part with a constant failure rate, scheduled replacement does not help. A new unit is as likely to fail in the next hour as an old one, so replacing on a calendar spends money without reducing failures. These parts are better run to failure with a spare on the shelf, or monitored for condition where that is possible.

### Comparing parts and suppliers

When two suppliers offer an equivalent part, the plant's own failure records show which lasts longer in its conditions. A lower-priced bearing with half the life costs more once the labor and the downtime of the extra replacement are counted.

## Collecting the data

MTTF needs two facts about each unit: when it went into service and when it failed. Most plants do not track individual belts or sensors as assets, so the information has to come from work orders.

- **Record the part replaced.** The work order should list the part number issued from the storeroom against the asset it was fitted to.
- **Record the meter reading.** Running hours or cycles at replacement give life in use, which is more meaningful than calendar days for equipment that does not run continuously.
- **Separate failures from scheduled changes.** A belt changed during a planned task did not fail. Counting it as a failure understates the MTTF. It should enter the calculation as operating time without a failure.
- **Use a failure code.** A coded cause shows whether the part wore out or was damaged by misalignment, contamination or incorrect installation. Those are different problems with different remedies.

With these fields, the life of a part type can be calculated from the interval between successive replacements on the same asset.

## The limits of the measure

MTTF is an average and says nothing about the spread around it. Two parts with the same MTTF can behave very differently, one failing within a narrow band and the other at any time.

Published figures are measured under stated conditions. A bearing life from a catalog assumes a given load, speed, lubrication and temperature. Heat, dust, vibration or misalignment in the plant will shorten it, sometimes by a large factor. Field data from the plant's own work orders, where it exists, is the better guide.

Small samples give unstable results. An MTTF from three failures can double or halve with the next one.

A very large MTTF is easy to misread. A component rated at 500,000 hours is not expected to run for 57 years. The figure describes the failure rate of a large population during its normal service life, before wear-out begins.

MTTF is one of several reliability and performance measures. The wider set is described in our article on [maintenance KPIs](/blog/maintenance-kpis).

## Kadmoon CMMS

Kadmoon CMMS is Kadmoon's maintenance management software. It includes assets with QR codes, work requests, and work orders with checklists, labor and parts. It also covers preventive maintenance plans by calendar and by meter, spare parts inventory, purchase orders, failure codes with problem, cause and remedy, downtime records per asset and a mobile app for technicians. Reports for MTTR, MTBF and PM compliance are calculated from the work orders, and the parts recorded on each work order give the replacement history that a part-life calculation starts from. It is sold per seat, with a free plan and paid plans, and it is in early access. See the [CMMS software](/products/cmms-software) page.

To discuss how your team records failures and part replacements today, [book a 30-minute call](/contact).
