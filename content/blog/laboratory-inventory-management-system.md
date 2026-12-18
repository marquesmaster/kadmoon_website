---
title: "Laboratory inventory management system: reagents, samples and lots"
description: "What a laboratory inventory management system tracks: reagents and consumables by lot and expiry, storage positions, samples, hazard data, orders and funding."
category: "ERP"
primaryKeyword: "laboratory inventory management system"
tags: ["laboratory inventory management system", "inventory management system", "reagent tracking", "sample management"]
takeaways:
  - "Lab stock is identified by lot, expiration date and exact storage position, because the same catalog item from two lots is not interchangeable for many procedures."
  - "The system should record which lot was used in which experiment or test, since that link is what allows a result to be investigated later."
  - "Packaged lab inventory products and LIMS modules cover common needs, and a custom system fits labs with their own request, funding or sample workflows."
faqs:
  - q: "What is the difference between a lab inventory system and a LIMS?"
    a: "A laboratory information management system manages samples, tests, results and reports. A lab inventory system manages the reagents, consumables and equipment used to do that work. Some LIMS products include an inventory module, and some labs run the two as separate connected systems."
  - q: "Why track reagents by lot number?"
    a: "Performance can vary between lots, and some procedures require that a new lot be verified before use. When a result is questioned, the lot record shows which experiments or tests used the same material."
  - q: "How should freezer storage be recorded?"
    a: "As a hierarchy: room, freezer, shelf, rack, box and position within the box. Each tube or vial is assigned to a position, so that it can be found without searching and without keeping the freezer door open."
  - q: "Does a lab inventory system need to meet regulatory requirements?"
    a: "It depends on the type of lab and the work it does. Clinical, pharmaceutical and other regulated labs have requirements for records, audit trails and electronic signatures. These must be confirmed with the lab's quality and compliance staff before a system is selected or built."
---

A laboratory inventory management system keeps track of the reagents, chemicals, consumables and samples a lab holds, where each one is stored, and when it expires. Labs have requirements that general stock software does not address: lot-level identity, storage conditions, hazard information and a record of which material was used in which piece of work. This article covers those requirements, the processes around them, the product options and the cases in which a lab is better served by a system built for it.

## What makes lab inventory different

A warehouse cares about quantity. A lab cares about the identity and condition of each container.

- **Lots matter.** Two bottles of the same antibody from different lots may behave differently. The system has to treat them as distinct.
- **Material expires.** Expiration dates apply to unopened stock, and many items have a shorter usable period once opened or reconstituted.
- **Storage conditions are part of the record.** Room temperature, refrigerated, frozen, ultra-low or liquid nitrogen, with some items also sensitive to light or moisture.
- **Position is specific.** A sample is not in a freezer. It is in a numbered position in a box, in a rack, on a shelf, in a freezer.
- **Many items are hazardous.** Chemicals carry hazard classifications, safety data sheets and storage compatibility rules.
- **Quantities are small and partial.** A vial may be used a few microliters at a time across months.

## The records

A laboratory inventory management system is built on the following records.

| Record | Key fields |
| --- | --- |
| Catalog item | Name, supplier, catalog number, unit size, storage condition, hazard class, safety data sheet |
| Container | Catalog item, lot number, received date, expiration date, opened date, remaining amount, storage position, owner |
| Storage location | Hierarchy from building and room down to box position, with capacity |
| Sample | Identifier, type, source, collection date, parent sample, volume, position, restrictions on use |
| Equipment | Identifier, location, calibration and maintenance dates |
| Order | Requester, item, quantity, funding source, approval, supplier, status |
| Usage | Container, amount, date, person, experiment or test reference |

The usage record is the one most often missing. When it exists, the lab can answer which experiments used a given lot. When it does not, an unexpected result cannot be traced back to its materials.

## Samples and their lineage

Samples are not purchased stock, but they are held in the same freezers and are often managed in the same system. Their particular needs are:

