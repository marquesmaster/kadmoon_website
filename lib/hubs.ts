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

export function hubsForCategory(category: string): HubLink[] {
  return byCategory[category] ?? [SERVICES, PRICING, METHOD];
}
