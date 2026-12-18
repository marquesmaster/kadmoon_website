---
title: "Vendor onboarding software: steps, controls and options"
description: "How vendor onboarding software handles requests, data collection, verification, approval and setup in accounting, plus the fraud controls that matter."
category: "Internal Tools"
primaryKeyword: "vendor onboarding software"
tags: ["vendor onboarding software", "vendor onboarding", "vendor master data", "supplier onboarding"]
takeaways:
  - "Vendor onboarding is the control point where a company decides who can be paid, so its quality determines the quality of the vendor master and the exposure to payment fraud."
  - "The software should let the vendor enter its own data, verify what can be verified, route the request for approval and create the record in accounting without retyping."
  - "Bank account details, at onboarding and on every later change, should be confirmed through an independent channel before a payment is released."
faqs:
  - q: "What is vendor onboarding software?"
    a: "It is software that manages the process of adding a new vendor: the internal request, collection of the vendor's company, tax and payment details, verification, approval and creation of the vendor record in the accounting system or ERP."
  - q: "What information is collected during vendor onboarding?"
    a: "Typically the legal name and address, tax identification and the corresponding tax form, contacts, payment terms, bank details, and documents that depend on the type of vendor, such as insurance certificates, licenses or signed agreements. The exact list should be confirmed with the company's finance and legal advisers."
  - q: "How long should vendor onboarding take?"
    a: "It varies with the type of vendor and the checks required. The useful measure is your own cycle time from request to an active vendor, broken down by step, since that shows whether the delay is with the vendor, a verifier or an approver."
  - q: "Who should own the vendor onboarding process?"
    a: "Ownership usually sits with finance or procurement, with a separation between the person who requests a vendor, the person who verifies the data and the person who approves. That separation is a basic control against errors and fraud."
---

Vendor onboarding software manages the steps between someone in the company wanting to buy from a new vendor and that vendor being active in the accounting system and able to receive payment. The process is short and has more consequences than its length suggests, because it is where duplicate records, wrong tax data and fraudulent bank details enter the company. This article walks through the steps, what the software should do at each one, the controls that deserve the most attention, and how to choose between a packaged product and a custom build.

## Why this process deserves its own system

In many companies a new vendor is set up from an email. An employee forwards a PDF form to accounts payable, someone types the details into the accounting system, and the first invoice is paid. Three problems follow.

The data is typed by someone who cannot verify it, so errors in names, tax identifiers and addresses become permanent. There is no record of who asked for the vendor or who approved it. The bank details arrive through email, which is the channel fraudsters use to impersonate vendors.

A dedicated process replaces the email with a controlled sequence and leaves a record at each step.

## The steps of the process

**1. Internal request.** An employee asks for a new vendor and states what will be bought, the expected spend, the department and the business reason. The system checks whether the vendor already exists, by name and by tax identifier, before the request goes further.

**2. Invitation and data collection.** The vendor receives a secure link and enters its own information: legal name, addresses, tax identification, contacts, payment details and the required documents. Having the vendor enter the data removes retyping and places responsibility for accuracy with the party that knows it.

**3. Verification.** The company checks what it can. Depending on its policy, this may include validating the tax identifier, screening the name against sanctions lists, confirming insurance coverage and confirming the bank account. Which checks are required is a decision for the company's finance, legal and compliance advisers.

**4. Risk and compliance review.** For vendors that will handle sensitive data or access systems, a security or compliance assessment is triggered. The article on [vendor risk management software](/blog/vendor-risk-management-software) covers that review.

**5. Approval.** The request is routed by rule, for example by expected spend, category or department. Design principles are in the article on the [approval workflow](/blog/approval-workflow).

**6. Creation in the system of record.** The approved vendor is created in the accounting system or ERP through an integration, with the same data that was verified. Retyping at this point would reintroduce the errors the process removed.

**7. Activation and communication.** The requester and the vendor are told that the vendor is active, with the payment terms and the instructions for submitting invoices.

## Conditional requirements

A single form for all vendors is either too long for most or too short for some. Good vendor onboarding software asks different questions depending on the type of vendor.

- A subcontractor working on site is asked for insurance certificates and safety documentation.
- A provider that will process personal data is asked for security and privacy information.
- A professional services firm is asked for a signed agreement and rate schedule.
- A foreign vendor is asked for the tax forms that apply to its situation.
- A one-time, low-value vendor follows a short path.

The rules that decide which path applies should be configurable by the process owner and visible to the requester from the start, so the vendor is not surprised by additional requests.

## The controls that matter most

**Bank detail verification.** Before the first payment, the bank account should be confirmed through a channel independent of the one that supplied it, such as a call to a known phone number. The same applies to every later change request. A change of bank details received by email is a common method of payment fraud, and the system should hold any change until a named person records the verification.

**Duplicate prevention.** The check by tax identifier at the request stage prevents the same vendor from being created twice, which avoids duplicate payments and split spend history.

**Segregation of duties.** The person who requests a vendor should not be the person who approves it, and neither should be able to edit bank details alone.

**Document expiry.** Certificates and licenses collected at onboarding expire. The system should store the dates and request renewals, or the onboarding file becomes outdated within a year.

**Audit trail.** Every submission, verification, approval and change is recorded with user and time.

## What to check when evaluating products

Vendor onboarding is sold as a standalone product, as a module of procurement and payables suites, and as a function of broader [vendor management software](/blog/vendor-management-software). The checks are the same in each case.

| Question | Why it matters |
| --- | --- |
| Does it create the vendor in our accounting system or ERP automatically? | Without this, data is retyped and the main benefit is lost |
| Can forms and required documents vary by vendor type? | One form for all vendors slows the simple cases |
| Which verifications are built in, and which are manual? | Determines the workload that remains with the team |
| How are bank detail changes handled after onboarding? | This is the highest fraud exposure |
| What does the vendor experience, on a phone and without training? | Decides how quickly vendors complete the process |
| Can we report cycle time by step? | Shows where requests are waiting |

## Packaged product or custom build

Packaged vendor onboarding software is the right choice when the company's ERP or payables system offers an onboarding module that covers its vendor types, or when a standalone product integrates cleanly with the system of record. Built-in verification services are a real advantage of established products.

A custom build suits companies whose onboarding is specific. Examples include contractors who must be qualified per trade and per region, suppliers approved per product line with quality documents, carriers with authority and insurance checks, and groups with several legal entities that each need the vendor set up differently. It also suits companies that want onboarding to be the front end of their own [vendor portal](/blog/vendor-portal-software).

Kadmoon builds these as [internal tools](/services/internal-tools): the request form with duplicate check, a secure vendor form with conditional sections, verification tasks, approval routing, document expiry tracking, the integration that creates the vendor in accounting, and a controlled process for bank changes. The build starts from a proven base, roughly half already built. Advanced AI does the heavy lifting and senior engineers review every step. The scope is fixed in advance, with delivery in up to two months. Each system has an implementation fee and then a monthly subscription, hosted by Kadmoon. The client owns its data. See [pricing](/pricing) and [how we work](/method).

To review your current onboarding process and the options for it, [book a 30-minute call](/contact).
