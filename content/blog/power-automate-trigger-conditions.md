---
title: "Power Automate trigger conditions: syntax, examples and pitfalls"
description: "How Power Automate trigger conditions work, where to add them, expression syntax with working examples, how to combine and test them, and the common mistakes."
category: "Microsoft"
primaryKeyword: "power automate trigger conditions"
tags: ["power automate trigger conditions", "power automate trigger condition", "power automate trigger", "power automate conditions"]
takeaways:
  - "A trigger condition is an expression evaluated before a flow starts, and the flow runs only when the expression is true, so unwanted events create no run at all."
  - "Trigger conditions are the standard way to stop a flow from starting itself again when it updates the item that triggered it."
  - "A skipped trigger leaves little trace in the run history, so each condition should be tested with a known record and documented in the trigger's name or notes."
faqs:
  - q: "What is a trigger condition in Power Automate?"
    a: "It is an expression added in the settings of a flow's trigger. When the trigger event occurs, the expression is evaluated against the trigger data. If it returns true the flow runs, and if it returns false no run is created."
  - q: "What is the difference between a trigger condition and a Condition action?"
    a: "A Condition action runs inside the flow after it has started, so a run is recorded and counted even when nothing useful happens. A trigger condition is checked before the start and prevents the run entirely."
  - q: "How do I add more than one trigger condition?"
    a: "Each condition is added as a separate line in the trigger settings, and all lines must be true for the flow to run. To express an alternative, write a single line that wraps the tests in the or function."
  - q: "Why does my flow not start after I added a trigger condition?"
    a: "The usual causes are a wrong internal column name, a choice or person column referenced without its value property, a text comparison that differs in case or spacing, or an expression missing the leading at sign."
---

Power Automate trigger conditions are expressions that decide whether a flow should start at all. Without them, a flow on a SharePoint list runs for every change to every item and then checks inside the flow whether there is anything to do. With Power Automate trigger conditions, the check happens first and the flow starts only for the events that matter. This article explains how they work, where to add them, the expression syntax with examples, how to test them, and the mistakes that cause a flow to stop firing.

## What a trigger condition does

Every automated flow begins with a trigger, such as an item being created or modified, an email arriving or a form being submitted. The connector detects the event and hands its data to the flow.

A trigger condition sits between the event and the run. It is an expression that must evaluate to true. If it does, the run starts normally. If it does not, the event is discarded and no run appears in the history.

This differs from a Condition action placed as the first step of the flow. With a Condition action, the flow starts, is counted as a run, and ends on the empty branch. The comparison is covered in more detail in [Power Automate condition](/blog/power-automate-condition). Trigger conditions have three practical benefits:

- **A clean run history.** Only meaningful runs are listed, which makes failures easier to find.
- **Fewer runs.** Runs that never start do not consume the request allowances of the plan.
- **Loop prevention.** A flow that updates its own triggering item can be stopped from starting again.

## Where to add one

Open the flow in the designer and select the trigger. Open its settings. In the settings there is a section for trigger conditions where you can add one or more lines. Microsoft has changed the designer layout more than once, so the settings may be on a tab of the side panel or behind a menu on the trigger card, depending on the version you see.

Each line holds one expression. Unlike other fields in the designer, this box has no picker for dynamic content. The expression is typed or pasted as text.

## Expression syntax

A trigger condition is written in the workflow expression language and starts with an at sign. It refers to the trigger's data through `triggerOutputs()` or `triggerBody()`. For a SharePoint trigger, columns are found under the body, addressed by their internal names.

Examples for a SharePoint list, assuming columns with these internal names:

Run only when a choice column named Status equals Approved:

```
@equals(triggerOutputs()?['body/Status/Value'], 'Approved')
```

Run only when a number column named Amount is above a threshold:

```
@greater(triggerOutputs()?['body/Amount'], 5000)
```

Run only when a text column named ContractNumber has been filled in:

```
@not(empty(triggerOutputs()?['body/ContractNumber']))
```

Run only when a yes or no column named SendNotice is set to yes:

