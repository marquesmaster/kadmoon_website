import { siteConfig } from '@/lib/site';

export const dynamic = 'force-static';

// llms.txt: a plain-text map of the site for LLMs / AI search engines.
// Spec: https://llmstxt.org/
export function GET() {
  const u = siteConfig.url;
  const lines: string[] = [
    `# ${siteConfig.legalName}`,
    '',
    `> ${siteConfig.description}`,
    '',
    `Kadmoon is a US custom-software company. A senior team of specialists with 10+ years in IT ships complete, production-grade systems in weeks, with advanced AI as part of the daily work. We build CRM, ERP, operations and internal tools, project and delivery platforms, and websites and web apps, each from a proven base and tailored to how the client works. Fixed scope and fixed price, from $20,000 to $100,000, delivered in up to two months, in the client's own environment, and the client owns the code.`,
    '',
    '## Key pages',
    `- [Home](${u}/): what we build, how we work, and the offer`,
    `- [What we build](${u}/services): CRM, ERP, management and internal tools, project platforms, websites and web apps`,
    `- [How we work](${u}/process): scope, design, build and ship, with a gate at every step`,
    `- [Pricing](${u}/pricing): fixed scope and fixed price, $20,000 to $100,000, up to two months`,
    `- [Work](${u}/cases): representative software builds`,
    `- [About](${u}/about): a senior US software team`,
    `- [Contact](${u}/contact): book a 30-minute call`,
    '',
    `- Contact: ${siteConfig.email}`,
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
