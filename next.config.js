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
  "connect-src 'self' https://api.web3forms.com https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com",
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

// The site was rebuilt from scratch. Every route of the previous site that no
// longer exists is sent to the closest page of the new one.
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  async headers() {
    return [{ source: '/(.*)', headers: securityHeaders }];
  },
  async redirects() {
    const to = (source, destination) => ({ source, destination, permanent: true });
    return [
      // One host: www serves the same site, so send it to the canonical domain.
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.kadmoon.com' }],
        destination: 'https://kadmoon.com/:path*',
        permanent: true,
      },
      to('/process', '/method'),
      to('/blog/low-code-workflow-automation-tool', '/blog/low-code-workflow-automation-tools'),
      to('/services/management-tools', '/services/internal-tools'),
      to('/services/websites', '/services/web-apps'),
      to('/services/power-bi', '/services/microsoft-solutions'),
      to('/services/microsoft-fabric', '/services/microsoft-solutions'),
      to('/power-bi-for-finance', '/services/microsoft-solutions'),
      to('/power-bi', '/services/microsoft-solutions'),
      to('/blog/what-is-microsoft-fabric', '/blog/category/microsoft'),
      to('/platform', '/services'),
      to('/feed.xml', '/blog'),
      to('/cases', '/services'),
      to('/cases/:path*', '/services'),
      to('/industries/:path*', '/services'),
      to('/docs/:path*', '/method'),
      to('/custom-software-development', '/services'),
      to('/custom-software-development/:path*', '/services'),
      // URLs of the previous site that still get impressions in Search Console.
      to('/power-bi/:path*', '/services/microsoft-solutions'),
      to('/copilot-consulting', '/services/microsoft-solutions'),
      to('/copilot-consulting/:path*', '/services/microsoft-solutions'),
      to('/microsoft-fabric', '/services/microsoft-solutions'),
      to('/microsoft-fabric/:path*', '/services/microsoft-solutions'),
      to('/power-platform', '/services/microsoft-solutions'),
      to('/power-platform/:path*', '/services/microsoft-solutions'),
      to('/data-governance', '/services/microsoft-solutions'),
      to('/data-governance/:path*', '/services/microsoft-solutions'),
      to('/cognos-to-power-bi-migration', '/services/microsoft-solutions'),
      to('/tableau-to-power-bi-migration', '/services/microsoft-solutions'),
      to('/services/data-governance', '/services/microsoft-solutions'),
      to('/services/bi-sustainment', '/services/microsoft-solutions'),
      to('/services/power-platform-coe', '/services/microsoft-solutions'),
      to('/services/analytics-and-ai', '/services/microsoft-solutions'),
      to('/services/power-platform', '/services/microsoft-solutions'),
      to('/services/data-engineering', '/services/microsoft-solutions'),
      to('/dashboards', '/services'),
      to('/services/customs-compliance', '/services'),
      to('/services/trade-integrations', '/services'),
      to('/blog/custom-software-for-government', '/services'),
      to('/blog/austin-custom-software-development-company', '/services'),
      to('/blog/power-bi-for-your-erp', '/blog/category/microsoft'),
      to('/blog/power-bi-for-quickbooks', '/blog/category/microsoft'),
      to('/blog/power-bi-for-dynamics-365-finance', '/blog/category/microsoft'),
      to('/blog/power-bi-for-business-central', '/blog/category/microsoft'),
      to('/blog/power-bi-for-netsuite', '/blog/category/microsoft'),
      to('/blog/power-bi-for-sage-intacct', '/blog/category/microsoft'),
      to('/blog/power-bi-premium-to-fabric', '/blog/category/microsoft'),
      to('/blog/power-bi-incremental-refresh', '/blog/category/microsoft'),
      to('/blog/fpa-dashboards-in-power-bi', '/blog/category/microsoft'),
      to('/blog/medallion-architecture-fabric', '/blog/category/microsoft'),
      to('/blog/microsoft-fabric-capacity-planning', '/blog/category/microsoft'),
      to('/blog/microsoft-fabric-for-trade-data', '/blog/category/microsoft'),
      to('/blog/trade-analytics-microsoft-stack', '/blog/category/microsoft'),
      to('/blog/who-owns-custom-software-ip', '/blog/who-owns-the-code-and-why-it-matters'),
      to('/blog/cloud-migration-strategy', '/services/software-modernization'),
      to('/blog/ace-integration-software-guide', '/blog'),
      to('/blog/effective-duty-rate', '/blog'),
      to('/blog/first-90-days-trade-analytics', '/blog'),
    ];
  },
};

module.exports = nextConfig;
