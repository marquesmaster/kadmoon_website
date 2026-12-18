---
title: "SOC 2 Type 1 vs Type 2: which report to get first"
description: "SOC 2 Type 1 vs Type 2 explained for growing companies: what each report proves, how long each takes, what buyers ask for and the usual path from one to the other."
category: "Security and Compliance"
primaryKeyword: "soc 2 type 1 vs type 2"
date: "2026-12-18"
tags: ["soc 2 type 1 vs type 2", "soc 2 type 1", "soc 2 type 2", "soc 2 compliance", "soc 2 readiness"]
takeaways:
  - "A Type 1 report says your controls are designed correctly on one date. A Type 2 report says they also worked over a period, usually three to twelve months."
  - "Most growing companies get a Type 1 first to answer buyers quickly, then start the observation period for a Type 2, which is what most enterprise procurement teams expect."
  - "The work that decides the timeline is readiness: written policies, controls that run every day and evidence that shows they ran. The audit itself is the shorter part."
faqs:
  - q: "What is the difference between SOC 2 Type 1 and Type 2?"
    a: "A Type 1 report gives the auditor's opinion on whether your controls are suitably designed at a specific date. A Type 2 report covers the same design and adds whether the controls operated effectively over a period of time, with the auditor testing samples of evidence from that period."
  - q: "Is SOC 2 Type 2 necessary?"
    a: "It is not required by law. It becomes necessary when your customers ask for it, which is common in enterprise, financial services and healthcare sales. Many buyers accept a Type 1 for a first contract if a Type 2 is already in progress."
  - q: "How hard is it to get SOC 2?"
    a: "The audit is not the hard part. The work is putting controls in place and keeping evidence that they run: access reviews, onboarding and offboarding records, change approvals, backups, monitoring and vendor reviews. With a clear plan, most companies of up to 50 people are ready for a Type 1 audit in about eight weeks."
  - q: "Is SOC 2 or SOC 3 better?"
    a: "They serve different readers. A SOC 2 report is detailed and is shared with customers under a nondisclosure agreement. A SOC 3 report is a short general-use summary that can be published on a website. Buyers who review vendors closely ask for the SOC 2 report."
  - q: "How long is the observation period for a Type 2?"
    a: "The auditor and the company agree on it. Three months is common for a first Type 2, and later reports usually cover twelve months so that each year is fully covered."
---

The question of SOC 2 Type 1 vs Type 2 usually comes up when a customer's security team asks for a SOC 2 report and the company has none. Both are audit reports issued by a licensed CPA firm under the AICPA's attestation standards, and both evaluate your controls against the Trust Services Criteria. They differ in what they prove and in how long they take. This article explains the difference, what buyers expect and the order most growing companies follow.

## What SOC 2 covers

SOC 2 reports on the controls a service organization uses to protect the data it handles for customers. The Trust Services Criteria are grouped into five categories:

- **Security**, which is required in every SOC 2 report
- **Availability**, for companies that commit to uptime
- **Confidentiality**, for companies that handle data marked confidential
- **Processing integrity**, for systems whose output must be complete and accurate
- **Privacy**, for the handling of personal information

Most companies start with Security alone and add categories when customers ask for them. Adding categories adds controls to implement and evidence to collect, so it is worth confirming what your buyers actually require before expanding the scope.

## Type 1 and Type 2 side by side

| | SOC 2 Type 1 | SOC 2 Type 2 |
| --- | --- | --- |
| What the auditor tests | Whether controls are suitably designed | Whether controls are suitably designed and operated effectively |
| Time covered | One date | A period, commonly 3 to 12 months |
| Evidence required | Policies, configurations and walkthroughs as of that date | Samples from across the period: tickets, reviews, logs, approvals |
| Time to the report | Weeks after readiness | The observation period plus the audit fieldwork |
| What it tells a buyer | The program exists and is designed correctly | The program has been running as designed |

