---
title: "Power Automate HTTP request: calling and receiving APIs in a flow"
description: "How a Power Automate HTTP request works: the HTTP action, the request trigger, authentication, parsing JSON, error handling, and the limits to check first."
category: "Microsoft"
primaryKeyword: "power automate http request"
tags: ["power automate http request", "power automate", "microsoft power automate"]
takeaways:
  - "Power Automate handles HTTP in two directions: an action that calls an external API from a flow, and a trigger that gives the flow a URL other systems can call."
  - "The generic HTTP action and the request trigger are premium features, while the action that sends a request to SharePoint is a standard one limited to SharePoint's own API."
  - "A reliable HTTP step needs four things beyond the URL: authentication stored outside the flow definition, a parsed response, a check of the status code, and a defined path for failures."
faqs:
  - q: "Is the HTTP action in Power Automate premium?"
    a: "Yes. The generic HTTP action and the trigger that fires when an HTTP request is received are premium, so the flow's owner or the flow itself needs an appropriate license. Confirm the current licensing terms in the Microsoft documentation before designing around them."
  - q: "How do I call a REST API from Power Automate?"
    a: "Add the HTTP action, choose the method, enter the endpoint address, add the headers the API requires, and provide a body for methods that send data. Then add a Parse JSON action so the fields of the response can be used in later steps."
  - q: "How do I secure a flow that is triggered by an HTTP request?"
    a: "The trigger URL contains a signature and must be treated as a secret. The trigger also offers settings to restrict who may call it, for example only users in the tenant. In addition, validate the incoming payload in the first steps and reject anything that does not match."
  - q: "What is the difference between the HTTP action and Send an HTTP request to SharePoint?"
    a: "The HTTP action can call any address and handles authentication itself. The SharePoint action calls only the SharePoint REST API of a site, uses the existing SharePoint connection for authentication, and is a standard action."
  - q: "What are the limitations of Power Automate desktop flows?"
    a: "Desktop flows automate applications through their screens, so they need a Windows machine that is available when the flow runs, and they can break when the interface of the target application changes. They are slower than API calls, and unattended runs need additional licensing. Where an API exists, an HTTP request is usually more reliable."
  - q: "What exactly is a HTTP request?"
    a: "An HTTP request is a message a client sends to a web server to ask for data or an action. It contains a method such as GET or POST, a URL, headers with details like authentication and content type, and sometimes a body. The server replies with a status code and usually a body, often in JSON."
  - q: "Can Power Automate do browser automation?"
    a: "Yes. Power Automate for desktop includes browser automation actions that open pages, click elements, fill forms and extract data in browsers such as Microsoft Edge, Chrome and Firefox. This is a desktop flow and not an HTTP request. When the site offers an API, calling it with the HTTP action is usually more stable."
---

A Power Automate HTTP request is how a flow talks to a system that has no ready connector, or how an outside system starts a flow. The term covers two different things, and a Power Automate HTTP request can be outbound (the flow calls an API) or inbound (an API call starts the flow). This article explains both, the settings that matter, how to handle the response and errors, and the limits to check before depending on it.

## The HTTP building blocks in Power Automate

There are several actions and one trigger with HTTP in the name. Microsoft adjusts the labels from time to time, so match these by function.

- **The HTTP action.** Sends a request to any address. It is the general tool for calling a REST API. It is a premium action.
- **The request trigger.** Often shown as a trigger that fires when an HTTP request is received. It generates a URL, and the flow runs each time something posts to that URL. It is also premium.
- **The SharePoint HTTP action.** Sends a request to the SharePoint REST API of a chosen site using the SharePoint connection. It is used for operations the normal SharePoint actions do not cover, and it is a standard action.
- **HTTP actions that authenticate with Microsoft Entra ID.** These call services protected by the organization's identity platform, using a connection in place of manually handled tokens.
- **Custom connectors.** A wrapper that turns an API into a reusable connector with named actions. See [Power Automate custom connector](/blog/power-automate-custom-connector) for when that is worth the effort.

## Making an outbound call

The HTTP action has a small number of fields:

1. **Method.** GET to read, POST to create, PUT or PATCH to update, DELETE to remove. The API's documentation states which to use.
2. **URI.** The full endpoint address, including any path values. Dynamic content from earlier steps can be inserted, for example an order number.
3. **Headers.** Key and value pairs. The most common are the content type (for example, JSON) and an authorization header.
4. **Queries.** Parameters appended to the address, such as filters or page size.
5. **Body.** The data sent with POST, PUT and PATCH, usually JSON composed from dynamic content.

