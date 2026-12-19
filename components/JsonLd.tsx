import { deep } from '@/lib/i18n/server';
import { siteConfig } from '@/lib/site';

export function Ld({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(deep(data)) }} />;
}

/** Organization, ProfessionalService and WebSite structured data. */
export function JsonLd() {
  // Optional NAP fields are included only when set, so nothing fake is emitted.
  const phone = siteConfig.phone ? { telephone: siteConfig.phone } : {};
  const founding = siteConfig.foundingYear ? { foundingDate: siteConfig.foundingYear } : {};
  const sameAs = [siteConfig.googleBusinessUrl, ...Object.values(siteConfig.socials)].filter(Boolean);
  const address = {
    '@type': 'PostalAddress',
    ...(siteConfig.streetAddress ? { streetAddress: siteConfig.streetAddress } : {}),
    ...(siteConfig.postalCode ? { postalCode: siteConfig.postalCode } : {}),
    ...(siteConfig.city ? { addressLocality: siteConfig.city } : {}),
    addressRegion: siteConfig.regionCode,
    addressCountry: siteConfig.countryCode,
  };

  const organization = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.legalName,
    alternateName: siteConfig.shortName,
    url: siteConfig.url,
    email: siteConfig.email,
    ...phone,
    ...founding,
    description: siteConfig.description,
    address,
    areaServed: siteConfig.areaServed.map((name) => ({ '@type': 'Country', name })),
    knowsAbout: [
      'Custom software development',
      'CRM development',
      'ERP development',
      'Internal tools',
      'Web application development',
      'SharePoint development',
      'Power Apps development',
      'Power Automate',
      'IT staff augmentation',
      'Dedicated software developers',
      'vCISO services',
      'SOC 2 readiness',
      'HIPAA compliance',
      'ISO 27001 implementation',
      'Penetration testing',
      'AI customer service agents',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      email: siteConfig.email,
      ...phone,
      contactType: 'sales',
      areaServed: ['US', 'CA'],
      availableLanguage: 'English',
    },
    ...(sameAs.length ? { sameAs } : {}),
    // Bradata is the parent company; the other entries are companies of the
    // same group. They are separate entities, so they are not in sameAs.
    parentOrganization: {
      '@type': 'Organization',
      name: 'Bradata',
      url: 'https://bradata.com.br',
      subOrganization: [
        { '@type': 'Organization', name: 'Cyberwalk', url: 'https://cyberwalk.com.br' },
        { '@type': 'Organization', name: 'Key4T', url: 'https://key4t.com.br' },
        { '@type': 'Organization', name: siteConfig.shortName, url: siteConfig.url },
      ],
    },
  };

  const business = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${siteConfig.url}/#business`,
    name: siteConfig.legalName,
    url: siteConfig.url,
    email: siteConfig.email,
    image: `${siteConfig.url}/opengraph-image`,
    description: siteConfig.description,
    ...phone,
    ...founding,
    address,
    areaServed: siteConfig.areaServed.map((name) => ({ '@type': 'Country', name })),
    knowsLanguage: 'en-US',
    ...(sameAs.length ? { sameAs } : {}),
  };

  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteConfig.url}/#website`,
    url: siteConfig.url,
    name: siteConfig.name,
    description: siteConfig.description,
    publisher: { '@id': `${siteConfig.url}/#business` },
    inLanguage: 'en-US',
  };

  return (
    <>
      <Ld data={organization} />
      <Ld data={business} />
      <Ld data={website} />
    </>
  );
}
