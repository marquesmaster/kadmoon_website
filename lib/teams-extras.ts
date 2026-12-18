/**
 * Extra content for the Kadmoon Teams service pages (/teams/<slug>): content
 * sections built around the secondary keywords of each page (DataForSEO, US),
 * an optional comparison table, related blog articles and more People Also Ask
 * questions. No prices: cost questions point to /teams/pricing.
 */

export type TeamSection = { title: string; emphasis?: string; body: string; bullets?: string[] };
export type TeamTable = { title: string; columns: string[]; rows: string[][] };
export type TeamExtra = {
  sections: TeamSection[];
  table?: TeamTable;
  articles: string[];
  faqs: { q: string; a: string }[];
};

export const teamExtras: Record<string, TeamExtra> = {
  'dedicated-developers': {
    sections: [
      {
        title: 'Hire dedicated developers',
        emphasis: 'in the stack you already run.',
        body: 'Each dedicated developer works in your repository, your branching model and your release process. We match on the stack and on the kind of product, so the engineer you interview has shipped work like yours.',
        bullets: [
          'Front end: React, Next.js, Angular, Vue and TypeScript',
          'Back end: Node.js, Python, Java, .NET and Go',
          'Mobile: iOS, Android and React Native',
          'Data stores: PostgreSQL, MySQL, SQL Server, MongoDB and Redis',
          'Cloud: AWS, Microsoft Azure and Google Cloud',
        ],
      },
      {
        title: 'A dedicated development team',
        emphasis: 'when one engineer is not enough.',
        body: 'A squad pairs two engineers with a part-time tech lead and a part-time QA engineer. It suits a product area that needs a small team at once, and it grows or shrinks by the month.',
      },
      {
        title: 'The first 30 days',
        body: 'In the first week the engineer gets access under your rules and a first task. By the second week they are in your sprint. At day 30 we review the fit and the output with you and adjust the plan or replace the engineer if needed.',
      },
    ],
    table: {
      title: 'Dedicated developer or freelancer',
      columns: ['', 'Dedicated developer', 'Freelancer'],
      rows: [
        ['Works only on your product', 'Yes, full time', 'Often splits time across clients'],
        ['Vetted before you interview', 'Yes, by a senior engineer', 'Depends on the platform'],
        ['Replacement if the fit is wrong', 'At no extra cost', 'A new search'],
        ['Contract, payroll and HR', 'Handled by Kadmoon', 'One contract per person'],
        ['Security controls', 'MFA, managed devices, least privilege', 'Varies by person'],
      ],
    },
    articles: ['staff-augmentation', 'hire-ai-engineers'],
    faqs: [
      {
        q: 'How much does it cost to hire a development team?',
        a: 'It depends on the number of people, their roles and seniority. Each engineer is billed monthly, and a squad has its own starting price. Both are on the Teams pricing page.',
      },
      {
        q: 'Can we hire dedicated React developers or mobile app developers?',
        a: 'Yes. We match on stack, so you can ask for a React, Node.js, Python, Java, .NET or mobile engineer and interview only profiles with that experience.',
      },
    ],
  },
  'staff-augmentation': {
    sections: [
      {
        title: 'IT staff augmentation services',
        emphasis: 'for projects, peaks and missing skills.',
        body: 'Staff augmentation adds specialists to your team for as long as you need them. They take direction from your managers and work in your tools, while Kadmoon holds the contract, payroll and replacement.',
        bullets: [
          'Cloud migrations and platform upgrades',
          'A launch or a compliance deadline with a fixed date',
          'Skills the team does not have yet, such as AI, test automation or security',
          'Backfill while you hire permanently',
        ],
      },
      {
        title: 'What to look for in IT staff augmentation companies',
        body: 'Ask how candidates are vetted, whether you interview every one, how fast a replacement arrives, how access and devices are secured, who owns the work and what the notice period is. Then start with one person and add more once the first one works.',
      },
    ],
    table: {
      title: 'Staff augmentation vs managed services',
      columns: ['', 'Staff augmentation', 'Managed services'],
      rows: [
        ['Who directs the work', 'You', 'The provider'],
        ['Who owns the outcome', 'You', 'The provider, for an agreed service level'],
        ['Knowledge stays', 'Inside your team', 'With the provider'],
        ['Billing', 'Monthly per specialist', 'Monthly per service'],
        ['Fits when', 'The work is core and you can lead it', 'A function can be run by someone else'],
      ],
    },
    articles: ['staff-augmentation', 'hire-ai-engineers'],
    faqs: [
      {
        q: 'What is staff augmentation in IT?',
        a: 'Adding outside IT specialists to your internal team for a set period. You keep control of the work, and the provider supplies vetted people and replaces them if needed.',
      },
      {
        q: 'What is the difference between staff augmentation and managed services?',
        a: 'With staff augmentation the specialists join your team and you own the outcome. With managed services the provider runs a function and is accountable for a service level.',
      },
    ],
  },
  'ai-engineers': {
    sections: [
      {
        title: 'AI developers',
        emphasis: 'who measure what the model does.',
        body: 'Every AI feature our engineers build ships with an evaluation set: test cases with expected answers that run before each release. Quality and cost are measured, not assumed, so a change of prompt or model is a decision backed by numbers.',
      },
      {
        title: 'What AI engineers build',
        body: 'Most companies need AI inside the product they already sell or the operations they already run.',
        bullets: [
          'Answers from your own documents and data, with citations',
          'Agents that look up records and take defined actions in your systems',
          'Classification and extraction from email, PDFs and forms',
          'Summaries and drafts inside your existing tools',
          'Copilots for your own staff on top of internal knowledge',
        ],
      },
    ],
    table: {
      title: 'AI engineer or machine learning engineer',
      columns: ['', 'AI engineer', 'Machine learning engineer'],
      rows: [
        ['Main work', 'Builds on existing models: prompts, retrieval, tools, agents', 'Trains and tunes models on your data'],
        ['Typical output', 'A product feature in production', 'A model and its deployment'],
        ['When you need it', 'Most AI features in a product', 'Predictions specific to your data'],
      ],
    },
    articles: ['hire-ai-engineers'],
    faqs: [
      {
        q: 'Are AI engineers still in demand?',
        a: 'Yes. Companies are moving AI features from prototypes to production, and that needs engineers who can integrate models, measure their output and run them at a known cost.',
      },
      {
        q: 'Which models do your AI engineers work with?',
        a: 'Models from OpenAI, Anthropic and Google, and open models where self-hosting makes sense. The choice is made per feature, by measured quality, speed and cost.',
      },
    ],
  },
  vciso: {
    sections: [
      {
        title: 'What a fractional CISO does',
        emphasis: 'in the first 90 days.',
        body: 'The first month maps your systems, vendors, data and customer commitments. The second month produces the policies, the risk register and a plan with dates. The third month runs the program: questionnaires answered, controls in place and a first report to leadership.',
      },
      {
        title: 'vCISO services',
        emphasis: 'for every framework you answer to.',
        body: 'One security lead keeps SOC 2, HIPAA and ISO 27001 in order at the same time, reusing the same controls and evidence where the frameworks overlap.',
        bullets: [
          'Security questionnaires and trust pages for sales',
          'Vendor reviews and the vendor inventory',
          'Access reviews, policy reviews and the yearly risk assessment',
          'Incident response plan and tabletop exercises',
          'Coordination of auditors and penetration tests',
        ],
      },
    ],
    table: {
      title: 'vCISO or full-time CISO',
      columns: ['', 'vCISO', 'Full-time CISO'],
      rows: [
        ['Time', 'A set number of hours each month', 'Full time'],
        ['Fits', 'Growing companies without a security team', 'Larger companies with a security team to lead'],
        ['Contract', 'Monthly service', 'Employment'],
        ['Frameworks', 'SOC 2, HIPAA and ISO 27001 from one lead', 'Same'],
      ],
    },
    articles: ['soc-2-type-1-vs-type-2', 'hipaa-risk-assessment', 'iso-27001-certification-cost'],
    faqs: [
      {
        q: 'How much does a fractional CISO cost?',
        a: 'It depends on the hours each month and the frameworks in scope. The starting price of each vCISO plan is on the Teams pricing page.',
      },
      {
        q: 'What is a fractional CISO?',
        a: 'A security leader who works for a company part time under a service contract. The role and the accountability are the same as a full-time CISO, for a set number of hours.',
      },
    ],
  },
  'soc-2-readiness': {
    sections: [
      {
        title: 'SOC 2 compliance checklist',
        emphasis: 'the controls auditors test.',
        body: 'The controls below appear in almost every SOC 2 audit. Readiness means each one exists, is written down and leaves evidence.',
        bullets: [
          'Single sign-on and multi-factor authentication on every system with customer data',
          'Access approved at onboarding, removed at offboarding and reviewed every quarter',
          'Code changes reviewed and approved before production',
          'Backups tested, monitoring and alerting in place',
          'An incident response plan and a yearly risk assessment',
          'A vendor inventory with a security review of each vendor',
          'Security training and signed policies for every employee',
        ],
      },
      {
        title: 'SOC 2 compliance requirements',
        emphasis: 'and how to scope them.',
        body: 'Security is required in every report. Availability, confidentiality, processing integrity and privacy are added only when customers ask for them. A narrow, correct scope is the main way to keep the audit short.',
      },
    ],
    table: {
      title: 'SOC 2 Type 1 vs Type 2',
      columns: ['', 'Type 1', 'Type 2'],
      rows: [
        ['What it proves', 'Controls are designed correctly on one date', 'Controls also worked over a period'],
        ['Period', 'A single date', 'Commonly 3 to 12 months'],
        ['Typical use', 'A first report to unblock a deal', 'The report enterprise buyers expect'],
      ],
    },
    articles: ['soc-2-type-1-vs-type-2'],
    faqs: [
      {
        q: 'Is SOC 2 Type 2 necessary?',
        a: 'It is not required by law. It becomes necessary when customers ask for it, which is common in enterprise, financial and healthcare sales.',
      },
      {
        q: 'What is the difference between a SOC 2 audit and SOC 2 readiness?',
        a: 'Readiness is the work of putting controls in place and collecting evidence. The audit is the independent test of those controls by a licensed CPA firm, which issues the report.',
      },
    ],
  },
  'hipaa-compliance': {
    sections: [
      {
        title: 'HIPAA compliance checklist',
        emphasis: 'for companies that handle health data.',
        body: 'The items below cover what customers and regulators usually ask a business associate to show.',
        bullets: [
          'A documented security risk analysis, updated when systems change',
          'A risk management plan with an owner and a date for each risk',
          'Policies for the Privacy, Security and Breach Notification Rules',
          'Access controls, encryption and audit logs on systems with ePHI',
          'Business associate agreements with customers and vendors',
          'Workforce training with records',
          'A breach response plan',
        ],
      },
      {
        title: 'HIPAA compliance services',
        emphasis: 'that stay current.',
        body: 'A risk assessment is the start. We keep the program current as part of a monthly vCISO plan, so the assessment, policies and agreements reflect the systems you run today.',
      },
    ],
    articles: ['hipaa-risk-assessment'],
    faqs: [
      {
        q: 'Does HIPAA require a risk assessment?',
        a: 'Yes. The Security Rule lists risk analysis as a required implementation specification for covered entities and business associates that handle electronic protected health information.',
      },
      {
        q: 'Is there a HIPAA certification?',
        a: 'No official one. Companies show compliance with a risk assessment, policies, safeguards and agreements, and some add an independent assessment or a SOC 2 report that maps to HIPAA.',
      },
    ],
  },
  'iso-27001': {
    sections: [
      {
        title: 'ISO 27001 certification',
        emphasis: 'step by step.',
        body: 'Certification follows a fixed path, and each step produces something the certification body will review.',
        bullets: [
          'Scope of the management system and its boundaries',
          'Risk assessment and risk treatment plan',
          'Statement of applicability against Annex A',
          'Policies, procedures and the controls themselves',
          'Internal audit and management review',
          'Stage 1 and stage 2 audits by an accredited certification body',
        ],
      },
      {
        title: 'ISO 27001 and SOC 2',
        emphasis: 'from the same controls.',
        body: 'Many controls overlap. When you need both, we build one set of controls and evidence and map it to each framework, so the second certification takes a fraction of the first.',
      },
    ],
    table: {
      title: 'ISO 27001 vs SOC 2',
      columns: ['', 'ISO 27001', 'SOC 2'],
      rows: [
        ['What it is', 'A certificate for a management system', 'An audit report on controls'],
        ['Issued by', 'An accredited certification body', 'A licensed CPA firm'],
        ['Valid for', 'Three years, with yearly surveillance audits', 'The period the report covers'],
        ['Common with', 'European and multinational customers', 'US enterprise customers'],
      ],
    },
    articles: ['iso-27001-certification-cost', 'soc-2-type-1-vs-type-2'],
    faqs: [
      {
        q: 'Is ISO 27001 certification free?',
        a: 'No. The standard is sold by ISO and national standards bodies, and certification requires audits by an accredited certification body, which charges for them.',
      },
      {
        q: 'How long does ISO 27001 certification take?',
        a: 'Most growing companies reach the stage 2 audit four to ten months after they start, depending on scope and how many controls already exist.',
      },
    ],
  },
  'penetration-testing': {
    sections: [
      {
        title: 'Penetration testing as a service',
        emphasis: 'on a schedule, not once.',
        body: 'Most companies need a test before a major release, before an audit and every year after. We plan the tests for the year, so each one has a scope, a date and a retest.',
      },
      {
        title: 'How a penetration test runs',
        body: 'Every test follows the same sequence, under a signed authorization.',
        bullets: [
          'Scope and rules of engagement, signed before any test',
          'Reconnaissance and automated scanning',
          'Manual testing of authentication, authorization and business logic',
          'Confirmation of each finding with steps to reproduce',
          'Report with risk ratings and a summary letter for customers',
          'Retest of the fixed findings',
        ],
      },
    ],
    table: {
      title: 'Penetration test or vulnerability scan',
      columns: ['', 'Penetration test', 'Vulnerability scan'],
      rows: [
        ['How', 'Manual and automated, by a tester', 'Automated tool'],
        ['Finds', 'Real attack paths, including business logic', 'Known weaknesses and missing patches'],
        ['Output', 'Confirmed findings with steps to reproduce', 'A list of possible issues'],
        ['Accepted by auditors and customers', 'Yes', 'Usually as a supplement'],
      ],
    },
    articles: ['soc-2-type-1-vs-type-2'],
    faqs: [
      {
        q: 'What are penetration testing companies looking for?',
        a: 'Ways an attacker could reach data or functions they should not: broken access control, injection, weak authentication, exposed secrets, misconfigured cloud services and flaws in business logic.',
      },
      {
        q: 'How often should we run a penetration test?',
        a: 'At least once a year and after significant changes to the application or infrastructure. Customers and auditors usually ask for a test from the last twelve months.',
      },
    ],
  },
  'ai-agents': {
    sections: [
      {
        title: 'AI for customer service',
        emphasis: 'that completes the task.',
        body: 'A chatbot that only answers questions still leaves the work to your team. An agent connected to your systems can look up the order, change the appointment or open the ticket, and hands off to a person when the case needs one.',
        bullets: [
          'Order status, returns and delivery questions',
          'Appointment booking, changes and reminders',
          'Account and billing questions within set rules',
          'Lead qualification and routing',
          'After-hours coverage and overflow',
        ],
      },
      {
        title: 'Managed, not just built',
        body: 'Every agent is monitored after launch. We review conversations each week, fix the answers that went wrong, add the flows your customers ask for and send a monthly report of what the agent handled.',
      },
    ],
    table: {
      title: 'AI customer service agent or chatbot',
      columns: ['', 'AI agent connected to your systems', 'FAQ chatbot'],
      rows: [
        ['Answers questions', 'Yes, from your own documents', 'Yes, from a fixed list'],
        ['Takes actions', 'Looks up, books, updates and opens tickets', 'No'],
        ['Handoff to a person', 'With a summary of the conversation', 'Often a link or a form'],
        ['Channels', 'Voice, chat and email', 'Usually chat only'],
      ],
    },
    articles: ['ai-receptionist-for-law-firms', 'hire-ai-engineers'],
    faqs: [
      {
        q: 'Can an AI agent make and answer phone calls?',
        a: 'Yes. Voice agents answer calls, understand the caller, take actions in your systems and transfer to a person. They can also place calls for reminders and follow-ups where the law allows.',
      },
      {
        q: 'What happens when the agent does not know the answer?',
        a: 'It says so and hands off to a person with a summary, or takes a message. The rules for handoff are set with you before launch.',
      },
    ],
  },
  'ai-for-law-firms': {
    sections: [
      {
        title: 'AI receptionist for law firms',
        emphasis: 'that runs your intake.',
        body: 'The agent greets the caller in the firm name, says it is an automated assistant, asks your intake questions for the practice area, collects the names for the conflict check, books the consultation and writes the lead to your practice management system.',
      },
      {
        title: 'Within the rules of professional conduct',
        body: 'The setup follows the duties that apply when lawyers use AI tools.',
        bullets: [
          'No legal advice and no acceptance of representation',
          'Confidential handling of every prospective client',
          'Recording disclosures where state law requires consent',
          'Regular review of calls and transcripts by the firm',
          'Clear disclosure that the caller is talking to an automated assistant',
        ],
      },
    ],
    table: {
      title: 'AI intake or answering service',
      columns: ['', 'AI intake agent', 'Traditional answering service'],
      rows: [
        ['Hours', 'Every call, at any hour', 'Depends on the plan'],
        ['Intake questions', 'Your full script, by practice area', 'Usually a short message'],
        ['Books the consultation', 'Yes, on the attorney calendar', 'Often not'],
        ['Writes to Clio, MyCase or Lawmatics', 'Yes', 'Rarely'],
        ['Languages', 'English and Spanish, more on request', 'Depends on staffing'],
      ],
    },
    articles: ['ai-receptionist-for-law-firms'],
    faqs: [
      {
        q: 'Is AI replacing receptionists at law firms?',
        a: 'In most firms it covers what staff cannot: nights, weekends, peaks and other languages. The intake team handles the qualified leads the agent passes on.',
      },
      {
        q: 'How much should an AI receptionist cost?',
        a: 'Simple answering products start low. A setup with your intake script, practice management integration and several languages costs more. Our pilot price is on the Teams pricing page.',
      },
    ],
  },
};