A typical example is a flow that runs when a SharePoint list item is approved and posts the order to a warehouse system's API. The body is built from the item's columns, and the response contains the identifier the warehouse assigned, which the flow writes back to the item.

## Authentication

Most APIs require proof of identity. The HTTP action supports several schemes in its authentication settings, including basic credentials, client certificates, and OAuth through Microsoft Entra ID. Many third-party APIs use an API key or a bearer token in a header.

Two rules apply regardless of scheme:

- **Do not type secrets into the action as plain text.** Anyone who can open the flow, or its run history, can read them. Store secrets in a secure store such as Azure Key Vault or in secured environment variables, and reference them.
- **Turn on secure inputs and outputs** in the settings of actions that handle secrets or sensitive data, so the values do not appear in the run history.

When an API uses OAuth with a token endpoint, the flow usually makes one call to obtain a token and a second call that uses it.

## Reading the response

The response arrives as text. To use its fields, add a Parse JSON action after the HTTP action and give it a schema. The designer can generate the schema from a sample response. After parsing, each field appears as dynamic content.

Points that cause failures:

- **Fields that are sometimes null or missing.** A schema generated from one sample marks every field with one type. When the API returns null, the parse step fails. Edit the schema to allow null where needed, or remove the field from the required list.
- **Arrays.** If the response contains a list, the next step runs inside a loop. For large lists, filter with the API's query parameters instead of filtering inside the flow.
- **Pagination.** Many APIs return results in pages. The flow needs a loop that follows the next page link until none is returned, or the action's pagination setting where the API supports the standard pattern.

## Receiving an inbound request

The request trigger makes the flow callable. When the flow is saved, the trigger shows a URL. Another system posts JSON to that URL, and the flow runs with that payload. Providing a schema in the trigger makes the payload's fields available as dynamic content.

The flow can answer the caller with a Response action, which sets the status code and body. If the work takes long, respond immediately with an accepted status and continue processing, because callers do not wait indefinitely.

The URL contains a signature and works like a password. Do not place it in client-side code or public documentation. Use the trigger's setting that restricts who can call the flow where it fits, and validate the payload at the start of the flow. This pattern is the basis of a webhook receiver, which the article on [Power Automate cloud flows](/blog/power-automate-cloud-flows) places in context with the other trigger types.

## Error handling

An HTTP action fails when the API returns an error status or does not answer. By default, the flow stops. A production flow should define what happens instead.

- **Retry policy.** The action's settings include a retry policy for transient failures. Check that retries are safe: retrying a POST can create a duplicate record unless the API supports an idempotency key.
- **Run-after configuration.** A following step can be set to run when the HTTP action has failed or timed out. Use this to log the failure to a list and notify an owner.
- **Status code checks.** Some APIs return a success status with an error message in the body. Inspect the body, and treat unexpected content as a failure.

## Limits to check

Confirm these points before a process depends on a Power Automate HTTP request.

- **Licensing.** The premium actions require the right license for the flow. Confirm before building.
- **Data loss prevention policies.** Administrators can block the HTTP connector or restrict which addresses it reaches. Ask before designing.
- **Timeouts and message size.** Each request has a maximum duration and payload size. Check the current Microsoft documentation for the values.
- **Throttling.** Both Power Automate and the target API limit the number of calls in a period. High-volume loops need batching or delays.
- **Network reach.** A cloud flow calls from Microsoft's cloud. An API that is only available inside the company network needs an on-premises data gateway or a published endpoint.

## When the platform is enough and when custom code is the better choice

A flow with a few HTTP calls is a good fit for moving records between Microsoft 365 and one or two outside systems at moderate volume, especially when the trigger is a list item, an email or a form.

Custom code is the better choice when the integration has complex transformation or matching rules, high volume, strict delivery guarantees, or many endpoints that must be versioned and tested together. Those cases are covered in the article on [API integration](/blog/api-integration).

Kadmoon builds [Microsoft 365 solutions](/services/microsoft-solutions) in the client's tenant and writes custom services where flows reach their limit. Scope and [price](/pricing) are fixed before work starts, and Microsoft licensing is separate. To review an integration you are planning, [book a 30-minute call](/contact).
