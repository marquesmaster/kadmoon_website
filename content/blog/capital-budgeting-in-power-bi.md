---
title: "Capital budgeting: deciding which investments are worth it"
description: "Capital budgeting evaluates long-term investments using NPV, IRR, and payback. What each method tells you, where they disagree, and how a governed Power BI model tracks projects from business case through actuals."
category: "Power BI"
primaryKeyword: "capital budgeting"
date: "2026-12-06"
tags: ["capital budgeting", "NPV", "IRR", "FP&A", "Power BI"]
takeaways:
  - "Capital budgeting decides which long-term investments to make, using methods that weigh future cash flows against the upfront cost."
  - "The main tools are net present value (NPV), internal rate of return (IRR), and payback period, and they can rank projects differently."
  - "NPV is generally the soundest single measure because it accounts for the time value of money and the scale of the return; IRR and payback add perspective."
  - "A governed Power BI model carries the business case into tracking, so approved projects are monitored against the forecast that justified them."
faqs:
  - q: "What are the main capital budgeting methods?"
    a: "Three are standard. Net present value (NPV) discounts a project's future cash flows back to today at a required rate of return and subtracts the initial investment; a positive NPV means the project adds value. Internal rate of return (IRR) is the discount rate at which NPV equals zero, expressed as a percentage return, which is easy to compare against a hurdle rate. Payback period is simply how long until the investment is recovered. NPV and IRR account for the time value of money; payback does not, but it is intuitive and speaks to risk and liquidity. Good capital budgeting uses them together rather than relying on one."
  - q: "Why can NPV and IRR disagree?"
    a: "Because they measure different things. NPV measures value created in absolute terms; IRR measures the percentage rate of return. For a single project they usually agree on accept or reject, but when ranking competing projects they can conflict, especially when projects differ in size or in the timing of their cash flows. A small project can have a high IRR but a small NPV, while a large project has a lower IRR but a much bigger NPV. Because the goal is usually to maximize value, NPV is generally the better tiebreaker, but IRR remains useful because a percentage is easy to compare against the cost of capital. Payback adds a third lens focused on risk and how fast cash comes back."
  - q: "What is payback period good and bad for?"
    a: "Payback period is good for a quick, intuitive read on risk and liquidity: how long your money is at stake before you get it back. Shorter paybacks are less risky and easier on cash, which matters a lot for a business with limited capital. Its weakness is that it ignores everything after the payback point and ignores the time value of money, so it can favor a project that recovers fast but creates little total value over one that pays back slower but is far more valuable overall. That is why payback is a useful supplementary screen, especially for risk, but a poor sole criterion; it belongs alongside NPV and IRR, not instead of them."
  - q: "How does Power BI help with capital budgeting?"
    a: "By carrying the business case through to tracking, so investments are monitored against the assumptions that justified them. Capital budgeting decisions are often made in a spreadsheet and then forgotten operationally, so no one checks whether the project delivered the cash flows it promised. A governed Power BI model can hold the approved business cases and track actual capital spending and the resulting cash flows against them, flagging projects running over budget or behind on returns. It ties the forward-looking decision to the backward-looking reality, which is how capital discipline is actually maintained rather than just asserted at approval time."
---

Capital budgeting is how a business decides which long-term investments, equipment, expansion, systems, are worth the money. The methods all weigh future cash flows against the upfront cost, and the art is in knowing what each one tells you and where they disagree. The harder discipline, usually skipped, is tracking approved projects against the case that justified them, which is exactly where a governed model helps.

## The methods

Net present value (NPV) discounts future cash flows to today and subtracts the investment; positive means value added. Internal rate of return (IRR) is the rate where NPV is zero, a percentage to compare against a hurdle. Payback period is how long until the money is recovered. NPV and IRR respect the time value of money; payback does not but is intuitive.

## Where they disagree

NPV measures absolute value; IRR measures percentage return. Ranking competing projects of different size or timing, they can conflict: a small project with high IRR but small NPV versus a large one with lower IRR but bigger NPV. Since the goal is usually to maximize value, NPV is the better tiebreaker, with IRR easy to compare to the cost of capital and payback flagging risk.

## Payback's place

Payback is a fast read on risk and liquidity, how long your money is at stake, but it ignores everything after payback and the time value of money. A useful supplementary screen, never the sole criterion.

## Carrying the case into tracking

Capital decisions are often made in a spreadsheet and forgotten. A governed Power BI model holds the approved business cases and tracks actual [capital spending](/blog/capex-vs-opex-in-power-bi) and resulting cash flows against them, flagging projects over budget or behind on returns. It ties the decision to the reality, which is how capital discipline is maintained.

This is part of what we build in [Power BI for finance](/power-bi-for-finance). A short [Power BI assessment](/pricing/power-bi-assessment) builds a first governed model on your own data in about two weeks.
