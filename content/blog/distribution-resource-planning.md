---
title: "Distribution resource planning: how DRP works, with an example"
description: "Distribution resource planning explained: the time-phased logic that plans stock across warehouses, a worked example, the data needed and the software."
category: "ERP"
primaryKeyword: "distribution resource planning"
tags: ["distribution resource planning", "distribution resource planning example", "distribution resource planning software", "resource planning", "custom erp"]
takeaways:
  - "DRP plans replenishment for each stocking location week by week, then adds the planned shipments together to give the supplying warehouse or plant its real demand."
  - "The method needs a forecast per location, accurate on-hand and in-transit quantities, lead times between locations, safety stock levels and shipping lot sizes."
  - "It replaces independent reorder points at each branch, which hide demand from the central warehouse until the orders arrive all at once."
faqs:
  - q: "What is distribution resource planning?"
    a: "It is a planning method for companies that hold stock in more than one location. It calculates, period by period, what each location will need and when shipments must leave the supplying location to arrive on time."
  - q: "What is the difference between DRP and MRP?"
    a: "Both use time-phased logic. MRP plans the components needed to build products inside a plant. DRP plans finished goods across a network of warehouses and feeds the resulting demand into the plant's or the buyer's plan."
  - q: "What is the difference between distribution requirements planning and distribution resource planning?"
    a: "Distribution requirements planning covers the stock calculation. Distribution resource planning extends it to the resources needed to execute the plan, such as warehouse space, labor, vehicles and the money tied up in inventory."
  - q: "Does a company with two warehouses need DRP?"
    a: "The logic helps as soon as one location supplies another and lead times are longer than a few days. With two locations it can be run simply. The need grows with the number of locations and items."
  - q: "What does distribution planning mean?"
    a: "Distribution planning is the work of deciding how much of each product should be held at each location in a distribution network, and when stock should be shipped to it. It starts from the demand expected at each location and works back to replenishment orders from central warehouses, plants or suppliers."
  - q: "What is an example of MRP?"
    a: "A bicycle manufacturer plans to assemble 100 bicycles in a given week. Material requirements planning reads the bill of materials and calculates the need for 100 frames and 200 wheels, subtracts the stock already on hand and on order, and proposes purchase or production orders timed by the lead time of each component."
  - q: "What is an example of resource planning?"
    a: "A distributor calculates the shipments needed to restock its regional warehouses next month, then checks whether the plan can be executed. Resource planning compares those shipments with the available warehouse space, labor hours and truck capacity, and with the money that the planned inventory will tie up, and adjusts the plan where a resource is short."
---

Distribution resource planning (DRP) is a method for deciding how much stock each location in a distribution network should receive, and when, so that customer demand is met without holding more inventory than necessary. Distribution resource planning applies the time-phased logic of manufacturing planning to finished goods moving between plants, central warehouses and branches. This article explains the logic, works through an example, lists the data required and describes how the method appears in software.

## The problem it solves

A company with one warehouse can manage stock with reorder points: when the quantity falls below a level, buy more. With several locations, that approach creates a specific problem. Each branch orders from the central warehouse when it reaches its own reorder point. The central warehouse sees no demand for weeks, then receives several large branch orders together. It either holds extra stock to absorb those surges or runs out.

DRP removes the surprise. Each branch's future needs are calculated in advance from its forecast, and the central warehouse sees those needs as planned shipments long before they are due.

## The logic, level by level

The calculation is done for each item at each location, in time periods (usually weeks).

1. Start with the forecast demand for each period.
2. Subtract it from the projected on-hand quantity, adding any shipments already in transit.
3. When the projected quantity would fall below safety stock, plan a receipt in that period, in the standard shipping quantity.
4. Offset the planned receipt by the transit lead time to get the planned shipment date from the supplying location.
5. Add together the planned shipments to all branches. The total is the demand on the supplying location.
6. Repeat the same calculation at the supplying location, and pass its planned orders to the plant's master schedule or to purchasing.

The extension from requirements to resource planning takes the same shipment plan and converts it into other quantities: pallets to store, truckloads to dispatch, labor hours to receive and pick, and the value of inventory at each site.

