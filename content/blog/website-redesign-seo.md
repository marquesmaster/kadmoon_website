---
title: "Website redesign SEO: how to keep your rankings through a rebuild"
description: "Website redesign SEO in practice: the inventory to take before work starts, the redirect map, the launch day checks, and how to monitor the weeks after."
category: "Websites"
primaryKeyword: "website redesign seo"
tags: ["website redesign seo", "website redesign", "seo friendly website redesign", "website redesign and seo", "redirects"]
takeaways:
  - "Rankings are lost in a redesign mainly through changed URLs without redirects, removed content and technical settings carried over from the staging site."
  - "A complete inventory of current pages, with their traffic and inbound links, is the document that every later SEO decision in the project depends on."
  - "Some fluctuation after launch is normal, and it can only be told apart from a real problem when a baseline was recorded before the launch."
faqs:
  - q: "Does a website redesign affect SEO?"
    a: "Yes. A redesign changes the signals search engines rely on: URLs, content, internal links, page speed and markup. Handled carefully, the effect is neutral or positive. Handled without planning, it can remove pages from the results."
  - q: "How do I redesign a website without losing rankings?"
    a: "Record the current state, keep URLs where possible, redirect every changed URL to its closest equivalent with a permanent redirect, keep the content that ranks, check the technical settings before launch and monitor the search console afterward."
  - q: "How long does SEO take to recover after a redesign?"
    a: "When URLs are redirected correctly and content is preserved, fluctuations usually settle within weeks. If pages were removed or redirects are missing, recovery depends on how quickly the errors are corrected, and some losses can be lasting."
  - q: "Should I change my URLs in a redesign?"
    a: "Only when there is a clear benefit, such as a structure that is confusing or inconsistent. A URL that ranks and has inbound links is an asset. Every change needs a redirect and carries some risk."
---

Website redesign SEO is the set of tasks that keeps a site's search visibility intact while its design, structure or technology changes. A redesign replaces the things search engines have learned about the site, so website redesign SEO has to be planned from the first day of the project and not checked at the end. This article follows the order of the work: what to record before starting, the decisions about URLs and content, the checks before and at launch, and the monitoring afterward.

## Why redesigns lose traffic

The losses have a small number of causes, and all of them are preventable.

- **URLs change and the old ones return errors.** Search engines and other sites still point to the old addresses. Without redirects, the accumulated value of those pages is discarded.
- **Content that ranked is removed or shortened.** A designer simplifies a long service page to a few lines, and the page no longer answers the queries it ranked for.
- **Staging settings reach production.** A noindex tag or a robots.txt block, correct on the test site, is left in place at launch.
- **Internal links disappear.** A new menu drops links to pages that depended on them.
- **The new site is slower.** Heavy scripts, large images and animation reduce performance, especially on phones.
- **Titles, headings and structured data are lost.** The new templates do not carry them over.

## Before anything is designed: the inventory

The first deliverable of website redesign SEO is a spreadsheet of the current site. It should include, for every indexable URL:

- the address, title, meta description and main heading
- organic visits and conversions over a meaningful period, such as the past twelve months
- the main queries the page ranks for, from the search console
- the number of external sites linking to it
- its current status (live, redirected, error)

A crawler tool collects the technical fields, and analytics and search console exports provide the rest. From this sheet, mark the pages that matter: those with the most organic traffic, the most conversions and the most inbound links. These pages get special protection during the project. Their content and URLs change only with a stated reason.

Record a baseline as well: rankings for the main queries, total organic visits per week, indexed page count and core performance measurements. This is what the results after launch will be compared with.

## Decisions about URLs and structure

The safest URL is the one that does not change. Where the current structure is reasonable, keep it, even if the new content management system suggests a different pattern.

Where URLs must change, build a redirect map: a table with each old address and the new address that replaces it. The rules are:

1. **Permanent redirects (301), one hop.** Old address directly to the final address, with no chains.
2. **Closest equivalent.** Each old page goes to the page that covers the same topic. Redirecting everything to the homepage is treated by search engines much like an error.
3. **Every URL, including old ones.** Include addresses that already redirect today, files such as PDFs that receive traffic, and variations with and without trailing slashes.
4. **Removed pages are decided one by one.** If a page has traffic or links and no replacement, consider keeping it. If it is truly obsolete, redirect it to the nearest relevant page or let it return a removed status.

## Decisions about content

Design and content decisions are usually made by people who are not looking at the search data. The inventory corrects that.

- For pages marked as important, the new version should keep the topics, headings and depth that the current one has. It can be rewritten and improved, and it should not be reduced to a slogan and three icons.
- When several weak pages cover the same topic, merging them into one stronger page is a good change. Redirect all of the old addresses to the merged page.
- Titles and descriptions are migrated deliberately. If they are being rewritten, the main query stays in the title.
- Image alt text, structured data and FAQ sections are listed as requirements for the new templates.

A redesign is also a chance to improve. Pages with impressions and low positions are candidates for better content. This is what a seo friendly website redesign means in practice: protecting what works and fixing what does not, based on data.

## Technical requirements for the new build

These are handed to whoever builds the site, as acceptance criteria.

- Content is present in the initial HTML, through server-side rendering or static generation.
- Each page has one main heading, a unique title, a self-referencing canonical tag and correct structured data.
- An XML sitemap is generated automatically and lists only indexable, final URLs.
- Performance targets on mobile are equal to or better than the current site's baseline.
- Redirects are implemented at the server or framework level and can be loaded from the map.
- Error pages return a real 404 status.
- The staging site is protected by a password, which is safer than relying on a noindex tag that can be forgotten.

## Launch day

A short list, executed in order, prevents most incidents.

1. Crawl the staging site and fix broken links, missing titles and wrong canonicals.
2. Test the full redirect map against staging: every old URL returns one permanent redirect to a live page.
3. Launch.
4. Immediately check robots.txt and a sample of pages for noindex tags.
5. Crawl the list of old URLs on production and confirm the redirects.
6. Submit the new sitemap in the search console.
7. Confirm that analytics and conversion tracking are recording, including forms.
8. Inspect the most important pages with the search console's URL inspection and request indexing.


## The weeks after

For at least the first month, review the following regularly:

- crawl errors and pages reported as not found in the search console
- indexed page count and any pages excluded unexpectedly
- rankings and clicks for the main queries against the baseline
- organic visits and conversions by page, compared with the same pages before launch
- server logs or reports for requests to old URLs that were missed in the map

Some movement is expected while search engines process the new structure. A drop concentrated on specific pages usually points to a specific cause, such as a missing redirect or reduced content, and can be corrected. Keep the redirects in place indefinitely. Removing them after a few months discards the links that still point to the old addresses.

## How Kadmoon handles SEO in a rebuild

When we rebuild a site as part of [websites and web apps](/services/web-apps), the inventory, the redirect map and the launch checks are part of the scope, alongside the design and the build. Our base already includes server-side rendering, automatic sitemaps, structured data, redirect handling and performance work, so the technical requirements above are met by default and the project effort goes into the content and structure decisions. The scope is agreed in writing before the work starts and delivery takes up to two months. The work is charged as an implementation fee and then a monthly subscription, as explained on the [pricing](/pricing) page. The steps are described in [how we work](/method).

No one can guarantee rankings after a redesign, since search engines and competitors are outside any builder's control. The risks that are within control can be removed. A wider list of tasks beyond SEO is in the [redesign website checklist](/blog/redesign-website-checklist), and budget considerations are in [website redesign cost](/blog/website-redesign-cost). If you are planning a rebuild and want the search side handled as part of it, [book a 30-minute call](/contact).
