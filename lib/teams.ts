/**
 * Kadmoon Teams: the second half of the site (owner's decision). Senior
 * specialists placed on the client's team by the month, security and
 * compliance, and managed AI agents. Routes: /teams, /teams/<slug>,
 * /teams/pricing. Prices appear only on /teams/pricing. Each page targets one
 * keyword from DataForSEO (`keyword`), and its FAQs come from the People Also
 * Ask results of that keyword. See CLAUDE.md for the content rules.
 */

export type TeamLine = 'talent' | 'security' | 'ai';

export type TeamPage = {
  slug: string;
  line: TeamLine;
  name: string;
  short: string;
  /** Primary keyword (DataForSEO, US): volume / CPC / difficulty at research time. */
  keyword: string;
  metaTitle: string;
  metaDescription: string;
  headline: string;
  emphasis: string;
  lead: string;
  problem: string;
  includes: string[];
  fit: string[];
  faqs: { q: string; a: string }[];
};

export const teamLines: { key: TeamLine; name: string; short: string }[] = [
  {
    key: 'talent',
    name: 'Dedicated teams',
    short: 'Senior engineers and AI engineers who join your team full time, by the month.',
  },
  {
    key: 'security',
    name: 'Security and compliance',
    short: 'A part-time CISO, SOC 2, HIPAA and ISO 27001 readiness, and penetration testing.',
  },
  {
    key: 'ai',
    name: 'AI agents',
    short: 'Agents that answer calls and chats, qualify requests and write to your systems.',
  },
];

/** How an engagement runs, per line. */
export const teamSteps: Record<TeamLine, { name: string; body: string }[]> = {
  talent: [
    { name: 'Role', body: 'You describe the role, the stack, the seniority and the hours your team works.' },
    { name: 'Profiles', body: 'We send two or three matching specialists within five business days.' },
    { name: 'Interview', body: 'You interview them and choose. Nobody joins your team without your approval.' },
    { name: 'Start', body: 'The specialist joins your tools and standups within two weeks, with a two-week trial period.' },
  ],
  security: [
    { name: 'Assessment', body: 'We review your controls, policies, vendors and what your customers ask for.' },
    { name: 'Plan', body: 'You get a written gap list, each item with an owner and a date.' },
    { name: 'Implementation', body: 'We write the policies, set up the controls and tooling, and collect the evidence.' },
    { name: 'Ongoing', body: 'Monthly security leadership: questionnaires, reviews, upkeep and a quarterly report.' },
  ],
  ai: [
    { name: 'Discovery', body: 'We map the calls, chats or requests the agent will handle and the systems it writes to.' },
    { name: 'Pilot', body: 'One flow goes live in ten business days and is measured for thirty days.' },
    { name: 'Rollout', body: 'More flows, languages and integrations, decided with the pilot numbers.' },
    { name: 'Management', body: 'Monitoring, tuning, new flows and a monthly report of what the agent handled.' },
  ],
};

/** Owner-attested figures for the Teams side. Do not change or round up. */
export const teamStats = [
  { value: '100+', label: 'senior specialists and experts', note: 'Across engineering, data, AI and security.' },
  { value: '70+', label: 'clients served', note: 'Companies the specialists have built for.' },
  { value: '20,000+', label: 'hours of software delivered', note: 'Delivered by the specialists on the team.' },
];

/** Owner-provided companies where Kadmoon specialists were placed. */
export const placements = ['Xertica', 'RHC Solutions', 'Fivedev', 'Brasoftware', 'LHH'];

/** Terms shared by every monthly engagement. */
export const engagementTerms = [
  'Billed monthly, with a three-month initial term and 30 days of notice after that',
  'NDA and assignment of intellectual property to you in every contract',
  'Kadmoon handles the specialist contract, payroll and HR',
  'A replacement at no extra cost if a specialist is not the right fit',
  'Work in your business hours, in your tools, under your processes',
];

/** Security rules every specialist works under. */
export const specialistSecurity = [
  'Multi-factor authentication on every system',
  'Managed, encrypted devices',
  'Least-privilege access, removed the day an engagement ends',
  'Policies aligned with SOC 2, with a DPA and a BAA available',
];

