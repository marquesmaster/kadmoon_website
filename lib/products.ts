/**
 * Kadmoon's own subscription products and every page under /products.
 *
 * Each page targets one search term (DataForSEO, United States). The term is
 * kept in `keyword` so a later edit does not drift away from it. Prices come
 * from the product specifications and appear only on the two pricing pages
 * of this section (see CLAUDE.md, "Products section").
 */
export type ProductFaq = { q: string; a: string };
export type ProductBlock = { title: string; body: string };

export type ProductPage = {
  slug: string;
  /** Short label used in navigation, cards and breadcrumbs. */
  name: string;
  /** One line used on cards. */
  short: string;
  keyword: string;
  metaTitle: string;
  metaDescription: string;
  headline: string;
  emphasis: string;
  lead: string;
  problem: string;
  includes: string[];
  how: ProductBlock[];
  faqs: ProductFaq[];
  /** Blog article slugs on the same subject. Missing slugs are skipped. */
  articles: string[];
};

export type ProductPlan = {
  name: string;
  /** Price per seat per month, billed monthly. */
  monthly: number;
  /** Price per seat per month, billed annually. */
  annual: number;
  summary: string;
  features: string[];
};

export type ProductPricing = {
  keyword: string;
  metaTitle: string;
  metaDescription: string;
  headline: string;
  emphasis: string;
  lead: string;
  plans: ProductPlan[];
  /** Plan comparison rows: one value per plan, in the order of `plans`. */
  compare?: { label: string; values: string[] }[];
  notes: string[];
  faqs: ProductFaq[];
};

export type Product = {
  slug: string;
  /** Product name, for example "Kadmoon Estimating". */
  name: string;
  /** Category label, for example "Construction estimating software". */
  category: string;
  short: string;
  keyword: string;
  metaTitle: string;
  metaDescription: string;
  headline: string;
  emphasis: string;
  lead: string;
  problem: string;
  includes: string[];
  who: ProductBlock[];
  faqs: ProductFaq[];
  pages: ProductPage[];
  pricing: ProductPricing;
  articles: string[];
  /** Custom-build service pages on the same subject. */
  services: string[];
  /** Key of the example screen in `serviceScreens`. */
  screen: string;
  /** schema.org applicationSubCategory. */
  schemaCategory: string;
};

