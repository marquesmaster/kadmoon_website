---
title: "Single page web app: how it works and when to choose one"
description: "What a single page web app is, how it differs from a multi-page application, the tradeoffs in speed, search visibility and complexity, and when each one fits."
category: "Websites"
primaryKeyword: "single page web app"
tags: ["single page web app", "single-page web app", "one page web app", "web application architecture"]
takeaways:
  - "A single page web app loads once and then updates the screen with data from the server, which makes interaction fast after the first load and moves much of the logic into the browser."
  - "The architecture suits tools that users work in for long sessions and is a weaker fit for content that must be found through search engines."
  - "Server rendering and hybrid frameworks now let a project combine both approaches, so the decision can be made per section instead of for the whole product."
faqs:
  - q: "What is a single page web app?"
    a: "It is a web application that loads one HTML page and then changes what the user sees with JavaScript, fetching data from the server as needed, instead of loading a new page from the server for every click."
  - q: "Are single page apps bad for SEO?"
    a: "They can be if content is produced only in the browser, because search engines and link previews may not process it reliably. Rendering the public pages on the server or generating them ahead of time addresses this."
  - q: "Is a single page app faster than a multi-page site?"
    a: "After the first load, interactions are usually faster, because only data is exchanged. The first load can be slower, since the browser has to download and run the application code before anything useful appears."
  - q: "When should I not use a single page app?"
    a: "When the product is mostly content, such as articles or marketing pages, when users arrive from search and view one or two pages, or when the team is small and the added complexity brings no benefit to users."
  - q: "What is the difference between PWA and SPA?"
    a: "They describe different things. A single page application is an architecture in which the browser loads the application once and updates the screen with JavaScript instead of requesting new pages. A progressive web app is a web application that adds a manifest and a service worker so it can be installed and can work offline. An application can be both, either, or neither."
  - q: "Are PWA still a thing?"
    a: "Yes. Progressive web apps are still supported by the main browsers, and a web application can still be installed to a home screen or desktop and work offline through a service worker. Support for individual features, such as push notifications and installation prompts, varies by browser and operating system, so the target devices should be checked before relying on a specific capability."
---

A single page web app is an application that the browser loads once and then updates in place as the user works. Compared with a traditional site, where each click requests a new page from the server, a single page web app exchanges only data after the first load and redraws the relevant part of the screen. This article explains how the approach works, what it costs in complexity, how it compares with multi-page and hybrid designs, and how to decide which one a project needs.

## How it works

In a traditional multi-page application, the server holds the logic. When the user clicks a link or submits a form, the browser sends a request, the server builds a complete HTML page and the browser replaces what was on the screen.

In a single-page web app, the first request returns a minimal HTML page and a bundle of JavaScript. That code then takes over. It draws the interface, handles navigation inside the browser, and calls the server's API for data in a compact format, usually JSON. When the user moves from a list to a detail view, the address bar changes and the view changes, but no new page is loaded.

Three consequences follow. The server becomes mainly an API that supplies and stores data. The browser holds the application's state, meaning what the user has loaded and changed so far. And the front end becomes a substantial piece of software in its own right, with its own structure, tests and build process.

## What it does well

**Continuous interaction.** Filtering a table, dragging a card between columns, editing a record in place or watching a figure update all feel immediate, because nothing reloads.

**Long sessions.** Users of a dispatch board, a CRM or an editing tool keep the application open for hours. The cost of the first load is paid once.

**A clean separation.** The same API can serve the browser application, a mobile app and integrations with other systems.

**Partial offline behavior.** With additional work, the application can keep functioning through short connection losses and synchronize afterward.

## What it costs

**First load.** The browser must download, parse and run the application code before the user can do anything. On slow devices or networks this delay is noticeable unless the code is split and loaded in parts.

**Search visibility and link previews.** Content that exists only after JavaScript runs may not be indexed reliably, and previews in messaging and social applications may be empty. Public pages need server rendering or pre-generation to avoid this.

**State management.** Data held in the browser can become stale when another user changes it on the server. The application needs a deliberate strategy for refreshing and reconciling.

**Navigation details.** The back button, deep links, scroll position and page titles all work automatically in a multi-page site. In a single page application, each has to be implemented and tested.

**Security placement.** Any rule enforced only in browser code can be bypassed. Permissions and validation must be enforced by the API as well. Our article on [web app security](/blog/web-app-security) covers this in detail.

**Accessibility.** Screen readers announce page loads. When the view changes without a load, the application has to manage focus and announcements itself.

## Comparison with multi-page and hybrid designs

| Aspect | Multi-page application | Single page application | Hybrid (server-rendered with client updates) |
|---|---|---|---|
| First load | Fast, HTML arrives ready | Slower, code must run first | Fast, HTML arrives ready |
| Later interactions | Full page reload | Immediate, data only | Immediate on interactive parts |
| Search indexing | Straightforward | Needs extra work | Straightforward |
| Front-end complexity | Lower | Higher | Moderate to high |
| Best fit | Content, simple forms | Tools used in long sessions | Products with public and private areas |

Current frameworks blur these categories. A project can render public pages on the server for speed and indexing, then behave as a single page application once the user signs in. This hybrid arrangement is now a common default for products that have both a marketing surface and an application behind a login.

## A note on terminology

Searches for one page web app sometimes mean something different: a website whose content sits on one long scrolling page, such as a landing page. That is a layout choice and has nothing to do with application architecture. A one-page marketing site is usually plain HTML with little JavaScript. The comparison between the two kinds of product is covered in [web app versus website](/blog/web-app-versus-website).

## How to decide

The decision follows from how people use the product.

- If users arrive from search, read and leave, serve HTML from the server. A blog, a documentation site or a catalog belongs here.
- If users sign in and work for extended periods with data that changes as they act, a single page approach gives a better experience. Dashboards, scheduling boards, CRMs and internal tools belong here.
- If the product has both, use a hybrid: server-rendered public pages and a client-driven application area.
- If the team is small and the interaction is simple, such as forms and lists, a server-rendered application with a few interactive components is easier to build and maintain.

The team's experience counts as well. A single page application built by a team that has not managed front-end state before tends to accumulate defects that are difficult to trace.

## Practices that keep one maintainable

- Enforce every permission and validation rule in the API, and treat browser checks as a convenience for the user.
- Split the code so that each area loads only when visited.
- Give every view a real URL, so links, bookmarks and the back button work.
- Define how and when data is refreshed, and show the user when it is being loaded or has failed.
- Handle errors from the API in one consistent place.
- Test the main tasks in a real browser as part of every release.
- Measure load time on the devices and connections users actually have.

## How Kadmoon applies this

Kadmoon builds [websites and web apps](/services/web-apps) and business systems such as [CRM](/services/crm) and internal tools from a proven base, roughly half already built. The architecture is chosen for how the product is used. Where a product has public pages and a signed-in area, we recommend the hybrid model described above, with indexed pages rendered on the server, a single page web app behind the login, and permissions enforced on the server.

Advanced AI does the heavy lifting in development and senior engineers review every step. Scope is fixed before the work starts, and delivery takes up to two months. Each system has an implementation fee and then a monthly subscription, hosted by Kadmoon, as explained on the [pricing](/pricing) page. The source code belongs to Kadmoon, and the client owns its data and can export it whenever it asks. For the broader planning process, see [custom web application development](/blog/custom-web-application-development).

If you are deciding on the architecture for a new product or a rebuild, [book a 30-minute call](/contact). We will ask how your users work and recommend the approach that fits, including a simpler one where that is enough.
