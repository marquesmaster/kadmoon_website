/** @type {import('next').NextConfig} */

// Content Security Policy. Uses 'unsafe-inline' for scripts/styles because
// Next.js injects inline hydration scripts and the app uses inline styles and
// JSON-LD; a nonce-based policy would need middleware on every route. This
// still blocks script/frame injection from unapproved origins.
const csp = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "form-action 'self'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "style-src 'self' 'unsafe-inline'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://*.googletagmanager.com https://www.google-analytics.com",
  "connect-src 'self' https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com",
  "frame-src 'self' https://www.googletagmanager.com",
  'upgrade-insecure-requests',
].join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: csp },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()' },
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload',
  },
];

const retiredBlogSlugs = [
  'ace-integration-software-guide',
  'agile-software-development-explained',
  'api-first-development',
  'austin-custom-software-development-company',
  'b2b-saas-mvp-development',
  'benefits-of-custom-software',
  'best-tech-stack-for-enterprise-apps',
  'build-vs-buy-software-decision',
  'cbp-ace-abi-integration',
  'choosing-a-tech-stack-for-startups',
  'ci-cd-explained-for-business',
  'cloud-migration-strategy',
  'cobol-migration-strategy',
  'cost-to-build-a-custom-crm',
  'cost-to-build-a-custom-erp',
  'cost-to-build-a-mobile-app',
  'cost-to-build-a-saas-application',
  'cost-to-build-an-mvp',
  'cross-platform-vs-native-apps',
  'custom-3pl-software',
  'custom-customs-brokerage-software',
  'custom-software-contract-terms-to-negotiate',
  'custom-software-development-process',
  'custom-software-for-competitive-advantage',
  'custom-software-for-construction',
  'custom-software-for-distribution',
  'custom-software-for-financial-services',
  'custom-software-for-government',
  'custom-software-for-healthcare',
  'custom-software-for-insurance',
  'custom-software-for-logistics',
  'custom-software-for-manufacturing',
  'custom-software-for-retail',
  'custom-software-maintenance-cost',
  'custom-software-pricing-models-explained',
  'custom-software-rfp-template-and-guide',
  'custom-software-roi',
  'custom-software-vs-off-the-shelf',
  'custom-software-vs-platform-solutions',
  'custom-software-vs-saas',
  'custom-transportation-management-software',
  'custom-us-customs-software',
  'custom-warehouse-management-software',
  'customs-entry-automation',
  'dedicated-team-vs-fixed-project-cost',
  'definition-of-done-software',
  'delphi-application-modernization',
  'denied-party-screening-software',
  'disadvantages-of-off-the-shelf-software',
  'do-you-own-the-source-code',
  'drayage-management-software',
  'edi-integration-for-supply-chain',
  'enterprise-api-strategy',
  'enterprise-mobile-app-development',
  'erp-integration-guide',
  'field-service-mobile-apps',
  'fixed-price-vs-time-and-materials',
  'freight-forwarding-software',
  'gathering-software-requirements',
  'hidden-costs-of-custom-software',
  'how-a-software-house-works',
  'how-custom-software-scales-with-your-business',
  'how-much-does-custom-software-cost',
  'how-to-budget-for-a-software-project',
  'how-to-build-a-b2b-mobile-app',
  'how-to-build-a-saas-application',
  'how-to-choose-a-custom-software-development-company',
  'how-to-compare-software-development-vendors',
  'how-to-evaluate-a-software-development-proposal',
  'how-to-modernize-legacy-software',
  'how-to-scale-a-saas-platform',
  'how-to-scope-a-custom-software-project',
  'how-to-vet-a-software-development-vendor',
  'how-to-write-a-software-requirements-document',
  'hts-classification-software',
  'import-export-compliance-software',
  'in-house-vs-outsourced-software-development',
  'internal-tool-to-saas-product',
  'ios-vs-android-first',
  'landed-cost-calculation-software',
  'legacy-system-integration',
  'legacy-system-replacement-guide',
  'low-code-vs-custom-development',
  'managing-technical-debt',
  'microservices-vs-monolith-architecture',
  'middleware-and-integration-platforms',
  'mobile-app-development-process',
  'monolith-to-microservices-migration',
  'multi-tenant-saas-architecture',
  'netsuite-integration-guide',
  'nodejs-vs-python-for-backend',
  'offline-first-mobile-apps',
  'offshore-vs-onshore-vs-nearshore-development',
  'postgresql-for-enterprise-applications',
  'progressive-web-app-vs-native',
  'questions-to-ask-a-software-development-company',
  'react-native-vs-flutter',
  'react-native-vs-native-development',
  'real-time-shipment-tracking-software',
  'red-flags-when-hiring-a-software-development-firm',
  'saas-billing-and-subscription-systems',
  'saas-onboarding-and-user-management',
  'saas-security-and-compliance',
  'signs-your-business-needs-custom-software',
  'software-discovery-phase',
  'software-house-engagement-models',
  'software-house-vs-agency',
  'software-house-vs-freelancers',
  'software-house-vs-staff-augmentation',
  'software-qa-process',
  'software-vendor-due-diligence-checklist',
  'sprint-planning-for-clients',
  'sql-vs-nosql-databases',
  'staff-augmentation-vs-managed-team',
  'strangler-fig-pattern-modernization',
  'stripe-integration-for-saas',
  'supply-chain-erp-integration',
  'supply-chain-visibility-software',
  'texas-software-development-companies-guide',
  'trade-compliance-automation',
  'vb6-application-migration',
  'webhooks-vs-polling',
  'what-is-a-software-house',
  'what-is-bespoke-software',
  'what-is-custom-software-development',
  'what-is-system-integration',
  'what-to-expect-working-with-a-software-house',
  'what-to-look-for-in-a-software-development-partner',
  'when-to-build-custom-software',
  'when-to-hire-a-software-house',
  'when-to-use-microservices',
  'white-label-saas-development',
  'who-owns-custom-software-ip',
  'why-choose-a-us-based-software-house',
  'why-custom-software-costs-what-it-does',
  'why-nextjs-for-web-applications',
  'writing-acceptance-criteria',
];

