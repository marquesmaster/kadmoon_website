---
title: "Web app security: the controls a business application needs"
description: "A plain guide to web app security for business owners and technical leads: the main risks, the controls that address them, testing methods and questions to ask."
category: "Websites"
primaryKeyword: "web app security"
tags: ["web app security", "web app security testing", "web app", "application security"]
takeaways:
  - "Most serious incidents in business applications come from a short list of causes: weak access control, unvalidated input, exposed secrets, outdated components and missing logs."
  - "Security is decided mainly in design, through choices about who can reach which data, and testing afterward confirms those choices more than it replaces them."
  - "A buyer does not need to be a specialist to assess a builder, because a few direct questions about access control, testing, backups and code ownership reveal how seriously security is treated."
faqs:
  - q: "What is web app security?"
    a: "It is the set of design decisions, coding practices, tests and operational controls that keep a web application's data and functions available only to the people entitled to them, and that allow the owner to detect and recover from a problem."
  - q: "What are the most common web application vulnerabilities?"
    a: "Broken access control, injection of malicious input, weak authentication, misconfigured servers and storage, components with known flaws, and insufficient logging. The OWASP Top 10 is a widely used reference list of these categories."
  - q: "How often should a web app be security tested?"
    a: "Automated checks should run on every change to the code. A deeper manual review or penetration test is appropriate before first launch and after significant changes. The right frequency for a given business should be set with its security or compliance adviser."
  - q: "Is a custom web app less secure than a packaged product?"
    a: "Not inherently. A packaged product benefits from a vendor's security team, and a custom app benefits from a smaller attack surface and full control over configuration. In both cases the outcome depends on how the software is built, configured and maintained."
  - q: "What are the 5 basic security principles?"
    a: "A commonly cited set is confidentiality, integrity, availability, authentication and non-repudiation. Confidentiality limits who can read data, integrity prevents unauthorized changes, and availability keeps the system usable. Authentication confirms identity, and non-repudiation means actions can be traced to who performed them. Other lists add least privilege and defense in depth."
---

Web app security is the practice of making sure an application exposes its data and functions only to the people who should have them. For a company that runs its operations on a browser-based system, web app security determines whether customer records, financial data and internal documents stay private and whether the business can keep working after something goes wrong. This article describes the main risks in plain terms, the controls that address each one, the methods used to test them, and the questions a non-specialist can ask a software builder.

## Where applications are actually exposed

A web application accepts requests from the public internet. Anyone can send it any request, regardless of what the screens allow. Security work starts from that fact. The interface is a convenience for honest users, and the server must assume every request could be hostile.

The risks fall into a few groups.

**Access control failures.** A signed-in user changes an ID in the address bar and sees another customer's invoice. A regular user calls an administrator function directly. These flaws are common because the check has to be written for every function and every record, and a single omission is enough.

**Injection.** Input from a user is passed into a database query, a system command or a page without being treated as data. The classic forms are SQL injection and cross-site scripting.

**Authentication weaknesses.** Passwords stored poorly, no protection against repeated guessing, sessions that never expire, or password reset flows that can be abused.

**Exposed secrets and misconfiguration.** Database passwords and API keys committed to source code, storage buckets open to the public, administrative interfaces reachable from the internet, and verbose error messages that reveal internals.

**Vulnerable components.** Modern applications are assembled from many open source libraries. A flaw in one of them is a flaw in the application until it is updated.

**No visibility.** Without logs of who did what, an intrusion may go unnoticed, and afterward nobody can establish what was accessed.

## The controls that address them

| Risk | Control |
|---|---|
| Access control failures | Permission checks enforced on the server for every request, written once in a shared layer and tested per role |
| Injection | Parameterized queries, output encoding, input validation on the server |
| Weak authentication | Strong password hashing, rate limiting, multi-factor authentication, single sign-on where available, short-lived sessions |
| Exposed secrets | Secrets held in a managed store, never in code, and rotated on a schedule |
| Misconfiguration | Infrastructure defined in reviewed configuration files, with private-by-default settings |
| Vulnerable components | Automated dependency scanning and a routine for applying updates |
| No visibility | An audit log of sign-ins, permission changes and access to sensitive records, with alerts on unusual activity |
| Data loss | Encrypted, tested backups and a written recovery procedure |

