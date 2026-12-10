/**
 * Shared site copy for Kadmoon, Inc.: the navigation, footer, and contact-form
 * content, plus the "worked with" organization list. Page-specific copy lives
 * in each page or section component, not here. See CLAUDE.md for the
 * positioning and content rules.
 */

import { siteConfig } from './site';

export type NavLink = { label: string; href: string; desc?: string };
export type NavGroup = { title: string; items: NavLink[] };
export type NavFeatured = {
  eyebrow: string;
  title: string;
  body: string;
  href: string;
  cta: string;
};
export type NavItem =
  | { label: string; href: string }
  | { label: string; panel: { groups: NavGroup[]; featured?: NavFeatured } };

// Mega-menu navigation (full-width panels on desktop, accordion on mobile).
// Every href points to a page that exists, so the menu never dead-ends.
export const navMenu: NavItem[] = [
  {
    label: 'What we build',
    panel: {
      groups: [
        {
          title: 'Systems',
          items: [
            { label: 'CRM', href: '/services/crm', desc: 'Sales pipelines and customer operations' },
            { label: 'ERP', href: '/services/erp', desc: 'Finance, inventory and operations in one' },
            { label: 'Management & internal tools', href: '/services/management-tools', desc: 'Replace spreadsheets and manual work' },
          ],
        },
        {
          title: 'More',
          items: [
            { label: 'Project & delivery platforms', href: '/services/project-platforms', desc: 'The workflows your team runs on' },
            { label: 'Websites & web apps', href: '/services/websites', desc: 'High-end, fast, built to convert' },
            { label: 'All we build', href: '/services', desc: 'How we scope and ship' },
          ],
        },
      ],
      featured: {
        eyebrow: 'Start here',
        title: 'Scope your build',
        body: 'A 30-minute call to scope the system, fix the price, and map exactly what you will have in two months.',
        href: siteConfig.bookingUrl,
        cta: 'Book a 30-minute call',
      },
    },
  },
  { label: 'How we work', href: '/process' },
  { label: 'Work', href: '/cases' },
  { label: 'Pricing', href: '/pricing' },
  {
    label: 'Company',
    panel: {
      groups: [
        {
          title: 'Company',
          items: [
            { label: 'About', href: '/about', desc: 'A senior US software team' },
            { label: 'How we work', href: '/process', desc: 'From first call to shipped' },
          ],
        },
        {
          title: 'Resources',
          items: [
            { label: 'Insights', href: '/blog', desc: 'Notes on building software with AI' },
            { label: 'Contact', href: '/contact', desc: 'Book a 30-minute call' },
          ],
        },
      ],
    },
  },
];

export const nav = {
  wordmark: 'Kadmoon',
  suffix: 'Custom Software',
  menu: navMenu,
  // No "Client sign-in" for now: there is no platform at launch, so the top bar
  // carries only the primary CTA. Existing clients use /contact.
  cta: { label: 'Book a 30-minute call', href: siteConfig.bookingUrl },
};

// Intentionally empty: the site lists no group companies. Kept so the footer
// group band and any group listing render nothing.
export const groupCompanies: string[] = [];

export const contact = {
  eyebrow: 'Book a 30-minute call',
  title: 'Tell us what you need built. Get a quote.',
  sub: 'Share the system you need and how your team works today. Within one business day you get a response with a clear path forward and a quote, no obligation.',
  needOptions: [
    'CRM',
    'ERP',
    'Management or internal tool',
    'Project or delivery platform',
    'Website or web app',
    'Not sure yet',
    'Other',
  ],
  sizeOptions: [
    '1-50 employees',
    '51-200 employees',
    '201-1,000 employees',
    '1,000+ employees',
  ],
};

export const footer = {
  tagline:
    'A US custom-software company. Senior specialists ship complete, production-grade systems in weeks, with advanced AI as part of the daily work. CRM, ERP, operations, and web, built around how your business runs.',
  columns: [
    {
      heading: 'Company',
      links: [
        { label: 'What we build', href: '/services' },
        { label: 'How we work', href: '/process' },
        { label: 'Work', href: '/cases' },
        { label: 'Pricing', href: '/pricing' },
        { label: 'About', href: '/about' },
        { label: 'Insights', href: '/blog' },
        { label: 'Contact', href: '/contact' },
      ],
    },
    {
      heading: 'What we build',
      links: [
        { label: 'CRM', href: '/services/crm' },
        { label: 'ERP', href: '/services/erp' },
        { label: 'Management tools', href: '/services/management-tools' },
        { label: 'Project platforms', href: '/services/project-platforms' },
        { label: 'Websites & web apps', href: '/services/websites' },
      ],
    },
    {
      heading: 'Get started',
      links: [
        { label: 'Pricing', href: '/pricing' },
        { label: 'How we work', href: '/process' },
        { label: 'About', href: '/about' },
        { label: 'Start a project', href: '/contact' },
      ],
    },
  ],
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
};

export const testimonials: Testimonial[] = [];

// Organizations the team has worked with (real, owner-approved, a mix of
// clients and partners), kept as a deliberate exception and framed as "worked
// with", not "clients". Entries with a `logo` render as an image (files in
// public/logos); the rest render as wordmarks. `darkBg` marks a light logo
// that needs a dark chip to be visible.
export type ClientLogo = { name: string; logo?: string; darkBg?: boolean };
export const clientLogos: ClientLogo[] = [
  { name: 'Santos FC', logo: '/logos/santos.png' },
  { name: 'Sky HDTV', logo: '/logos/sky.png' },
  { name: 'Tecnisa', logo: '/logos/tecnisa.png', darkBg: true },
  { name: 'ESPM', logo: '/logos/espm.png' },
  { name: 'APAS', logo: '/logos/apas.png' },
  { name: 'Ministério da Educação', logo: '/logos/ministerio.png' },
  { name: 'Xertica', logo: '/logos/xertica.png' },
  { name: 'Brasoftware', logo: '/logos/brasoftware.png' },
  { name: 'CREA-SP' },
  { name: 'Finep' },
  { name: 'LCO Invest' },
  { name: 'Paraná Educação' },
  { name: 'Philipeia' },
  { name: 'Boom' },
  { name: 'LHH' },
  { name: 'Autodoc' },
  { name: 'Pilotís Brasília' },
  { name: 'Fivedev' },
  { name: 'RHC Solutions' },
  { name: '4One' },
];
