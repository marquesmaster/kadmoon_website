import { NextResponse } from 'next/server';
import crypto from 'node:crypto';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { rateLimit } from '@/lib/rate-limit';
import { sendLeadEmail, sendProspectAutoReply } from '@/lib/mailer';
import { sendToSuite, toSuiteLead } from '@/lib/suite-intake';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// Strict input contract. Anything outside this is rejected before it touches
// the database. Prisma parameterizes queries, so there is no SQL injection
// surface; these bounds mainly stop oversized/garbage payloads and abuse.
const schema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(200),
  company: z.string().trim().min(1).max(160),
  size: z.string().trim().max(60).optional().default(''),
  need: z.string().trim().max(60).optional().default(''),
  message: z.string().trim().min(1).max(5000),
  // Language of the page the form was sent from; sets the language of the auto-reply.
  lang: z.enum(['en', 'fr']).optional().default('en'),
  // Honeypot: accepted by the schema but checked below. If a bot fills it we
  // return a generic success and store nothing, so it learns nothing.
  company_website: z.string().max(200).optional(),
  // Timing trap: client stamps when the form became interactive.
  startedAt: z.number().optional(),
});

function clientIp(req: Request): string {
  const xff = req.headers.get('x-forwarded-for');
  if (xff) return xff.split(',')[0].trim();
  return req.headers.get('x-real-ip') || 'unknown';
}

function hashIp(ip: string): string {
  const salt = process.env.LEAD_IP_SALT || 'kadmoon-default-salt';
  return crypto.createHash('sha256').update(`${salt}:${ip}`).digest('hex').slice(0, 32);
}

// Generic success so probing tells an attacker nothing.
const ok = () => NextResponse.json({ ok: true });

// Success for an accepted lead. Carries the Web3Forms access key so the browser
// can deliver the notification email itself: Web3Forms refuses server-side
// calls, and its access key is public by design (it only allows submitting to
// the inbox tied to it). Honeypot and timing-trap hits never receive it.
const accepted = () => {
  const web3forms = process.env.WEB3FORMS_ACCESS_KEY;
  return NextResponse.json(web3forms ? { ok: true, web3forms } : { ok: true });
};

export async function POST(req: Request) {
  // Only accept JSON.
  const ctype = req.headers.get('content-type') || '';
  if (!ctype.includes('application/json')) {
    return NextResponse.json({ ok: false }, { status: 415 });
  }

  const ip = clientIp(req);
  const key = hashIp(ip);

  // Rate limit: 5 submissions per 10 minutes per IP.
  const rl = rateLimit(`contact:${key}`, { limit: 5, windowMs: 10 * 60 * 1000 });
  if (!rl.ok) {
    return NextResponse.json(
      { ok: false, error: 'rate_limited' },
      { status: 429, headers: { 'Retry-After': String(rl.retryAfterSec) } },
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: 'invalid' }, { status: 400 });
  }
  const data = parsed.data;

  // Honeypot tripped: pretend success, store nothing.
  if (data.company_website) return ok();

  // Timing trap: a real person needs at least a couple seconds. If the stamp
  // is missing or the submission is implausibly fast, drop it silently.
  if (data.startedAt && Date.now() - data.startedAt < 2500) return ok();

  // The lead payload every delivery channel reuses.
  const lead = {
    name: data.name,
    email: data.email,
    company: data.company,
    size: data.size,
    need: data.need,
    message: data.message,
    lang: data.lang,
  };
  const suiteLead = toSuiteLead(data, req.headers.get('referer'));

  // Persist the lead first. It is the durable record, and on this host the
  // database is local, so this is fast. Best-effort: if it fails we fall back to
  // email below. Log only a safe label, never the full error or submitted data.
  let persisted = false;
  try {
    await prisma.lead.create({
      data: {
        name: data.name,
        email: data.email,
        company: data.company,
        size: data.size || null,
        need: data.need || null,
        message: data.message,
        ipHash: key,
        userAgent: (req.headers.get('user-agent') || '').slice(0, 300),
      },
    });
    persisted = true;
  } catch (err) {
    console.error('[contact] lead persist failed:', safeErr(err));
  }

  // The lead is safely stored, so respond immediately and run every outbound
  // notification (CRM, lead email, auto-reply) in the background. This runtime
  // is a long-running Node server, so those finish after the response is sent.
  // This is what keeps the form fast: the submit never waits on email.
  if (persisted) {
    void dispatchNotifications(lead, suiteLead);
    return accepted();
  }

  // The database was unavailable. Fall back to email as the capture channel and
  // await it (with its own timeout), so we only report success if the lead
  // actually went somewhere.
  void sendToSuite(suiteLead).catch(() => {});
  let emailed = false;
  try {
    emailed = await sendLeadEmail(lead);
  } catch (err) {
    console.error('[contact] lead email failed:', mailErr(err));
  }
  void sendProspectAutoReply(lead).catch((err) => {
    console.error('[contact] auto-reply failed:', mailErr(err));
  });

  // Nothing captured the lead on the server. If Web3Forms is configured the
  // browser can still deliver it; otherwise tell the client so it shows the
  // fallback email.
  if (!emailed && !process.env.WEB3FORMS_ACCESS_KEY) {
    return NextResponse.json({ ok: false, error: 'server' }, { status: 500 });
  }
  return accepted();
}

// Deliver a lead that is already stored to every outbound channel. Each is
// independent and best-effort; a failure in one never affects the others or the
// HTTP response, which has already been sent. The mailer bounds its own calls
// with a timeout, so a stuck provider cannot keep these tasks alive forever.
async function dispatchNotifications(
  lead: Parameters<typeof sendLeadEmail>[0],
  suiteLead: ReturnType<typeof toSuiteLead>,
) {
  void sendToSuite(suiteLead).catch(() => {});
  try {
    await sendLeadEmail(lead);
  } catch (err) {
    // The mailer only throws its own coded messages (e.g. "resend_http_401")
    // or a transport error, never credentials or submitted data, so logging the
    // message is safe and makes provider failures diagnosable.
    console.error('[contact] lead email failed:', mailErr(err));
  }
  try {
    await sendProspectAutoReply(lead);
  } catch (err) {
    console.error('[contact] auto-reply failed:', mailErr(err));
  }
}

function mailErr(err: unknown): string {
  return err instanceof Error ? err.message : 'unknown';
}

// A short, safe error label (name + optional code). Never the message/data.
function safeErr(err: unknown): string {
  if (err instanceof Error) {
    const code = (err as { code?: string }).code;
    return code ? `${err.name}:${code}` : err.name;
  }
  return 'unknown';
}

// Any other method: not allowed.
export function GET() {
  return NextResponse.json({ ok: false }, { status: 405 });
}