A Type 1 is a snapshot. The auditor reads your policies, inspects the configuration of your systems and confirms that each control is designed to meet its criterion on the report date. A Type 2 adds time. The auditor selects samples from the observation period, for example several new hires to confirm their access was approved, or several code changes to confirm they were reviewed, and checks that the control worked each time.

## Which one buyers ask for

Enterprise procurement and security teams generally prefer a Type 2, because it shows the controls are followed in practice and not only written down. In practice, many buyers accept a Type 1 for a first contract when the vendor can show that the Type 2 observation period has started and give a date for the report.

A Type 1 makes sense first when:

- A specific deal is waiting on a SOC 2 report and the buyer will accept a Type 1
- The company has never been audited and wants to find gaps in design before a longer period starts
- Controls are new, and there is no history of evidence yet

Going straight to a Type 2 makes sense when the buyers in your market insist on it and there is no deal that depends on a faster report.

## The usual path

Most growing companies follow the same sequence:

1. **Readiness.** Define the scope, write the policies, implement the controls and set up the way evidence is collected. A gap assessment at the start shows what is missing.
2. **Type 1 audit.** The CPA firm tests the design of the controls as of a date and issues the report.
3. **Observation period.** The controls run as designed and evidence accumulates. Three months is common for a first Type 2.
4. **Type 2 audit.** The auditor tests samples from the period and issues the report.
5. **Yearly cycle.** Later Type 2 reports usually cover twelve consecutive months. Between reports, some auditors issue a bridge letter that covers the gap until the next report.

Readiness is where the timeline is decided. A company with written policies, single sign-on, device management and a habit of documenting changes moves through it quickly. A company that runs on shared passwords and undocumented processes needs more time, whatever type of report it chooses.

## What readiness involves

The controls behind a SOC 2 report fall into a few groups that apply to almost every company:

- **Access:** single sign-on and multi-factor authentication, access approved at onboarding, removed at offboarding and reviewed every quarter
- **Change management:** code changes reviewed and approved before they reach production
- **Operations:** backups that are tested, monitoring and alerting, an incident response plan
- **Vendors:** a list of the vendors that handle customer data, with a review of each one's security
- **People:** background checks where lawful, security training, signed policies
- **Risk:** a yearly risk assessment and the decisions made about each risk

Compliance platforms such as Vanta, Drata and Secureframe connect to your cloud, identity and code systems and collect much of the evidence automatically. They reduce the manual work. They do not write your policies or make the decisions that the controls require.

## Cost and effort

The cost has two parts: the readiness work and the auditor's fee. Drata puts SOC 2 audit fees for smaller companies at roughly $7,500 to $15,000, with readiness, remediation and tooling on top ([Drata](https://drata.com/blog/soc-2-audit-cost)). A Type 2 audit costs more than a Type 1 because the auditor tests samples across a period.

The larger cost for most companies is the time of their own team. Engineers who are setting up controls and gathering evidence are not shipping product. That is the reason many companies bring in outside help for readiness and for the security leadership that keeps the program running afterward. Our [SOC 2 readiness](/teams/soc-2-readiness) and [vCISO](/teams/vciso) pages describe how that work is organized, and the starting prices are on [Teams pricing](/teams/pricing).

## Common mistakes

- **Choosing too many categories.** Each category adds controls. Start with what buyers ask for.
- **Treating the audit as a project with an end.** A Type 2 tests a period, so controls that lapse after the Type 1 show up as exceptions in the next report.
- **Writing policies that do not match practice.** The auditor tests what the policy says. A policy that promises monthly access reviews when the team does them quarterly creates an exception.
- **Starting the observation period before the controls run.** Evidence from the first weeks counts. The period should start once every control is in place.

## Summary

The choice between SOC 2 Type 1 vs Type 2 is a question of timing more than of preference. A Type 1 shows that the program is designed correctly and can be in hand within weeks of readiness. A Type 2 shows the program has been working, and it is the report most enterprise buyers expect over time. For most growing companies the answer is both, in that order, with the observation period for the Type 2 starting as soon as the Type 1 controls are in place.
