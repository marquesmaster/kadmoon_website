// Search Console and IndexNow automation, run daily by
// .github/workflows/search-console.yml (or by hand: node scripts/search-console.mjs).
//
// 1. Submits the sitemaps to Search Console (Sitemaps API).
// 2. Inspects every URL of the sitemap (URL Inspection API, read only) and
//    writes a report of the pages that are not indexed yet, in priority order.
//    That list is the queue for "Request indexing", which has no API.
// 3. Sends the URLs changed in the last days to IndexNow (Bing and others).
//
// Environment:
//   GSC_SERVICE_ACCOUNT_JSON  service account key (JSON). Without it, steps 1 and 2 are skipped.
//   GSC_SITE                  Search Console property, default "sc-domain:kadmoon.com".
//   SITE_URL                  default "https://kadmoon.com".
//   INSPECT_LIMIT             URLs to inspect per run, default 1500 (Google allows 2,000 a day).
//   INDEXNOW_DAYS             changes from the last N days go to IndexNow, default 2. 0 turns it off.
//   REPORT_DIR                default "search-console-report".
import { createSign } from 'node:crypto';
import { appendFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const SITE_URL = process.env.SITE_URL ?? 'https://kadmoon.com';
const GSC_SITE = process.env.GSC_SITE ?? 'sc-domain:kadmoon.com';
const INSPECT_LIMIT = Number(process.env.INSPECT_LIMIT ?? 1500);
const INDEXNOW_DAYS = Number(process.env.INDEXNOW_DAYS ?? 2);
const REPORT_DIR = process.env.REPORT_DIR ?? 'search-console-report';
const SITEMAPS = [`${SITE_URL}/sitemap.xml`, `${SITE_URL}/sitemap-legacy.xml`];
// Public by design: IndexNow checks that the same key is served at /<key>.txt.
const INDEXNOW_KEY = 'f9c2d0442dbe04da49b4579e5d87d2f0';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const log = (...a) => console.log(...a);
const summary = (text) => process.env.GITHUB_STEP_SUMMARY && appendFileSync(process.env.GITHUB_STEP_SUMMARY, text + '\n');

async function accessToken(key) {
  const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
  const now = Math.floor(Date.now() / 1000);
  const unsigned = `${b64({ alg: 'RS256', typ: 'JWT' })}.${b64({
    iss: key.client_email,
    scope: 'https://www.googleapis.com/auth/webmasters',
    aud: 'https://oauth2.googleapis.com/token',
    iat: now,
    exp: now + 3600,
  })}`;
  const signature = createSign('RSA-SHA256').update(unsigned).sign(key.private_key, 'base64url');
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: `${unsigned}.${signature}`,
    }),
  });
  if (!res.ok) throw new Error(`OAuth token: ${res.status} ${await res.text()}`);
  return (await res.json()).access_token;
}

async function sitemapEntries(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url}: ${res.status}`);
  const xml = await res.text();
  return [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, u]) => ({
    loc: u.match(/<loc>([^<]+)<\/loc>/)?.[1],
    lastmod: u.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1] ?? '',
    priority: Number(u.match(/<priority>([^<]+)<\/priority>/)?.[1] ?? 0.5),
  }));
}

async function submitSitemaps(token) {
  for (const sm of SITEMAPS) {
    const res = await fetch(
      `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(GSC_SITE)}/sitemaps/${encodeURIComponent(sm)}`,
      { method: 'PUT', headers: { Authorization: `Bearer ${token}` } },
    );
    log(`sitemap ${sm}: ${res.ok ? 'submitted' : `${res.status} ${await res.text()}`}`);
    if (!res.ok) process.exitCode = 1;
  }
}

async function inspect(token, entries) {
  const rows = [];
  for (const [i, e] of entries.slice(0, INSPECT_LIMIT).entries()) {
    const res = await fetch('https://searchconsole.googleapis.com/v1/urlInspection/index:inspect', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ inspectionUrl: e.loc, siteUrl: GSC_SITE }),
    });
    if (res.status === 429) {
      log('URL Inspection quota reached, stopping at', i);
      break;
    }
    if (!res.ok) {
      rows.push({ ...e, verdict: 'ERROR', coverage: `${res.status}`, crawled: '' });
      continue;
    }
    const r = (await res.json()).inspectionResult?.indexStatusResult ?? {};
    rows.push({ ...e, verdict: r.verdict ?? '', coverage: r.coverageState ?? '', crawled: r.lastCrawlTime ?? '' });
    await sleep(150); // stays under the 600 requests a minute limit
  }
  return rows;
}

function report(rows) {
  mkdirSync(REPORT_DIR, { recursive: true });
  const csv = ['url,verdict,coverage,last_crawl,lastmod,priority']
    .concat(rows.map((r) => [r.loc, r.verdict, r.coverage, r.crawled, r.lastmod, r.priority].map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')))
    .join('\n');
  writeFileSync(`${REPORT_DIR}/inspection.csv`, csv + '\n');

  const pending = rows
    .filter((r) => r.verdict !== 'PASS')
    .sort((a, b) => b.priority - a.priority || (a.lastmod < b.lastmod ? 1 : -1));
  const indexed = rows.length - pending.length;
  const lines = [
    `# Search Console: ${indexed} of ${rows.length} inspected URLs indexed`,
    '',
    `${pending.length} not indexed. Request indexing in this order (URL Inspection, "Request indexing"):`,
    '',
    '| URL | Status | Last crawl |',
    '| --- | --- | --- |',
    ...pending.map((r) => `| ${r.loc} | ${r.coverage || r.verdict} | ${r.crawled ? r.crawled.slice(0, 10) : 'never'} |`),
  ];
  writeFileSync(`${REPORT_DIR}/not-indexed.md`, lines.join('\n') + '\n');
  writeFileSync(`${REPORT_DIR}/request-indexing.txt`, pending.map((r) => r.loc).join('\n') + '\n');
  summary(lines.slice(0, 30 + 6).join('\n'));
  log(`indexed ${indexed} of ${rows.length}; report in ${REPORT_DIR}/`);
}

async function indexNow(entries) {
  if (!INDEXNOW_DAYS) return;
  const since = new Date(Date.now() - INDEXNOW_DAYS * 864e5).toISOString().slice(0, 10);
  const urls = entries.filter((e) => e.lastmod.slice(0, 10) >= since).map((e) => e.loc);
  if (!urls.length) return log('IndexNow: no changes in the last', INDEXNOW_DAYS, 'days');
  const host = new URL(SITE_URL).host;
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host, key: INDEXNOW_KEY, keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`, urlList: urls.slice(0, 10000) }),
  });
  log(`IndexNow: ${urls.length} URLs, ${res.status}`);
  summary(`IndexNow: sent ${urls.length} URLs changed since ${since} (HTTP ${res.status}).`);
}

const entries = await sitemapEntries(`${SITE_URL}/sitemap.xml`);
log(`sitemap: ${entries.length} URLs`);
await indexNow(entries);

if (!process.env.GSC_SERVICE_ACCOUNT_JSON) {
  log('GSC_SERVICE_ACCOUNT_JSON not set: skipping sitemap submission and URL inspection');
  summary('Search Console steps skipped: the GSC_SERVICE_ACCOUNT_JSON secret is not set.');
} else {
  const token = await accessToken(JSON.parse(process.env.GSC_SERVICE_ACCOUNT_JSON));
  await submitSitemaps(token);
  report(await inspect(token, entries));
}