- **Lineage.** An aliquot or derivative points to its parent sample, so the origin of any tube can be followed back.
- **Freeze and thaw history.** For material that degrades with each cycle.
- **Chain of custody.** A record of who handled or moved the sample and when, required in some settings.
- **Consent and use restrictions.** For human samples, the permitted uses attached to each one.
- **Labels.** Printed codes that survive cold storage and remain readable on small tubes, commonly two-dimensional codes.

Requirements for human samples and clinical work are set by regulation and by the lab's oversight bodies. They must be confirmed with the institution's compliance staff and are outside what a software vendor should decide.

## Processes the system should support

**Requesting and ordering.** A researcher requests an item, a manager approves it, the order goes to purchasing, and the requester can see its status. Recording the funding source at the request stage avoids later reallocation work in labs financed by several grants or cost centers.

**Receiving.** The delivery is matched to the order, the lot and expiration date are recorded, a label is printed and a storage position is assigned. Temperature-sensitive deliveries are logged with arrival condition where the lab requires it.

**Use.** The person scans the container, records the amount taken and, ideally, the experiment or test it was used for.

**Monitoring.** The system lists items below minimum stock, items approaching expiration and containers that have passed their opened-use period.

**Verification.** Periodic checks of storage units against the record, which are also the moment to remove expired material.

**Disposal.** Recording that a container was discarded, with the method where hazardous waste rules apply.

Scanning makes these steps practical at the bench. The design principles are in [barcode scanning inventory management system](/blog/barcode-scanning-inventory-management-system).

## The options available

Labs choosing a laboratory inventory management system have five kinds of option.

- **Spreadsheets and shared documents.** The starting point for most small labs. They fail when several people edit at once and when nobody updates amounts after use.
- **Dedicated lab inventory products.** Built around containers, lots, freezer maps and ordering. For an academic or small commercial lab with ordinary needs, this category is the right choice.
- **Inventory modules inside a LIMS or electronic lab notebook.** These link materials directly to tests or experiments. They suit labs that already run or plan to run such a platform.
- **Chemical inventory systems.** Focused on hazard tracking and safety reporting across an institution.
- **General inventory software.** Usually a poor fit, because it tracks quantities of items and not individual containers with lots and positions.

When comparing products, test them with real cases: a kit with components that have different expiration dates and storage temperatures, a stock solution prepared in the lab from purchased chemicals, and a box of aliquots derived from one parent sample.

## When a custom system is the better option

Packaged products assume a typical lab. Some organizations have workflows that fall outside that pattern.

- A core facility or contract lab that receives client samples, performs services and bills by sample or by project.
- A multi-site organization with a central stores function that supplies labs and charges back by cost center or grant.
- A production lab that prepares media, buffers or kits in batches from purchased materials, with batch records of its own.
- A lab whose existing LIMS, purchasing system and finance system each hold part of the picture and need one working view.
- A biobank with consent, access request and distribution rules specific to the institution.

For these, a system can be built around the lab's own records and connected to purchasing, finance and instruments through an [integration](/blog/erp-integration). The decision method is described in [build vs buy software](/blog/build-vs-buy-software). In regulated settings, the validation and documentation obligations that apply to any system, packaged or built, have to be defined by the lab's quality unit first.

Kadmoon builds this type of system as a [custom ERP](/services/erp) or as [management and internal tools](/services/internal-tools). Each build starts from a proven base, roughly half already built, and is tailored to the lab. Advanced AI does the heavy lifting and senior engineers review every step. The scope is fixed before work begins. Delivery follows our [process](/method) and takes up to two months. Each system has an implementation fee and then a monthly subscription, hosted by Kadmoon, as explained on the [pricing](/pricing) page. The monthly fee has a base per system and an amount per active user, and the client owns its data.

If your lab manages stock and samples across spreadsheets and disconnected tools, [book a 30-minute call](/contact). We will review your workflows and say whether a packaged lab product would meet them.
