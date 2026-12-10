// Internal-linking hubs. Maps each blog category to the most relevant pages so
// every article links out to them in a contextual "Related" block,
// concentrating internal link equity on the pages we want to rank. All routes
// here are live custom-software pages.

export type HubLink = { label: string; href: string };

const WHAT_WE_BUILD: HubLink = { label: 'What we build', href: '/services' };
const PRICING: HubLink = { label: 'Pricing', href: '/pricing' };
const PROCESS: HubLink = { label: 'How we work', href: '/process' };
const CRM: HubLink = { label: 'Custom CRM', href: '/services/crm' };
const ERP: HubLink = { label: 'Custom ERP', href: '/services/erp' };
const TOOLS: HubLink = { label: 'Management & internal tools', href: '/services/management-tools' };
const WEB: HubLink = { label: 'Websites & web apps', href: '/services/websites' };
const PROJECTS: HubLink = { label: 'Project & delivery platforms', href: '/services/project-platforms' };

// Categories not listed here fall back to the general what-we-build hub below.
const byCategory: Record<string, HubLink[]> = {
  'CRM': [CRM, WHAT_WE_BUILD, PRICING],
  'ERP': [ERP, WHAT_WE_BUILD, PRICING],
  'Internal Tools': [TOOLS, WHAT_WE_BUILD, PRICING],
  'Websites': [WEB, WHAT_WE_BUILD, PRICING],
  'Project Platforms': [PROJECTS, WHAT_WE_BUILD, PRICING],
  'AI in Development': [WHAT_WE_BUILD, PROCESS, PRICING],
  'Custom Software': [WHAT_WE_BUILD, PRICING, PROCESS],
};

export function hubsForCategory(category: string): HubLink[] {
  return byCategory[category] ?? [WHAT_WE_BUILD, PRICING, PROCESS];
}
