---
title: "Power Apps forms: how they work and how to build them well"
description: "Power Apps forms explained: edit and display forms, data cards, form modes, validation, submitting and error handling, plus the mistakes that cause lost data."
category: "Microsoft"
primaryKeyword: "power apps forms"
tags: ["power apps forms", "power apps", "microsoft power apps", "what is power apps"]
takeaways:
  - "A form in a canvas app is a control bound to a data source and a single record, made of data cards that each handle one field."
  - "The form mode (new, edit or view) and the submit and reset functions control the whole lifecycle of a record on screen."
  - "Validation belongs both in the form, for fast feedback, and in the data source, so that rules hold when data arrives another way."
faqs:
  - q: "What is the difference between an edit form and a display form in Power Apps?"
    a: "An edit form lets the user create or change a record and send it to the data source. A display form shows a record as read-only. An edit form can also be switched to view mode, so many apps use a single edit form for both purposes."
  - q: "Should I use a form or the Patch function?"
    a: "A form is the faster choice for a standard create or edit screen for one record, because it handles data cards, validation and submission for you. Patch is better when the layout is fully custom, when several records or several data sources are written at once, or when only some fields should be updated."
  - q: "Can a Power Apps form replace the default SharePoint list form?"
    a: "Yes. A SharePoint list form can be customized with Power Apps so that the new, edit and view panels of the list open a canvas form. It suits forms that need conditional fields or extra validation, and it adds an app that must be maintained."
  - q: "How is Microsoft Forms different from a Power Apps form?"
    a: "Microsoft Forms is a survey tool that collects responses. A Power Apps form creates and edits records in a business data source, with lookups, conditional logic and permissions. They solve different problems."
---

Power Apps forms are the part of a canvas app where a user creates, edits or views a single record. Most business apps are built around them, so understanding how Power Apps forms connect to data, switch modes and submit changes prevents the most common defects. This article covers the form controls, data cards, modes, validation, submission and error handling, and the cases where a form is not the right tool.

## The two form controls

A canvas app offers two controls for working with one record.

- **Edit form.** Shows input controls for the fields of a record and can write the record to the data source. It works in three modes: new, edit and view.
- **Display form.** Shows the fields of a record as read-only.

Both are configured with two essential properties. The data source property names the table or list the form works with, for example a SharePoint list. The item property identifies the record to show, typically the record selected in a gallery on a previous screen. When the form is in new mode, the item is ignored and the form shows default values.

Model-driven apps also have forms, but those are defined in Dataverse as part of the data model and behave differently. This article is about canvas apps. If the distinction is unfamiliar, see [what is Power Apps](/blog/what-is-power-apps).

## Data cards

A form is a container of data cards. Each card handles one field of the data source and contains a label, an input control, an error message label and a required indicator. When you add a field to a form, Microsoft Power Apps generates the card with a control that matches the column type: a text input for text, a date picker for dates, a combo box for choice and lookup columns.

Cards are locked by default. To change the control inside a card or its formulas, you first remove the lock in the advanced properties of the card. The card properties that matter most are:

- **Default.** The value the card shows, normally the field value from the current record.
- **Update.** The value the card sends to the data source on submission. If you replace the input control with a different one, this formula must be changed to read from the new control. Forgetting this is a frequent cause of fields that save blank.
- **Required.** Whether the form blocks submission when the card is empty.
- **Display mode.** Whether the card is editable, read-only or disabled. A formula here makes a field editable only under certain conditions.

Custom cards can be added to hold controls that do not map to a single column, such as a calculated total.

## Form modes and navigation

The mode decides what the form does with the record. A small set of functions controls it.

| Function | Effect |
| --- | --- |
| NewForm | Puts the form in new mode with default values |
| EditForm | Puts the form in edit mode for the current item |
| ViewForm | Puts the form in view mode, read-only |
| ResetForm | Discards unsaved changes and restores the original values |
| SubmitForm | Validates the form and writes the record to the data source |

A typical pattern has a gallery screen and a form screen. The button for a new record calls NewForm and navigates to the form screen. Selecting a gallery row calls EditForm or ViewForm and navigates to the same screen. One form then serves all three purposes.

## Validation

A form validates in two layers. The first comes from the data source: required columns, data types and, in SharePoint or Dataverse, column validation rules. The form reads these and marks cards accordingly. The second layer is what the maker adds in the app.

Useful techniques include:

- Setting the required property of a card with a formula, so a field is required only when another field has a certain value.
- Showing or hiding cards with the visible property to create conditional sections.
- Disabling the submit button until the form reports that it is valid, using the form's validity property.
- Showing a specific message in the card's error label when a rule fails.

Rules that must always hold should also exist in the data source. An app-level rule does not apply when someone edits the list directly, imports data, or when a flow writes to it.

## Submitting and handling errors

SubmitForm sends the changes. The form then raises one of two events, and each has a property where the maker writes what should happen.

On success, the usual actions are to show a confirmation, reset the form and navigate back. The form also keeps a reference to the last submitted record, which is needed to obtain the identifier of a newly created record, for example to save related child rows.

On failure, the form exposes an error message. The failure handler should show that message with a notification and keep the user on the screen. A common defect is placing the navigation directly after SubmitForm in the button formula. The app then leaves the screen before the result is known, and a failed save goes unnoticed. Navigation belongs in the success handler.

Forms also report whether they have unsaved changes. Checking this before the user leaves the screen allows a confirmation prompt.

## Customizing SharePoint list forms

A SharePoint list has built-in new, edit and view forms. These can be replaced with a canvas form customized in Power Apps, which adds an integration object that connects the list's save and cancel buttons to the form. This is appropriate when the list form needs conditional fields, cascading choices or validation beyond what list settings offer. Lighter options exist too, and [SharePoint forms](/blog/sharepoint-forms) compares them.

## When a form is not the right tool

Power Apps forms assume one record from one data source. Several needs fall outside that assumption:

- **Parent and child data on one screen**, such as an order with line items. This is usually built with a form for the header and a gallery with Patch for the lines. See [Power Apps repeating table](/blog/powerapps-repeating-table).
- **Writing to several data sources in one action.**
- **Fully custom layouts**, where controls must be placed freely.
- **Partial updates**, where only two or three fields change.

For these, the [Power Apps Patch function](/blog/power-apps-patch-function) gives direct control at the price of writing the validation and error handling yourself.

## When the platform is enough and when custom code is better

For internal data entry over SharePoint or Dataverse, Power Apps forms are enough and are quick to deliver. When a screen needs dense editable grids, complex multi-step transactions, offline work with conflict handling, or use by many external people, a coded application with its own database handles the requirement with less strain.

Kadmoon builds business software on Microsoft 365 in the client's own tenant through its [Microsoft solutions](/services/microsoft-solutions) service, and writes custom code where the platform reaches its limit. Projects have a fixed scope and follow the steps in [how we work](/method). The commercial model is explained on the [pricing](/pricing) page. Microsoft licensing is separate and depends on your plan.

If your forms have become hard to maintain or are losing data, [book a 30-minute call](/contact) and we will look at the design with you.
