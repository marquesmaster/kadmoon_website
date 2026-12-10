// Maps each blog category to the pages its articles link to in the
// "Related pages" block.
export type HubLink = { label: string; href: string };

const SERVICES: HubLink = { label: 'All services', href: '/services' };
const PRICING: HubLink = { label: 'Pricing', href: '/pricing' };
const METHOD: HubLink = { label: 'Method', href: '/method' };

const byCategory: Record<string, HubLink[]> = {
  CRM: [{ label: 'Custom CRM', href: '/services/crm' }, PRICING, METHOD],
  ERP: [{ label: 'Custom ERP', href: '/services/erp' }, PRICING, METHOD],
  'Internal Tools': [
    { label: 'Internal tools', href: '/services/internal-tools' },
    { label: 'Workflow automation', href: '/services/workflow-automation' },
    PRICING,
    METHOD,
  ],
  Websites: [{ label: 'Websites and web apps', href: '/services/web-apps' }, PRICING, METHOD],
  'Project Platforms': [{ label: 'Project platforms', href: '/services/project-platforms' }, PRICING, METHOD],
  Microsoft: [{ label: 'Microsoft solutions', href: '/services/microsoft-solutions' }, PRICING, METHOD],
  'AI in Development': [{ label: 'AI development', href: '/services/ai-development' }, METHOD, PRICING],
  'Custom Software': [
    SERVICES,
    { label: 'Software modernization', href: '/services/software-modernization' },
    PRICING,
    METHOD,
  ],
};

/**
 * Articles shown first on /blog: the highest search volume topic of six
 * categories (DataForSEO, US). Slugs that no longer exist are skipped.
 */
export const featuredSlugs = [
  'cloud-based-erp-system',
  'field-service-management-software',
  'crm-software-for-small-business',
  'ai-automation',
  'what-is-sharepoint',
  'computerized-maintenance-management-software',
];

/** One-sentence description of each blog category, shown on its page. */
export const categoryIntro: Record<string, string> = {
  CRM: 'How to choose, structure and build a CRM: pipelines, integrations, industry cases and the decision between a product and a system of your own.',
  ERP: 'Finance, inventory, purchasing and operations in one system: how ERP products are organized, what an implementation involves and when to build.',
  'Internal Tools': 'Software a company builds for its own staff: approvals, documents, maintenance, estimating and the tools that replace spreadsheets.',
  Websites: 'Websites and web applications that a business depends on: design, performance, security and what to ask a development company.',
  'Project Platforms': 'Project, scheduling and field work software: what each type handles, how to evaluate it and where a platform of your own fits.',
  Microsoft: 'SharePoint, Power Apps, Power Automate and Microsoft 365 explained in practical terms, with the limits of each and when custom code is the better choice.',
  'AI in Development': 'What AI does in business software today: assistants, agents, automation and AI-assisted development, with the controls each one needs.',
  'Custom Software': 'How custom software projects work: scope, cost drivers, integrations, modernization and how to choose a development company.',
};

export function hubsForCategory(category: string): HubLink[] {
  return byCategory[category] ?? [SERVICES, PRICING, METHOD];
}