## A distribution resource planning example

A distributor stocks a replacement filter at a branch supplied by a central warehouse. The assumptions are: 120 units on hand at the branch, a forecast of 50 units per week, safety stock of 40, a shipping quantity of 200 and a transit time of one week.

| | Week 1 | Week 2 | Week 3 | Week 4 | Week 5 |
| --- | --- | --- | --- | --- | --- |
| Forecast | 50 | 50 | 50 | 50 | 50 |
| Planned receipt | 0 | 200 | 0 | 0 | 0 |
| Projected on hand | 70 | 220 | 170 | 120 | 70 |
| Planned shipment from central | 200 | 0 | 0 | 0 | 0 |

Without a receipt, the branch would end week 2 with 20 units, below its safety stock of 40. The calculation therefore plans a receipt of 200 in week 2, which brings the projected balance to 220. Because transit takes one week, the shipment must leave the central warehouse in week 1. The balance then declines to 70 by week 5, and the next receipt would be planned for week 6, when the projection would otherwise fall to 20 again.

The useful part is the last row. The branch has not placed an order, and its stock is still well above the reorder level, yet the central warehouse already knows that 200 units must ship in week 1 and roughly when the following shipment will be needed.

The central warehouse then sums the planned shipments of this filter to all its branches, week by week. That sum, and not its own history of branch orders, is the demand it plans against.

## The data the method needs

- **A forecast per item and location.** The branch level is where demand actually occurs.
- **Accurate stock records.** On hand, allocated to orders and in transit, for every location.
- **Lead times between locations.** Including the time to pick, load, travel and receive.
- **Safety stock per item and location.** Set according to demand variability and the service level the company wants.
- **Shipping quantities.** Case, pallet or truckload multiples.
- **The network structure.** Which location supplies which.

Poor stock accuracy is the most common reason the method fails. If the branch record says 120 and the shelf holds 80, every calculation after that is wrong.

## Limits and practical adjustments

- **Forecast error.** Forecasts for individual items at individual branches are less reliable than totals. Safety stock and frequent recalculation compensate.
- **Shortage allocation.** When the central warehouse cannot cover all planned shipments, a rule is needed to share what is available between branches.
- **Full loads.** Transport cost favors full trucks, so planned shipments are often pulled forward to fill a load.
- **Too many exception messages.** Planners need filters so that they act on significant changes only.

## Software options

Distribution resource planning software is found in three places:

- As a module of ERP suites aimed at distributors and manufacturers with their own distribution.
- In specialized supply chain planning products, which add forecasting and inventory optimization.
- In a system built for the company's network.

For a distributor with a conventional network and standard items, the module in a packaged suite is the right choice. The broader question of systems for this type of company is covered in [software for distributors](/blog/software-for-distributors) and [ERP for supply chain management](/blog/erp-for-supply-chain-management).

Many distributors run the calculation in spreadsheets fed by exports from their ERP. That works for a limited number of items and fails as the range grows, because the spreadsheet has no connection to live stock or to the transfer orders it recommends.

## When a built planning tool fits

A build is worth considering when the network has rules the packaged calculation does not cover. Examples include allocation priorities by customer contract, stock that can be supplied from more than one source depending on cost or availability, products with expiry dates that limit which lots can be transferred, and shipment plans constrained by vehicle type or delivery routes. A build also fits when the company wants planning added to a system it already has, without replacing the ERP.

Kadmoon builds planning and inventory tools of this kind as [management and internal tools](/services/internal-tools) or as part of a [custom ERP](/services/erp). The build starts from a proven base with roughly half already built, is connected to the existing ERP or accounting system through an integration, and is tailored to the company's network. Advanced AI does the heavy lifting and senior engineers review every step. The scope is fixed before work starts, with delivery in up to two months. Each system has an implementation fee and then a monthly subscription, hosted by Kadmoon, as explained on the [pricing](/pricing) page. The client owns its data. The integration work is described in [ERP integration](/blog/erp-integration).

If replenishment across your locations is planned in spreadsheets, [book a 30-minute call](/contact). We will review the network and the data you have and say which option fits. The delivery steps are in [how we work](/method).