const pricingAnswer = (what: string) =>
  `${what} The starting prices are on our Teams pricing page, and the final number is set after a 30-minute call about the role or the scope.`;

export const teamPages: TeamPage[] = [
  {
    slug: 'dedicated-developers',
    line: 'talent',
    name: 'Dedicated developers',
    short: 'Senior software engineers on your team, full time.',
    keyword: 'hire dedicated developers (880 / $141 / KD 8)',
    metaTitle: 'Hire Dedicated Developers: Senior Engineers by the Month',
    metaDescription:
      'Hire dedicated developers who join your team full time. Senior engineers in your stack and your hours, profiles in five business days, billed monthly.',
    headline: 'Hire dedicated developers',
    emphasis: 'who work as part of your team.',
    lead: 'Senior software engineers who join your Slack, your repository and your standups, full time and in your business hours. You choose each one after an interview.',
    problem:
      'A senior engineering role can stay open for months, and every month the roadmap slips. Agencies take the work away from your team. A dedicated developer is the middle path: a senior engineer who works only on your product, inside your process, with Kadmoon handling the contract, payroll and replacement.',
    includes: [
      'Senior engineers in React, Node.js, Python, Java, .NET and mobile',
      'Full time on your product, in your tools and ceremonies',
      'Your business hours and your time zone',
      'Interview and approval of every profile by your team',
      'A two-week trial period for each engineer',
      'A replacement at no extra cost if the fit is wrong',
    ],
    fit: [
      'You have engineering roles that have been open for more than a month',
      'You want the engineer to work inside your team, not in a separate project',
      'You need to scale up or down by the month, without hiring',
    ],
    faqs: [
      {
        q: 'What is a dedicated developer?',
        a: 'A developer who works full time on one client, inside that client\'s team, tools and process. Kadmoon holds the contract and handles payroll and HR, and you direct the day-to-day work.',
      },
      {
        q: 'How do I hire dedicated developers?',
        a: 'Describe the role, the stack and the hours. We send two or three matching profiles within five business days, you interview them, and the one you choose starts within two weeks.',
      },
      {
        q: 'How much does it cost to hire dedicated developers?',
        a: pricingAnswer('A dedicated developer is billed as a monthly fee per engineer, set by seniority and stack.'),
      },
      {
        q: 'What is the difference between staff augmentation and managed services?',
        a: 'With staff augmentation the specialists join your team and you direct the work. With managed services the provider owns an outcome and runs the work itself. Dedicated developers are staff augmentation. When you want a system delivered end to end, Kadmoon Software builds it at a fixed scope.',
      },
    ],
  },
  {
    slug: 'staff-augmentation',
    line: 'talent',
    name: 'IT staff augmentation',
    short: 'Specialists added to your team for as long as you need them.',
    keyword: 'staff augmentation services (720 / $80); staff augmentation (1,600)',
    metaTitle: 'IT Staff Augmentation Services and Companies Compared',
    metaDescription:
      'IT staff augmentation services: senior engineers, data, AI and security specialists added to your team by the month. Interview every profile first.',
    headline: 'IT staff augmentation',
    emphasis: 'with senior specialists.',
    lead: 'Add engineers, data specialists, AI engineers, QA and security specialists to your team for a project or for as long as you need them, billed by the month.',
    problem:
      'Hiring for a peak of work leaves you with a team that is too large when the peak ends, and contractors found one by one take time to vet. Staff augmentation gives you vetted senior specialists who join your team for a set period, with one contract and one monthly invoice.',
    includes: [
      'Software engineers, tech leads and architects',
      'AI and machine learning engineers',
      'Data engineers and analysts',
      'QA and test automation engineers',
      'DevOps and cloud engineers',
      'Security specialists',
    ],
    fit: [
      'You have a project with a start and an end date',
      'You need a skill your team does not have yet',
      'You want one contract for several specialists',
    ],
    faqs: [
      {
        q: 'What are staff augmentation services?',
        a: 'A provider adds vetted specialists to your team for a set period. They work under your direction, in your tools, and the provider handles their contracts, payroll and replacement.',
      },
      {
        q: 'Is staff augmentation considered outsourcing?',
        a: 'It is a form of outsourcing in which you keep control of the work. The specialists are part of your team day to day, while the employment relationship stays with the provider.',
      },
      {
        q: 'What is staff augmentation vs. consulting?',
        a: 'A consultant advises and often owns a deliverable. An augmented specialist does the work inside your team, under your direction, for as long as you need the role.',
      },
      {
        q: 'How much do staff augmentation services cost?',
        a: pricingAnswer('Each specialist is billed as a monthly fee, set by role and seniority.'),
      },
    ],
  },
  {
    slug: 'ai-engineers',
    line: 'talent',
    name: 'AI engineers',
    short: 'Engineers who put LLMs, RAG and agents into your product.',
    keyword: 'hire ai developers (590 / $74 / KD 17); hire ai engineers (210 / $106)',
    metaTitle: 'Hire AI Developers and AI Engineers for Your Team',
    metaDescription:
      'Hire AI developers who join your team full time: LLM integration, RAG, agents and evaluation, in production. Interview every profile before they start.',
    headline: 'Hire AI developers',
    emphasis: 'who ship AI into production.',
    lead: 'Senior AI engineers who join your team to put language models, retrieval and agents into your product, with the testing and monitoring that production needs.',
    problem:
      'Most AI features stall between a demo and production: answers that drift, costs nobody measured, and no way to test a change. An AI engineer on your team builds the feature with evaluation, guardrails and cost tracking from the first version.',
    includes: [
      'LLM integration with OpenAI, Anthropic, Google and open models',
      'Retrieval-augmented generation (RAG) over your own data',
      'Agents that call your APIs and tools',
      'Evaluation sets and automated tests for model output',
      'Guardrails, logging and cost monitoring',
      'Deployment on your cloud account',
    ],
    fit: [
      'Your roadmap has AI features and your team has not shipped one yet',
      'You have a prototype that needs to become a product feature',
      'You need someone to own model quality and cost',
    ],
    faqs: [
      {
        q: 'How much does it cost to hire an AI developer?',
        a: pricingAnswer('An AI engineer is billed as a monthly fee, set by seniority and the scope of the role.'),
      },
      {
        q: 'What does an AI engineer do on our team?',
        a: 'They design and build the AI parts of your product: prompts, retrieval, agents, evaluation and monitoring. They work with your other engineers in the same repository and release process.',
      },
      {
        q: 'Can we start with one engineer?',
        a: 'Yes. Most teams start with one AI engineer and add a second when the first feature is in production.',
      },
    ],
  },
  {
    slug: 'vciso',
    line: 'security',
    name: 'vCISO',
    short: 'A part-time CISO who owns your security program.',
    keyword: 'fractional ciso (480 / KD 0); vciso services (170 / $61)',
    metaTitle: 'vCISO Services: A Fractional CISO for Growing Companies',
    metaDescription:
      'vCISO services for growing companies: a fractional CISO who owns your security program, answers questionnaires and keeps SOC 2 and HIPAA in order.',
    headline: 'vCISO services',
    emphasis: 'for companies without a security lead.',
    lead: 'A fractional CISO who owns your security program by the month: policies, risk, vendor reviews, customer questionnaires and the upkeep of SOC 2, HIPAA or ISO 27001.',
    problem:
      'Enterprise customers send security questionnaires, auditors ask for evidence, and nobody on the team owns the answers. A full-time CISO is more than a growing company needs. A vCISO gives you that ownership for a set number of hours each month.',
    includes: [
      'A named security lead and a monthly plan',
      'Answers to customer security questionnaires',
      'Security policies and their yearly review',
      'Vendor and risk assessments',
      'Upkeep of SOC 2, HIPAA or ISO 27001 controls',
      'An incident response plan and a quarterly report to leadership',
    ],
    fit: [
      'Security questionnaires are slowing down your sales',
      'You have SOC 2 or HIPAA obligations and no one to own them',
      'Your board or investors ask for a security plan',
    ],
    faqs: [
      {
        q: 'What is a vCISO service?',
        a: 'A virtual or fractional CISO is a security leader who works for you part time. They own the security program, report to leadership and handle questionnaires, policies and audits.',
      },
      {
        q: 'What is the difference between a vCISO and a CISO?',
        a: 'The responsibilities are the same. A CISO is a full-time employee; a vCISO works a set number of hours each month under a service contract.',
      },
      {
        q: 'How much does a vCISO cost?',
        a: pricingAnswer('A vCISO is billed monthly, by the hours and the frameworks in scope.'),
      },
    ],
  },
  {
    slug: 'soc-2-readiness',
    line: 'security',
    name: 'SOC 2 readiness',
    short: 'Ready for the SOC 2 audit in eight weeks.',
    keyword: 'soc 2 compliance services (320 / $242 / KD 12)',
    metaTitle: 'SOC 2 Compliance Services: Readiness, Checklist and Audit Prep',
    metaDescription:
      'SOC 2 compliance services: gap assessment, policies, controls, Vanta or Drata setup and preparation for your CPA auditor. Ready for the audit in eight weeks.',
    headline: 'SOC 2 compliance services',
    emphasis: 'ready for the audit in eight weeks.',
    lead: 'We take you from no SOC 2 to ready for the audit: gap assessment, policies, controls, evidence and the setup of your compliance platform, then a hand-off to a licensed CPA firm.',
    problem:
      'A SOC 2 report is often what stands between a growing company and an enterprise contract. Getting there means policies, technical controls and months of evidence, while the team is busy shipping. We run the readiness work so your engineers stay on the product.',
    includes: [
      'Gap assessment against the Trust Services Criteria',
      'Security policies written for how your company works',
      'Technical controls: access, logging, backups, change management',
      'Setup of Vanta, Drata or Secureframe, or a plan without a platform',
      'Evidence collection and a mock audit',
      'Coordination with the CPA firm that performs the audit',
    ],
    fit: [
      'A customer asked for your SOC 2 report',
      'You sell to enterprise, financial or healthcare buyers',
      'You want SOC 2 Type 1 now and Type 2 after',
    ],
    faqs: [
      {
        q: 'What is SOC 2 compliance?',
        a: 'SOC 2 is an audit report, issued by a licensed CPA firm, on how a company protects customer data. It covers security and, optionally, availability, confidentiality, processing integrity and privacy.',
      },
      {
        q: 'How hard is it to get SOC 2 compliance?',
        a: 'The hard part is the evidence: controls must exist and be followed, and a Type 2 report checks them over three to twelve months. With a clear plan, most growing companies are ready for a Type 1 audit in about eight weeks.',
      },
      {
        q: 'Do you perform the SOC 2 audit?',
        a: 'No. Only a licensed CPA firm can issue a SOC 2 report. We prepare you for it and work with your auditor.',
      },
      {
        q: 'How much does it cost to get SOC 2 compliance?',
        a: pricingAnswer('The readiness work is a project priced by company size, and the auditor\'s fee is paid to the CPA firm.'),
      },
    ],
  },
  {
    slug: 'hipaa-compliance',
    line: 'security',
    name: 'HIPAA compliance',
    short: 'Risk assessment, policies and safeguards for health data.',
    keyword: 'hipaa compliance consultant (880 / $100 / KD 0); hipaa risk assessment (480)',
    metaTitle: 'HIPAA Compliance Consultant and Compliance Checklist',
    metaDescription:
      'A HIPAA compliance consultant for health tech and healthcare providers: risk assessment, policies, safeguards, BAAs and training, kept current each month.',
    headline: 'HIPAA compliance consultant',
    emphasis: 'for companies that handle health data.',
    lead: 'We run your HIPAA risk assessment, write the policies, put the administrative, physical and technical safeguards in place, and keep them current.',
    problem:
      'Any company that stores or processes protected health information for a covered entity has HIPAA obligations, starting with a documented risk assessment. Customers in healthcare ask for it before they sign a BAA.',
    includes: [
      'HIPAA security risk assessment',
      'Policies and procedures for the Privacy and Security Rules',
      'Technical safeguards: access, encryption, audit logs',
      'Business associate agreements and vendor review',
      'Workforce training and records',
      'Breach response plan',
    ],
    fit: [
      'You are a health tech company selling to providers or payers',
      'A customer asked for your HIPAA risk assessment',
      'You need to sign BAAs with your customers and vendors',
    ],
    faqs: [
      {
        q: 'How do I become HIPAA compliant?',
        a: 'Start with a documented risk assessment, then put policies and safeguards in place for what it finds, sign BAAs with vendors that touch health data, train your team and review it all every year. There is no official HIPAA certificate.',
      },
      {
        q: 'How much does it cost to get HIPAA compliance?',
        a: pricingAnswer('The risk assessment is a project, and keeping compliance current is part of our monthly vCISO plans.'),
      },
      {
        q: 'Do you sign a BAA?',
        a: 'Yes, when our work involves access to protected health information.',
      },
    ],
  },
  {
    slug: 'iso-27001',
    line: 'security',
    name: 'ISO 27001',
    short: 'An information security management system, ready for certification.',
    keyword: 'iso 27001 consultant (170 / $558 / KD 0)',
    metaTitle: 'ISO 27001 Consultant: Implementation and Certification Readiness',
    metaDescription:
      'An ISO 27001 consultant to implement your information security management system: scope, risk treatment, Annex A controls and readiness for the audit.',
    headline: 'ISO 27001 consultant',
    emphasis: 'from scope to certification audit.',
    lead: 'We implement your information security management system: scope, risk assessment and treatment, Annex A controls, internal audit and management review, ready for the certification body.',
    problem:
      'ISO 27001 is the security standard most international customers recognize. Certification needs a working management system, not only a set of policies, and the certification body checks that it runs.',
    includes: [
      'Scope and statement of applicability',
      'Risk assessment and risk treatment plan',
      'Annex A controls and their documentation',
      'Internal audit and management review',
      'Preparation for the stage 1 and stage 2 audits',
      'Upkeep between surveillance audits',
    ],
    fit: [
      'You sell to customers in Europe or to multinationals',
      'You already have SOC 2 and need ISO 27001 too',
      'A tender or contract requires ISO 27001 certification',
    ],
    faqs: [
      {
        q: 'Is ISO 27001 hard to get?',
        a: 'It takes steady work more than difficulty: the management system has to run for a period before the audit. Most growing companies get there in four to eight months.',
      },
      {
        q: 'Do you issue the ISO 27001 certificate?',
        a: 'No. An accredited certification body audits and certifies. We implement the system and prepare you for that audit.',
      },
      {
        q: 'How much does the ISO 27001 certification cost?',
        a: pricingAnswer('Implementation is a project, and the certification body charges its own audit fee.'),
      },
    ],
  },
  {
    slug: 'penetration-testing',
    line: 'security',
    name: 'Penetration testing',
    short: 'Web, API and cloud tests with a report and a retest.',
    keyword: 'penetration testing services (2,900 / $343 / KD 29)',
    metaTitle: 'Penetration Testing Services and Pentesting as a Service',
    metaDescription:
      'Penetration testing services for web applications, APIs and cloud environments, with a written report, fixes ranked by risk and a retest included.',
    headline: 'Penetration testing services',
    emphasis: 'with a report your team can act on.',
    lead: 'Manual and automated tests of your web application, APIs and cloud environment, with each finding ranked by risk, the steps to reproduce it and a retest after you fix it.',
    problem:
      'Customers, auditors and insurers ask for a recent penetration test. A scanner report full of low-risk items does not answer them. A useful test finds what an attacker could actually reach and tells your engineers how to close it.',
    includes: [
      'Web application testing against the OWASP Top 10 and business logic',
      'API testing, including authentication and authorization',
      'Cloud configuration review on AWS, Azure or Google Cloud',
      'A written report with risk ratings and steps to reproduce',
      'A summary letter for customers and auditors',
      'A retest of the fixed findings',
    ],
    fit: [
      'A customer or auditor asked for a recent penetration test',
      'You are preparing for SOC 2 or ISO 27001',
      'You are launching a new product or a major release',
    ],
    faqs: [
      {
        q: 'How much should a penetration test cost?',
        a: pricingAnswer('A test is priced by its scope: the number of applications, APIs and environments.'),
      },
      {
        q: 'Is pentesting illegal?',
        a: 'Testing a system without the owner\'s permission is illegal. A penetration test is done under a signed authorization that sets the targets, the dates and the rules.',
      },
      {
        q: 'Can ChatGPT do penetration testing?',
        a: 'AI tools help with parts of the work, such as reading code and writing test payloads. Finding and confirming real attack paths still needs an experienced tester, and so does the report.',
      },
    ],
  },
  {
    slug: 'ai-agents',
    line: 'ai',
    name: 'AI customer service agents',
    short: 'Agents that answer calls and chats and write to your systems.',
    keyword: 'ai customer service agent (2,900 / $99 / KD 29); ai agent development company (590 / KD 0)',
    metaTitle: 'AI Customer Service Agents, Built and Managed for You',
    metaDescription:
      'AI customer service agents that answer calls, chats and email, resolve common requests and hand off to your team, connected to your CRM and help desk.',
    headline: 'AI customer service agents',
    emphasis: 'connected to the systems you run.',
    lead: 'An agent that answers calls, chats and email at any hour, resolves the common requests, books appointments and hands the rest to your team with a summary, inside your CRM and help desk.',
    problem:
      'Customers call after hours, wait on hold and repeat themselves to each person. Off-the-shelf bots answer questions but cannot look up an order or book a visit. An agent connected to your systems can do the task, and hands off when it should.',
    includes: [
      'Voice, chat and email channels',
      'Answers from your own documents and policies',
      'Actions in your systems: look up orders, book appointments, open tickets',
      'Handoff to a person with a summary of the conversation',
      'English and Spanish, with more languages on request',
      'Monthly report: conversations handled, resolved and handed off',
    ],
    fit: [
      'A large share of your calls or chats are the same ten requests',
      'You lose leads or customers after business hours',
      'Your team spends hours on data entry after each call',
    ],
    faqs: [
      {
        q: 'Which AI agent is best for customer service?',
        a: 'The one connected to your systems and tested on your real conversations. We build on the leading language models and choose per use case, measuring answers before and after launch.',
      },
      {
        q: 'How much does an AI customer service agent cost?',
        a: pricingAnswer('An agent has a setup project and a monthly management plan, plus the usage of the models and phone lines.'),
      },
      {
        q: 'Will customers know they are talking to AI?',
        a: 'Yes. The agent says it is an AI assistant at the start of the conversation, and a person can take over at any time.',
      },
    ],
  },
  {
    slug: 'ai-for-law-firms',
    line: 'ai',
    name: 'AI intake for law firms',
    short: 'Every call and chat answered, qualified and booked.',
    keyword: 'ai for law firms (1,900 / $35); ai receptionist for law firms (390 / $88 / KD 3)',
    metaTitle: 'AI for Law Firms: AI Intake and Receptionist Agents',
    metaDescription:
      'AI for law firms: an intake agent answers every call and chat, asks your intake questions, books the consultation and creates the lead in Clio or MyCase.',
    headline: 'AI for law firms',
    emphasis: 'that answers every new client call.',
    lead: 'An AI intake agent answers calls and web chats at any hour in English and Spanish, asks your intake questions, books the consultation and creates the lead in Clio, MyCase or Lawmatics.',
    problem:
      'A large share of new client calls come in after hours or while staff are busy, and a caller who does not reach the firm usually calls another one. The intake agent answers every call the same way and puts each lead in your practice management system.',
    includes: [
      'Calls and web chat answered at any hour',
      'Your intake questions, by practice area',
      'Consultations booked on the attorney\'s calendar, with a text confirmation',
      'Leads created in Clio, MyCase or Lawmatics',
      'A summary and recording sent to the attorney',
      'English and Spanish',
    ],
    fit: [
      'Personal injury, immigration, family or criminal defense practices',
      'You advertise and pay for calls that go to voicemail',
      'Your intake staff cannot cover nights and weekends',
    ],
    faqs: [
      {
        q: 'Which AI are law firms using?',
        a: 'Firms use AI for research, drafting and intake. For intake, the agent runs on a leading language model and is set up with the firm\'s own questions, practice areas and calendar.',
      },
      {
        q: 'Does the agent give legal advice?',
        a: 'No. It collects facts, screens for practice area and location, and books the consultation. It does not give legal advice or accept representation.',
      },
      {
        q: 'How is client information protected?',
        a: 'We set the storage, retention and access rules with your firm before go-live, and recordings and transcripts are available only to the people you choose.',
      },
      {
        q: 'How much does AI intake cost?',
        a: pricingAnswer('It starts with a 30-day pilot on one intake flow, then a setup and a monthly management plan.'),
      },
    ],
  },
];

