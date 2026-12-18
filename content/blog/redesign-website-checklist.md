---
title: "Redesign website checklist: every task from planning to post-launch"
description: "A redesign website checklist organized by phase: planning, content, design, build, testing, launch day and the first month, with an owner for each area."
category: "Websites"
primaryKeyword: "redesign website checklist"
tags: ["redesign website checklist", "website redesign", "redesign a website", "redesign the website", "website launch"]
takeaways:
  - "Most redesign problems come from tasks nobody was assigned, so each area of the checklist needs a named owner on the client side or the vendor side."
  - "Content is the task most likely to delay a launch, and it should start in the planning phase and not after the design is approved."
  - "The project does not end at launch, because the first month is when broken redirects, tracking gaps and form problems appear and have to be corrected."
faqs:
  - q: "What should a website redesign checklist cover?"
    a: "Goals and measurement, an inventory of the current site, content, design, build, integrations, search protection, accessibility, legal pages, testing, launch-day steps and monitoring after launch. Each item should have an owner and a completion date."
  - q: "What is the first step when you redesign a website?"
    a: "Agree in writing on why the redesign is happening and how success will be measured, and record the current figures for comparison. Decisions about design and structure follow from that."
  - q: "How long does a website redesign take?"
    a: "It depends on the number of templates, the content work and the integrations. A frequent cause of delay is content that the company has not written. Kadmoon delivers websites and web apps in up to two months from an agreed scope."
  - q: "What is most often forgotten in a redesign?"
    a: "Redirects for changed addresses, forms that stop delivering to the CRM, conversion tracking, the transfer of ownership of domain and hosting accounts, and transactional emails such as form confirmations."
---

A redesign website checklist is a list of the tasks a redesign project requires, arranged so that nothing is left to be discovered after launch. This redesign website checklist is organized by phase, from the decision to redesign through the first month of the new site, and it marks who normally owns each area. It applies to marketing and business sites of small and mid-sized companies. Sites with logins, transactions or heavy integrations need additional items for those functions.

## How to use this list

Copy the items of this redesign website checklist into a spreadsheet with three extra columns: owner, due date and status. Delete what does not apply and assign each line to a person, since redesign problems usually come from tasks each side believed the other was handling.

| Area | Usual owner |
|---|---|
| Goals, budget, approvals | Client project lead |
| Content writing and approval | Client, with vendor guidance |
| Design and build | Vendor |
| Search inventory and redirects | Vendor, with client access to data |
| Domain, DNS, legal pages | Client |
| Integrations | Vendor, with client system owners |
| Testing | Both |

## Phase 1: planning

- Write down the reasons for the redesign and two or three goals that can be measured after launch.
- Record current figures: visits by source, leads per month by form, conversion rates of the main pages, search rankings for the main queries, performance scores.
- Name one decision maker and a small review group.
- Set the budget range and the target date, and decide which gives way if they conflict.
- List the audiences and the main task each performs on the site.
- Export a full list of current URLs with their traffic and inbound links.
- List every form, where its submissions go, and every script and third-party tool installed on the site.
- List the integrations: CRM, email platform, chat, scheduling, payments.
- Confirm who holds the logins for the domain registrar, DNS, hosting, analytics and search console. Recover any that are missing now.
- Select the vendor or team. If a formal process is required, see [RFP for website redesign](/blog/rfp-for-website-redesign).

## Phase 2: structure, content and design

- Decide which pages stay, which are merged, which are removed and which are new.
- Draw the new sitemap and navigation, with labels in the words customers use.
- Keep existing URLs where practical. Where they change, begin the redirect map.
- Identify the pages that bring the most organic traffic and protect their topics and depth.
- Assign a writer and an approver for every page, with dates.
- Write a primary message and call to action for each page type.
- Collect proof: customer stories with permission, logos with approval, figures that can be supported.
- Arrange photography or select images, and confirm the licenses.
- Write titles and meta descriptions for each page.
- Review legal pages (privacy policy, terms, cookie notice) with your legal advisers.

