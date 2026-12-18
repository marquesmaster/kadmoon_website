---
title: "HIPAA risk assessment: how to do one, step by step"
description: "A practical HIPAA risk assessment guide: what the Security Rule requires, the steps HHS describes, how to rate risks and what to do with the results."
category: "Security and Compliance"
primaryKeyword: "hipaa risk assessment"
date: "2026-12-18"
tags: ["hipaa risk assessment", "hipaa security risk assessment", "hipaa risk analysis", "hipaa risk assessment template", "hipaa compliance"]
takeaways:
  - "The HIPAA Security Rule requires covered entities and business associates to conduct an accurate and thorough risk analysis of the electronic protected health information they handle."
  - "HHS does not prescribe a method. Its guidance lists the elements an analysis should include, from scope and data collection to the level of each risk and its documentation."
  - "The assessment is the start, not the end. Each risk needs a decision and an owner in a risk management plan, and the analysis is repeated as systems change."
faqs:
  - q: "Does HIPAA require a risk assessment?"
    a: "Yes. The Security Rule lists risk analysis as a required implementation specification of its security management process standard (45 CFR 164.308(a)(1)(ii)(A)). It applies to covered entities and to business associates that create, receive, maintain or transmit electronic protected health information."
  - q: "How do you do a HIPAA risk assessment?"
    a: "Define the scope as every place electronic protected health information is created, received, stored or transmitted. Then inventory those systems, identify threats and vulnerabilities, review the safeguards in place, rate the likelihood and impact of each risk, document the results and plan how each risk will be treated."
  - q: "What are the 5 things a risk assessment should include?"
    a: "A useful minimum is: the scope and inventory of systems holding health data, the threats and vulnerabilities for each, the current safeguards, a rating of likelihood and impact that gives each risk a level, and a documented decision with an owner for every significant risk."
  - q: "What are the 5 basic rules of HIPAA?"
    a: "The rules most often listed are the Privacy Rule, the Security Rule, the Breach Notification Rule, the Enforcement Rule and the Omnibus Rule of 2013, which extended several obligations to business associates."
  - q: "How often should a HIPAA risk assessment be done?"
    a: "HIPAA expects the analysis to be reviewed and updated as the environment changes, such as a new system, a new vendor or an incident. Many organizations repeat it every year, and changes proposed by HHS to the Security Rule would make a yearly review an explicit requirement."
---

A HIPAA risk assessment is the starting point of every HIPAA security program. The Security Rule calls it a risk analysis and requires it of covered entities and of business associates, which includes most software companies that store or process health data for providers and health plans. This article explains what the rule requires, the steps HHS describes and how to turn the results into a plan.

## What the Security Rule requires

The Security Rule's security management process standard has four required implementation specifications. The first is risk analysis: an accurate and thorough assessment of the potential risks and vulnerabilities to the confidentiality, integrity and availability of electronic protected health information, or ePHI ([45 CFR 164.308](https://www.hhs.gov/hipaa/for-professionals/security/guidance/guidance-risk-analysis/index.html)). The second is risk management, which means putting in place measures that reduce those risks to a reasonable and appropriate level.

The rule does not prescribe a method. HHS's guidance on risk analysis describes the elements an analysis should contain and points to NIST publications, such as SP 800-30, as references ([HHS guidance](https://www.hhs.gov/hipaa/for-professionals/security/guidance/guidance-risk-analysis/index.html)). HHS and the Office of the National Coordinator also publish a free Security Risk Assessment Tool aimed at smaller practices.

## Who needs one

- **Covered entities:** health care providers that bill electronically, health plans and health care clearinghouses.
- **Business associates:** companies that create, receive, maintain or transmit protected health information on behalf of a covered entity. Software, cloud and billing vendors are common examples.
- **Subcontractors of business associates** that handle the same data.

For a health tech company, the risk assessment is often the first document a customer asks for before it signs a business associate agreement.

## The steps

HHS's guidance lists the elements below. They form a practical sequence.

### 1. Define the scope

The scope is all ePHI the organization creates, receives, maintains or transmits, in every form and location: production databases, backups, analytics copies, laptops, email, file shares, third-party services and paper scanned into systems. Data that leaves the main system is where most gaps are found.

### 2. Collect the data

Build an inventory of the systems, vendors and data flows inside the scope. For each one, record what ePHI it holds, who has access and how data moves in and out. Interviews with the people who run the systems are as important as documents.

### 3. Identify threats and vulnerabilities

For each system, list what could go wrong and what weakness would allow it. Threats include stolen credentials, ransomware, lost devices, misconfigured cloud storage, insider misuse and vendor breaches. Vulnerabilities are the specific weaknesses: no multi-factor authentication, unpatched servers, shared accounts, no audit logging.

### 4. Assess the current safeguards

Record the administrative, physical and technical safeguards already in place for each risk, and whether they are configured and used as intended.

### 5. Determine likelihood and impact

Rate how likely each threat is to exploit each vulnerability, given the current safeguards, and what the impact would be on patients and on the organization.

### 6. Determine the level of risk

Combine likelihood and impact into a risk level. A simple matrix is enough for most organizations:

| Likelihood | Low impact | Medium impact | High impact |
| --- | --- | --- | --- |
| High | Medium | High | High |
| Medium | Low | Medium | High |
| Low | Low | Low | Medium |

### 7. Document the results

Write down the scope, the method, the inventory, each risk with its rating and the date. The documentation is what you show a customer, an auditor or regulators.

### 8. Review and update

Repeat the analysis as the environment changes and on a regular schedule. A new system, a new vendor or a security incident is a reason to update it.

## From assessment to risk management

The assessment only lists risks. The risk management plan decides what to do about each one:

- **Reduce** the risk with a control, such as multi-factor authentication or encryption.
- **Transfer** part of it, for example to a vendor under a contract, or with insurance.
- **Accept** a low risk, with the reason written down.
- **Avoid** it by stopping the activity, such as removing ePHI from a system that does not need it.

Each decision needs an owner and a date. Customers and auditors look for the link between the risks found and the actions taken.

## Common mistakes

- **Treating a checklist as the analysis.** A list of safeguards is useful, but the rule asks for an analysis of risks to your systems.
- **Leaving out vendors and copies.** Analytics exports, support tools and backups often hold ePHI and are missed.
- **No follow-up.** An assessment with no risk management plan does not meet the requirement it supports.
- **Never updating it.** An analysis from several years ago does not reflect current systems.

## Changes under discussion

HHS published proposed changes to the Security Rule in January 2025, including more prescriptive requirements for risk analysis and a yearly review. As of this writing they are proposals, not final rules. A risk assessment done well today, with an inventory, ratings and a management plan, is the foundation either way.

## How we help

We run HIPAA risk assessments for health tech companies and providers, write the policies and safeguards they lead to, and keep the program current as part of a [vCISO](/teams/vciso) plan. See [HIPAA compliance](/teams/hipaa-compliance) for the scope of the work and [Teams pricing](/teams/pricing) for starting prices.

## Summary

A HIPAA risk assessment identifies where electronic health data lives, what could happen to it and how likely and serious each risk is. HIPAA requires it, HHS describes its elements, and its real value comes from the risk management plan that follows. Done once and updated as systems change, it is the document that the rest of a HIPAA program is built on.