export const teamPagesByLine = (line: TeamLine) => teamPages.filter((p) => p.line === line);
export const getTeamPage = (slug: string) => teamPages.find((p) => p.slug === slug);

/** Shown only on /teams/pricing. Starting prices, final number after the call. */
export const teamPricing: {
  line: TeamLine;
  items: { name: string; price: string; unit: string; body: string }[];
}[] = [
  {
    line: 'talent',
    items: [
      { name: 'Senior software engineer', price: '$7,900', unit: 'per month', body: 'Full time, 160 hours a month, in your stack and hours.' },
      { name: 'Senior AI engineer', price: '$8,900', unit: 'per month', body: 'LLM integration, RAG, agents and evaluation.' },
      { name: 'Tech lead', price: '$9,900', unit: 'per month', body: 'Architecture, code review and team leadership.' },
      { name: 'Squad', price: '$21,000', unit: 'per month', body: 'Two engineers with a part-time tech lead and QA.' },
    ],
  },
  {
    line: 'security',
    items: [
      { name: 'Security questionnaire', price: '$1,500', unit: 'per questionnaire', body: 'Answers to one customer questionnaire, with core policies.' },
      { name: 'SOC 2 readiness', price: '$12,000', unit: 'per project', body: 'Up to 50 employees, ready for the audit in eight weeks.' },
      { name: 'Penetration test', price: '$9,000', unit: 'per test', body: 'One web application or API, report and retest included.' },
      { name: 'vCISO', price: '$3,500', unit: 'per month', body: 'Questionnaires, policies, vendor risk and SOC 2 upkeep.' },
      { name: 'vCISO with HIPAA or ISO 27001', price: '$6,500', unit: 'per month', body: 'Adds a second framework, incident response and the yearly test.' },
    ],
  },
  {
    line: 'ai',
    items: [
      { name: 'Pilot', price: '$2,500', unit: 'for 30 days', body: 'One flow live in ten business days, with a results report.' },
      { name: 'Setup', price: '$7,500', unit: 'per project', body: 'Voice and chat, integrations and your full flows.' },
      { name: 'Management', price: '$2,500', unit: 'per month', body: 'Monitoring, tuning and new flows. Model and phone usage billed at cost.' },
    ],
  },
];

export const teamPricingFaqs = [
  {
    q: 'Why do you show starting prices?',
    a: 'So you can budget before the call. The final number depends on seniority, stack, scope and frameworks, and you get it in writing within one business day of the call.',
  },
  {
    q: 'Is there a minimum term?',
    a: 'Monthly engagements start with a three-month term, then continue month to month with 30 days of notice. Projects are priced once, with half at signing.',
  },
  {
    q: 'What does the two-week trial mean?',
    a: 'If you end the engagement in the first two weeks of a new engineer, you are not billed for those two weeks.',
  },
  {
    q: 'What is not included?',
    a: 'Third-party costs: your compliance platform license, the auditor\'s or certification body\'s fee, and the usage of language models and phone lines for AI agents.',
  },
  {
    q: 'How do we pay?',
    a: 'Monthly in advance by ACH or wire transfer, in US dollars, on a contract with Kadmoon, Inc.',
  },
];