// Retired URLs that still draw real search impressions on trade-relevant
// queries. Point each to the closest NEW page instead of the generic /blog
// or /services, so a clicker lands somewhere relevant and Google can transfer
// the topical signal to the rebranded content. First-match wins, so these are
// spread into the redirects list BEFORE the blanket retired maps below.
const retargetedBlogRedirects = {
  'custom-customs-brokerage-software': '/industries/customs-brokers',
  'custom-us-customs-software': '/industries/customs-brokers',
  'customs-entry-automation': '/industries/customs-brokers',
  'custom-customs-software': '/industries/customs-brokers',
  'denied-party-screening-software': '/blog/denied-party-screening',
  'hts-classification-software': '/blog/hts-classification-accuracy',
  'import-export-compliance-software': '/services/customs-compliance',
  'trade-compliance-automation': '/services/customs-compliance',
  'landed-cost-calculation-software': '/blog/landed-cost-calculation',
  'real-time-shipment-tracking-software': '/blog/shipment-visibility-software',
  'supply-chain-visibility-software': '/blog/shipment-visibility-software',
  'custom-transportation-management-software': '/services/supply-chain-logistics',
  'custom-warehouse-management-software': '/services/inventory-wms',
  'custom-3pl-software': '/industries/third-party-logistics',
  'freight-forwarding-software': '/industries/freight-forwarders',
  'drayage-management-software': '/blog/drayage-first-mile-cost',
  'cbp-ace-abi-integration': '/blog/edi-ace-integration-for-trade',
  'ace-integration-software-guide': '/blog/edi-ace-integration-for-trade',
  'edi-integration-for-supply-chain': '/blog/edi-ace-integration-for-trade',
  'supply-chain-erp-integration': '/services/trade-integrations',
  'custom-software-for-logistics': '/industries/freight-forwarders',
  'custom-software-for-distribution': '/industries/manufacturers-distributors',
  'demand-forecasting-software': '/blog/forecast-accuracy-cross-border-inventory',
  'predictive-analytics-for-supply-chain': '/blog/forecast-accuracy-cross-border-inventory',
  'power-bi-kpis-for-logistics': '/blog/trade-control-tower',
};

