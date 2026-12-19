/**
 * Cross-links shown at the bottom of each service page: blog articles on
 * the same subject (picked by search volume, DataForSEO US) and the service
 * pages a visitor is likely to need next. Slugs that no longer exist are
 * skipped by the page, so removing an article never breaks a build.
 */
export const serviceArticles: Record<string, string[]> = {
  crm: ['crm-software-for-small-business', 'crm-tools-for-customer-service', 'crm-development-company'],
  erp: ['cloud-based-erp-system', 'erp-system-for-small-business', 'erp-implementation'],
  'internal-tools': ['internal-tools', 'business-process-automation', 'document-management-system-software'],
  'project-platforms': [
    'project-management-software-for-construction',
    'scheduling-software-for-employees',
    'project-management-software-development-life-cycle',
  ],
  'web-apps': ['web-app-development-company', 'web-app-versus-website', 'single-page-web-app'],
  'microsoft-solutions': ['what-is-sharepoint', 'what-is-power-automate', 'sharepoint-lists'],
  'ai-development': ['ai-automation', 'ai-agents-for-business', 'generative-ai-application-development'],
  'software-modernization': ['legacy-system', 'application-modernization-software', 'data-migration'],
  'saas-mvp-development': ['what-does-mvp-mean-in-software-development', 'mvp-software-development', 'saas-development-services'],
  'workflow-automation': ['workflow-automation-software', 'ai-workflow-automation', 'low-code-workflow-automation-tools'],
  'system-integration': ['system-integration', 'api-integration', 'crm-integration'],
  'client-portals': ['customer-portal-software', 'vendor-portal-software', 'crm-tools-for-customer-service'],
  'field-service-management': ['field-service-management-software', 'hvac-field-service-software', 'hvac-dispatch-software'],
  'inventory-management': [
    'warehouse-management-system-software',
    'cloud-based-inventory-management-system',
    'software-for-inventory-control-for-small-business',
  ],
  'transportation-management': ['dispatch-software-for-trucking', 'software-for-logistics', 'fleet-maintenance-software'],
  'order-management': ['order-management-system', 'e-procurement-software', 'purchase-order-system'],
  'work-order-management': [
    'computerized-maintenance-management-software',
    'work-order-management-software',
    'preventive-maintenance-software',
  ],
  'estimating-and-quoting': ['ai-quoting-software', 'software-for-construction-estimating', 'quoting-software-for-manufacturing'],
  'procurement-software': ['e-procurement-software', 'procurement-to-pay-software', 'vendor-management-software'],
  'service-desk': ['help-desk-software-for-small-business', 'powerapps-help-desk', 'crm-tools-for-customer-service'],
  'asset-management': ['asset-management-inventory-system', 'preventive-maintenance-software', 'computerized-maintenance-management-software'],
  'hr-software': ['scheduling-software-for-employees', 'employee-scheduling-software-for-restaurants', 'business-process-automation'],
  'contract-and-document-management': ['contract-management-software-for-small-business', 'document-management-system-software', 'what-is-a-document-management-system'],
  'mobile-app-development': ['custom-mobile-app-development', 'mobile-app-development-cost', 'cross-platform-mobile-app-development'],
  'finance-software': ['vendor-invoice-management-software', 'expense-management-software-for-small-business', 'financial-reporting-software'],
};

export const relatedServices: Record<string, string[]> = {
  'solutions-hub': ['crm', 'erp', 'system-integration'],
  'mobile-app-development': ['web-apps', 'field-service-management', 'client-portals'],
  crm: ['estimating-and-quoting', 'client-portals', 'system-integration'],
  erp: ['inventory-management', 'order-management', 'system-integration'],
  'internal-tools': ['workflow-automation', 'project-platforms', 'microsoft-solutions'],
  'project-platforms': ['client-portals', 'internal-tools', 'field-service-management'],
  'web-apps': ['saas-mvp-development', 'client-portals', 'ai-development'],
  'microsoft-solutions': ['workflow-automation', 'internal-tools', 'system-integration'],
  'ai-development': ['workflow-automation', 'system-integration', 'internal-tools'],
  'software-modernization': ['system-integration', 'erp', 'web-apps'],
  'saas-mvp-development': ['web-apps', 'ai-development', 'system-integration'],
  'workflow-automation': ['internal-tools', 'microsoft-solutions', 'ai-development'],
  'system-integration': ['erp', 'crm', 'software-modernization'],
  'client-portals': ['crm', 'order-management', 'web-apps'],
  'field-service-management': ['work-order-management', 'estimating-and-quoting', 'crm'],
  'inventory-management': ['order-management', 'erp', 'transportation-management'],
  'transportation-management': ['order-management', 'inventory-management', 'field-service-management'],
  'order-management': ['inventory-management', 'transportation-management', 'client-portals'],
  'work-order-management': ['field-service-management', 'inventory-management', 'internal-tools'],
  'estimating-and-quoting': ['crm', 'field-service-management', 'order-management'],
  'procurement-software': ['finance-software', 'inventory-management', 'contract-and-document-management'],
  'service-desk': ['asset-management', 'client-portals', 'workflow-automation'],
  'asset-management': ['work-order-management', 'service-desk', 'procurement-software'],
  'hr-software': ['workflow-automation', 'internal-tools', 'service-desk'],
  'contract-and-document-management': ['workflow-automation', 'procurement-software', 'microsoft-solutions'],
  'finance-software': ['erp', 'procurement-software', 'system-integration'],
};
