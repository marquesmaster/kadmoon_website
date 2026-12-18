// Maps each blog category to the pages its articles link to in the
// "Related pages" block.
export type HubLink = { label: string; href: string };

const SERVICES: HubLink = { label: 'All services', href: '/services' };
const PRICING: HubLink = { label: 'Pricing', href: '/pricing' };
const METHOD: HubLink = { label: 'Method', href: '/method' };
const TEAMS_PRICING: HubLink = { label: 'Teams pricing', href: '/teams/pricing' };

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
  'Security and Compliance': [
    { label: 'vCISO', href: '/teams/vciso' },
    { label: 'SOC 2 readiness', href: '/teams/soc-2-readiness' },
    TEAMS_PRICING,
  ],
  'Staff Augmentation': [
    { label: 'Dedicated developers', href: '/teams/dedicated-developers' },
    { label: 'IT staff augmentation', href: '/teams/staff-augmentation' },
    TEAMS_PRICING,
  ],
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
  'Security and Compliance': 'SOC 2, HIPAA, ISO 27001 and the security work behind them, explained for growing companies that sell to demanding customers.',
  'Staff Augmentation': 'Adding senior engineers and specialists to your team: how staff augmentation works, how to hire for AI and what to expect.',
  'Custom Software': 'How custom software projects work: scope, cost drivers, integrations, modernization and how to choose a development company.',
};

/**
 * Service pages matched to an article by words in its slug, so an article
 * about one kind of system links to that system's page and not only to the
 * page of its category.
 */
const bySlugWord: [RegExp, HubLink][] = [
  [/(^|-)soc-2(-|$)/, { label: 'SOC 2 readiness', href: '/teams/soc-2-readiness' }],
  [/iso-27001/, { label: 'ISO 27001', href: '/teams/iso-27001' }],
  [/hipaa/, { label: 'HIPAA compliance', href: '/teams/hipaa-compliance' }],
  [/staff-augmentation/, { label: 'IT staff augmentation', href: '/teams/staff-augmentation' }],
  [/ai-engineer/, { label: 'AI engineers', href: '/teams/ai-engineers' }],
  [/receptionist|(^|-)intake(-|$)/, { label: 'AI intake for law firms', href: '/teams/ai-for-law-firms' }],
  [
    /estimat|takeoff|(^|-)bid(-|$)|change-order/,
    { label: 'Kadmoon Estimating', href: '/products/construction-estimating-software' },
  ],
  [
    /cmms|maintenance|work-order|(^|-)(mttr|mtbf)(-|$)/,
    { label: 'Kadmoon CMMS', href: '/products/cmms-software' },
  ],
  [/field-service/, { label: 'Field service management', href: '/services/field-service-management' }],
  [/inventory|warehouse/, { label: 'Inventory management', href: '/services/inventory-management' }],
  [/dispatch|transportation|fleet|freight|trucking/, { label: 'Transportation and dispatch', href: '/services/transportation-management' }],
  [/work-order|maintenance-management/, { label: 'Work order management', href: '/services/work-order-management' }],
  [/(?<!work-)order-management/, { label: 'Order management', href: '/services/order-management' }],
  [/procure|purchase-order|vendor-(management|onboarding|invoice|risk)/, { label: 'Procurement and purchasing', href: '/services/procurement-software' }],
  [/help-desk|service-desk|ticketing/, { label: 'Service desk', href: '/services/service-desk' }],
  [/asset-management/, { label: 'Asset management', href: '/services/asset-management' }],
  [/(^|-)hr(-|$)|employee/, { label: 'HR and workforce', href: '/services/hr-software' }],
  [/contract-management|document-management/, { label: 'Contracts and documents', href: '/services/contract-and-document-management' }],
  [/invoic|expense-management|financial-reporting|billing|accounts-(payable|receivable)/, { label: 'Finance and billing', href: '/services/finance-software' }],
  [/estimating|quoting/, { label: 'Estimating and quoting', href: '/services/estimating-and-quoting' }],
  [/mobile-app/, { label: 'Mobile app development', href: '/services/mobile-app-development' }],
  [/portal/, { label: 'Client portals', href: '/services/client-portals' }],
  [/integration/, { label: 'System integration', href: '/services/system-integration' }],
  [/workflow|automation/, { label: 'Workflow automation', href: '/services/workflow-automation' }],
  [/moderniz|legacy|migration/, { label: 'Software modernization', href: '/services/software-modernization' }],
  [/(^|-)(saas|mvp)(-|$)/, { label: 'SaaS and MVP development', href: '/services/saas-mvp-development' }],
  [/(^|-)ai(-|$)|agent/, { label: 'AI development', href: '/services/ai-development' }],
];

/** Related pages for one article: up to two matched service pages, then the category pages. */
export function hubsForArticle(slug: string, category: string): HubLink[] {
  const matched = bySlugWord.filter(([re]) => re.test(slug)).map(([, link]) => link).slice(0, 2);
  const rest = hubsForCategory(category).filter((h) => !matched.some((m) => m.href === h.href));
  return [...matched, ...rest];
}

export function hubsForCategory(category: string): HubLink[] {
  return byCategory[category] ?? [SERVICES, PRICING, METHOD];
}