Two general principles sit behind the table. The first is least privilege: each user, service and database account receives only the access it needs. The second is defense in layers: no single control is assumed to work, so a failure in one is caught by another.

Encryption in transit and at rest protects against interception and stolen disks. It does nothing against a signed-in user who can reach records that the access rules should have denied, so an application needs both encryption and access control.

## Security decided in design

The most effective security decisions are made before code is written.

The data model determines how easily records can be separated by customer or department. If every record carries its owner and every query filters by it at one central point, cross-customer leaks become hard to introduce. If the separation is left to each screen, one will eventually be missed.

The role design determines how permissions are expressed. A small number of clearly defined roles with documented rights is easier to enforce and to audit than permissions assigned person by person.

The integration design determines how far a problem can spread. A connection to an accounting system that can only create invoices is less dangerous if compromised than one with full administrative rights.

These decisions belong in the specification. Our article on [software requirements](/blog/software-requirements) explains how to record them alongside the functional scope.

## Testing methods

Web app security testing uses several complementary techniques, and none of them is sufficient alone.

- **Code review.** A second engineer reads each change with security in mind before it is merged. AI-assisted review can add a further pass, as discussed in [AI coding review](/blog/ai-coding-review).
- **Static analysis.** Tools read the source code and flag patterns associated with vulnerabilities.
- **Dependency scanning.** Tools compare the libraries in use against published vulnerability records.
- **Dynamic scanning.** Tools probe the running application from outside, as an attacker would.
- **Permission tests.** Automated tests sign in as each role and confirm that forbidden actions are refused. These catch access control regressions that scanners often miss.
- **Penetration testing.** A specialist attempts to break in manually, combining weaknesses in ways that tools do not. For security specialists, [Cyberwalk, the IT staffing company of the same group as Kadmoon, has a cybersecurity practice](https://cyberwalk.com.br/outsourcing-de-ti/ciberseguranca).

A web app security test performed once before launch gives a picture of that moment. Applications change, new flaws are published in existing libraries, and the automated checks therefore need to run continuously.

## Regulated data

Applications that handle health information, payment card data or other regulated records are subject to specific frameworks, such as HIPAA and PCI DSS in the United States. The controls above support those frameworks but do not by themselves establish compliance. The exact obligations depend on the business and the data, and should be confirmed with the company's compliance or legal advisers. One way to reduce exposure is to let a payment provider collect card details so that the application never stores them.

## Questions to ask a builder

A buyer can learn a great deal from a few direct questions.

- Where are permissions enforced, and how are they tested for each role?
- How are secrets stored, and who has access to production?
- What automated security checks run on each change?
- How are third-party libraries kept up to date after launch?
- What is logged, and how long are logs kept?
- How are backups taken, and when was a restore last tested?
- Who owns the code and the data, where does the system run, and who operates it?

The last question matters for security as well as for commercial reasons. The contract should state who owns the code and the data, who has access to production, and how the data can be exported. See [who owns the code and why it matters](/blog/who-owns-the-code-and-why-it-matters).

## How Kadmoon handles security in a build

Kadmoon builds [websites and web apps](/services/web-apps) and [internal tools](/services/internal-tools) from a proven base, roughly half already built. Authentication, role-based permissions and audit logging are treated as foundations of the system and are specified during scoping, so they are not added near the end. Advanced AI does the heavy lifting in development, and senior engineers review every step, including the security-relevant parts of each change.

Kadmoon hosts and operates the system, and the monthly subscription covers hosting, monitoring, backups and security updates. The client owns its data and can export it whenever it asks. Kadmoon does not claim compliance certifications. Where regulated data is involved, the requirements are defined with the client's advisers during scoping and included in the fixed scope. The commercial model is on the [pricing](/pricing) page. The delivery gates are described in [how we work](/method).

If you are planning an application that will hold sensitive data, or want a second opinion on one you already run, [book a 30-minute call](/contact). We will go through the access model and the controls with you and point out where the risks are.
