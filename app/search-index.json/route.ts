import { NextResponse } from 'next/server';

// Static, build-time search index covering the key pages. The client search
// overlay fetches this once on first open.
export const dynamic = 'force-static';

type IndexItem = { type: string; title: string; href: string; text: string; desc?: string };

const pages: IndexItem[] = [
  { type: 'Pages', title: 'What we build', href: '/services', text: 'custom software crm erp management internal tools project platforms websites web apps what we build', desc: 'The systems we build' },
  { type: 'What we build', title: 'CRM', href: '/services/crm', text: 'crm sales pipeline accounts contacts automation quotes forecasts customer operations custom crm development', desc: 'A CRM built around how you sell' },
  { type: 'What we build', title: 'ERP', href: '/services/erp', text: 'erp finance inventory operations invoicing reconciliation orders fulfilment purchasing audit trail custom erp development', desc: 'Operations in one governed system' },
  { type: 'What we build', title: 'Management & internal tools', href: '/services/management-tools', text: 'internal tools admin panels dashboards workflow automation replace spreadsheets back office', desc: 'Replace spreadsheets and manual work' },
  { type: 'What we build', title: 'Project & delivery platforms', href: '/services/project-platforms', text: 'project delivery platform tasks timelines milestones gates client portal time cost margin resourcing', desc: 'Built around your workflow' },
  { type: 'What we build', title: 'Websites & web apps', href: '/services/websites', text: 'websites web apps marketing site portal dashboard fast convert seo accessible lead capture', desc: 'Fast, high-end, built to convert' },
  { type: 'Pages', title: 'How we work', href: '/process', text: 'process delivery method scope design build ship gates fixed scope fixed price weeks', desc: 'Our delivery method' },
  { type: 'Pages', title: 'Pricing', href: '/pricing', text: 'pricing fixed scope fixed price 20000 100000 two months you own the code quote', desc: 'Fixed scope, fixed price' },
  { type: 'Pages', title: 'Work', href: '/cases', text: 'work representative builds crm erp operations platform internal tools customer portal web app', desc: 'Representative software builds' },
  { type: 'Pages', title: 'About', href: '/about', text: 'about us custom software company senior team ai specialists', desc: 'A senior US software team' },
  { type: 'Pages', title: 'Insights', href: '/blog', text: 'insights notes building software with ai', desc: 'Notes on building software' },
  { type: 'Insights', title: 'Software on demand vs a software house', href: '/blog/software-on-demand-vs-software-house', text: 'software on demand vs software house fixed price custom software which model fits', desc: 'Which model fits your business' },
  { type: 'Insights', title: 'Custom CRM development', href: '/blog/custom-crm-development', text: 'custom crm development off the shelf crm stops fitting sales pipeline', desc: 'When an off-the-shelf CRM stops fitting' },
  { type: 'Insights', title: 'Custom ERP vs off-the-shelf', href: '/blog/custom-erp-vs-off-the-shelf', text: 'custom erp vs off the shelf operations finance inventory build your own', desc: 'When it is worth building your own' },
  { type: 'Insights', title: 'Advanced AI in software delivery', href: '/blog/ai-in-custom-software-delivery', text: 'ai software development advanced ai speeds up delivery quality senior review', desc: 'Speed without lowering quality' },
  { type: 'Insights', title: 'Fixed scope, fixed price software', href: '/blog/fixed-scope-fixed-price-software', text: 'fixed scope fixed price software development hourly billing risk scope', desc: 'How the model works' },
  { type: 'Insights', title: 'Replace a spreadsheet with an internal tool', href: '/blog/replace-spreadsheets-with-internal-tools', text: 'internal tools development replace spreadsheet admin panel workflow automation', desc: 'When a spreadsheet becomes a liability' },
  { type: 'Insights', title: 'What makes a business website convert', href: '/blog/what-makes-a-business-website-convert', text: 'custom website development conversion load speed template vs custom', desc: 'What converts and what slows it down' },
  { type: 'Insights', title: 'Delivery platform vs project tool', href: '/blog/delivery-platform-vs-project-tool', text: 'project delivery platform custom project tool client portal time cost margin', desc: 'When to build your own' },
  { type: 'Insights', title: 'Migrating off a legacy system', href: '/blog/migrating-off-a-legacy-system', text: 'legacy system migration data migration cutover staged replace old system', desc: 'Without stopping the business' },
  { type: 'Insights', title: 'Who owns the code, and why it matters', href: '/blog/who-owns-the-code-and-why-it-matters', text: 'software code ownership vendor lock-in intellectual property handover source code', desc: 'Ownership and lock-in' },
  { type: 'Insights', title: 'Build vs buy software', href: '/blog/build-vs-buy-software', text: 'build vs buy software analysis framework custom software vs off the shelf decide', desc: 'How to decide for your business' },
  { type: 'Insights', title: 'Custom software development cost', href: '/blog/custom-software-development-cost', text: 'custom software development cost price estimation fixed price hourly scope integrations', desc: 'What drives the price' },
  { type: 'Insights', title: 'HubSpot alternatives: a custom CRM', href: '/blog/hubspot-alternatives-custom-crm', text: 'hubspot alternatives salesforce alternatives custom crm build your own crm per seat pricing', desc: 'When a custom CRM is the better option' },
  { type: 'Insights', title: 'NetSuite alternatives', href: '/blog/netsuite-alternatives', text: 'netsuite alternatives sap alternatives erp for small business custom erp renewal', desc: 'Packaged ERP, lighter tools, or a custom build' },
  { type: 'Insights', title: 'ERP integration', href: '/blog/erp-integration', text: 'erp integration crm integration custom api integration software integration services connect systems', desc: 'Connecting the tools you already run' },
  { type: 'Pages', title: 'Contact', href: '/contact', text: 'contact book a 30-minute call quote project', desc: 'Book a 30-minute call' },
];

export function GET() {
  return NextResponse.json({ items: pages });
}
