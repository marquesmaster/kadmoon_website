---
title: "Progressive web application development services: a buyer's guide"
description: "What progressive web application development services include, when a PWA is a better choice than a native app, its limits, and how to evaluate a provider."
category: "Websites"
primaryKeyword: "progressive web application development services"
tags: ["progressive web application development services", "web application development services", "web application development", "pwa", "offline web app"]
takeaways:
  - "A progressive web app is a web application that can be installed, can work without a connection and can send notifications, built from one codebase that runs in the browser."
  - "A PWA suits internal tools, field work and customer portals, while apps that depend on deep device features or on app store discovery are better built natively."
  - "The difficult part of a PWA is offline data: what is stored on the device, how changes are synchronized and how conflicts are resolved."
faqs:
  - q: "What is a progressive web application?"
    a: "It is a web application that uses a service worker and a web app manifest so that it can be installed on a phone or computer, load quickly, keep working with a poor or absent connection, and receive push notifications where the platform allows it."
  - q: "What do progressive web application development services include?"
    a: "Scoping, interface design for mobile and desktop, the application itself, the service worker and caching strategy, offline storage and synchronization, notification setup, testing across browsers and devices, deployment, and support after launch."
  - q: "Is a PWA better than a native app?"
    a: "It depends on the use. A PWA is built once, needs no app store and updates instantly. A native app has fuller access to device hardware and system features and can be found in the stores. Many business tools are well served by a PWA."
  - q: "Can a PWA work offline?"
    a: "Yes, to the extent it was designed to. The application shell and selected data are stored on the device, actions taken offline are queued, and the queue is sent when the connection returns. Which functions work offline is a scope decision."
---

Progressive web application development services cover the design and construction of web applications that behave like installed apps: they open from an icon, load quickly, work with an unreliable connection and can send notifications. Companies look for progressive web application development services when they need mobile use without building and maintaining separate apps for each operating system. This guide explains what a progressive web app (PWA) is, what the service should include, where a PWA fits and where it does not, and how to assess a provider.

## What makes a web application progressive

A PWA is a regular web application with three additions.

- **A service worker.** A script the browser runs in the background, separate from the page. It intercepts network requests, serves stored responses when the network is slow or absent, and handles background tasks such as synchronization and incoming push messages.
- **A web app manifest.** A file that describes the app to the device: its name, icons, colors and how it should open. With it, the browser can offer installation, and the app opens in its own window without the browser's address bar.
- **Secure delivery.** The application is served over HTTPS, which service workers require.

The word progressive refers to the principle that the application works in any modern browser and gains capabilities where the browser supports them. A user on an older browser still gets a working web application.

## PWA, native app or plain web app

| | Progressive web app | Native app | Standard web app |
|---|---|---|---|
| Codebase | One, for all devices | One per platform, or a cross-platform framework | One |
| Installation | From the browser, optional | From an app store | None |
| Updates | Immediate, on next load | Through store release and user update | Immediate |
| Offline use | Yes, as designed | Yes | No |
| Push notifications | Supported, with differences between platforms | Full support | No |
| Device hardware access | Camera, location and others through web APIs, with gaps | Full | Limited |
| Store presence | Not by default | Yes | No |

Support for specific capabilities differs between browsers and operating systems, and changes over time. Any feature the project depends on, such as push notifications, background synchronization or a particular sensor, should be verified on the actual target devices during scoping. A provider that claims every feature works identically everywhere is not being accurate.

## Where a PWA fits well

**Field operations.** Technicians, inspectors and drivers who work where coverage is poor. They need to see the day's jobs, fill in forms, take photographs and capture signatures, with data sent when the connection returns.

**Internal tools used on the move.** Warehouse counts, approvals, sales visit notes. Employees install the app from a link, and updates reach everyone at once.

**Customer and partner portals.** Customers who log in regularly can add the portal to their home screen without the company maintaining store listings.

In each case, the company controls the devices or the relationship, so discovery through an app store is not needed.

## Where a native app is the better choice

- The product depends on device capabilities that web APIs do not cover fully, such as some Bluetooth uses, advanced background processing or tight integration with system features.
- The business model depends on being found and trusted in the app stores, or on in-app purchases handled by them.
- The experience requires graphics or performance beyond what the browser provides.
- The target users are on a platform where a required web capability is restricted.

## What the service should include

Complete progressive web application development services cover more than adding a service worker to an existing site.

1. **Scoping.** The workflows, the user roles, the devices in use, and a specific list of what must work offline.
2. **Interface design.** Layouts for phone, tablet and desktop, with touch targets, readable forms and states for offline, syncing and error conditions.
3. **Application build.** The front end, the back-end API, authentication and the business logic.
4. **Caching strategy.** Which resources are stored at installation, which are fetched fresh, and how new versions replace old ones without leaving users on stale code.
5. **Offline data and synchronization.** Covered in the next section.
6. **Notifications.** Permission requests at a sensible moment, the server-side sending service, and preferences for the user.
7. **Testing.** On real devices and browsers, including airplane mode, weak connections and interrupted synchronization.
8. **Deployment and monitoring.** Hosting, error reporting and analytics for installs and usage.
9. **Store packaging, if wanted.** A PWA can be wrapped for distribution in app stores, subject to each store's rules.

## Offline data is the hard part

Showing a cached screen without a connection is simple. Letting users change data offline is where engineering effort goes, and where proposals should be examined closely.

**What is stored on the device.** Only the data the user needs, such as their assigned jobs for the coming days. Storing everything is slow and raises security concerns.

**How changes are queued.** Each action taken offline is recorded locally with a timestamp and a unique identifier, and sent in order when the connection returns. The identifier prevents duplicates if a request is sent twice.

**How conflicts are resolved.** Two people edit the same record while one is offline. The options are last write wins, field-level merging, or flagging the conflict for a person to resolve. The right rule depends on the data. For an inspection form completed by one technician, conflicts are rare. For shared inventory counts, the rule matters.

**What the user sees.** A clear indicator of offline status, of items waiting to sync and of any item that failed, with a way to retry.

**Security on the device.** Data stored in the browser can be read by someone who has the device in hand while it is open. Sensitive data should be limited, sessions should expire, and requirements for regulated data should be confirmed with the company's compliance advisers.

A provider should be able to explain its approach to each of these points in plain terms before the project starts.

## Evaluating a provider

Useful questions when comparing web application development services for a PWA:

- Which offline functions have you built before, and how did you handle conflicts?
- How do you test on the devices our people use?
- How are updates released, and what happens to a user who has unsynchronized changes when an update arrives?
- Which features in our scope have platform limitations, and what is the fallback?
- Is the price fixed for a written scope, or billed by time?
- Who owns the code, and where is the application hosted?

General guidance on selecting a builder and structuring a project is in [custom web application development](/blog/custom-web-application-development). First steps are covered in [build web app](/blog/build-web-app).

## How Kadmoon builds PWAs

We build [websites and web apps](/services/web-apps) from a proven base, roughly half already built, that includes authentication, roles, the administrative interface and the deployment setup. For a PWA, the work specific to the client is the set of workflows, the offline scope, the synchronization rules and the integrations with its other systems. Field tools of this kind often connect to an operations system, which can be one of the [management and internal tools](/services/internal-tools) we build.

The scope, including the exact list of offline functions and target devices, is agreed before work begins. Delivery takes up to two months. Each system has an implementation fee and then a monthly subscription, hosted by Kadmoon, as explained on the [pricing](/pricing) page. The client owns its data. If a requirement is better served by a native app, we say so during scoping. To discuss a specific use, [book a 30-minute call](/contact).
