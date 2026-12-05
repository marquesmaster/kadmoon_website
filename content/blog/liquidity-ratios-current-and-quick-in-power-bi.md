---
title: "Current ratio and quick ratio: reading short-term liquidity"
description: "The current and quick ratios measure whether a business can cover its short-term obligations. What each one includes, why the quick ratio is the stricter test, and how a governed Power BI model trends them from the balance sheet."
category: "Power BI"
primaryKeyword: "current ratio"
date: "2026-12-05"
tags: ["current ratio", "quick ratio", "liquidity", "balance sheet", "Power BI"]
takeaways:
  - "The current ratio is current assets over current liabilities: whether short-term resources cover short-term obligations."
  - "The quick ratio is the stricter version, excluding inventory, because inventory cannot always be turned into cash quickly."
  - "Neither number means much as a snapshot; the trend and the composition matter more than hitting a textbook threshold."
  - "A governed Power BI model trends both ratios from the balance sheet and drills into the assets and liabilities that move them."
faqs:
  - q: "What is the difference between the current ratio and the quick ratio?"
    a: "Both measure short-term liquidity, but the quick ratio is stricter. The current ratio is current assets divided by current liabilities, counting all short-term assets including inventory. The quick ratio, also called the acid-test, removes inventory (and sometimes other less-liquid current assets) from the numerator, on the view that inventory cannot always be converted to cash quickly enough to meet obligations. So the quick ratio asks a harder question: can you cover short-term liabilities without having to sell inventory. For a business with a lot of stock, the two ratios can differ sharply, and the gap between them is itself informative about how much of the liquidity depends on selling inventory."
  - q: "What is a good current ratio?"
    a: "A current ratio above 1 means current assets exceed current liabilities, and a common rule of thumb points to somewhere around 1.5 to 2, but the honest answer is that it depends on the industry and the business model, and the trend matters more than the level. A very high current ratio is not automatically good; it can mean cash sitting idle or inventory piling up rather than strong liquidity. A ratio drifting down over time is a clearer warning than any single reading. Rather than chase a textbook number, watch the direction and look at what is driving it, which is where the composition behind the ratio matters more than the ratio itself."
  - q: "Why look at the composition behind these ratios?"
    a: "Because the same ratio can reflect very different situations. A current ratio of 2 built on cash is healthy; the same ratio built on slow-moving inventory and overdue receivables is not. The ratio summarizes, but the quality of the current assets, how much is cash, how much is collectible receivables, how much is sellable inventory, is what actually determines whether you can meet obligations. That is why the quick ratio exists, and why trending the ratios alongside the aging of receivables and the turnover of inventory tells you more than either ratio alone."
  - q: "How does Power BI help track liquidity ratios?"
    a: "By trending both ratios from the balance sheet over time and connecting them to the detail that explains them. In a governed model, the current and quick ratios are defined measures, so they are consistent across reports, and you can drill from a ratio into the current assets and liabilities behind it, and across to the receivables aging and inventory turnover that affect their quality. That turns a point-in-time ratio into a trend you can interrogate: not just that liquidity tightened, but whether it tightened because receivables slowed, inventory built up, or payables rose."
---

The current and quick ratios are the quick read on whether a business can meet its short-term obligations, and like most single numbers they are more useful as a trend than as a snapshot. They come off the balance sheet, they are simple to compute, and they are easy to misread if you treat a textbook threshold as the goal. The useful version watches the direction and looks behind the ratio at the quality of what it is built on.

## The two ratios

The current ratio is current assets divided by current liabilities: do short-term resources cover short-term obligations. The quick ratio is the stricter test, removing inventory from the numerator on the view that stock cannot always be turned to cash fast enough to pay bills. For an inventory-heavy business the two can diverge sharply, and that gap says how much of the liquidity depends on selling stock.

## Thresholds are a weak guide

A current ratio above 1 means assets exceed liabilities, and rules of thumb point around 1.5 to 2, but it depends on the business and the trend matters more. A very high ratio can mean idle cash or piled-up inventory, not strength. A ratio drifting down is a clearer signal than any single reading.

## Composition is the real story

The same ratio can be healthy or hollow. A current ratio of 2 built on cash is sound; the same ratio built on slow [inventory](/blog/inventory-turnover-in-power-bi) and overdue [receivables](/blog/dso-days-sales-outstanding-in-power-bi) is not. The ratio summarizes; the quality of the current assets decides whether you can actually pay. That is why the quick ratio exists and why these ratios belong next to aging and turnover.

## Trending them in a governed model

In a governed Power BI model, the current and quick ratios are defined measures off the balance sheet, consistent across reports, and you drill from a ratio into the assets and liabilities behind it and across to the receivables aging and inventory turnover that set their quality. A point-in-time ratio becomes a trend you can interrogate: not just that liquidity tightened, but why, through receivables, inventory, or payables, which connects straight to [working capital](/blog/working-capital-in-power-bi).

This is part of what we build in [Power BI for finance](/power-bi-for-finance). A short [Power BI assessment](/pricing/power-bi-assessment) builds a first governed model on your own data in about two weeks.
