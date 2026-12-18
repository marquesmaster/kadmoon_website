---
title: "Cross-platform mobile app development vs native"
description: "Cross-platform mobile app development compared with native: how each works, what each costs in effort, and which fits a business app for iOS and Android."
category: "Custom Software"
primaryKeyword: "cross platform mobile app development"
tags: ["cross platform mobile app development", "native mobile app development", "react native mobile app development", "flutter mobile app development"]
takeaways:
  - "A cross-platform app shares most of its code between iOS and Android. A native app is written separately for each platform."
  - "Cross-platform covers most business apps: forms, lists, maps, camera, scanning, notifications and offline use."
  - "Native is the better choice when the app depends on demanding graphics, on new platform features as soon as they are released, or on deep hardware access."
faqs:
  - q: "What is cross-platform mobile app development?"
    a: "It is building one app from a shared code base that runs on both iOS and Android. Frameworks such as React Native and Flutter are the most used. Parts that differ between platforms are written separately where needed."
  - q: "What is native mobile app development?"
    a: "It is building an app with the language and tools of each platform: Swift for iOS and Kotlin for Android. Each platform has its own code base."
  - q: "Is a cross-platform app slower than a native app?"
    a: "For forms, lists, maps and the other screens of a typical business app, users do not notice a difference. The difference appears in apps with heavy graphics, complex animation or intensive processing on the device."
  - q: "Can a cross-platform app use the camera, location and notifications?"
    a: "Yes. The frameworks give access to the camera, location, barcode scanning, biometric sign-in, push notifications and local storage. Unusual hardware may need a small native module."
  - q: "Is a progressive web app an alternative?"
    a: "Sometimes. A progressive web app runs in the browser and can be added to the home screen. It suits simple use with a good connection. It has more limited access to device features and is not distributed through the stores in the same way."
---

Cross-platform mobile app development means building one app that runs on iOS and Android from a shared code base. The alternative is native development, where each platform has its own code. The choice affects the cost, the schedule and the team needed to maintain the app. This article explains how the two approaches work and how to decide between them for a business app.

## The three ways to build a mobile app

### Native

A native app is written with the language and tools each platform provides: Swift for iOS and Kotlin for Android. It has direct access to everything the platform offers, and it follows the platform's conventions without an intermediate layer. The cost is duplication. Two code bases have to be built, tested and kept in step.

### Cross-platform

A cross-platform app is written once with a framework that produces an app for each platform. React Native and Flutter are the most used. Most of the code is shared: the screens, the rules, the communication with the server. Where the platforms differ, a small part is written for each one. The result is installed from the stores like any other app.

### Progressive web app

A progressive web app is a web application that behaves like an app: it opens full screen, can be added to the home screen and can keep some data for use without a connection. It needs no store. Its access to device features is narrower, and its behavior varies between browsers.

## Comparison

| Question | Native | Cross-platform | Progressive web app |
| --- | --- | --- | --- |
| Code bases for iOS and Android | Two | One, with small platform parts | One, shared with the web |
| Effort for both platforms | Highest | Lower | Lowest |
| Access to device features | Complete | Broad, native modules for the rest | Limited |
| Heavy graphics and animation | Best | Adequate for most apps | Weak |
| Distribution | Stores | Stores | Browser, home screen |
| Team to maintain | One per platform | One | The web team |

## When cross-platform fits

Most business apps are built from the same parts: sign-in, lists, forms, detail screens, a map, the camera, a scanner, notifications and synchronization with a server. A cross-platform framework handles all of these. The conditions that favor it are common.

- The app must exist on iOS and Android at the same time.
- The value is in the data and the workflow, not in graphics.
- One team will maintain it for years.
- The app is one part of a larger system with a back end and an admin area.

Field service, delivery, inspections, sales visits, customer accounts and approvals all fall in this group.

## When native is the better choice

Native development is justified in narrower cases.

- **Demanding graphics**: games, augmented reality, video editing.
- **New platform features on release day**: an app whose purpose is tied to a capability that the frameworks do not yet expose.
- **Deep hardware integration**: continuous background processing, specialized Bluetooth devices or sensors with strict timing.
- **A single platform**: an internal app for a company that issues only one kind of device.

Even then, a cross-platform app can include native modules for the specific part that needs them.

## What the choice does not change

Whichever approach is used, the largest parts of a business app are outside the phone. The back end stores the data and applies the rules. The admin area lets the office manage what the app shows. The integrations connect the app to the systems the company already runs. Offline behavior, security and testing on real devices take the same care in both approaches.

This is why the technology of the app is a smaller decision than it appears. The scope of the system behind it has more effect on the cost, as described in [mobile app development cost](/blog/mobile-app-development-cost).

## Questions to ask a supplier

1. Which approach do you propose for this app, and why?
2. Which parts, if any, will need native code?
3. How does the app behave without a connection?
4. Who publishes the app, and under whose store account?
5. Who owns the code, and can another team maintain it?
6. What is included behind the app: back end, admin area, integrations?

Clear answers to these six questions matter more than the name of the framework.

## How Kadmoon approaches it

Kadmoon builds [mobile apps](/services/mobile-app-development) for iOS and Android as part of the system they belong to, with the back end and the admin area delivered together. The approach is chosen during scoping, from what the app has to do on the device, and it is written in the scope before the build starts. Each build starts from a ready system, roughly half already built. Advanced AI does the heavy lifting and senior engineers review every step.

A new system with its app has a fixed scope and is delivered in up to two months. Each system has an implementation fee and then a monthly subscription, hosted by Kadmoon, as explained on the [pricing](/pricing) page. If you are deciding how to build an app, [book a 30-minute call](/contact) and we will go through what it has to do.