Content should be underway before design is final. Designs built around placeholder text often fail when the real text arrives.

### Design

- Agree on the list of templates and components to be designed.
- Review designs with real content, on phone and desktop sizes.
- Check color contrast, text size and focus states against the accessibility standard the company has adopted.
- Define states for forms: empty, error, success.
- Approve the designs in writing, through the single decision maker.

## Phase 3: build

- Set up a staging site protected by a password.
- Build templates and components, with content editable by non-technical staff.
- Implement forms with validation, spam protection and delivery to the CRM, including the lead source.
- Set up transactional emails: confirmations to the visitor and notifications to staff.
- Implement structured data, the XML sitemap, canonical tags and correct error pages.
- Load the redirect map.
- Install analytics, conversion events and consent handling.
- Optimize images and limit third-party scripts.
- Migrate articles and other bulk content, preserving dates, authors and addresses.
- Configure backups, updates and monitoring for the production environment.
- Document how to edit content and who to contact for support.

## Phase 4: testing before launch

- Read every page for errors in text, links and images.
- Test each form from end to end: submit, confirm the record in the CRM, confirm the emails.
- Test on current versions of the main browsers and on real phones.
- Test with keyboard only and with a screen reader on key pages.
- Run a crawler over staging to find broken links, missing titles and incorrect canonicals.
- Test every line of the redirect map.
- Measure performance on mobile and compare with the recorded baseline.
- Confirm that analytics and conversion events fire once per action.
- Train the editors and have each one publish a test page.
- Agree on the launch date, the people on duty and the rollback plan.

## Phase 5: launch day

1. Take a full backup of the old site and keep it accessible.
2. Lower the DNS record's time to live in advance, then switch.
3. Confirm the security certificate is valid on all domain variants.
4. Remove staging protections and verify that no noindex tag or robots block remains.
5. Test the redirects on production.
6. Submit one real form and one test conversion.
7. Submit the new sitemap in the search console.
8. Check that the old addresses with and without www, and with and without HTTPS, resolve to the final address.

## Phase 6: the first month

- Review search console reports for crawl errors and unexpected exclusions.
- Check server logs or error reports for requests to old addresses missing from the redirect map, and add them.
- Compare leads per form with the earlier figures. A sudden drop to zero usually means a broken form or tracking event.
- Compare organic visits and rankings with the baseline, page by page. The detailed method is in [website redesign SEO](/blog/website-redesign-seo).
- Fix defects under the vendor's warranty terms.
- Schedule a review of the goals set in phase one, once enough data has accumulated.

### Items that are easy to miss

- Email addresses and DNS records on the same domain, which must not be disturbed by the switch.
- Links to the site in email signatures, printed materials, directory listings and advertising campaigns.
- PDFs and downloadable files with their own inbound links.
- Paid campaign destinations that point to addresses about to change.
- Ownership: the client should hold the domain and the analytics property, and the contract should state who owns the design files and the code, who hosts the site and how the content can be exported. The arrangements are set out in [who owns the code and why it matters](/blog/who-owns-the-code-and-why-it-matters).

## How Kadmoon runs a redesign

We build [websites and web apps](/services/web-apps) from a proven base, so many technical items above are already in place when the project begins: editable templates, form handling with CRM delivery, structured data, sitemaps, redirect handling, performance work and the deployment setup. The project time goes into structure, content and the client's integrations. Each phase ends with a gate where the client approves before the next begins, as described in [how we work](/method).

The scope is agreed in writing before the work starts and delivery takes up to two months. The work is charged as an implementation fee and then a monthly subscription, as explained on the [pricing](/pricing) page, and the client owns its content and data. What the budget depends on is explained in [website redesign cost](/blog/website-redesign-cost). If you are planning a redesign and want to review the scope against this list, [book a 30-minute call](/contact).