const estimating: Product = {
  slug: 'construction-estimating-software',
  name: 'Kadmoon Estimating',
  category: 'Construction estimating software',
  short: 'Cost database, assemblies, takeoff on PDF plans, proposals with e-signature, change orders and subcontractor bids.',
  keyword: 'construction estimating software',
  metaTitle: 'Construction Estimating Software for Contractors',
  metaDescription:
    'Construction estimating software with a cost database, assemblies, takeoff on PDF plans, proposals with e-signature, change orders and subcontractor bids.',
  headline: 'Construction estimating software',
  emphasis: 'from takeoff to signed proposal.',
  lead: 'Kadmoon Estimating keeps your costs, assemblies, plan measurements and proposals in one place, so a quantity measured on the drawing becomes a priced line the client can sign.',
  problem:
    'Most estimates are still built in a spreadsheet copied from the last job. Prices in it are out of date, the markup formula lives in one person\'s head, and the proposal is retyped in a document that no longer matches the numbers.',
  includes: [
    'Cost database with materials, labor, equipment and subcontract items',
    'Assemblies that turn one measured quantity into all the lines it needs',
    'Takeoff on PDF plans: lengths, areas and counts at the drawing scale',
    'Markup by cost type, plus overhead, profit and contingency',
    'Proposals sent by link, with electronic signature',
    'Change orders priced with the same costs as the estimate',
    'Subcontractor bid packages with side-by-side bid leveling',
    'Revisions, alternates and an approval step before the price goes out',
  ],
  who: [
    {
      title: 'General contractors',
      body: 'Build the estimate by section, send bid packages to subcontractors, level the bids and carry the selected price into the estimate.',
    },
    {
      title: 'Specialty contractors',
      body: 'Electrical, plumbing, HVAC, roofing, concrete and painting crews price repeat work from assemblies and measure quantities on the plan.',
    },
    {
      title: 'Remodelers and home builders',
      body: 'Offer alternates and optional items in the proposal, collect the signature online and handle changes with priced change orders.',
    },
    {
      title: 'Estimating teams',
      body: 'Several estimators share one cost database. Each estimate keeps its revisions, and larger ones can require approval before they are sent.',
    },
  ],
  faqs: [
    {
      q: 'What is construction estimating software?',
      a: 'It is software that calculates what a construction job will cost and what to charge for it. It stores unit costs for materials, labor, equipment and subcontractors, applies them to the quantities of the job, adds markup and tax, and produces the proposal sent to the client.',
    },
    {
      q: 'Does Kadmoon Estimating include takeoff?',
      a: 'Yes, on the Pro and Business plans. You upload the PDF plans, set the scale of each sheet and measure lengths, areas and counts. Each measurement can feed an estimate line, so the quantity updates when the measurement changes.',
    },
    {
      q: 'Can I import my current price list?',
      a: 'Yes. Cost items, vendors, clients and labor rates can be imported from CSV or Excel files. The import shows a preview with the rows that have errors before anything is saved.',
    },
    {
      q: 'Is it built for a specific trade?',
      a: 'No. The cost database, units and assemblies are yours to define, so the same product serves a general contractor and a single-trade contractor. Trade-specific setups are built from assemblies and estimate templates.',
    },
    {
      q: 'How do I get access?',
      a: 'The product is in early access. Book a 30-minute call, we walk through it with you and open your account.',
    },
    {
      q: 'What if we need something the product does not do?',
      a: 'Kadmoon also builds custom estimating and quoting systems. If your process does not fit a standard product, the same team can scope a build around it.',
    },
  ],
  articles: ['software-for-construction-estimating', 'how-to-estimate-construction-costs', 'construction-estimate-template'],
  services: ['estimating-and-quoting', 'project-platforms', 'field-service-management'],
  screen: 'estimating-and-quoting',
  schemaCategory: 'Construction estimating software',
  pages: [
    {
      slug: 'takeoff-software',
      name: 'Takeoff',
      short: 'Measure lengths, areas and counts on PDF plans and send the quantities to the estimate.',
      keyword: 'construction takeoff software',
      metaTitle: 'Construction Takeoff Software for PDF Plans',
      metaDescription:
        'Construction takeoff software that measures lengths, areas and counts on PDF plans at scale and sends each quantity to a priced estimate line.',
      headline: 'Construction takeoff software',
      emphasis: 'linked to the estimate.',
      lead: 'Upload the plan set, calibrate the scale and measure on screen. Every quantity you take off stays connected to the estimate line it prices.',
      problem:
        'Quantities measured with a scale ruler or in a separate takeoff tool get typed into the estimate by hand. When a drawing is revised, nobody is sure which numbers in the estimate came from the old sheet.',
      includes: [
        'PDF plan sets split into sheets, each with its own name and scale',
        'Scale calibration from a known dimension on the drawing',
        'Linear, area and count measurements',
        'Takeoff conditions with color, unit and waste percentage',
        'Deductions for openings inside an area',
        'Each measurement linked to an estimate line or an assembly',
        'Totals per condition and per sheet',
        'New drawing revisions kept next to the previous one',
      ],
      how: [
        {
          title: 'Upload and calibrate',
          body: 'Upload the PDF and the product splits it into sheets. Pick two points of a known dimension and enter the real length. That sets the scale for the sheet.',
        },
        {
          title: 'Measure by condition',
          body: 'A condition is a type of thing you measure, such as interior wall, slab or outlet. Draw lines, trace areas or click counts, and the totals add up per condition.',
        },
        {
          title: 'Send quantities to the estimate',
          body: 'Link a condition to a cost item or an assembly. A wall measured in linear feet can produce studs, drywall, labor and finish lines at once.',
        },
        {
          title: 'Handle a revised drawing',
          body: 'Upload the new version of the sheet, adjust the measurements that changed and the linked estimate lines recalculate.',
        },
      ],
      faqs: [
        {
          q: 'What is takeoff in construction?',
          a: 'Takeoff, or quantity takeoff, is the step of measuring and counting everything a job needs from the drawings: lengths of wall, areas of flooring, number of fixtures. Those quantities are then priced in the estimate.',
        },
        {
          q: 'Which file types can I measure on?',
          a: 'PDF plans. Each page becomes a sheet with its own scale. Vector and scanned PDFs both work, since the scale is calibrated from a dimension you pick on the drawing.',
        },
        {
          q: 'Do I need a separate estimating tool?',
          a: 'No. Takeoff is a module of Kadmoon Estimating. Measurements feed estimate lines directly, without export and import between two programs.',
        },
        {
          q: 'Can a measurement drive more than one line?',
          a: 'Yes. Link the condition to an assembly and one measured quantity calculates every item of that assembly through its formulas.',
        },
      ],
      articles: ['quantity-takeoff', 'how-to-estimate-construction-costs', 'software-for-construction-estimating'],
    },
    {
      slug: 'construction-proposal-software',
      name: 'Proposals and e-signature',
      short: 'Turn the estimate into a proposal the client opens by link and signs online.',
      keyword: 'construction proposal software',
      metaTitle: 'Construction Proposal Software with E-Signature',
      metaDescription:
        'Construction proposal software that turns an estimate into a proposal sent by link, with scope, alternates, terms and electronic signature.',
      headline: 'Construction proposal software',
      emphasis: 'generated from the estimate.',
      lead: 'The proposal takes its scope and prices from the estimate. The client opens a link, reviews the options and signs on a phone or a computer.',
      problem:
        'The estimate is in one file and the proposal in another. Numbers are retyped, an old total goes out by mistake, and the signed copy comes back as a photo of a printed page.',
      includes: [
        'Proposal templates with your logo, cover text, scope and terms',
        'Choice of detail shown to the client: totals, sections or line items',
        'Alternates and optional items the client can accept or decline',
        'Private link with an expiration date',
        'Electronic signature with name, date, IP address and a signed PDF',
        'View tracking: when the client opened the proposal',
        'Decline with a reason, recorded on the project',
        'A frozen copy of the estimate behind every sent proposal',
      ],
      how: [
        {
          title: 'Start from the estimate',
          body: 'Pick a template and the proposal is filled with the client, the scope by section and the prices. Costs and markup are never shown to the client.',
        },
        {
          title: 'Choose what the client sees',
          body: 'Show one total, a price per section or every line. Add alternates and optional items with their own prices.',
        },
        {
          title: 'Send the link',
          body: 'The client receives an email with a private link. You see when it was opened and can send a reminder before it expires.',
        },
        {
          title: 'Collect the signature',
          body: 'The client types their name and signs. The product stores the signed PDF with the evidence of the signature and marks the project as won.',
        },
      ],
      faqs: [
        {
          q: 'What should a construction proposal include?',
          a: 'The parties, the scope of work, what is excluded, the price and how it is broken down, the payment schedule, the validity date and the terms. Alternates and allowances are listed separately so the client knows what changes the price.',
        },
        {
          q: 'Is the electronic signature valid?',
          a: 'In the United States, electronic signatures are recognized by the ESIGN Act and by state laws based on UETA. The product records who signed, when and from which IP address, and keeps the exact document that was signed. Ask your attorney about contracts with special requirements in your state.',
        },
        {
          q: 'Can the client see my costs or markup?',
          a: 'No. The proposal shows selling prices only, at the level of detail you choose.',
        },
        {
          q: 'What happens if I change the estimate after sending?',
          a: 'The sent proposal keeps the version it was created from. To send new numbers you issue a new proposal, and the previous one is marked as replaced.',
        },
      ],
      articles: ['how-to-bid-a-construction-job', 'construction-estimate-template', 'bid-software-for-construction'],
    },
    {
      slug: 'bid-management-software',
      name: 'Bid management',
      short: 'Send bid packages to subcontractors, compare the bids side by side and carry the selected price into the estimate.',
      keyword: 'bid management software',
      metaTitle: 'Bid Management Software for General Contractors',
      metaDescription:
        'Bid management software for construction: send bid packages to subcontractors, receive bids by link and level them side by side before awarding.',
      headline: 'Bid management software',
      emphasis: 'for subcontractor bids.',
      lead: 'Invite subcontractors to price a scope, receive their numbers through a link and compare them on one screen with inclusions and exclusions lined up.',
      problem:
        'Subcontractor bids arrive as emails and PDFs, each one structured differently. Comparing them means building a spreadsheet for every trade, and the reason one bidder was chosen is rarely written down.',
      includes: [
        'Bid packages by trade, with scope items, documents and a due date',
        'Invitations to vendors from your own vendor list',
        'A link where the subcontractor enters prices without an account',
        'Status per invitation: sent, viewed, submitted, declined',
        'Bid leveling: prices side by side per scope item',
        'Notes on inclusions, exclusions and adjustments per bid',
        'Award of one bid, with the others notified',
        'The awarded price written to the estimate lines of that trade',
      ],
      how: [
        {
          title: 'Build the bid package',
          body: 'Select the estimate lines for a trade, attach the drawings and specifications, and set the date the bids are due.',
        },
        {
          title: 'Invite subcontractors',
          body: 'Choose vendors of that trade. Each one receives a private link, and you can see who has opened it and who has not responded.',
        },
        {
          title: 'Level the bids',
          body: 'The bids appear in columns, item by item. Add an adjustment where a bidder left something out, so the comparison is on the same scope.',
        },
        {
          title: 'Award and update the estimate',
          body: 'Award a bid and its prices replace the budget numbers in the estimate. The decision and the comparison stay on record.',
        },
      ],
      faqs: [
        {
          q: 'What is bid management in construction?',
          a: 'It is the process a general contractor uses to request prices from subcontractors and suppliers, track the responses, compare them and select one for each trade.',
        },
        {
          q: 'What is bid leveling?',
          a: 'Bid leveling is the comparison of bids for the same scope after adjusting for what each one includes and excludes. A lower number that leaves out part of the work is corrected before the bids are compared.',
        },
        {
          q: 'Do subcontractors need an account?',
          a: 'No. They open the link from the invitation, see the package and enter their prices. Only your team has accounts.',
        },
        {
          q: 'Which plan includes bid management?',
          a: 'Bid packages and bid leveling are part of the Business plan. The pricing page lists what each plan includes.',
        },
      ],
      articles: ['bid-leveling', 'how-to-bid-a-construction-job', 'bid-software-for-construction'],
    },
    {
      slug: 'change-order-software',
      name: 'Change orders',
      short: 'Price a change with the same cost database, send it for signature and keep the contract value current.',
      keyword: 'change order software',
      metaTitle: 'Change Order Software for Construction',
      metaDescription:
        'Change order software for contractors: price added or removed work from your cost database, send it for signature and track the revised contract value.',
      headline: 'Change order software',
      emphasis: 'priced like the original estimate.',
      lead: 'When the scope changes after the contract is signed, a change order records what changed, what it costs and the client\'s approval.',
      problem:
        'Extra work is agreed on site and remembered differently by each side. It gets billed weeks later with no signed document, and the contract value in the office no longer matches the job.',
      includes: [
        'Change orders numbered in sequence per project',
        'Added and deducted items priced from the cost database and assemblies',
        'The same markup and tax rules as the estimate',
        'Impact on the schedule, in days',
        'Client approval by link with electronic signature',
        'Status: draft, sent, approved, rejected, void',
        'Revised contract value: original plus approved changes',
        'A log of all change orders on the project',
      ],
      how: [
        {
          title: 'Describe the change',
          body: 'Open a change order on the project, state the reason and add the items that are added or removed.',
        },
        {
          title: 'Price it',
          body: 'Items come from your cost database with the markup of the estimate. A deduction is entered as a negative quantity.',
        },
        {
          title: 'Get approval',
          body: 'Send the change order to the client by link. It is approved with a signature or rejected with a comment.',
        },
        {
          title: 'Track the contract value',
          body: 'Approved change orders add to the original contract amount. The project shows the original value, the approved changes and the current total.',
        },
      ],
      faqs: [
        {
          q: 'What is a change order in construction?',
          a: 'A change order is a written amendment to a construction contract. It describes a change in the scope of work and its effect on the price and on the schedule, and it is signed by the owner and the contractor.',
        },
        {
          q: 'Can a change order reduce the contract value?',
          a: 'Yes. A deductive change order removes work from the scope and lowers the contract amount.',
        },
        {
          q: 'Does the change order use my estimate prices?',
          a: 'It uses the cost database and the markup profile of the estimate, so added work is priced on the same basis as the original job. You can override any price on the change order.',
        },
        {
          q: 'Which plan includes change orders?',
          a: 'Change orders are part of the Pro and Business plans.',
        },
      ],
      articles: ['what-is-a-change-order-in-construction', 'how-to-estimate-construction-costs', 'software-for-construction-estimating'],
    },
    {
      slug: 'construction-cost-database',
      name: 'Cost database and assemblies',
      short: 'One place for material, labor, equipment and subcontract costs, with assemblies that calculate quantities by formula.',
      keyword: 'construction cost database',
      metaTitle: 'Construction Cost Database and Assemblies',
      metaDescription:
        'Keep your own construction cost database: materials, labor rates, equipment and subcontract items, with assemblies that calculate quantities by formula.',
      headline: 'Your construction cost database',
      emphasis: 'with assemblies built on it.',
      lead: 'Every estimate draws from the same list of costs. Update a price once and the next estimate uses it. Group items into assemblies and a single quantity prices the whole build-up.',
      problem:
        'Prices live in old estimates, supplier emails and memory. Two estimators price the same wall differently, and a material increase reaches the estimates only after a job has been underbid.',
      includes: [
        'Cost items by type: material, labor, equipment, subcontract and other',
        'Categories and your own units of measure',
        'Vendors with a price per item and the date it was quoted',
        'Labor rates with burden',
        'Waste percentage per item',
        'Assemblies with formulas and variables, such as wall height or spacing',
        'Markup profiles by cost type',
        'Import from CSV or Excel, and bulk price updates',
      ],
      how: [
        {
          title: 'Load your costs',
          body: 'Import the price list you already have or type items in. Each one has a type, a unit, a cost and an optional vendor.',
        },
        {
          title: 'Build assemblies',
          body: 'An assembly is a recipe. One linear foot of wall can include plates, studs at a given spacing, drywall on both sides and the labor to install them.',
        },
        {
          title: 'Use them in estimates',
          body: 'Add an item or an assembly to the estimate and enter the quantity. The estimate copies the cost at that moment, so later price changes do not alter estimates already sent.',
        },
        {
          title: 'Keep prices current',
          body: 'Update costs one by one, by percentage over a category or by importing a new vendor list. The last update date is shown on each item.',
        },
      ],
      faqs: [
        {
          q: 'What is a construction cost database?',
          a: 'It is an organized list of the unit costs a contractor uses to price work: materials, labor, equipment and subcontracted items, each with a unit of measure. Estimates multiply those unit costs by the quantities of the job.',
        },
        {
          q: 'Does the product come with cost data?',
          a: 'The database holds your own costs, which you import or enter. It is not a subscription to published regional cost data.',
        },
        {
          q: 'What is an assembly?',
          a: 'An assembly groups the items needed to build one unit of something, with a formula for the quantity of each. Entering the measured quantity of the assembly calculates every item in it.',
        },
        {
          q: 'Will a price update change my old estimates?',
          a: 'No. Each estimate line stores the cost that was in effect when it was added. You can choose to refresh the prices of a draft estimate.',
        },
      ],
      articles: ['how-to-estimate-construction-costs', 'construction-estimate-template', 'concrete-estimating-software'],
    },
  ],
  pricing: {
    keyword: 'free construction estimating software',
    metaTitle: 'Kadmoon Estimating Pricing: Free, Pro and Business',
    metaDescription:
      'Pricing for Kadmoon Estimating. A free construction estimating plan for one user, Pro at $59 and Business at $99 per seat per month. Viewers are free.',
    headline: 'Kadmoon Estimating pricing:',
    emphasis: 'a free plan and two paid plans.',
    lead: 'You pay per seat for the people who build estimates. Viewers are free on every plan. Annual billing lowers the monthly price.',
    plans: [
      {
        name: 'Free',
        monthly: 0,
        annual: 0,
        summary: 'For a contractor who sends a few estimates a month.',
        features: [
          '1 seat',
          '3 estimates per month',
          '200 cost items and 10 assemblies',
          'Clients, projects and the cost database',
          'Estimates with markup, adjustments and tax',
          '1 proposal template, with Kadmoon in the footer',
          '1 GB of file storage',
        ],
      },
      {
        name: 'Pro',
        monthly: 59,
        annual: 49,
        summary: 'For contractors who need takeoff, signed proposals and change orders.',
        features: [
          'Unlimited estimates, cost items and assemblies',
          'Takeoff on PDF plans',
          'Proposals with electronic signature and your own branding',
          '10 proposal templates',
          'Change orders',
          'Estimate templates, alternates and optional items',
          'Advanced reports and custom fields',
          '25 GB of file storage',
        ],
      },
      {
        name: 'Business',
        monthly: 99,
        annual: 85,
        summary: 'For builders who bid out to subcontractors and need internal controls.',
        features: [
          'Everything in Pro',
          'Subcontractor bid packages and bid leveling',
          'Internal approval of estimates',
          'Custom roles and permissions',
          'Required two-factor authentication for all members',
          'Public API and webhooks',
          'Audit log export',
          'Unlimited proposal templates and 100 GB of storage',
        ],
      },
    ],
    notes: [
      'Prices are in US dollars, per seat, per month.',
      'The annual price is charged once a year.',
      'Viewer accounts are free and do not count as seats.',
      'Pro can be tried for 14 days before the first charge.',
    ],
    faqs: [
      {
        q: 'Is there free construction estimating software?',
        a: 'Yes. The Free plan of Kadmoon Estimating has no charge and no time limit. It covers one user, three estimates a month, 200 cost items and 10 assemblies.',
      },
      {
        q: 'What counts as a seat?',
        a: 'A seat is a member who can create or edit data, such as an owner, an admin or an estimator. Members with the viewer role only read and are free.',
      },
      {
        q: 'Can I change plans later?',
        a: 'Yes. An upgrade takes effect right away and is prorated. A downgrade takes effect at the end of the billing period, and nothing is deleted when a plan limit is exceeded. New records of that kind are blocked until you are back under the limit.',
      },
      {
        q: 'How does annual billing work?',
        a: 'Annual billing charges twelve months at once at the lower per-seat price: $49 for Pro and $85 for Business.',
      },
      {
        q: 'How do I start?',
        a: 'The product is in early access. Book a 30-minute call and we open your account on the plan you choose.',
      },
    ],
  },
};

