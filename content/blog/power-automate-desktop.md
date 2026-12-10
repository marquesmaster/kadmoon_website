---
title: "Power Automate Desktop: what it does, how it runs and its limits"
description: "Power Automate Desktop automates Windows and web applications through the user interface. How desktop flows are built, how they run and where they break."
category: "Microsoft"
primaryKeyword: "power automate desktop"
tags: ["power automate desktop", "power automate", "microsoft power automate", "power automate arrays"]
takeaways:
  - "Desktop flows operate software through the screen, so they are the right tool only when the target system has no API or connector."
  - "Attended flows run in the signed-in user's session, while unattended flows run on a registered machine and need premium licensing that should be confirmed with Microsoft."
  - "Most desktop flow failures come from interface changes, timing and credentials, so selectors, waits, logging and an owner are part of the build."
faqs:
  - q: "What is Power Automate Desktop used for?"
    a: "It automates tasks a person performs on a Windows computer, such as entering data into a legacy application, downloading reports from a web portal, moving files and copying values between an application and Excel. It is used when the system involved has no API."
  - q: "What is the difference between a desktop flow and a cloud flow?"
    a: "A cloud flow runs in Microsoft's cloud and exchanges data with services through connectors. A desktop flow runs on a Windows machine and clicks, types and reads the screen as a person would. A cloud flow can start a desktop flow when a process needs both."
  - q: "Does a desktop flow need a person at the computer?"
    a: "An attended flow runs in the session of a signed-in user, usually started by that user. An unattended flow runs on a registered machine without anyone present, started by a schedule or an event in a cloud flow. Unattended runs require additional licensing."
  - q: "When should a desktop flow be replaced with something else?"
    a: "When the target system gains an API, when the volume grows beyond what one machine session can process, or when the flow breaks often because the interface changes. In those cases an integration through the API, or a system that removes the manual step, is more reliable."
  - q: "Can I delete Power Automate from Windows 11?"
    a: "Yes. Power Automate is installed with Windows 11 as an app, and it can be uninstalled from the installed apps list in Windows Settings like other apps. Removing it does not affect Windows itself. Before uninstalling on a work computer, check whether any desktop flows on that machine are still in use."
  - q: "Is Power Automate being phased out?"
    a: "Microsoft has not announced that Power Automate is being retired, and it continues to release updates for both cloud flows and desktop flows. Individual features, connectors and older products are sometimes renamed or replaced, so the current Microsoft documentation is the place to check the status of a specific component."
  - q: "Can Power Automate do browser automation?"
    a: "Yes. Power Automate Desktop includes browser automation actions. With the browser extension installed, a desktop flow can open pages, fill in forms, click buttons and links, and extract data from web pages. When the target site offers an API, calling the API is usually more stable than automating the screen."
---

Power Automate Desktop is the Windows application in Microsoft Power Automate that automates work done on a computer screen: clicking through an application, copying values between windows, filling web forms and moving files. Microsoft now calls the product Power Automate for desktop, but most people still search for Power Automate Desktop, and both names refer to the same tool. This article explains what it does, how a desktop flow is built and run, where these flows break, and how to decide whether it is the right tool for a process.

## Where it sits in Power Automate

Power Automate has two main kinds of automation. Cloud flows run in Microsoft's cloud and exchange data with services through connectors and APIs. Desktop flows run on a Windows machine and operate software the way a person does, through the user interface. The second kind is usually called robotic process automation, or RPA.

The desktop approach exists for systems that offer no other way in. Typical cases are an accounting package installed on a PC, a supplier portal that only offers web pages, a terminal emulator, or an industry application whose vendor never published an API. If the system has an API or a connector, a cloud flow is almost always the better tool, because it does not depend on what is drawn on the screen. The cloud side is described in [Power Automate cloud flows](/blog/power-automate-cloud-flows).

## How a desktop flow is built

A desktop flow is a sequence of actions assembled in a designer. The author drags actions into the workspace, sets their inputs and stores their outputs in variables. The main building blocks are:

