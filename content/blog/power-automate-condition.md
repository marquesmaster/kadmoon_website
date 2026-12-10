---
title: "Power Automate condition: how to branch a flow correctly"
description: "How the Power Automate condition action works: operators, AND and OR groups, expressions, Switch, null checks, and the mistakes that cause wrong branches."
category: "Microsoft"
primaryKeyword: "power automate condition"
tags: ["power automate condition", "power automate", "microsoft power automate", "power automate array"]
takeaways:
  - "A condition compares two values and sends the flow down one of two branches, and most wrong results come from comparing values of different types."
  - "Rows can be combined in AND and OR groups, and anything the row editor cannot express can be written as a single expression that returns true or false."
  - "A condition inside the flow still consumes a run, so filtering that decides whether the flow should start at all belongs in a trigger condition."
faqs:
  - q: "How do I add multiple conditions in Power Automate?"
    a: "Inside the condition action, add more rows and choose whether the group uses AND or OR. Groups can be nested, so a rule such as amount above a threshold and either of two departments is built as an AND group containing an OR group."
  - q: "How do I check if a field is empty in a Power Automate condition?"
    a: "Use an expression. The empty function returns true for null, an empty string or an empty array. Place empty with the field on the left side, choose is equal to, and put the expression true on the right side."
  - q: "Why does my condition always go to the false branch?"
    a: "The usual causes are a type mismatch (text compared with a number), a difference in letter case, extra spaces, or comparing a whole object such as a choice column instead of its value. Open the run history and inspect the exact inputs the condition received."
  - q: "What is the difference between Condition and Switch?"
    a: "A condition has two outcomes and can test any combination of rules. A switch compares one value against several fixed cases and runs the matching branch, which is cleaner than nesting many conditions when one field has several possible values."
---

A Power Automate condition is the action that lets a flow take different paths depending on its data. Every nontrivial flow has at least one, and a Power Automate condition that compares the wrong things is the most common reason a flow runs without error and still does the wrong work. This article explains how the action is built, how to combine rules, when to write an expression, the alternatives to it, and the mistakes that cause wrong branches.

## What the condition action does

The condition is a control action. It evaluates a statement to true or false and then runs one of two blocks. Depending on the designer version, the blocks are labeled as yes and no, or true and false.

Each row of the condition has three parts:

1. **A left value.** Usually dynamic content from an earlier step, such as the amount on a request.
2. **An operator.** The comparison to make.
3. **A right value.** A fixed value, another piece of dynamic content, or an expression.

A branch may be left empty. A flow that sends an alert only for high-value orders has actions in the true block and nothing in the false block.

## Operators

The row editor offers a list of operators. The common ones are:

- **Is equal to** and **is not equal to.** Exact comparison.
- **Is greater than**, **is less than** and their or-equal variants. For numbers and dates in a comparable format.
- **Contains** and **does not contain.** For text inside text, or an item inside an array.
- **Starts with** and **ends with.** For text.

These read simply, and their behavior depends on the types being compared. That is covered in the mistakes section below.

## Combining rules with AND and OR

One row is rarely enough. The action lets you add rows and choose how they combine.

- **AND** means every row must be true.
- **OR** means at least one row must be true.

Groups can be nested. Consider an expense rule: the request needs director approval when the amount is over the department's limit and the category is either travel or equipment. That is an AND group with two members: the amount row, and an OR group holding the two category rows.

Keep the structure shallow. When a condition has more than two levels of nesting, it becomes hard to read in the designer, and an expression or a redesign is usually clearer.

## Writing the condition as an expression

The row editor covers common cases. Expressions cover the rest. The pattern is to put an expression that returns true or false on the left, choose is equal to, and enter the expression `true` on the right. Type `true` in the expression editor so that it is a boolean, not the text of the word.

Functions that appear in most real conditions:

- `equals(a, b)`, `greater(a, b)`, `less(a, b)` for comparisons.
- `and(...)`, `or(...)`, `not(...)` to combine results.
- `empty(value)` to test for null, empty text or an empty array.
- `contains(collection, value)` for text or arrays.
- `toLower(text)` and `trim(text)` to normalize text before comparing.
- `int(text)` and `float(text)` to convert text to numbers.
- `coalesce(a, b)` to substitute a default when a value is null.
- `length(array)` to test how many items an action returned.

An example: to continue only when a lookup step found at least one record, test `greater(length(...), 0)` against the returned array, in place of testing a field that does not exist when nothing was found.

## Alternatives to a condition

A condition is not always the right tool.

**Switch.** When one value has several fixed possibilities, such as a request type with five options, a switch has one case per value and a default. It replaces a chain of nested conditions.

**Trigger conditions.** In the trigger's settings, an expression can decide whether the flow starts at all. If a flow should act only when a status column equals a certain value, a trigger condition prevents the run. A condition inside the flow starts the run, evaluates and exits, which fills the run history and counts against usage. See [Power Automate trigger conditions](/blog/power-automate-trigger-conditions).

**Filter array.** When the goal is to act on some items of a list, filter the array first and loop over the result. A loop with a condition inside processes every item and is slower.

**The if function.** To choose between two values for one field, the `if(test, valueWhenTrue, valueWhenFalse)` expression inside the field avoids duplicating an action in both branches.

**Run-after settings.** To react to a failed step, configure the following step to run after failure. A condition cannot detect that an earlier action failed, because the flow stops before reaching it.

## Mistakes that send flows down the wrong branch

- **Comparing text with a number.** A value read from a form, an Excel cell or a text column arrives as text. Text compared with a number does not behave as expected. Convert with `int()` or `float()` first.
- **Letter case and spaces.** Text equality is case sensitive. Wrap both sides in `toLower()` and `trim()` when the data is typed by people.
- **Using the object in place of its value.** A SharePoint choice, person or lookup column is an object with several properties. Select the property that holds the value, usually labeled with the word value, the email or the ID.
- **Null values.** Comparing null with a number fails the action. Test with `empty()` first, or wrap the value in `coalesce()`.
- **Dates in different formats.** Comparing dates works when both sides are in the same sortable format. Format both with the same pattern, or convert to ticks, and be explicit about time zones.
- **Boolean as text.** The text of the word true is not the boolean true. Enter booleans through the expression editor.
- **Duplicated actions in both branches.** If both blocks end with the same steps, move those steps after the condition. It reduces maintenance.

## How to debug a condition

When a Power Automate condition gives an unexpected result, open the run in the run history and expand the action. The designer shows the expression result. To see the actual values, add a compose action before the condition that outputs each side of the comparison, and run the flow again. Looking at the raw outputs of the earlier step usually reveals the cause in a minute: a number in quotation marks, a trailing space, or an object where a text value was expected.

Rename each condition to describe its rule, for example "Amount over department limit". Default names make a flow with ten conditions unreadable for whoever maintains it next. The article on [Power Automate flow](/blog/power-automate-flow) design covers naming and structure more broadly.

## When the platform is enough and when custom code is the better choice

Conditions, switches and expressions handle the branching of approval routing, notifications and record updates well. A flow with a handful of rules is easy to build and easy for the next person to read.

Custom code is the better choice when the rules multiply: pricing tables, eligibility logic with many exceptions, or calculations that must be unit tested and versioned. Dozens of nested conditions in a designer are hard to test and review, and the same logic in code can be covered by automated tests.

Kadmoon builds [Microsoft 365 solutions](/services/microsoft-solutions) in the client's tenant and moves rule-heavy logic into custom code where the platform reaches its limit. Scope and [price](/pricing) are fixed before the work starts, and Microsoft licensing is separate. If your flows have become difficult to maintain, [book a 30-minute call](/contact).
