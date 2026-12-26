export const siteConfig = {
  name: 'Kadmoon, Inc.',
  legalName: 'Kadmoon, Inc.',
  shortName: 'Kadmoon',
  url: 'https://kadmoon.com',
  email: 'commercial@kadmoon.com',
  // No public operating city: Kadmoon is a remote, nationwide service-area
  // business. Texas is the state of incorporation (the legal home state), used
  // for governing law and as the structured-data region. `city` is intentionally
  // empty so no specific city is claimed; the structured data omits locality.
  city: '',
  region: 'Texas',
  regionCode: 'TX',
  country: 'United States',
  /** Countries the company serves (owner's decision): the United States and Canada. */
  areaServed: ['United States', 'Canada'],
  countryCode: 'US',
  // --- Business location / NAP (Name, Address, Phone) ---
  // Fill these with REAL, verifiable data once the US address and phone exist.
  // Empty fields are omitted from the structured data, so nothing fake is
  // emitted. Kadmoon serves clients remotely (a service-area business), so a
  // precise street address can stay hidden on Google Business Profile after
  // verification; set streetAddress here only if you list a real, staffed
  // location and want it public. Keep these consistent with the Google
  // Business Profile listing (same name, address, and phone everywhere).
  phone: '+14695728914', // owner-provided, E.164 (used in tel: links and structured data)
  phoneDisplay: '+1 (469) 572-8914',
  streetAddress: '',
  postalCode: '',
  latitude: '', // e.g. '30.2672'
  longitude: '', // e.g. '-97.7431'
  openingHours: '', // e.g. 'Mo-Fr 09:00-17:00'
  foundingYear: '', // e.g. '2025'
  // Google Business Profile / Google Maps URL. Added to sameAs once the
  // listing is live, which links the site and the profile as one entity.
  googleBusinessUrl: '',
  defaultTitle: 'Kadmoon | Custom Software Development Company',
  titleTemplate: '%s | Kadmoon',
  // Kept to 120-160 chars, no em dashes (SEO + humanizer).
  description:
    'A US custom software development company serving the United States and Canada. Senior specialists ship complete systems in up to two months.',
  ogImageAlt: 'Kadmoon: custom software, built to run your business.',
  keywords: [
    'custom software development',
    'custom software company',
    'software on demand',
    'custom CRM development',
    'custom ERP development',
    'internal tools development',
    'web application development',
    'AI software development',
    'fixed scope software',
    'bespoke software',
    'product engineering',
    'US software development company',
  ],
  // Microsoft Bookings link for the "Book a 30-minute call" CTA. External, so
  // the Button opens it in a new tab.
  bookingUrl:
    'https://bookings.cloud.microsoft/bookwithme/user/bb0e37d3d20746d7b15e564c13e975d7@bradata.ai/meetingtype/J_2CbJwQKEC6nC9_gdFagg2?anonymous&ismsaljsauthenabled&ep=mlink',
  // The contact form posts to the site's own secure API route.
  contactApi: '/api/contact',
  // Sales presentation served from /public, emailed to prospects on submit.
  presentationUrl: '/kadmoon-overview.pdf',
  // Google Tag Manager container id. Public value; overridable via env.
  gtmId: process.env.NEXT_PUBLIC_GTM_ID || 'GTM-WK2T78RK',
  // Social profiles. Fill these in as they go live; empty ones are not
  // rendered. Adding them improves entity/SEO signals (sameAs in JSON-LD).
  socials: {
    linkedin: 'https://www.linkedin.com/company/kadmoon/',
    instagram: 'https://www.instagram.com/kadmoonusa/',
    x: '',
    github: '',
  } as Record<string, string>,
};

export type SiteConfig = typeof siteConfig;

/**
 * Companies of the Bradata group (owner-provided names, descriptions and
 * canonical URLs). Bradata is the parent company. Used in the footer, on
 * /about and in the Organization JSON-LD. Kadmoon itself is not listed.
 * Key4T has no description on purpose: none was provided.
 */
export const groupCompanies = [
  { name: 'Bradata', description: 'custom software development', url: 'https://bradata.com.br', parent: true },
  { name: 'Cyberwalk', description: 'IT staffing in every area', url: 'https://cyberwalk.com.br', parent: false },
  { name: 'Key4T', description: '', url: 'https://key4t.com.br', parent: false },
];

export function groupAnchor(c: { name: string; description: string }): string {
  return c.description ? `${c.name}, ${c.description}` : c.name;
}
