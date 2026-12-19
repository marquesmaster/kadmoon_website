/**
 * Content of the Kadmoon Teams home (/teams). Primary keyword (DataForSEO, US):
 * "tech staffing agency" (1,900 / KD 11, commercial). Secondary: "tech
 * staffing" and "technical staffing" (590 / KD 0), "it staffing companies"
 * (720 / KD 25), "it staff augmentation companies" (320 / KD 0), "hire
 * software engineers" (320 / KD 10), "dedicated development team" (140 / KD 20).
 * FAQs come from the People Also Ask results of those keywords. No prices here:
 * cost questions point to /teams/pricing.
 */

export const hubKeyword = 'tech staffing agency (1,900 / KD 11)';

export const hubMeta = {
  title: 'Tech Staffing Agency for Senior Engineers, vCISO and AI | Kadmoon Teams',
  description:
    'Kadmoon Teams is a tech staffing agency for US and Canadian companies: senior software and AI engineers, staff augmentation, vCISO, SOC 2 and managed AI agents.',
};

/** Disciplines and the roles placed in each. Links go to the matching page. */
export const disciplines = [
  {
    name: 'Software engineering',
    href: '/teams/dedicated-developers',
    roles: ['Full-stack engineers', 'Front-end engineers (React, Angular, Vue)', 'Back-end engineers (Node.js, Python, Java, .NET)', 'Mobile engineers (iOS, Android, React Native)', 'Tech leads and architects'],
  },
  {
    name: 'AI and data',
    href: '/teams/ai-engineers',
    roles: ['AI and LLM engineers', 'Machine learning engineers', 'Data engineers', 'Analytics engineers'],
  },
  {
    name: 'Cloud, DevOps and QA',
    href: '/teams/staff-augmentation',
    roles: ['DevOps and cloud engineers (AWS, Azure, Google Cloud)', 'Site reliability engineers', 'QA and test automation engineers'],
  },
  {
    name: 'Security and compliance',
    href: '/teams/vciso',
    roles: ['vCISO and security leads', 'SOC 2, HIPAA and ISO 27001 specialists', 'Penetration testers', 'Cloud security engineers'],
  },
  {
    name: 'Managed AI agents',
    href: '/teams/ai-agents',
    roles: ['Customer service agents on voice, chat and email', 'Intake agents for law firms', 'Agents that write to your CRM and help desk'],
  },
];

/** Engagement models, compared. */
export const engagementModels = {
  columns: ['Model', 'What you get', 'Best for', 'Term'],
  rows: [
    ['Dedicated developer', 'One senior engineer, full time, inside your team', 'A role that has been open too long', 'Monthly, 3-month initial term'],
    ['Staff augmentation', 'Several specialists across roles, under one contract', 'A project, a peak of work or a missing skill', 'Monthly, for the length of the need'],
    ['Squad', 'Two engineers with a part-time tech lead and QA', 'A product area that needs a small team at once', 'Monthly, 3-month initial term'],
    ['vCISO', 'A named security lead for a set number of hours', 'SOC 2, HIPAA or ISO 27001 and customer questionnaires', 'Monthly'],
    ['Managed AI agent', 'An agent built for your flows, monitored and tuned', 'Calls and chats your team cannot cover', '30-day pilot, then monthly'],
  ],
};

/** How Kadmoon Teams compares with the usual alternatives. */
export const comparison = {
  columns: ['', 'Hiring in-house', 'Freelance marketplace', 'Kadmoon Teams'],
  rows: [
    ['Time to first day', 'Often 2 to 4 months for a senior role', 'Days, if a good profile is available', 'Profiles in 5 business days, start within 2 weeks'],
    ['Vetting', 'Your own interview loop', 'Ratings and your own interview', 'Senior technical interview before you see a profile, then yours'],
    ['Payroll, HR and contracts', 'Yours', 'Per freelancer, each with its own terms', 'One contract and one monthly invoice'],
    ['If the fit is wrong', 'A new hiring process', 'Start the search again', 'Replacement at no extra cost'],
    ['Security controls', 'Your policies', 'Varies by person', 'MFA, managed devices, least privilege, SOC 2-aligned policies'],
    ['Scale up or down', 'Slow in both directions', 'Fast, with no continuity', 'By the month, with 30 days of notice'],
  ],
};

