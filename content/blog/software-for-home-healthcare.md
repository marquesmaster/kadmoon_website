---
title: "Software for home healthcare: what an agency's system must do"
description: "A guide to software for home healthcare agencies: intake, scheduling, visit verification, clinical documentation, billing and the tools built around them."
category: "Internal Tools"
primaryKeyword: "software for home healthcare"
tags: ["software for home healthcare", "home health scheduling", "visit verification", "home care agency software"]
takeaways:
  - "Home healthcare software follows the visit: it is authorized, scheduled, verified, documented, billed and paid, and each step depends on the one before it."
  - "Skilled home health and non-medical home care have different documentation and payer requirements, so an agency should confirm which type a product was designed for."
  - "The clinical and billing record is best kept in an established product, while custom tools fit the operational work around it, such as intake, caregiver matching, family communication and management reporting."
faqs:
  - q: "What does home healthcare software do?"
    a: "It manages referrals and intake, patient and caregiver records, visit scheduling, verification that visits took place, clinical or care notes, billing to payers and payroll data for field staff."
  - q: "What is the difference between home health and home care software?"
    a: "Home health software supports skilled clinical services ordered by a physician, with clinical assessments and episode-based documentation. Home care software supports non-medical personal care and companionship, where scheduling, caregiver matching and hourly billing are the main functions."
  - q: "Does home healthcare software need to comply with HIPAA?"
    a: "Agencies that handle protected health information have obligations under HIPAA, and their software and vendors are part of that. The specific requirements for a given agency and system should be confirmed with its compliance officer or legal counsel."
  - q: "Can a home healthcare agency use custom software?"
    a: "Yes, most often for tools that sit beside the clinical and billing system, such as a referral tracker, a caregiver matching tool, a family portal or reporting across branches. Replacing the clinical record itself is a larger decision with regulatory implications."
---

Software for home healthcare supports care that is delivered in the patient's residence by staff who spend their day in the field. The office cannot see the work directly, so the software for home healthcare has to supply what a facility provides through physical presence: knowing who is with which patient, what was done, and whether it matched the plan. This article follows a visit from referral to payment, describes what the system must do at each step, and explains where packaged products fit and where custom tools are useful.

## Two kinds of agency

The term covers two businesses that share a setting and little else.

Skilled home health agencies provide nursing, therapy and related clinical services under a physician's orders, usually for a defined period after an illness, injury or hospital stay. Their documentation is clinical, and payers include Medicare, Medicaid and private insurers.

Non-medical home care agencies provide personal care, help with daily activities and companionship, often for long periods. Clients may pay privately, through long-term care insurance, or through Medicaid programs.

Products are generally designed for one type or the other. An agency that offers both needs to check how a product handles each line, since the documentation, billing and regulatory requirements differ.

## Following the visit

**Referral and intake.** Referrals arrive from hospitals, physicians, case managers and families. The agency records the patient, the referring source, the payer and the services requested, then verifies eligibility and any authorization the payer requires. An authorization usually specifies the services, the number of visits or hours, and the dates. The system has to hold that as a limit that scheduling cannot exceed.

**Plan of care.** For skilled services, clinicians assess the patient and a plan of care is established with the physician. For non-medical care, a care plan lists the tasks to be done on each visit. Either way, the plan defines what a correct visit looks like.

**Scheduling.** Visits are assigned to clinicians or caregivers. This is the operational center of the agency and is covered in the next section.

**Visit verification.** The caregiver checks in and out, typically through a mobile app that records time and location. Electronic visit verification is a federal requirement for certain Medicaid-funded home services, and states implement it in different ways. An agency should confirm with its state program and compliance adviser which systems and data formats apply to it.

**Documentation.** The caregiver or clinician records what was done. For skilled care this includes clinical notes and standardized assessments required by payers. For personal care it is the task list and any observations or changes in condition.

**Billing.** Verified and documented visits become claims to payers or invoices to private clients. A visit that lacks authorization, verification or documentation cannot be billed, so errors early in the chain surface here.

**Payroll.** Verified time, travel and mileage feed payroll for field staff.

## Why scheduling is the hard part

Scheduling in home healthcare has more constraints than most scheduling problems. Each visit needs a caregiver with the right qualifications and current credentials. Patients often prefer or require continuity with the same caregiver. Language, gender preferences and pets or smoking in the home can all matter. Travel time between homes affects how many visits fit in a day. The authorization caps total hours. Caregiver availability changes weekly, and call-outs have to be covered within hours.

A scheduling tool should therefore filter eligible caregivers for an open visit, show the consequences of a change before it is made, and alert the office to missed or late check-ins quickly enough for someone to act. General scheduling principles for clinical settings are discussed in [scheduling software for healthcare](/blog/scheduling-software-for-healthcare).

## What to check when evaluating products

- Confirm the product is designed for your service type, skilled, non-medical or both.
- Confirm it supports the payers you bill and the visit verification arrangements in your state.
- Test the mobile app with real field staff, including in homes with poor connectivity.
- Enter an authorization and check that scheduling respects its limits.
- Check how credentials, licenses and required training are tracked and whether expired items block scheduling.
- Review how the product handles a missed visit from alert to resolution.
- Ask how data can be exported and what integration options exist.
- Review the vendor's security documentation with your compliance officer.

Packaged software for home healthcare is the right foundation for nearly every agency. The clinical record, payer billing rules and verification formats change with regulation, and established vendors maintain them as part of the subscription.