```
@equals(triggerOutputs()?['body/SendNotice'], true)
```

Some points about these expressions:

- Choice columns are objects, and the selected text is in the Value property. Person columns are also objects, with properties such as Email and DisplayName.
- The question mark before the bracket makes the reference tolerant of a missing property, returning null instead of failing.
- Text comparison with equals is case sensitive. Wrap both sides in `toLower()` if the data is inconsistent.
- Internal column names can differ from display names. A column created as Contract Number may have an internal name with encoded characters. Check the name in the list settings or in the output of a previous run.

## Combining conditions

When a trigger has several Power Automate trigger conditions, the lines are combined with a logical and. The flow runs only if every line is true.

For alternatives, use one line with the `or` function:

```
@or(equals(triggerOutputs()?['body/Status/Value'], 'Approved'), equals(triggerOutputs()?['body/Status/Value'], 'Rejected'))
```

The functions `and`, `or` and `not` can be nested. Long nested expressions become hard to read, so prefer several simple lines when the logic is a plain and.

## Preventing a flow from triggering itself

The most common use of a Power Automate trigger condition is stopping a loop. A flow that starts when an item is modified and then updates that same item causes another modification, which starts the flow again.

There are two standard patterns:

1. **A status or flag column.** The flow runs only when a column has a specific value, and the flow's last update changes that value. For example, it runs when Status equals Submitted and sets Status to In Review.
2. **Excluding the flow's own account.** If the flow's SharePoint connection uses a dedicated service account, the condition checks that the item was not last modified by that account:

```
@not(equals(triggerOutputs()?['body/Editor/Email'], 'flow.service@yourcompany.com'))
```

The second pattern requires that the flow really runs under a separate account. If it uses the connection of a person who also edits items by hand, their manual edits will be ignored too.

## Writing and testing the expression

Because the box has no editor support, mistakes are easy. A reliable routine is:

1. Run the flow once without any condition and open the run. Look at the trigger's raw outputs to see the exact property names and value formats.
2. Build the expression in an action that does have an editor, such as a Compose action, and confirm it returns true or false for that run.
3. Copy the expression into the trigger settings and make sure it begins with the at sign.
4. Save, then test with one record that should pass and one that should not.
5. Rename the trigger or add a note describing the condition, because nothing on the designer canvas shows that a condition exists.

## Limits and pitfalls

- **No previous values.** The trigger receives the current state of the item. A condition cannot directly test that a column changed from one value to another. That needs a helper column holding the previous value, or a comparison inside the flow using version history.
- **Silent skips.** When a condition is false there is no run to inspect. If a flow appears dead, temporarily remove the conditions to confirm the trigger itself still fires.
- **Null values.** Comparing a missing property can produce errors or unexpected false results. Use `empty()` or `coalesce()` to handle blanks.
- **Trigger data only.** The condition cannot look up other lists or call other actions. Anything that needs additional data must be checked inside the flow.
- **Not a security control.** A trigger condition reduces runs. It does not restrict who can change the data.

## When the platform is enough and when custom code is better

Trigger conditions keep flows tidy and efficient, and for most list-based processes they are all the filtering needed. A handful of flows with clear conditions and a status column is a maintainable design. The broader practices for list automation are in [Power Automate for SharePoint](/blog/power-automate-for-sharepoint).

The limit appears when the decision to act depends on history, on data in several places, or on rules that change often. Encoding that in text expressions inside trigger settings across many flows produces logic nobody can see or test as a whole. At that stage the rules belong in an application with a real data model, where a state change is an explicit, tested operation and every transition is recorded.

Kadmoon builds [business software on Microsoft 365](/services/microsoft-solutions) in the client's own tenant, with Power Automate where it fits and custom code where the platform reaches its limit. Scope and [price are fixed](/pricing) before work starts, from $15,000 to $100,000, with delivery in up to two months and the client owning the result. Microsoft licensing is separate. If your flows have become hard to control, [book a 30-minute call](/contact) and we will review them with you.
