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
  { type: 'Pages', title: 'Contact', href: '/contact', text: 'contact book a 30-minute call quote project', desc: 'Book a 30-minute call' },
];

export function GET() {
  return NextResponse.json({ items: pages });
}