## The operational gaps agencies fill themselves

Even with a good core product, agencies commonly manage several things in spreadsheets and email.

| Gap | What happens without a tool |
|---|---|
| Referral tracking | Referrals from each source are not followed up consistently, and conversion by source is unknown |
| Caregiver recruiting and onboarding | Applicants, background checks and training are tracked in separate lists |
| Caregiver matching | Coordinators rely on memory for preferences and history |
| Family communication | Updates are given by phone, with no shared record |
| Authorization monitoring | Expiring authorizations are noticed after visits have been delivered |
| Multi-branch reporting | Each branch reports differently, and totals are compiled by hand |

These are operational workflows more than clinical ones, and they vary by agency. They are good candidates for tools built to fit. Related topics are covered in [healthcare workflow automation](/blog/healthcare-workflow-automation) and, for the referral relationship side, [CRM for healthcare](/blog/crm-for-healthcare).

## Building around the clinical system

A custom tool in this setting should take data from the core product and add what it lacks, without becoming a second clinical record. A referral tracker can manage sources and intake until the patient is admitted, then hand the record to the core system. A matching tool can read schedules and caregiver profiles and propose assignments using the agency's own rules. An authorization monitor can read approved units and scheduled visits and warn coordinators before a limit is reached. A family portal can show visit times and care notes that the agency chooses to share.

Because these tools may handle protected health information, access control, audit logging, encryption and hosting arrangements have to be designed with the agency's compliance officer. Kadmoon does not give regulatory advice and does not claim compliance certifications. It builds to the requirements the agency and its advisers define.

## What a custom build looks like

The screens below show an operations system for a home care agency that also provides some skilled nursing and therapy visits. It sits beside the agency's clinical record and billing product and covers scheduling, matching, visit exceptions and authorizations. The agency, Quillhaven Home Care, and every client, caregiver and figure shown are sample data.

The first view is the visit board that schedulers watch through the day. Each row is a caregiver, with role and region, and each block on the timeline from 7 AM to 5 PM is a visit, colored by service: personal care, companionship, homemaker, skilled nursing, respite or therapy. Finished visits are faded, visits in progress are outlined, and a red line marks the current time, 11:40 AM. The indicators show 46 visits today, 17 done and 7 in progress, 94% of visits started within ten minutes over the last 30 days, and 4 open shifts, one of them from a call-out at 10:52 AM.

[[screen:home-health-software]]

The right rail is where the scheduler covers the call-out. The open visit for Agnes Holloway this afternoon is at the top of the list, and the system proposes Desmond Achebe, a caregiver in the same region who is free from 12:30 PM, is 4.2 miles from the previous visit, has worked with this client 6 times and is at 31 of 40 hours this week. The four match rules the agency set are all met: required skills, credentials current through the visit date, the client's preference for a caregiver who has worked there before, and no overtime. The scheduler offers the shift with one action or looks at the three other candidates. Below that are the day's verification exceptions, such as a check-in recorded away from the client's address, which a coordinator reviews while the details are fresh.

The second view is a client record, for Harold Whitaker, who receives personal care and respite under a state waiver program. The visits list shows each visit with the planned window, the caregiver, the service, the actual check-in and check-out times and a status: scheduled, verified, late start or needs review. The October 8 visit has no check-out recorded and is held from billing until a coordinator approves the caregiver's confirmation.

[[screen:home-health-software-client]]

Next to the visits is the care plan task list for the morning visit, the tasks the caregiver confirms in the mobile app. The indicators show 62 of 80 authorized personal care hours used on day 14 of the 31-day period. The activity feed turns that into a date: at the planned rate, the hours run out on October 27, and the renewal request is due October 24. The care team card shows continuity, with one primary aide who made 71 of the client's visits in the last 90 days.

The third view is the authorization list, used by intake and billing staff. Each row shows the client and payer, the service, hours or visits used against the number approved, the end date and a status: active, renewal due, near limit, exhausted or awaiting payer. The indicators show 212 active authorizations, 18 ending within 30 days and 9 over 90% used.

[[screen:home-health-software-authorizations]]

The rail opens the authorization for Agnes Holloway: 120 hours approved, 115 delivered and verified, and 21 more scheduled, which would put the agency 16 hours over the limit. The coordinator can request more hours from the payer or adjust the schedule before the visits happen, rather than discovering unbillable hours after the fact. At the bottom, the 22 visits held from billing are grouped by reason (unsigned note, missing check-out, outside the planned window, no active authorization), and the visits ready to bill are grouped by payer.

How visit data is exchanged with a state visit verification system and with the clinical record depends on the agency's state and products, and access controls, audit logs and hosting are defined with its compliance counsel. Kadmoon builds this kind of [home health software](/services/home-health-software) around the agency's services, payers and matching rules.

## How Kadmoon delivers these tools

Kadmoon builds [management and internal tools](/services/internal-tools) from a proven base, roughly half already built, and tailors the remainder to the agency's workflow. Advanced AI does the heavy lifting and senior engineers review every step. The scope is fixed in advance, and the tool is delivered in up to two months. Each system has an implementation fee and then a monthly subscription, hosted by Kadmoon, as explained on the [pricing](/pricing) page. The monthly fee has a base per system and an amount per active user, and the agency owns its data. The delivery steps are listed in [how we work](/method).

If your coordinators are managing referrals, matching or authorizations outside your main system, [book a 30-minute call](/contact). We will review the workflow and tell you whether your current product can cover it or whether a built tool is warranted.