// Retired Power BI / Fabric blog articles that still draw Microsoft-stack
// search demand. A trade buyer who runs Microsoft should land on how we deliver
// trade analytics on that stack, not on a dead generic BI article. Spread
// before the blanket retiredPowerBiBlogSlugs map (first match wins).
const retargetedMicrosoftBlogRedirects = {
  'what-is-microsoft-fabric': '/blog/microsoft-fabric-for-trade-data',
  'azure-synapse-vs-microsoft-fabric': '/blog/microsoft-fabric-for-trade-data',
  'microsoft-fabric-capacity-planning': '/blog/microsoft-fabric-for-trade-data',
  'medallion-architecture-fabric': '/blog/microsoft-fabric-for-trade-data',
  'direct-lake-explained': '/blog/microsoft-fabric-for-trade-data',
  'import-vs-directquery-vs-direct-lake': '/blog/microsoft-fabric-for-trade-data',
  'power-bi-premium-to-fabric': '/blog/microsoft-fabric-for-trade-data',
  'building-a-data-warehouse': '/blog/microsoft-fabric-for-trade-data',
  'power-bi-premium-vs-fabric-cost': '/pricing',
  'what-is-a-semantic-model': '/blog/semantic-layer-trade-kpi',
  'power-bi-semantic-model-best-practices': '/blog/semantic-layer-trade-kpi',
  'star-schema-for-power-bi': '/blog/semantic-layer-trade-kpi',
  'row-level-security-power-bi': '/blog/semantic-layer-trade-kpi',
  'power-bi-incremental-refresh': '/blog/trade-data-freshness',
  'power-bi-vs-excel-for-reporting': '/blog/power-bi-for-trade-reporting',
  'business-intelligence-dashboards': '/blog/power-bi-for-trade-reporting',
  'dax-patterns-for-business': '/blog/power-bi-for-trade-reporting',
  'data-pipeline-architecture': '/docs/data-integration',
  'power-bi-governance-guide': '/platform',
  'power-bi-governance-overhaul-signs': '/platform',
  'power-bi-adoption-playbook': '/platform',
  'power-bi-deployment-pipelines-alm': '/platform',
  'power-platform-center-of-excellence-guide': '/platform',
  'managed-power-bi-services': '/platform',
  'in-house-bi-analyst-vs-managed-power-bi': '/docs/engagement-models',
  'power-bi-consulting-rates': '/pricing',
  'how-much-does-a-power-bi-project-cost': '/pricing',
  'how-to-choose-a-power-bi-consultant': '/pricing',
  'tableau-to-power-bi-migration-cost': '/platform',
  'tableau-vs-power-bi': '/platform',
  'cognos-to-power-bi-what-changes': '/platform',
  'qlik-to-power-bi-what-carries-over': '/platform',
  'tenant-to-tenant-migration-guide': '/platform',
};

const retiredPowerBiBlogSlugs = [
  'ai-document-processing', 'anomaly-detection-for-business', 'azure-synapse-vs-microsoft-fabric',
  'building-a-data-warehouse', 'business-intelligence-dashboards', 'cognos-to-power-bi-what-changes',
  'data-pipeline-architecture', 'dax-patterns-for-business', 'demand-forecasting-software',
  'direct-lake-explained', 'how-much-does-a-power-bi-project-cost', 'how-to-choose-a-power-bi-consultant',
  'import-vs-directquery-vs-direct-lake', 'in-house-bi-analyst-vs-managed-power-bi',
  'llm-integration-for-business', 'managed-power-bi-services', 'medallion-architecture-fabric',
  'microsoft-fabric-capacity-planning', 'power-bi-adoption-playbook', 'power-bi-consulting-rates',
  'power-bi-deployment-pipelines-alm', 'power-bi-governance-guide', 'power-bi-governance-overhaul-signs',
  'power-bi-incremental-refresh', 'power-bi-kpis-for-financial-services', 'power-bi-kpis-for-healthcare',
  'power-bi-kpis-for-logistics', 'power-bi-kpis-for-manufacturing', 'power-bi-kpis-for-retail',
  'power-bi-premium-to-fabric', 'power-bi-premium-vs-fabric-cost', 'power-bi-semantic-model-best-practices',
  'power-bi-vs-excel-for-reporting', 'power-platform-center-of-excellence-guide',
  'predictive-analytics-for-supply-chain', 'qlik-to-power-bi-what-carries-over', 'rag-for-business-applications',
  'row-level-security-power-bi', 'star-schema-for-power-bi', 'tableau-to-power-bi-migration-cost',
  'tableau-vs-power-bi', 'tenant-to-tenant-migration-guide', 'what-is-a-semantic-model', 'what-is-microsoft-fabric',
];

