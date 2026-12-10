import { NextResponse } from 'next/server';

// Static, build-time search index covering the key pages. The client search
// overlay fetches this once on first open.
export const dynamic = 'force-static';

type IndexItem = { type: string; title: string; href: string; text: string; desc?: string };

const pages: IndexItem[] = [
  { type: 'Pages', title: 'What we build', href: '/services', text: 'custom software crm erp management internal tools project platforms websites web apps what we build', desc: 'The systems we build' },
  { type: 'Pages', title: 'How we work', href: '/process', text: 'process delivery method scope design build ship gates fixed scope fixed price weeks', desc: 'Our delivery method' },
  { type: 'Pages', title: 'Pricing', href: '/pricing', text: 'pricing fixed scope fixed price 20000 100000 two months you own the code quote', desc: 'Fixed scope, fixed price' },
  { type: 'Pages', title: 'Work', href: '/cases', text: 'work representative builds crm erp operations platform internal tools customer portal web app', desc: 'Representative software builds' },
  { type: 'Pages', title: 'About', href: '/about', text: 'about us custom software company senior team ai specialists', desc: 'A senior US software team' },
  { type: 'Pages', title: 'Insights', href: '/blog', text: 'insights notes building software with ai', desc: 'Notes on building software' },
  { type: 'Pages', title: 'Contact', href: '/contact', text: 'contact book a 30-minute call quote project', desc: 'Book a 30-minute call' },
];

export function GET() {
  return NextResponse.json({ items: pages });
}