const cmms: Product = {
  slug: 'cmms-software',
  name: 'Kadmoon CMMS',
  category: 'CMMS software',
  short: 'Work orders, preventive maintenance, assets with QR codes, spare parts, purchasing and a mobile app for technicians.',
  keyword: 'cmms software',
  metaTitle: 'CMMS Software for Maintenance Teams',
  metaDescription:
    'CMMS software with work orders, preventive maintenance schedules, assets with QR codes, spare parts inventory, purchasing and a mobile app for technicians.',
  headline: 'CMMS software',
  emphasis: 'for teams that maintain equipment and buildings.',
  lead: 'Kadmoon CMMS is maintenance management software that records every asset, request, work order and part in one system. Technicians work from their phones, and the history of each machine is there when you need it.',
  problem:
    'Maintenance runs on a whiteboard, a spreadsheet and text messages. Preventive tasks are skipped because nobody is reminded, parts run out without notice, and when a machine fails there is no record of what was done to it before.',
  includes: [
    'Work orders with priority, checklists, labor, parts and cost',
    'Preventive maintenance by calendar or by meter reading',
    'Asset hierarchy by location, with a QR code on each asset',
    'Request portal: anyone reports a problem by link or QR, without an account',
    'Spare parts inventory with storerooms and minimum stock levels',
    'Purchase orders and receiving',
    'Failure codes and reports with MTTR, MTBF and PM compliance',
    'Mobile app for technicians that also works offline',
  ],
  who: [
    {
      title: 'Manufacturing plants',
      body: 'Track downtime per machine, schedule preventive work around production and see which failures repeat.',
    },
    {
      title: 'Facilities and property teams',
      body: 'Take requests from occupants, dispatch them to technicians or vendors, and keep inspections on schedule across buildings.',
    },
    {
      title: 'Fleets and equipment owners',
      body: 'Trigger service by mileage or engine hours, with the parts and labor of each service recorded on the unit.',
    },
    {
      title: 'Small maintenance teams',
      body: 'Two or three technicians can leave the spreadsheet with the Free plan and add preventive schedules and inventory when they need them.',
    },
  ],
  faqs: [
    {
      q: 'What is CMMS software?',
      a: 'CMMS stands for computerized maintenance management system. It is software that keeps the list of assets an organization maintains, the work orders done on them, the preventive maintenance schedule and the spare parts used.',
    },
    {
      q: 'Who uses a CMMS?',
      a: 'Maintenance managers plan and assign the work, technicians receive and complete work orders, and other employees send requests. Factories, building operators, hospitals, schools, hotels and fleet owners all use one.',
    },
    {
      q: 'Do technicians need to install an app?',
      a: 'The technician app runs in the phone browser and can be added to the home screen. It keeps working without a connection and sends the updates when the phone is back online.',
    },
    {
      q: 'Can I import my assets and parts?',
      a: 'Yes. Locations, assets, parts, vendors and preventive plans can be imported from CSV or Excel files, with a preview of errors before anything is saved.',
    },
    {
      q: 'How do I get access?',
      a: 'The product is in early access. Book a 30-minute call, we walk through it with you and open your account.',
    },
    {
      q: 'What if our process needs something specific?',
      a: 'Kadmoon also builds custom maintenance and asset systems. If a standard product does not fit, the same team can scope a build around your operation.',
    },
  ],
  articles: ['what-is-a-cmms', 'best-cmms-software', 'preventive-maintenance'],
  services: ['work-order-management', 'asset-management', 'field-service-management'],
  screen: 'work-order-management',
  schemaCategory: 'Maintenance management software',
  pages: [
    {
      slug: 'work-order-software',
      name: 'Work orders',
      short: 'Create, assign and close work orders with checklists, labor, parts and cost.',
      keyword: 'work order software',
      metaTitle: 'Work Order Software for Maintenance Teams',
      metaDescription:
        'Work order software to create, assign and track maintenance work: priorities, checklists, labor hours, parts, costs and a full history per asset.',
      headline: 'Work order software',
      emphasis: 'from request to completed job.',
      lead: 'Each job is a work order with an asset, a priority, an assignee and a due date. The technician records what was done, and the cost lands on the asset.',
      problem:
        'Jobs are assigned by word of mouth or on paper. Nobody knows what is open, urgent work waits behind routine work, and completed jobs leave no record of time or parts.',
      includes: [
        'Work orders numbered in sequence, with type, category and priority',
        'Assignment to a technician or a team, with a due date',
        'Status flow: open, in progress, on hold, done, with the reason for a hold',
        'Checklists with pass or fail, numbers, text, photos and signature',
        'Labor time by technician, with a timer',
        'Parts issued from the storeroom to the work order',
        'Board, list and calendar views',
        'Cost of labor, parts and outside services per work order',
      ],
      how: [
        {
          title: 'Create',
          body: 'A work order comes from an approved request, from a preventive plan or straight from a manager. It names the asset, the location and what needs to be done.',
        },
        {
          title: 'Assign and prioritize',
          body: 'Set the priority and the due date and assign a technician or a team. The assignee is notified in the app and by email.',
        },
        {
          title: 'Execute',
          body: 'The technician starts the timer, follows the checklist, issues the parts used and attaches photos. A job can be put on hold while waiting for a part.',
        },
        {
          title: 'Close and review',
          body: 'On completion the technician records the failure code and signs. The work order becomes part of the asset history and of the reports.',
        },
      ],
      faqs: [
        {
          q: 'What is work order software?',
          a: 'It is software that replaces paper or spreadsheet work orders. It records each maintenance job, who is doing it, its status and what it consumed in hours and parts.',
        },
        {
          q: 'What should a maintenance work order contain?',
          a: 'The asset and its location, the description of the problem or task, the priority, the assignee, the due date, the steps to follow, and on completion the time spent, the parts used and the cause of the failure.',
        },
        {
          q: 'Can requests from other employees become work orders?',
          a: 'Yes. Requests arrive through the request portal. A manager approves a request and it becomes a work order with the information already filled in.',
        },
        {
          q: 'Is there a limit on work orders?',
          a: 'The Free plan allows 50 new work orders a month. The paid plans have no limit.',
        },
      ],
      articles: ['work-order-template', 'work-order-management-software', 'maintenance-kpis'],
    },
    {
      slug: 'preventive-maintenance-scheduling-software',
      name: 'Preventive maintenance',
      short: 'Schedule recurring maintenance by calendar or by meter reading, and measure PM compliance.',
      keyword: 'maintenance scheduling software',
      metaTitle: 'Preventive Maintenance Scheduling Software',
      metaDescription:
        'Maintenance scheduling software for preventive work: plans by calendar or meter reading, automatic work orders, a PM calendar and compliance reports.',
      headline: 'Maintenance scheduling software',
      emphasis: 'for preventive work.',
      lead: 'Define each recurring task once. The product creates the work order ahead of the due date, assigns it and shows what is late.',
      problem:
        'Preventive tasks depend on someone remembering them. Lubrication and inspections slip when the week is busy, and the first sign of a missed task is a breakdown.',
      includes: [
        'Preventive plans by time: every N days, weeks or months',
        'Plans by meter: hours, miles, cycles or any reading you define',
        'Fixed schedule or floating schedule from the last completion',
        'One plan applied to several assets',
        'Work orders generated in advance, with the procedure attached',
        'PM calendar with drag to reschedule',
        'Pause and resume of a plan',
        'PM compliance: completed on time against scheduled',
      ],
      how: [
        {
          title: 'Write the plan',
          body: 'Name the task, pick the assets it applies to and attach the procedure with its checklist and the parts usually needed.',
        },
        {
          title: 'Set the trigger',
          body: 'Choose a calendar interval, a meter interval or both, whichever comes first. A meter plan fires when a reading reaches the threshold.',
        },
        {
          title: 'Let it generate work orders',
          body: 'The product creates each work order a set number of days before it is due and assigns it to the technician or team of the plan.',
        },
        {
          title: 'Review compliance',
          body: 'The calendar shows upcoming and overdue tasks. The compliance report shows the share of preventive work finished on time, by asset and by team.',
        },
      ],
      faqs: [
        {
          q: 'What is preventive maintenance scheduling?',
          a: 'It is planning maintenance at fixed intervals of time or usage, before a failure occurs. The schedule lists each task, the asset, how often it is done and who does it.',
        },
        {
          q: 'What is the difference between a fixed and a floating schedule?',
          a: 'A fixed schedule keeps the original dates whatever the completion date was. A floating schedule counts the next interval from the day the last task was completed.',
        },
        {
          q: 'Can maintenance be triggered by usage?',
          a: 'Yes, on the Pro and Business plans. You record meter readings such as engine hours or mileage, and the plan creates a work order when the reading reaches the interval.',
        },
        {
          q: 'How is PM compliance calculated?',
          a: 'It is the number of preventive work orders completed by their due date divided by the number that were scheduled in the period.',
        },
      ],
      articles: ['preventive-maintenance-schedule', 'preventive-maintenance-checklist', 'preventive-maintenance-software'],
    },
    {
      slug: 'equipment-maintenance-software',
      name: 'Assets and equipment',
      short: 'An asset register by location with QR codes, meters, documents and the full maintenance history.',
      keyword: 'equipment maintenance software',
      metaTitle: 'Equipment Maintenance Software with Asset History',
      metaDescription:
        'Equipment maintenance software with an asset register by location, QR codes, meters, downtime tracking and the full work history of every machine.',
      headline: 'Equipment maintenance software',
      emphasis: 'with the history of every asset.',
      lead: 'Each piece of equipment has a record with its location, parent asset, documents, meters and every work order done on it.',
      problem:
        'Nobody can say how many times a machine failed last year or what it cost. Manuals and warranty dates are in a drawer, and the technician who knew the equipment has left.',
      includes: [
        'Locations in a tree: site, building, floor, area',
        'Assets with parent and child components',
        'QR code label per asset, printable in batches',
        'Manufacturer, model, serial number, purchase and warranty dates',
        'Manuals, photos and drawings attached',
        'Meters and readings',
        'Status and downtime records',
        'History of work orders, parts and cost per asset',
      ],
      how: [
        {
          title: 'Register locations and assets',
          body: 'Build the location tree and place each asset in it. A line can contain machines, and a machine can contain motors and pumps.',
        },
        {
          title: 'Label with QR codes',
          body: 'Print the labels and fix them to the equipment. Scanning a label opens the asset on the phone, with its open work orders and its history.',
        },
        {
          title: 'Record readings and downtime',
          body: 'Technicians enter meter readings during rounds. When an asset stops, the downtime is recorded with its start, end and cause.',
        },
        {
          title: 'Decide with the history',
          body: 'The asset page adds up labor, parts and downtime. Repeated failures and rising cost show which equipment to overhaul or replace.',
        },
      ],
      faqs: [
        {
          q: 'What is equipment maintenance software?',
          a: 'It is software that keeps a register of equipment and manages the maintenance done on it: scheduled service, repairs, parts and cost. A CMMS is the usual name for this kind of system.',
        },
        {
          q: 'How do QR codes help?',
          a: 'A technician scans the code on the machine and sees its record at once. Other employees scan it to report a problem on that exact asset, with no need to describe which machine it is.',
        },
        {
          q: 'Can I track warranty?',
          a: 'Yes. The asset holds the warranty end date, and a work order on an asset under warranty shows a notice.',
        },
        {
          q: 'Is there a limit on assets?',
          a: 'The Free plan allows 25 active assets. The paid plans have no limit.',
        },
      ],
      articles: ['asset-management-inventory-system', 'mtbf', 'fleet-maintenance-software'],
    },
    {
      slug: 'spare-parts-inventory-management-software',
      name: 'Spare parts inventory',
      short: 'Storerooms, stock levels, minimums, parts issued to work orders, purchase orders and receiving.',
      keyword: 'spare parts inventory management software',
      metaTitle: 'Spare Parts Inventory Management Software',
      metaDescription:
        'Spare parts inventory management software for maintenance: storerooms, minimum stock alerts, parts issued to work orders, purchase orders and stock counts.',
      headline: 'Spare parts inventory management software',
      emphasis: 'tied to the work orders.',
      lead: 'Know which parts you have, where they are and which jobs consumed them. Stock moves when a part is issued, received, transferred or counted.',
      problem:
        'A repair stops because a bearing that was supposed to be on the shelf is not there. Parts are bought twice, and nobody can say how much stock value sits in the storeroom.',
      includes: [
        'Parts catalog with category, unit, cost and vendor',
        'Storerooms with bin locations',
        'Minimum and maximum stock per storeroom, with low stock alerts',
        'Issue and return of parts on the work order',
        'Transfers between storerooms',
        'Stock counts with adjustment and approval',
        'Purchase orders with approval, partial receiving and vendor records',
        'Average cost and stock value reports',
      ],
      how: [
        {
          title: 'Set up parts and storerooms',
          body: 'Import the parts list, create the storerooms and enter the opening quantities by bin.',
        },
        {
          title: 'Issue parts to work orders',
          body: 'The technician or the storekeeper issues parts against the work order. The stock goes down and the cost goes to the job and the asset.',
        },
        {
          title: 'Reorder at the minimum',
          body: 'When a part falls to its minimum, it appears in the reorder list. From there you create the purchase order for the vendor.',
        },
        {
          title: 'Receive and count',
          body: 'Receiving against the purchase order raises the stock and updates the average cost. Periodic counts correct differences, with a record of who approved them.',
        },
      ],
      faqs: [
        {
          q: 'What is spare parts inventory management?',
          a: 'It is the control of the parts and supplies kept for maintenance: what is stocked, in what quantity, where, and when to reorder. Its aim is to have the part when a repair needs it without holding more stock than necessary.',
        },
        {
          q: 'How are minimum stock levels used?',
          a: 'Each part has a minimum per storeroom. When the quantity on hand reaches it, the product flags the part for reorder and notifies the people responsible.',
        },
        {
          q: 'Are purchase orders included?',
          a: 'Purchase orders and receiving are part of the Pro and Business plans. The Free plan covers the parts catalog, one storeroom and stock movements.',
        },
        {
          q: 'How is part cost calculated?',
          a: 'By moving average. Each receipt recalculates the average cost of the part, and that cost is applied when the part is issued to a work order.',
        },
      ],
      articles: ['asset-management-inventory-system', 'maintenance-kpis', 'computerized-maintenance-management-software'],
    },
    {
      slug: 'maintenance-request-software',
      name: 'Maintenance requests',
      short: 'A public form by link or QR code where anyone reports a problem, and a queue where the team approves it.',
      keyword: 'maintenance request software',
      metaTitle: 'Maintenance Request Software with a Request Portal',
      metaDescription:
        'Maintenance request software: a request portal by link or QR code, no login for requesters, a triage queue and status updates by email.',
      headline: 'Maintenance request software',
      emphasis: 'with a portal anyone can use.',
      lead: 'People report problems from a link or by scanning a QR code. The maintenance team reviews each request, turns it into a work order and the requester is kept informed.',
      problem:
        'Requests come by phone, hallway conversation and group chat. Some are forgotten, the same leak is reported five times, and the person who asked never hears what happened.',
      includes: [
        'Request portal with your logo, opened by link or QR code',
        'No account or app needed to send a request',
        'Form with location, asset, description and photos',
        'QR code per asset or location that fills in where the problem is',
        'Triage queue: approve, reject with a reason or merge duplicates',
        'Approved requests converted to work orders',
        'Email updates to the requester on each status change',
        'Free requester accounts for people who want to follow their requests',
      ],
      how: [
        {
          title: 'Publish the portal',
          body: 'Configure the form fields and share the link, or print QR codes for rooms and equipment.',
        },
        {
          title: 'Receive requests',
          body: 'The requester describes the problem and attaches a photo. A request opened from an asset QR code already names the asset.',
        },
        {
          title: 'Triage',
          body: 'A manager reviews the queue, merges duplicates and approves what should be done. Approval creates the work order with a priority.',
        },
        {
          title: 'Keep the requester informed',
          body: 'The requester receives an email when the request is approved, when work starts and when it is completed.',
        },
      ],
      faqs: [
        {
          q: 'What is a maintenance request?',
          a: 'It is a report that something needs attention, sent by someone outside the maintenance team. It becomes a work order only after the team reviews and approves it.',
        },
        {
          q: 'Do requesters pay for a seat?',
          a: 'No. Sending a request through the portal needs no account, and requester accounts are free and unlimited on every plan.',
        },
        {
          q: 'How do you avoid duplicate requests?',
          a: 'The triage queue shows open requests for the same asset or location, and duplicates can be merged into one. All the requesters of a merged request are notified.',
        },
        {
          q: 'How many portals can we have?',
          a: 'One on the Free plan and five on Pro. The Business plan has no limit, which suits organizations with several sites.',
        },
      ],
      articles: ['work-order-template', 'work-order-management-software', 'what-is-a-cmms'],
    },
    {
      slug: 'mobile-cmms-app',
      name: 'Mobile app',
      short: 'Technicians receive work orders, scan QR codes, fill checklists and log time on the phone, online or offline.',
      keyword: 'cmms app',
      metaTitle: 'Mobile CMMS and Work Order App for Technicians',
      metaDescription:
        'A mobile CMMS and work order app for technicians: work orders on the phone, QR scanning, checklists, photos, time and parts, with offline use.',
      headline: 'A mobile CMMS app',
      emphasis: 'for the technician on the floor.',
      lead: 'Technicians see their work for the day, open an asset by scanning its code and complete the work order where the job is, with or without a connection.',
      problem:
        'Technicians write on paper and someone types it later, or nothing is typed at all. Work done in basements, on roofs and in remote sites never reaches the system.',
      includes: [
        'My work: the list of work orders assigned to the technician',
        'QR code scanning with the phone camera',
        'Checklists, readings, photos and signature',
        'Timer for labor hours',
        'Parts issued from the phone',
        'New work order or request created on the spot',
        'Push notifications for new assignments',
        'Offline use, with sync when the connection returns',
      ],
      how: [
        {
          title: 'Add it to the home screen',
          body: 'The app is a progressive web app. Open it in the browser, sign in and add it to the home screen. Nothing is installed from an app store.',
        },
        {
          title: 'Receive the work',
          body: 'A notification arrives when a work order is assigned. The list is ordered by priority and due date.',
        },
        {
          title: 'Do the job',
          body: 'Scan the asset, start the timer, go through the checklist and take photos. Each step is saved on the phone.',
        },
        {
          title: 'Sync',
          body: 'Without a signal the app keeps working with the data it holds. When the phone is online again it sends the updates and shows any conflict to resolve.',
        },
      ],
      faqs: [
        {
          q: 'What is a work order app?',
          a: 'It is a mobile app where technicians receive, update and close work orders. It replaces the paper work order and sends what was done to the maintenance system from the job itself.',
        },
        {
          q: 'Does the app work on iPhone and Android?',
          a: 'Yes. It runs in the browser of both systems and can be added to the home screen of either.',
        },
        {
          q: 'What works offline?',
          a: 'The work orders assigned to the technician, their checklists, the assets involved and the time and photo entries. Changes made offline are queued and sent when the connection returns.',
        },
        {
          q: 'Do technicians pay for a seat?',
          a: 'Yes. Technicians are paid seats, since they edit work orders. Requesters and viewers are free.',
        },
        {
          q: 'Can a technician create a work order from the phone?',
          a: 'Yes, if their role allows it. A technician who finds a problem during a round can open a work order or a request at once, with a photo.',
        },
      ],
      articles: ['what-is-a-cmms', 'preventive-maintenance-checklist', 'computerized-maintenance-management-software'],
    },
    {
      slug: 'facility-maintenance-software',
      name: 'For facilities',
      short: 'Requests from occupants, inspections on schedule and work orders across buildings.',
      keyword: 'facility maintenance software',
      metaTitle: 'Facility Maintenance Software for Buildings',
      metaDescription:
        'Facility maintenance software for buildings and campuses: occupant requests, scheduled inspections, work orders by location and vendor work tracked.',
      headline: 'Facility maintenance software',
      emphasis: 'for buildings and campuses.',
      lead: 'Offices, schools, clinics, hotels and residential properties use Kadmoon CMMS to take requests, plan inspections and track the work done in every building.',
      problem:
        'A facilities team covers many rooms and systems with few people. Requests pile up in an inbox, inspections required by code are tracked on a calendar nobody checks, and vendor visits are not recorded anywhere.',
      includes: [
        'Locations by site, building, floor and room',
        'Request portal with a QR code per room or area',
        'Recurring inspections: HVAC filters, fire extinguishers, emergency lighting, elevators',
        'Checklists with pass or fail and photo evidence',
        'Work orders assigned to in-house staff or to a vendor',
        'Response and resolution targets by priority on the Business plan',
        'Building systems registered as assets',
        'Cost by building and by category',
      ],
      how: [
        {
          title: 'Map the buildings',
          body: 'Create the location tree and register the systems of each building, such as air handlers, boilers, pumps and generators.',
        },
        {
          title: 'Open the request channel',
          body: 'Post QR codes in rooms and common areas. Occupants report problems from their phones and receive status updates.',
        },
        {
          title: 'Schedule inspections',
          body: 'Recurring plans create the inspection work orders with their checklists. Completed checklists stay on file with date, technician and photos.',
        },
        {
          title: 'Report by building',
          body: 'See open work, response time and cost for each building, and export the records when an audit asks for them.',
        },
      ],
      faqs: [
        {
          q: 'What is facility maintenance software?',
          a: 'It is software for the upkeep of buildings and their systems. It handles requests from occupants, scheduled inspections, repairs and the records of each one.',
        },
        {
          q: 'How is it different from a CMMS?',
          a: 'A CMMS is the system. Facility maintenance is one way of using it, with locations and building systems at the center where a plant would have production machines.',
        },
        {
          q: 'Can outside contractors receive work orders?',
          a: 'Yes. A work order can be assigned to a vendor, with the vendor cost recorded on it. The vendor contact receives the work order by email.',
        },
        {
          q: 'Can inspection records be exported?',
          a: 'Yes. Completed work orders and their checklists can be exported to PDF or CSV, filtered by building, asset and period.',
        },
      ],
      articles: ['preventive-maintenance-checklist', 'work-order-template', 'computerized-maintenance-management-software'],
    },
    {
      slug: 'manufacturing-maintenance-software',
      name: 'For manufacturing',
      short: 'Downtime per machine, preventive work planned around production, failure codes and reliability metrics.',
      keyword: 'manufacturing maintenance software',
      metaTitle: 'Manufacturing Maintenance Software for Plants',
      metaDescription:
        'Manufacturing maintenance software: downtime per machine, preventive plans by runtime, failure codes, spare parts and MTTR and MTBF reports.',
      headline: 'Manufacturing maintenance software',
      emphasis: 'for plants that cannot stop.',
      lead: 'Plants use Kadmoon CMMS to record every stop, plan preventive work by runtime and find the failures that repeat on each line.',
      problem:
        'A line stops and the repair is done under pressure, with no record of the cause. The same failure returns a month later, and maintenance cannot show production what the downtime added up to.',
      includes: [
        'Assets by plant, line, machine and component',
        'Downtime recorded with start, end and cause',
        'Preventive plans by runtime hours or cycles',
        'Failure codes: problem, cause and remedy',
        'Procedures with lockout steps and safety checks',
        'Critical spare parts with minimum stock',
        'MTTR and MTBF per asset',
        'Reports of downtime and cost by line',
      ],
      how: [
        {
          title: 'Register the lines',
          body: 'Model each line with its machines and components, so a failure is recorded on the part that failed.',
        },
        {
          title: 'Record every stop',
          body: 'A breakdown work order marks the asset as down. Closing it records the duration and the failure code.',
        },
        {
          title: 'Plan around production',
          body: 'Meter-based plans follow the hours the machine has run. The calendar lets you move preventive work to a planned stop.',
        },
        {
          title: 'Act on the numbers',
          body: 'Reports rank assets by downtime and by number of failures, and the failure codes show the most frequent causes.',
        },
      ],
      faqs: [
        {
          q: 'What is manufacturing maintenance software?',
          a: 'It is a CMMS used in a plant. It manages the maintenance of production equipment, with emphasis on downtime, preventive work by runtime and failure analysis.',
        },
        {
          q: 'What are MTTR and MTBF?',
          a: 'MTTR is mean time to repair: total repair time divided by the number of repairs. MTBF is mean time between failures: operating time divided by the number of failures. The first measures how fast you repair, the second how reliable the asset is.',
        },
        {
          q: 'Does it connect to machine sensors or a PLC?',
          a: 'Meter readings are entered by technicians or sent through the public API available on the paid plans. A direct connection to plant equipment is an integration project, which Kadmoon scopes as a custom build.',
        },
        {
          q: 'Which plan has failure codes and reliability reports?',
          a: 'Failure codes are part of the Pro and Business plans. The advanced reports are part of the Business plan.',
        },
      ],
      articles: ['mttr', 'mtbf', 'predictive-vs-preventive-maintenance'],
    },
    {
      slug: 'cloud-based-cmms',
      name: 'Cloud-based CMMS',
      short: 'Runs in the browser and on the phone, with nothing to install or host and updates included.',
      keyword: 'cloud based cmms',
      metaTitle: 'Cloud-Based CMMS Software, Nothing to Install',
      metaDescription:
        'A cloud-based CMMS that runs in the browser and on the phone: no server to host, automatic updates, roles and permissions, data export and an API.',
      headline: 'A cloud-based CMMS',
      emphasis: 'with nothing to install.',
      lead: 'Kadmoon CMMS runs in the browser and on the technician\'s phone. There is no server to buy, no version to upgrade and no VPN to reach it from another site.',
      problem:
        'An on-premise maintenance system depends on a server in the building and on someone to patch it. It cannot be reached from the plant floor or from a second site, so the data is entered at a desk at the end of the shift, if at all.',
      includes: [
        'Access from any current browser, on a computer, tablet or phone',
        'Each customer account isolated from the others',
        'Roles and permissions per member',
        'Two-factor authentication, which Business accounts can require',
        'Audit log of who changed what',
        'Import from CSV or Excel and export of your data at any time',
        'Public API and webhooks on the paid plans',
        'New versions released without downtime for an upgrade',
      ],
      how: [
        {
          title: 'Open an account',
          body: 'On the call we create the account and the first users. Each one signs in with email and password, with a second factor if you turn it on.',
        },
        {
          title: 'Load your data',
          body: 'Import locations, assets, parts and preventive plans from spreadsheets. The import previews the rows and flags errors before saving.',
        },
        {
          title: 'Give each person a role',
          body: 'Managers plan and approve, technicians execute, requesters report problems and viewers read. The Business plan adds roles you define.',
        },
        {
          title: 'Work from anywhere',
          body: 'Every site uses the same account. A manager sees all locations, and the mobile app keeps a technician working where there is no signal.',
        },
      ],
      faqs: [
        {
          q: 'What is a cloud-based CMMS?',
          a: 'It is a CMMS hosted by the vendor and used through the internet. The customer does not install or maintain servers. Users reach it from a browser or a mobile app.',
        },
        {
          q: 'What is the difference between cloud and on-premise CMMS?',
          a: 'An on-premise CMMS is installed on servers the customer owns and maintains, usually under a license paid up front. A cloud CMMS is a subscription: the vendor runs the servers, applies updates and handles backups.',
        },
        {
          q: 'Can I get my data out?',
          a: 'Yes. Lists and reports export to CSV, and the paid plans include an API. Your data remains yours if you leave.',
        },
        {
          q: 'What happens when the internet is down?',
          a: 'The technician app keeps the assigned work orders on the phone and records checklists, time and photos offline. It syncs when the connection returns. The web application needs a connection.',
        },
      ],
      articles: ['what-is-a-cmms', 'best-cmms-software', 'cmms-vs-eam'],
    },
    {
      slug: 'asset-tracking-software',
      name: 'Asset tracking',
      short: 'Know what you own, where it is and what condition it is in, with a QR code on every asset.',
      keyword: 'asset tracking software',
      metaTitle: 'Asset Tracking Software with QR Codes',
      metaDescription:
        'Asset tracking software with QR code labels: a register of equipment by location, with status, documents, warranty dates and maintenance history.',
      headline: 'Asset tracking software',
      emphasis: 'with a QR code on every asset.',
      lead: 'Register each asset once, label it and scan the label to see where it belongs, what state it is in and everything done to it.',
      problem:
        'The asset list is a spreadsheet that was accurate the day it was made. Equipment is moved or retired without the list changing, and an audit turns into weeks of walking around with a clipboard.',
      includes: [
        'Asset register with category, manufacturer, model and serial number',
        'Location tree by site, building, floor and area',
        'QR code labels, generated and printed in batches',
        'Scan with the phone camera to open the asset record',
        'Status: operating, down, in storage, retired',
        'Move of an asset between locations, with the history kept',
        'Purchase date, cost and warranty end date',
        'Import of an existing asset list from CSV or Excel',
      ],
      how: [
        {
          title: 'Import the list',
          body: 'Bring in the spreadsheet you have. Each asset receives a number in sequence and its place in the location tree.',
        },
        {
          title: 'Print and apply labels',
          body: 'Generate the QR labels for a location or a category, print them and fix them to the equipment.',
        },
        {
          title: 'Scan to find and update',
          body: 'A scan opens the asset on the phone. From there a technician changes its status, moves it, adds a photo or opens a work order.',
        },
        {
          title: 'Audit by location',
          body: 'Filter the register by location and walk the area scanning what is there. Differences are corrected on the spot.',
        },
      ],
      faqs: [
        {
          q: 'What is asset tracking software?',
          a: 'It is software that records the physical assets of an organization, such as equipment, tools and vehicles, with their location, status and history. Labels with QR codes or barcodes link each physical item to its record.',
        },
        {
          q: 'Does it track location by GPS?',
          a: 'No. Location is the place assigned to the asset in the location tree, updated when the asset is moved. It is not a real-time GPS or RFID tracking system.',
        },
        {
          q: 'How is it different from a CMMS?',
          a: 'Asset tracking answers what you have and where it is. A CMMS adds the maintenance done on those assets. In Kadmoon CMMS the asset register is the base that work orders and preventive plans use.',
        },
        {
          q: 'Do I need special scanners or printers?',
          a: 'No. Labels print on a regular label printer or on label sheets, and the phone camera reads them.',
        },
      ],
      articles: ['asset-lifecycle-management', 'asset-management-inventory-system', 'cmms-vs-eam'],
    },
    {
      slug: 'property-maintenance-software',
      name: 'For property management',
      short: 'Tenant requests, unit turns, recurring inspections and vendor work across a portfolio of properties.',
      keyword: 'property maintenance software',
      metaTitle: 'Property Maintenance Software for Managers',
      metaDescription:
        'Property maintenance software for property managers: tenant requests by link or QR code, work orders by unit, recurring inspections and vendor costs.',
      headline: 'Property maintenance software',
      emphasis: 'for a portfolio of buildings.',
      lead: 'Property managers use Kadmoon CMMS to receive tenant requests, dispatch them to staff or vendors and keep each property on its inspection schedule.',
      problem:
        'Tenants call, text and email about the same leak. The manager forwards it to a vendor and loses track of it. At the end of the month nobody can show an owner what was spent on each property and why.',
      includes: [
        'Properties, buildings and units as locations',
        'Request portal per property, opened by link or QR code',
        'Photos and description from the tenant, with status updates by email',
        'Work orders by unit, assigned to staff or to a vendor',
        'Checklists for move-out and unit turn',
        'Recurring inspections and seasonal tasks',
        'Appliances and building systems registered as assets',
        'Maintenance cost by property and by unit',
      ],
      how: [
        {
          title: 'Set up the portfolio',
          body: 'Create each property with its buildings and units, and register the equipment that needs service, such as HVAC units and water heaters.',
        },
        {
          title: 'Give tenants one channel',
          body: 'Share the portal link in the lease packet or post a QR code in the lobby. Tenants send requests without creating an account.',
        },
        {
          title: 'Dispatch and follow up',
          body: 'Approve the request, assign it and set a due date. The tenant is told when work starts and when it is done.',
        },
        {
          title: 'Report to owners',
          body: 'Export completed work and cost for a property and a period, with the detail of each work order behind the totals.',
        },
      ],
      faqs: [
        {
          q: 'What is property maintenance software?',
          a: 'It is software that manages maintenance for rental or managed properties: requests from tenants, the work orders that result, recurring inspections and the cost of the work.',
        },
        {
          q: 'Is it a full property management system?',
          a: 'No. Kadmoon CMMS covers maintenance. It does not handle leases, rent collection or accounting. Maintenance data can be sent to other systems through the API on the paid plans.',
        },
        {
          q: 'Do tenants need an app or an account?',
          a: 'No. They open the portal link or scan the QR code, describe the problem and attach a photo.',
        },
        {
          q: 'Can vendors be assigned work?',
          a: 'Yes. A work order can be assigned to a vendor from your vendor list. The vendor contact receives it by email, and the cost is recorded on the work order.',
        },
      ],
      articles: ['building-maintenance-checklist', 'maintenance-request-form', 'what-is-a-work-order'],
    },
    {
      slug: 'heavy-equipment-maintenance-software',
      name: 'For fleets and heavy equipment',
      short: 'Service by engine hours or mileage, inspections on the phone and cost per unit for vehicles and machines.',
      keyword: 'heavy equipment maintenance software',
      metaTitle: 'Heavy Equipment Maintenance Software by Meter',
      metaDescription:
        'Heavy equipment maintenance software: service intervals by engine hours or mileage, inspections on the phone, parts used and cost per machine or vehicle.',
      headline: 'Heavy equipment maintenance software',
      emphasis: 'driven by hours and miles.',
      lead: 'Contractors, rental yards and fleet owners use Kadmoon CMMS to service each machine at the right interval and to know what every unit costs to keep running.',
      problem:
        'Service intervals are written on a sticker in the cab. Hours are read when someone remembers, an oil change is missed, and a machine fails on a job site with a crew waiting around it.',
      includes: [
        'Units registered with make, model, year and serial or VIN',
        'Meters for engine hours and mileage',
        'Service plans by hours, miles or calendar, whichever comes first',
        'Inspection checklists completed on the phone, with photos',
        'Defects found in an inspection turned into work orders',
        'Parts and fluids issued from the storeroom to the unit',
        'Units grouped by yard, job site or department',
        'Cost per unit and per hour of use',
      ],
      how: [
        {
          title: 'Register the units',
          body: 'Import the equipment list and give each unit its meters. Print QR labels so operators and mechanics open the right record.',
        },
        {
          title: 'Enter readings',
          body: 'Operators or mechanics record hours and miles from the phone. Readings can also arrive through the API from a telematics system on the paid plans.',
        },
        {
          title: 'Service at the interval',
          body: 'When a reading reaches the interval, the work order is created with the service procedure and the usual parts.',
        },
        {
          title: 'Review cost per unit',
          body: 'Each unit shows labor, parts and downtime over time, which supports the decision to repair, rebuild or replace it.',
        },
      ],
      faqs: [
        {
          q: 'What is heavy equipment maintenance software?',
          a: 'It is software that schedules and records maintenance on machines such as excavators, loaders, cranes and trucks. Service is usually triggered by engine hours or mileage, and each unit keeps its own history and cost.',
        },
        {
          q: 'Does it read hours from telematics automatically?',
          a: 'Not out of the box. Readings are entered by people or sent through the public API available on the paid plans. A direct telematics integration is scoped as a custom build.',
        },
        {
          q: 'Can it be used for a vehicle fleet?',
          a: 'Yes. Vehicles are assets with a mileage meter, service plans by miles or months and inspection checklists.',
        },
        {
          q: 'Which plan includes maintenance by meter?',
          a: 'Meters and usage-based plans are part of the Pro and Business plans.',
        },
      ],
      articles: ['fleet-maintenance-software', 'vehicle-maintenance-checklist', 'preventive-maintenance-program'],
    },
  ],
  pricing: {
    keyword: 'cmms pricing',
    metaTitle: 'Kadmoon CMMS Pricing: Free, Pro and Business',
    metaDescription:
      'CMMS pricing for Kadmoon CMMS. A free CMMS plan for two users, Pro at $39 and Business at $69 per seat per month. Requesters and viewers are free.',
    headline: 'Kadmoon CMMS pricing:',
    emphasis: 'a free plan and two paid plans.',
    lead: 'You pay per seat for managers and technicians. Requesters and viewers are free on every plan. Annual billing lowers the monthly price.',
    plans: [
      {
        name: 'Free',
        monthly: 0,
        annual: 0,
        summary: 'For a small team leaving the spreadsheet.',
        features: [
          '2 seats, unlimited requesters',
          '25 assets',
          '50 work orders per month',
          '5 preventive maintenance plans by calendar',
          '1 storeroom and 1 request portal',
          'Mobile app for technicians',
          '1 GB of file storage',
        ],
      },
      {
        name: 'Pro',
        monthly: 39,
        annual: 32,
        summary: 'For teams that need preventive work, inventory and purchasing without asset limits.',
        features: [
          'Unlimited seats, assets, work orders and preventive plans',
          'Meters and maintenance by usage',
          'Purchase orders and receiving',
          'Failure codes',
          'Signature on work order completion',
          'Custom fields',
          'Public API and webhooks',
          '3 storerooms, 5 request portals and 50 GB of storage',
        ],
      },
      {
        name: 'Business',
        monthly: 69,
        annual: 59,
        summary: 'For operations with several sites that need targets, reporting and security controls.',
        features: [
          'Everything in Pro',
          'Response and resolution targets by priority',
          'Advanced reports, also scheduled by email',
          'Custom roles and permissions',
          'Required two-factor authentication for all members',
          'Audit log export',
          'Unlimited storerooms and request portals',
          '250 GB of file storage',
        ],
      },
    ],
    compare: [
      { label: 'Seats', values: ['2', 'Unlimited', 'Unlimited'] },
      { label: 'Requesters and viewers', values: ['Free', 'Free', 'Free'] },
      { label: 'Assets', values: ['25', 'Unlimited', 'Unlimited'] },
      { label: 'Work orders per month', values: ['50', 'Unlimited', 'Unlimited'] },
      { label: 'Preventive maintenance plans', values: ['5', 'Unlimited', 'Unlimited'] },
      { label: 'Maintenance by meter reading', values: ['No', 'Yes', 'Yes'] },
      { label: 'Storerooms', values: ['1', '3', 'Unlimited'] },
      { label: 'Request portals', values: ['1', '5', 'Unlimited'] },
      { label: 'Purchase orders', values: ['No', 'Yes', 'Yes'] },
      { label: 'Failure codes', values: ['No', 'Yes', 'Yes'] },
      { label: 'Signature on completion', values: ['No', 'Yes', 'Yes'] },
      { label: 'Custom fields', values: ['No', 'Yes', 'Yes'] },
      { label: 'Public API and webhooks', values: ['No', 'Yes', 'Yes'] },
      { label: 'Response and resolution targets', values: ['No', 'No', 'Yes'] },
      { label: 'Advanced and scheduled reports', values: ['No', 'No', 'Yes'] },
      { label: 'Custom roles', values: ['No', 'No', 'Yes'] },
      { label: 'Required two-factor authentication', values: ['No', 'No', 'Yes'] },
      { label: 'Audit log export', values: ['No', 'No', 'Yes'] },
      { label: 'File storage', values: ['1 GB', '50 GB', '250 GB'] },
      { label: 'Largest file', values: ['10 MB', '50 MB', '100 MB'] },
    ],
    notes: [
      'Prices are in US dollars, per seat, per month.',
      'The annual price is charged once a year.',
      'Requester and viewer accounts are free and do not count as seats.',
      'Pro can be tried for 14 days before the first charge.',
    ],
    faqs: [
      {
        q: 'Is there free CMMS software?',
        a: 'Yes. The Free plan of Kadmoon CMMS has no charge and no time limit. It covers two seats, 25 assets, 50 work orders a month and five preventive plans.',
      },
      {
        q: 'How is CMMS software usually priced?',
        a: 'Most CMMS products charge per user per month, with plans that add features as the price rises. Some charge by asset count or by site. Kadmoon CMMS charges per seat and does not charge for requesters or viewers.',
      },
      {
        q: 'What counts as a seat?',
        a: 'A seat is a member with the owner, admin, manager or technician role. People who only send requests or only read are free.',
      },
      {
        q: 'Can I change plans later?',
        a: 'Yes. An upgrade takes effect right away and is prorated. A downgrade takes effect at the end of the billing period, and nothing is deleted when a plan limit is exceeded. New records of that kind are blocked until you are back under the limit.',
      },
      {
        q: 'How do I start?',
        a: 'The product is in early access. Book a 30-minute call and we open your account on the plan you choose.',
      },
    ],
  },
};

export const products: Product[] = [estimating, cmms];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductPage(product: Product, slug: string): ProductPage | undefined {
  return product.pages.find((p) => p.slug === slug);
}

/** Every path under /products, used by the sitemap and llms.txt. */
export function productPaths(): string[] {
  return [
    '/products',
    ...products.flatMap((p) => [
      `/products/${p.slug}`,
      ...p.pages.map((pg) => `/products/${p.slug}/${pg.slug}`),
      `/products/${p.slug}/pricing`,
    ]),
  ];
}
