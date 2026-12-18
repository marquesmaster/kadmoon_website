---
title: "Power Automate custom connector: when to build one and how"
description: "How a Power Automate custom connector works, the steps to create one for a REST API, authentication choices, licensing and the limits to check before you build."
category: "Microsoft"
primaryKeyword: "power automate custom connector"
tags: ["power automate custom connector", "power automate connector", "power automate premium connector", "power automate custom connectors"]
takeaways:
  - "A custom connector is a described wrapper around a REST API, so flow builders pick named actions with typed fields in place of composing raw web requests."
  - "The work is mostly in the definition: authentication, each action's request and response, and clear names. A poor definition produces actions nobody can use."
  - "Custom connectors count as premium, live in one environment and cannot add logic the API lacks, so check licensing, deployment and API quality first."
faqs:
  - q: "What is a custom connector in Power Automate?"
    a: "It is a connector that an organization defines itself for an API that has no ready connector, or whose ready connector lacks the needed operations. Once created, it appears in the flow designer alongside the built-in connectors, with its own actions and triggers."
  - q: "Do custom connectors require a premium license?"
    a: "Custom connectors are treated as premium, so users of flows and apps that call them generally need licensing beyond what standard Microsoft 365 plans include. Confirm the current rules in the Microsoft licensing documentation before committing to the design."
  - q: "What is the difference between a custom connector and the HTTP action?"
    a: "The HTTP action sends one request that the flow builder writes by hand in each flow. A custom connector defines the API once, with authentication and typed inputs and outputs, and can be reused across flows and in Power Apps. Both are premium features."
  - q: "Can a custom connector reach an API inside our network?"
    a: "Yes, through the on-premises data gateway, which relays requests from the cloud service to a system that is not exposed to the internet. The gateway has to be installed and maintained on a machine inside the network."
---

A Power Automate custom connector lets flows call an API that Microsoft does not provide a connector for, such as an industry system, an internal service or a newer product. Building a Power Automate custom connector is configuration more than programming, but it needs an accurate understanding of the API behind it. This article explains what a custom connector is, when it is worth creating, the steps, and the limits to check first.

## What a connector is

Every action in a flow belongs to a Power Automate connector. A connector is a description of an API: its address, how to authenticate, the operations it offers, and the shape of each request and response. The flow designer reads that description and presents each operation as a card with labeled fields.

Microsoft publishes a large catalog of connectors, classed as standard or premium. When the system you need is not in the catalog, or its connector lacks an operation you need, you describe the API yourself. The result is a custom connector, available to the makers in your environment.

## When to build one and when not to

A custom connector is worth creating when:

- the same API will be called from several flows or from Power Apps
- makers who are not developers need to use the API
- authentication is involved enough that repeating it in every flow would be error-prone
- you want one place to update when the API changes

It is not needed when a single flow makes one or two calls. The HTTP action does that with less setup, as described in [Power Automate HTTP request](/blog/power-automate-http-request). It is also not a solution when the system has no API at all. In that case the options are file exchange, database access where permitted, or desktop automation.

## What you need before starting

- **API documentation,** ideally an OpenAPI definition or a Postman collection, which can be imported and save most of the manual entry.
- **Credentials for a test account** in the target system.
- **The authentication method** the API uses.
- **A list of the operations you need.** Define the handful that flows will use, not the entire API.
- **A decision on the environment** in which the connector will live.

## Creating the connector

The connector is created from the custom connectors area of Power Automate or Power Apps. The wizard has changed its labels over time, but the stages are stable.

1. **General information.** Give the connector a name, a description, the host of the API and the base path. If you have an OpenAPI file or a Postman collection, start by importing it.
2. **Security.** Choose the authentication type. The common options are no authentication, basic authentication, an API key sent in a header or query string, and OAuth 2.0. For OAuth you register an application with the identity provider of the target system and enter its client ID, secret, authorization and token addresses and scopes.
3. **Definition.** Add each action. For each one, set a summary (the name makers see), a description and an operation ID. Then define the request, usually by pasting a sample request so the wizard builds the parameters, and the response, by pasting a sample response so later flow steps can use its fields as dynamic content.
4. **Triggers, if needed.** A trigger starts a flow when something happens in the target system. It can be based on a webhook, where the API calls back to the flow, or on polling, where the connector asks for new records at intervals. Webhook triggers need the API to support subscriptions.
5. **Test.** Create a connection with the test credentials and run each action from the test page. Check the status code and the body returned.
6. **Use it in a flow** and confirm that the dynamic content from each action appears as expected.

## Details that decide quality

- **Names and descriptions.** Makers see the summary of each action and each parameter. An action called GetV2Items with a parameter called q is unusable without the API documentation at hand.
- **Response schemas.** If the response is not defined, flows receive an untyped body and every maker has to parse it by hand.
- **Required and optional parameters.** Mark them correctly, and set default values and visibility so that rarely used parameters do not clutter the card.
- **Dropdowns.** A parameter can take its allowed values from another API call, so the maker picks a project by name and not by ID.
- **Pagination.** If the API returns results in pages, decide how the action exposes that, or flows will process only the first page without anyone noticing.
- **Errors.** Check what the API returns on failure and that the connector surfaces the message.

## Limits and risks

**Licensing.** A Power Automate custom connector is a premium feature. Everyone who runs flows or apps that use them needs appropriate licensing, which can change the cost of a solution that was otherwise covered by Microsoft 365 plans. Check the current Microsoft documentation.

**Environment scope.** A connector exists in the environment where it was created. To move it between development, test and production, put it in a solution together with the flows that use it. Connections are created again in each environment.

**No added logic.** The connector exposes what the API offers. If the API cannot filter by date, the connector cannot either. The platform allows some request and response transformation through policies and a limited form of custom code, but substantial logic belongs elsewhere.

**Throttling and timeouts.** Calls are subject to the limits of the platform and of the target API. Long-running operations need an asynchronous pattern.

**Data policies.** Tenant administrators can restrict which connectors may be combined in a flow through data loss prevention policies. A custom connector has to be classified in those policies, or it may be blocked.

**Secrets and ownership.** The OAuth application or API key belongs to someone. Record who owns it and when it expires, because an expired secret stops every flow that uses the connector.

## Common mistakes

- Defining every operation of a large API when only a few are needed.
- Testing only the successful case.
- Using a personal account for the production connection.
- Sharing the connector with makers and not documenting which actions are safe to use for writes.
- Building a connector for an API that changes frequently without assigning anyone to maintain it.

More background on calling external systems is in [API integration](/blog/api-integration).

## When the platform is enough and when custom code is better

A Power Automate custom connector is enough when the API is well designed, the flows make a moderate number of calls, and the logic between calls is simple. It gives makers a governed way to reach the system without writing requests by hand.

Custom code is the better choice when the integration has to transform and match records by business rules, process large volumes, guarantee that related writes succeed together, or combine several APIs into one operation. In those cases we build a small service that contains the logic, and expose that service to Power Automate through a simple custom connector. The flows stay readable and the hard part is in code that can be tested.

We do this work in our [Microsoft solutions](/services/microsoft-solutions) line, in the client's own tenant, with scope fixed before the build. The commercial model is on the [pricing](/pricing) page. If you need Power Automate to work with a system that has no connector, [book a 30-minute call](/contact) and we will look at the API with you.