- **The recorder.** It watches the author perform a task and converts the clicks and keystrokes into actions. The recording is a starting point that needs cleanup, because it captures every step literally, including mistakes.
- **UI elements.** Each button, field or table the flow touches is stored as a selector, which is a description of where the element sits in the window or page. Selectors are the most fragile part of a flow and deserve the most attention.
- **Browser automation.** With the browser extension installed, the flow can open pages, fill forms, click links and extract tables from web pages.
- **Files and data actions.** There are actions for Excel, folders and files, PDF text extraction, email, databases through SQL, and text and date handling.
- **Variables and collections.** Values are held in variables, lists and data tables. People coming from cloud flows look for Power Automate arrays here. The desktop designer calls the same structure a list, and loops over it with a For each action.
- **Subflows and error handling.** A long process is split into subflows. Each action can be set to retry or to continue to a recovery step when it fails, and a block can catch errors for a group of actions.

## Attended and unattended runs

A desktop flow runs in one of two modes.

In attended mode the flow runs in the session of a user who is signed in to the machine. The user starts it, or a cloud flow starts it while the user is working, and the user cannot use the keyboard and mouse normally while it runs.

In unattended mode the flow runs on a machine that nobody is using. A cloud flow starts it on a schedule or in response to an event, signs in with stored credentials, runs the steps and signs out. The machine has to be registered with the Power Platform environment so the cloud can reach it, and it must be available when the run starts.

Licensing differs between the modes. Microsoft has made the desktop application available to Windows users for local, attended automation. Starting desktop flows from cloud flows, running them unattended, sharing them and monitoring them centrally depend on premium licensing. License names and terms change often, so confirm the current rules in Microsoft's documentation before planning around them. The account used to sign in also matters: flows built with a work or school account are stored in the organization's environment, where they can be managed and backed up.

## Processes that fit

| Situation | Better tool |
| --- | --- |
| The system has a connector or an API | Cloud flow or an API integration |
| The system has only a screen, and the steps are stable and rule-based | Desktop flow |
| The steps need judgment on each case | Keep the person, automate the preparation |
| The interface changes every few weeks | Ask the vendor for an export or API first |
| Volume is high and time-critical | Integration or a replacement system |

Examples that work well are entering approved invoices into a legacy finance application, downloading statements from a bank or carrier portal every morning, and copying order lines from an old system into a spreadsheet for another team.

## Where desktop flows break

Desktop flows fail for reasons that have little to do with the business process.

- **Interface changes.** An application update moves a button or renames a field, and the selector no longer matches.
- **Timing.** The flow clicks before the page has finished loading. Fixed delays hide the problem on a fast day and fail on a slow one. Waiting for a specific element to appear is the reliable method.
- **Unexpected windows.** An update prompt, a session timeout or a cookie banner covers the element the flow expects.
- **Credentials.** Passwords expire and multi-factor prompts appear. Unattended flows need accounts set up for automation, agreed with the security team.
- **Capacity.** A machine session runs one flow at a time, so a growing workload queues up.
- **Ownership.** The person who built the flow leaves, and nobody else knows how it works.

A flow built for production therefore includes selectors written against stable attributes, waits tied to elements, a log of every record processed, a screenshot and an alert on failure, and a short document that names the owner.

## How to evaluate a candidate process

Before building, write down the steps as a person performs them and count the exceptions. Check whether the vendor offers an export, a file import or an API, since any of those is more durable than screen automation. Decide who will be told when the flow fails and what the manual fallback is. Other patterns are listed in [Power Automate use cases](/blog/power-automate-use-cases), and the general product is explained in [what is Power Automate](/blog/what-is-power-automate).

## When the platform is enough and when custom code is the better choice

Power Automate Desktop is enough when the task is repetitive, the interface is stable, the volume fits one or two machines and the alternative is a person typing.

Custom code is the better choice when the same data has to move every few minutes, when records must be validated and matched by business rules, or when the legacy application itself is the problem. An integration written against an API or a database does not break when a button moves, and replacing the legacy application removes the manual step entirely.

Kadmoon builds business software on [Microsoft 365 and Power Platform](/services/microsoft-solutions) in the client's own tenant, and writes custom code where the platform reaches its limit. Each build has a fixed scope and a [fixed price](/pricing) agreed before work starts, and the client owns the code. If you are deciding between a desktop flow, an integration and a replacement system, [book a 30-minute call](/contact) and we will review the process with you.
