// Submits every URL in the live sitemap to IndexNow (Bing, Yandex and partners).
// Run after a deploy: npm run indexnow
// The key is public by design: it is served at /<key>.txt to prove ownership.
const SITE = process.env.SITE_URL || 'https://kadmoon.com';
const KEY = '29c89c1438c238292a3e1e98a80d087c';

const host = new URL(SITE).host;
const xml = await (await fetch(`${SITE}/sitemap.xml`)).text();
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (!urls.length) throw new Error('No URLs found in the sitemap');

const keyCheck = await fetch(`${SITE}/${KEY}.txt`);
if (!keyCheck.ok) throw new Error(`Key file not reachable at ${SITE}/${KEY}.txt (${keyCheck.status}). Deploy first.`);

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: urls }),
});
console.log(`Submitted ${urls.length} URLs to IndexNow: HTTP ${res.status}`);
if (!res.ok && res.status !== 202) process.exit(1);