/** From the first call to the first review. */
export const timeline = [
  { day: 'Day 0', name: '30-minute call', body: 'Role, stack, seniority, hours and how your team works.' },
  { day: 'Day 1', name: 'Role brief', body: 'A written brief for your approval: responsibilities, skills and the interview plan.' },
  { day: 'Day 5', name: 'Profiles', body: 'Two or three matching specialists, each already through our technical interview.' },
  { day: 'Days 6 to 9', name: 'Your interviews', body: 'You interview and choose. Nobody joins without your approval.' },
  { day: 'Day 14', name: 'First day', body: 'Access set up under your rules, first task assigned, standups from day one.' },
  { day: 'Day 30', name: 'Review', body: 'A check on fit and output. Adjust the plan or ask for a replacement.' },
];

/** What every specialist goes through before you see the profile. */
export const vetting = [
  'A technical interview with a senior engineer in the same discipline',
  'A communication interview in English, including a technical explanation',
  'Review of past work and references',
  'Agreement to the security policies and confidentiality terms',
];

/** Who Kadmoon Teams works with. */
export const audiences = [
  { name: 'SaaS and software companies', body: 'Engineers and AI engineers for the roadmap, and SOC 2 work for enterprise sales.' },
  { name: 'IT departments', body: 'Specialists for migrations, integrations and projects the internal team cannot absorb.' },
  { name: 'Agencies and consultancies', body: 'Senior capacity under your brand when a client project needs more people.' },
  { name: 'Healthcare and regulated companies', body: 'HIPAA risk assessments, security leadership and engineers who work under your controls.' },
  { name: 'Law firms and service businesses', body: 'AI agents that answer every call and chat and book the next step.' },
];

/** Articles shown on the Teams home. */
export const hubArticles = [
  'staff-augmentation',
  'hire-ai-engineers',
  'soc-2-type-1-vs-type-2',
  'hipaa-risk-assessment',
  'iso-27001-certification-cost',
  'ai-receptionist-for-law-firms',
];

export const hubFaqs = [
  {
    q: 'What is a technical staffing agency?',
    a: 'A technical staffing agency finds, vets and provides technology specialists, such as software engineers, data engineers or security leads, to companies that need them. Kadmoon Teams places senior specialists on your team by the month and handles their contract, payroll and replacement.',
  },
  {
    q: 'What does an IT staffing company do?',
    a: 'It supplies IT professionals for a period of time or for a permanent role. In contract staffing and staff augmentation, the specialists work inside your team under your direction, while the staffing company employs them and manages the administration.',
  },
  {
    q: 'What is staff augmentation in IT?',
    a: 'It is the practice of adding outside specialists to an internal IT or engineering team for a set period. You keep control of the work and the roadmap, and the provider supplies vetted people and replaces them if needed.',
  },
  {
    q: 'What is a dedicated development team?',
    a: 'A group of engineers who work only on your product, full time, inside your process. Kadmoon Teams offers single dedicated developers and small squads with a part-time tech lead and QA.',
  },
  {
    q: 'How do I hire a dedicated development team?',
    a: 'Describe the roles, the stack and the hours. We send matching profiles within five business days, you interview and choose, and the team starts within two weeks under a monthly contract.',
  },
  {
    q: 'How much does it cost to hire a software engineer through Kadmoon Teams?',
    a: 'Each specialist is billed as a monthly fee set by role and seniority. The starting prices are on the Teams pricing page, and the final number is set after a 30-minute call.',
  },
  {
    q: 'How is Kadmoon Teams different from Kadmoon Software?',
    a: 'Kadmoon Software builds a complete system at a fixed scope and hands it over. Kadmoon Teams places specialists on your team, runs your security program or manages AI agents, by the month.',
  },
  {
    q: 'Who owns the work our specialists produce?',
    a: 'You do. Every contract includes an NDA and the assignment of intellectual property to you.',
  },
];