// Off-positioning industry blog posts removed in the finance/operations
// refocus. These were well-ranked long-tail pages but target consumer,
// home-services, and hyper-niche verticals with no finance or operations buyer,
// so they pulled the brand toward a generalist Power BI shop. Each one-hops to
// the finance and operations landing page, the on-positioning equivalent of a
// "Power BI for <vertical>" page.
const prunedIndustryBlogSlugs = [
  'power-bi-for-car-washes', 'power-bi-for-auto-repair-shops', 'power-bi-for-funeral-homes',
  'power-bi-for-golf-courses-and-country-clubs', 'power-bi-for-pest-control-companies',
  'power-bi-for-landscaping-and-grounds-maintenance', 'power-bi-for-moving-and-relocation-companies',
  'power-bi-for-childcare-and-daycare-businesses', 'power-bi-for-tutoring-and-test-prep',
  'power-bi-for-fitness-and-membership-businesses', 'power-bi-for-independent-pharmacies',
  'power-bi-for-optical-and-eyewear-retailers', 'power-bi-for-dental-practices',
  'power-bi-for-veterinary-practices', 'power-bi-for-medical-dental-veterinary-practices',
  'power-bi-for-parking-operators', 'power-bi-for-self-storage-operators',
  'power-bi-for-museums-and-cultural-institutions', 'power-bi-for-craft-beverage-producers',
  'power-bi-for-event-management-companies', 'power-bi-for-coworking-and-flexible-office',
  'power-bi-for-travel-and-tourism', 'power-bi-for-commercial-cleaning-and-janitorial',
  'power-bi-for-security-services-companies', 'power-bi-for-promotional-products-distributors',
  'power-bi-for-associations-and-membership-organizations',
];

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  async headers() {
    return [{ source: '/(.*)', headers: securityHeaders }];
  },
  async redirects() {
    return [
      // Consolidate www -> non-www (canonical is https://kadmoon.com).
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.kadmoon.com' }],
        destination: 'https://kadmoon.com/:path*',
        permanent: true,
      },
      // Old /en/* URLs (previous site) no longer exist.
      { source: '/en', destination: '/', permanent: true },
      { source: '/en/blog/:slug*', destination: '/blog', permanent: true },
      { source: '/en/:path*', destination: '/', permanent: true },
      // Old multilingual URLs (Chinese, Portuguese) from a previous site still
      // indexed; send them home so they do not 404.
      { source: '/zh', destination: '/', permanent: true },
      { source: '/zh/:path*', destination: '/', permanent: true },
      { source: '/pt', destination: '/', permanent: true },
      { source: '/pt/:path*', destination: '/', permanent: true },
      // Retired foreign-trade case studies -> the cases index (the new Power BI
      // case set uses different slugs).
      ...[
        'landed-cost-analytics', 'tariff-duty-exposure', 'supplier-performance-analytics',
        'import-margin-analytics', 'po-to-receipt-cycle-analytics', 'fx-impact-on-import-cost',
        'import-demand-forecasting', 'entry-throughput-analytics', 'hts-classification-analytics',
        'denied-party-screening-analytics', 'broker-productivity-sla', 'duty-drawback-analytics',
        'ace-filing-error-analytics', 'shipment-visibility-analytics', 'otif-performance-analytics',
        'freight-spend-analytics', 'demurrage-detention-analytics', 'container-utilization-analytics',
        'carrier-scorecard-analytics', 'multi-warehouse-inventory-analytics', 'receiving-throughput-analytics',
        'fulfillment-accuracy-analytics', 'inventory-aging-analytics', 'sop-demand-planning-analytics',
        'product-pnl-landed-cost', 'export-compliance-analytics', 'cross-border-inventory-positioning',
        'terminal-dwell-time-analytics', 'freight-invoice-audit-analytics', 'trade-control-tower',
        'customs-filing-platform', 'trade-erp-landed-cost', 'shipment-visibility-portal',
        'denied-party-screening-service', 'bonded-ftz-wms', 'vessel-security-vision',
        'freight-visibility-platform',
      ].map((slug) => ({ source: `/cases/${slug}`, destination: '/cases', permanent: true })),

      // Retired foreign-trade blog articles -> the blog index (the blog is now
      // Power BI and the Microsoft stack). Placed before the older blog
      // retarget maps so these specific slugs resolve here first.
      ...[
        'abc-analysis-trade-inventory', 'analytics-in-your-own-tenant', 'antidumping-countervailing-duties',
        'binding-rulings-classification-certainty', 'bonded-ftz-inventory-analytics', 'bonded-warehouse-ftz-wms',
        'broker-performance-analytics', 'business-case-trade-analytics', 'cargo-theft-shrinkage-analytics',
        'carrier-scorecard-analytics', 'cash-to-cash-cycle-importers', 'choosing-a-trade-erp',
        'computer-vision-port-security', 'container-seal-chain-of-custody', 'container-utilization-analytics',
        'country-of-origin-analytics', 'customs-brokerage-software', 'customs-value-valuation',
        'data-lineage-trade-analytics', 'data-quality-trade-analytics', 'days-of-supply-stockout-risk',
        'de-minimis-suspended-landed-cost', 'dead-stock-slow-moving-inventory', 'demurrage-detention-analytics',
        'denied-party-screening', 'drayage-first-mile-cost', 'duty-drawback-recovering-duty',
        'duty-optimization-four-levers', 'edi-ace-integration-for-trade', 'effective-duty-rate',
        'entry-liquidation-tracking', 'entry-reconciliation-program', 'exception-management-trade',
        'first-90-days-trade-analytics', 'first-sale-valuation', 'forecast-accuracy-cross-border-inventory',
        'foreign-trade-zone-duty-deferral', 'freight-cost-analytics', 'fx-exposure-landed-cost',
        'hts-classification-accuracy', 'incoterms-and-landed-cost', 'isf-10-2-timeliness',
        'landed-cost-calculation', 'landed-cost-inventory-valuation', 'margin-bridge-why-margin-moved',
        'microsoft-fabric-for-trade-data', 'mode-shift-air-ocean-analytics', 'otif-dwell-service-metrics',
        'port-gateway-selection-analytics', 'power-bi-for-trade-reporting', 'purchase-order-analytics',
        'reasonable-care-audit-trail', 'restricted-party-screening-coverage', 'reverse-logistics-cross-border-returns',
        'safety-stock-long-lead-times', 'seasonal-demand-forecasting-imports', 'semantic-layer-trade-kpi',
        'shipment-visibility-software', 'spreadsheets-break-at-trade-scale', 'supplier-analytics-landed-cost',
        'supply-chain-concentration-risk', 'tariff-engineering-analytics', 'tariff-exposure-section-232-301',
        'tariff-scenario-planning', 'total-cost-of-sourcing', 'trade-analytics-maturity-model',
        'trade-analytics-microsoft-stack', 'trade-control-tower', 'trade-data-assessment',
        'trade-data-freshness', 'trade-master-data', 'transit-time-variability',
        'usmca-2026-review-importers', 'vendor-compliance-chargebacks', 'what-is-a-trade-intelligence-platform',
      ].map((slug) => ({ source: `/blog/${slug}`, destination: '/blog', permanent: true })),

      // Off-positioning industry blog posts (consumer / home-services / niche
      // verticals) removed in the finance and operations refocus. One hop to
      // the finance landing page.
      ...prunedIndustryBlogSlugs.map((slug) => ({
        source: `/blog/${slug}`,
        destination: '/power-bi-for-finance',
        permanent: true,
      })),

      // Power Platform is retired as a standalone service, so the post that
      // sold Power Apps and Power Automate as a capability is retired too.
      { source: '/blog/power-apps-power-automate-on-your-data', destination: '/blog', permanent: true },

      // The "Industries" blog category was renamed to "By industry" (it echoed
      // the retired /industries positioning). Redirect the old category URL.
      { source: '/blog/category/industries', destination: '/blog/category/by-industry', permanent: true },

      // /cases is live. The retired foreign-trade case slugs above redirect to
      // the cases index; the current case slugs render their own pages.

      // Service slugs. The live services are Power BI and Microsoft Fabric.
      // Power Platform and Copilot are folded into Power BI; data engineering
      // was renamed to microsoft-fabric. Older Microsoft variants point to the
      // closest live service.
      { source: '/services/data-engineering', destination: '/services/microsoft-fabric', permanent: true },
      { source: '/services/power-platform', destination: '/services/power-bi', permanent: true },
      { source: '/services/copilot-ai', destination: '/services/power-bi', permanent: true },
      { source: '/services/power-platform-coe', destination: '/services/power-bi', permanent: true },
      { source: '/services/analytics-and-ai', destination: '/services/power-bi', permanent: true },
      { source: '/services/data-governance', destination: '/services/power-bi', permanent: true },
      { source: '/services/tenant-to-tenant-migration', destination: '/services', permanent: true },
      { source: '/services/bi-sustainment', destination: '/services/power-bi', permanent: true },
      { source: '/services/discovery-assessment', destination: '/services', permanent: true },

      // Retired foreign-trade service pages -> the closest live service.
      { source: '/services/trade-erp', destination: '/services/power-bi', permanent: true },
      { source: '/services/customs-compliance', destination: '/services', permanent: true },
      { source: '/services/inventory-wms', destination: '/services', permanent: true },
      { source: '/services/vessel-security-vision', destination: '/services', permanent: true },
      { source: '/services/supply-chain-logistics', destination: '/services', permanent: true },
      { source: '/services/trade-crm', destination: '/services', permanent: true },
      { source: '/services/custom-development', destination: '/services', permanent: true },
      { source: '/services/trade-integrations', destination: '/services/microsoft-fabric', permanent: true },

      // Power BI / Fabric migration landing pages -> the live service pages.
      { source: '/tableau-to-power-bi-migration', destination: '/services/power-bi', permanent: true },
      { source: '/qlik-to-power-bi-migration', destination: '/services/power-bi', permanent: true },
      { source: '/cognos-to-power-bi-migration', destination: '/services/power-bi', permanent: true },
      { source: '/synapse-to-fabric-migration', destination: '/services/microsoft-fabric', permanent: true },

      // Retired subscription and dashboards pages.
      { source: '/packages', destination: '/services', permanent: true },
      { source: '/dashboards', destination: '/cases', permanent: true },
      // The standalone platform page is retired; services covers it.
      { source: '/platform', destination: '/services', permanent: true },
      // Case detail pages are retired; /cases shows representative builds.
      { source: '/cases/:slug', destination: '/cases', permanent: true },
      // Retired Power BI / Fabric pages -> the custom-software equivalents.
      { source: '/power-bi-for-finance', destination: '/services', permanent: true },
      // Legacy BI service detail slugs. The live /services/<slug> pages are now
      // the custom-software products (crm, erp, management-tools,
      // project-platforms, websites), so the old BI slugs redirect to the hub.
      { source: '/services/power-bi', destination: '/services', permanent: true },
      { source: '/services/microsoft-fabric', destination: '/services', permanent: true },
      { source: '/pricing/:tier', destination: '/pricing', permanent: true },
      { source: '/docs', destination: '/services', permanent: true },
      { source: '/docs/:slug', destination: '/services', permanent: true },
      // The Power BI blog is retired. Until the new software library exists,
      // any blog article URL lands on the /blog index (temporary). Note: match
      // the article and category sub-paths only, never /blog itself.
      { source: '/blog/:slug', destination: '/blog', permanent: false },
      { source: '/blog/category/:slug', destination: '/blog', permanent: false },

      // Old retired Power BI industry slugs -> new trade industries.
      // Retired foreign-trade industry pages -> the industries index (the new
      // US verticals use different slugs; manufacturing and healthcare are live
      // pages now, so they are not redirected).
      ...[
        'importers-exporters', 'customs-brokers', 'freight-forwarders',
        'third-party-logistics', 'ports-terminals', 'manufacturers-distributors',
        'shipping-carriers',
      ].map((slug) => ({ source: `/industries/${slug}`, destination: '/industries', permanent: true })),
      // Older Power BI-era industry slugs -> the closest live vertical.
      { source: '/industries/financial-services', destination: '/power-bi-for-finance', permanent: true },
      { source: '/industries/finance-operations', destination: '/power-bi-for-finance', permanent: true },
      // The /industries section is retired; the finance and operations frame
      // lives at /power-bi-for-finance. Everything else under /industries lands
      // there too.
      { source: '/industries/:slug*', destination: '/power-bi-for-finance', permanent: true },
      { source: '/industries', destination: '/power-bi-for-finance', permanent: true },

      // Older retired pages from previous iterations.
      { source: '/software-house', destination: '/services', permanent: true },
      { source: '/software-development-company', destination: '/services', permanent: true },
      { source: '/custom-software-development-company', destination: '/services', permanent: true },
      { source: '/enterprise-software-development', destination: '/services', permanent: true },
      { source: '/saas-development-company', destination: '/services', permanent: true },
      { source: '/mobile-app-development-company', destination: '/services', permanent: true },
      { source: '/staff-augmentation', destination: '/services', permanent: true },
      { source: '/dedicated-development-team', destination: '/services', permanent: true },
      { source: '/hire-ai-engineers', destination: '/services', permanent: true },
      { source: '/solutions', destination: '/services', permanent: true },
      // Trade-relevant legacy /solutions/* page still drawing impressions.
      { source: '/solutions/customs-broker-software', destination: '/services', permanent: true },
      { source: '/solutions/:slug*', destination: '/services', permanent: true },

      // Legacy URLs still indexed per Search Console (incl. old Portuguese
      // case slugs) that no longer exist. Redirect so the rebrand deploy does
      // not create fresh 404s on pages Google still knows.
      { source: '/cases/migracao-qlik-powerbi', destination: '/services/power-bi', permanent: true },
      { source: '/cases/plataforma-dados-fabric-varejo', destination: '/services/microsoft-fabric', permanent: true },
      { source: '/blog/saas-metrics-and-analytics', destination: '/blog', permanent: true },

      // Retired programmatic solution x city pages.
      { source: '/custom-software-development', destination: '/services', permanent: true },
      { source: '/custom-software-development/:city*', destination: '/services', permanent: true },
      // Retired local Power BI pages (city/state landing pages and the
      // /locations hub). These were near-duplicate pages with no local office,
      // removed to avoid doorway-page treatment. Send them home.
      { source: '/locations', destination: '/', permanent: true },
      { source: '/power-bi-consulting', destination: '/', permanent: true },
      { source: '/power-bi-consulting/:city*', destination: '/', permanent: true },
      { source: '/power-bi-dashboards', destination: '/', permanent: true },
      { source: '/power-bi-dashboards/:city*', destination: '/', permanent: true },
      { source: '/managed-power-bi', destination: '/', permanent: true },
      { source: '/managed-power-bi/:city*', destination: '/', permanent: true },
      // Microsoft-stack programmatic pages (the old /power-bi/<state> set and
      // the earlier generic pages) -> home.
      { source: '/power-bi', destination: '/', permanent: true },
      { source: '/power-bi/:city*', destination: '/', permanent: true },
      { source: '/microsoft-fabric', destination: '/services/microsoft-fabric', permanent: true },
      { source: '/microsoft-fabric/:city*', destination: '/services/microsoft-fabric', permanent: true },
      { source: '/power-platform', destination: '/services/power-bi', permanent: true },
      { source: '/power-platform/:city*', destination: '/services/power-bi', permanent: true },
      { source: '/power-apps-development', destination: '/services', permanent: true },
      { source: '/power-apps-development/:city*', destination: '/services', permanent: true },
      { source: '/azure-data-engineering', destination: '/services/microsoft-fabric', permanent: true },
      { source: '/azure-data-engineering/:city*', destination: '/services/microsoft-fabric', permanent: true },
      { source: '/copilot-consulting', destination: '/services', permanent: true },
      { source: '/copilot-consulting/:city*', destination: '/services', permanent: true },
      { source: '/data-governance', destination: '/services/power-bi', permanent: true },
      { source: '/data-governance/:city*', destination: '/services/power-bi', permanent: true },
      { source: '/power-bi-migration', destination: '/', permanent: true },
      { source: '/power-bi-migration/:city*', destination: '/', permanent: true },

      // Trade-relevant retired URLs retargeted to the closest new page (must
      // precede the blanket maps below, since the first matching rule wins).
      ...Object.entries(retargetedBlogRedirects).map(([slug, destination]) => ({
        source: `/blog/${slug}`,
        destination,
        permanent: true,
      })),

      // Retired blog articles from previous iterations.
      ...retiredBlogSlugs.map((slug) => ({
        source: `/blog/${slug}`,
        destination: '/blog',
        permanent: true,
      })),
      // Microsoft-stack retired blog articles retargeted to the platform and
      // trade-framed content (must precede the blanket map below).
      ...Object.entries(retargetedMicrosoftBlogRedirects).map(([slug, destination]) => ({
        source: `/blog/${slug}`,
        destination,
        permanent: true,
      })),

      // Retired Power BI blog articles (rebrand to foreign trade).
      ...retiredPowerBiBlogSlugs.map((slug) => ({
        source: `/blog/${slug}`,
        destination: '/blog',
        permanent: true,
      })),
    ];
  },
};

module.exports = nextConfig;
