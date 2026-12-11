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

type Lead = {
  name: string;
  email?: string;
  company: string;
  size?: string;
  need?: string;
  message: string;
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
    ``,
    `Message:`,
    lead.message,
  ].join('\n');
}

async function sendViaWeb3Forms(web3Key: string, subject: string, lead: Lead): Promise<void> {
  const res = await mailFetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: web3Key,
      subject,
      from_name: 'Kadmoon Website',
      // Web3Forms uses `email` as the reply-to, so a reply reaches the lead.
      ...(lead.email ? { email: lead.email, replyto: lead.email } : {}),
      name: lead.name,
      company: lead.company,
      size: lead.size || '(not provided)',
      need: lead.need || '(not provided)',
      message: lead.message,
    }),
  });
  if (!res.ok) throw new Error(`web3forms_http_${res.status}`);
  // Web3Forms reports rejections in the JSON body, and an edge block can
  // answer with an HTML page, so a 2xx status alone does not prove delivery.
  const result = (await res.json().catch(() => null)) as { success?: boolean } | null;
  if (!result || result.success !== true) {
    throw new Error(result ? 'web3forms_rejected' : 'web3forms_non_json_response');
  }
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

  // 1) Web3Forms (preferred). The access key stays server-side and is never
  // exposed to the browser; Web3Forms emails the recipient tied to the key.
  const web3Key = process.env.WEB3FORMS_ACCESS_KEY;
  if (web3Key) {
    try {
      await sendViaWeb3Forms(web3Key, subject, lead);
      console.info('[mailer] lead email accepted by web3forms');
      return true;
    } catch (err) {
      // Web3Forms can refuse calls made from a server (HTTP 403). Do not lose
      // the notification: log the coded reason and fall through to the next
      // configured provider. Rethrow only when there is no other provider.
      const hasFallback =
        Boolean(process.env.RESEND_API_KEY) ||
        Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
      if (!hasFallback) throw err;
      console.error(
        '[mailer] web3forms failed, trying next provider:',
        err instanceof Error ? err.message : 'unknown',
      );
    }
  }

  // 2) Resend.
  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    const from = process.env.CONTACT_FROM || 'Kadmoon Website <commercial@kadmoon.com>';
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

  // 3) SMTP fallback.
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (host && user && pass) {
    const port = Number(process.env.SMTP_PORT || 587);
    const secure = (process.env.SMTP_SECURE || (port === 465 ? 'true' : 'false')) === 'true';
    const from = process.env.CONTACT_FROM || `Kadmoon Website <${user}>`;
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
  const first = lead.name.split(' ')[0] || 'there';
  const subject = 'Your custom software project, Kadmoon';

  const text = [
    `Hi ${first},`,
    ``,
    `Thanks for reaching out to Kadmoon. We are a US custom software company.`,
    `Senior specialists build complete CRM, ERP, operations and web systems`,
    `around how your business runs, in up to two months and with a fixed`,
    `scope. You own the code.`,
    ``,
    `Overview: ${deckUrl}`,
    `Book a 30-minute call: ${bookingUrl}`,
    ``,
    `Tell us what ${lead.company} needs built and how your team works today,`,
    `and we will come back with a clear next step and a defined scope.`,
    ``,
    `Talk soon,`,
    `The Kadmoon team`,
    `${siteConfig.url}`,
  ].join('\n');

  const html = `<div style="font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;color:#10152A;max-width:560px;line-height:1.55">
    <p>Hi ${first},</p>
    <p>Thanks for reaching out to Kadmoon. We are a US custom software company. Senior specialists build complete CRM, ERP, operations and web systems around how your business runs, in up to two months and with a fixed scope. You own the code.</p>
    <p style="margin:26px 0">
      <a href="${bookingUrl}" style="background:#E11D48;color:#fff;text-decoration:none;font-weight:600;padding:13px 22px;border-radius:999px;display:inline-block">Book a 30-minute call &rarr;</a>
      &nbsp;&nbsp;
      <a href="${deckUrl}" style="color:#10152A;font-weight:600">View the overview (PDF)</a>
    </p>
    <p>Tell us what ${lead.company} needs built and how your team works today, and we will come back with a clear next step and a defined scope.</p>
    <p style="margin-top:24px">Talk soon,<br/>The Kadmoon team<br/><a href="${siteConfig.url}" style="color:#5B6470">${siteConfig.url.replace('https://', '')}</a></p>
  </div>`;

  // Resend.
  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    const from = process.env.CONTACT_FROM || 'Kadmoon <commercial@kadmoon.com>';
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
    const transporter = nodemailer.createTransport({ host, port, secure, auth: { user, pass }, ...SMTP_TIMEOUTS });
    await transporter.sendMail({ from, to: lead.email, subject, text, html });
    return true;
  }

  return false;
}
