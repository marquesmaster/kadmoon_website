import nodemailer from 'nodemailer';
import { siteConfig } from './site';

// Every outbound email call is bounded so a slow or unreachable provider can
// never hang the request (or a background task) indefinitely. Without this, a
// blocked route to the mail API stalls the whole submission.
const MAIL_TIMEOUT_MS = 10_000;
const SMTP_TIMEOUTS = { connectionTimeout: 10_000, greetingTimeout: 10_000, socketTimeout: 15_000 };

function mailFetch(url: string, init: RequestInit): Promise<Response> {
  return fetch(url, { ...init, signal: AbortSignal.timeout(MAIL_TIMEOUT_MS) });
}

// Outbound mail may only leave from an address on the company domain. If the
// SMTP account or the From address is on any other domain (for example a
// personal mailbox left in .env), the send is skipped: a prospect must never
// receive mail from a non-company address. The address itself is not logged.
const COMPANY_DOMAIN = siteConfig.email.split('@')[1].toLowerCase();

function onCompanyDomain(address: string): boolean {
  const m = address.match(/<([^>]+)>/);
  const bare = (m ? m[1] : address).trim().toLowerCase();
  return bare.endsWith(`@${COMPANY_DOMAIN}`);
}

function senderAllowed(channel: string, ...addresses: string[]): boolean {
  if (addresses.every(onCompanyDomain)) return true;
  console.warn(`[mailer] ${channel} skipped: sender is not on ${COMPANY_DOMAIN}. Fix SMTP_USER / CONTACT_FROM.`);
  return false;
}

type Lead = {
  name: string;
  email?: string;
  company: string;
  size?: string;
  need?: string;
  message: string;
  /** Language of the page the form was sent from. */
  lang?: 'en' | 'fr';
};

function bodyText(lead: Lead): string {
  return [
    `New project inquiry from kadmoon.com`,
    ``,
    `Name:    ${lead.name}`,
    `Email:   ${lead.email || '(not provided)'}`,
    `Company: ${lead.company}`,
    `Size:    ${lead.size || '(not provided)'}`,
    `Need:    ${lead.need || '(not provided)'}`,
    `Language: ${lead.lang === 'fr' ? 'French (sent from /fr)' : 'English'}`,
    ``,
    `Message:`,
    lead.message,
  ].join('\n');
}

/**
 * Sends the lead notification. Prefers Resend (RESEND_API_KEY) over SMTP.
 * If neither is configured it is a no-op that returns false, so the lead is
 * still stored and the request still succeeds.
 *
 * Resend: RESEND_API_KEY, CONTACT_TO, CONTACT_FROM (a verified-domain sender).
 * SMTP:   SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_SECURE, CONTACT_TO,
 *         CONTACT_FROM.
 */
export async function sendLeadEmail(lead: Lead): Promise<boolean> {
  const to = process.env.CONTACT_TO || 'commercial@kadmoon.com';
  const subject = `New lead: ${lead.company} (${lead.need || 'inquiry'})`;
  const text = bodyText(lead);

  // Web3Forms is not called from here: it refuses server-side calls (HTTP 403).
  // The browser submits to it after /api/contact accepts the lead (see
  // components/ContactForm.tsx). Resend and SMTP below are independent channels.

  // 1) Resend.
  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    const from = process.env.CONTACT_FROM || 'Kadmoon Website <commercial@kadmoon.com>';
    if (!senderAllowed('lead email (resend)', from)) return false;
    const res = await mailFetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to,
        subject,
        text,
        ...(lead.email ? { reply_to: lead.email } : {}),
      }),
    });
    if (!res.ok) {
      // Surface only the HTTP status, never the key or response body.
      throw new Error(`resend_http_${res.status}`);
    }
    console.info('[mailer] lead email accepted by resend');
    return true;
  }

  // 2) SMTP fallback.
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (host && user && pass) {
    const port = Number(process.env.SMTP_PORT || 587);
    const secure = (process.env.SMTP_SECURE || (port === 465 ? 'true' : 'false')) === 'true';
    const from = process.env.CONTACT_FROM || `Kadmoon Website <${user}>`;
    if (!senderAllowed('lead email (smtp)', from, user)) return false;
    const transporter = nodemailer.createTransport({ host, port, secure, auth: { user, pass }, ...SMTP_TIMEOUTS });
    await transporter.sendMail({ from, to, subject, text, replyTo: lead.email || undefined });
    console.info('[mailer] lead email accepted by smtp');
    return true;
  }

  console.warn('[mailer] No email provider configured. Lead saved but no email sent.');
  return false;
}

/**
 * Auto-reply to the prospect who submitted the form: sends the overview
 * PDF and the link to book a call. Best-effort; returns false
 * if no provider is configured or no prospect email is present. Never sends the
 * lead's data anywhere but back to their own address.
 *
 * Uses Resend (RESEND_API_KEY) if set, otherwise SMTP. Web3Forms is skipped
 * because its free tier only emails the account owner, not arbitrary prospects.
 */
export async function sendProspectAutoReply(lead: Lead): Promise<boolean> {
  if (!lead.email) return false;

  const deckUrl = `${siteConfig.url}/kadmoon-overview.pdf`;
  const bookingUrl = siteConfig.bookingUrl;
  const fr = lead.lang === 'fr';
  const first = lead.name.split(' ')[0];
  // The overview PDF exists in English only, so the French reply says so.
  const copy = fr
    ? {
        subject: 'Votre projet de logiciel sur mesure, Kadmoon',
        hello: first ? `Bonjour ${first},` : 'Bonjour,',
        intro:
          'Merci d\'avoir écrit à Kadmoon. Nous sommes une entreprise américaine de logiciels sur mesure qui sert les États-Unis et le Canada. Des spécialistes séniors construisent des systèmes complets (CRM, ERP, opérations et Web) autour du fonctionnement de votre entreprise, en deux mois au plus et selon une portée fixe. Après le lancement, chaque système fonctionne par abonnement mensuel.',
        book: 'Réserver un appel de 30 minutes',
        overview: 'Voir la présentation (PDF, en anglais)',
        ask: `Dites-nous ce que ${lead.company} veut faire construire et comment votre équipe travaille aujourd'hui. Nous vous reviendrons avec une prochaine étape claire et une portée définie.`,
        bye: 'À bientôt,',
        team: 'L\'équipe Kadmoon',
        site: `${siteConfig.url}/fr`,
      }
    : {
        subject: 'Your custom software project, Kadmoon',
        hello: `Hi ${first || 'there'},`,
        intro:
          'Thanks for reaching out to Kadmoon. We are a US custom software company serving the United States and Canada. Senior specialists build complete CRM, ERP, operations and web systems around how your business runs, in up to two months and with a fixed scope. After launch each system runs as a monthly subscription.',
        book: 'Book a 30-minute call',
        overview: 'View the overview (PDF)',
        ask: `Tell us what ${lead.company} needs built and how your team works today, and we will come back with a clear next step and a defined scope.`,
        bye: 'Talk soon,',
        team: 'The Kadmoon team',
        site: siteConfig.url,
      };
  const subject = copy.subject;

  const text = [
    copy.hello,
    ``,
    copy.intro,
    ``,
    `${copy.overview}: ${deckUrl}`,
    `${copy.book}: ${bookingUrl}`,
    ``,
    copy.ask,
    ``,
    copy.bye,
    copy.team,
    copy.site,
  ].join('\n');

  const html = `<div style="font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;color:#10152A;max-width:560px;line-height:1.55">
    <p>${copy.hello}</p>
    <p>${copy.intro}</p>
    <p style="margin:26px 0">
      <a href="${bookingUrl}" style="background:#E11D48;color:#fff;text-decoration:none;font-weight:600;padding:13px 22px;border-radius:999px;display:inline-block">${copy.book} &rarr;</a>
      &nbsp;&nbsp;
      <a href="${deckUrl}" style="color:#10152A;font-weight:600">${copy.overview}</a>
    </p>
    <p>${copy.ask}</p>
    <p style="margin-top:24px">${copy.bye}<br/>${copy.team}<br/><a href="${copy.site}" style="color:#5B6470">${copy.site.replace('https://', '')}</a></p>
  </div>`;

  // Resend.
  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    const from = process.env.CONTACT_FROM || 'Kadmoon <commercial@kadmoon.com>';
    if (!senderAllowed('auto-reply (resend)', from)) return false;
    const res = await mailFetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${resendKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from, to: lead.email, subject, text, html }),
    });
    if (!res.ok) throw new Error(`resend_http_${res.status}`);
    return true;
  }

  // SMTP.
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (host && user && pass) {
    const port = Number(process.env.SMTP_PORT || 587);
    const secure = (process.env.SMTP_SECURE || (port === 465 ? 'true' : 'false')) === 'true';
    const from = process.env.CONTACT_FROM || `Kadmoon <${user}>`;
    if (!senderAllowed('auto-reply (smtp)', from, user)) return false;
    const transporter = nodemailer.createTransport({ host, port, secure, auth: { user, pass }, ...SMTP_TIMEOUTS });
    await transporter.sendMail({ from, to: lead.email, subject, text, html });
    return true;
  }

  return false;
}
