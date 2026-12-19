// French version: maintenance of the dictionary in lib/i18n/fr.
//
//   I18N_COLLECT=/tmp/missing.jsonl npm run build
//       writes every string rendered on a French page that has no French entry
//       (and <file>.client: the strings rendered by client components).
//   node scripts/i18n.mjs missing /tmp/missing.jsonl
//       lists those strings, to translate into a file of lib/i18n/fr.
//   node scripts/i18n.mjs client [/tmp/missing.jsonl.client]
//       rewrites lib/i18n/fr-client.json, the part of the dictionary that is
//       shipped to the browser for the client components.
//   node scripts/i18n.mjs check
//       fails when fr-client.json is out of date or an entry breaks a text rule.
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';

const DIR = 'lib/i18n/fr';
const CLIENT_KEYS = 'lib/i18n/client-keys.json';
const CLIENT_OUT = 'lib/i18n/fr-client.json';
// Client components, and the data files whose names and labels they show.
const CLIENT_FILES = ['ContactForm', 'CookieConsent', 'FloatingContact', 'MobileMenu', 'Showcase', 'SiteSwitch'].map((n) => `components/${n}.tsx`);
const DATA_FILES = ['lib/content.ts', 'lib/services.ts', 'lib/solutions.ts', 'lib/teams.ts'];

const readJson = (file) => JSON.parse(readFileSync(file, 'utf8'));
const lines = (file) => (existsSync(file) ? readFileSync(file, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)) : []);

function dictionary() {
  const dict = {};
  for (const f of readdirSync(DIR).filter((f) => f.endsWith('.json')).sort()) Object.assign(dict, readJson(`${DIR}/${f}`));
  return dict;
}

const literals = (src) => [...src.matchAll(/'((?:[^'\\\n]|\\.)+)'/g)].map((m) => m[1].replace(/\\'/g, "'"));

function clientDictionary(extra = []) {
  const dict = dictionary();
  const keys = new Set([...(existsSync(CLIENT_KEYS) ? readJson(CLIENT_KEYS) : []), ...extra]);
  for (const f of CLIENT_FILES) for (const s of literals(readFileSync(f, 'utf8'))) keys.add(s);
  // From the data files, only what the menu and the contact form show: names, labels and the form options.
  for (const f of DATA_FILES) {
    const src = readFileSync(f, 'utf8');
    for (const m of src.matchAll(/\b(?:name|label): '((?:[^'\\\n]|\\.)+)'/g)) keys.add(m[1].replace(/\\'/g, "'"));
    const options = src.match(/export const contactOptions = \{[\s\S]*?\n\};/);
    if (options) literals(options[0]).forEach((x) => keys.add(x));
  }
  // The captions of the home showcase live in the screens file.
  for (const l of readFileSync('components/screens.tsx', 'utf8').split('\n')) if (l.includes("line: '")) literals(l).forEach((x) => keys.add(x));
  const used = [...keys].filter((k) => dict[k]).sort();
  return { keys: used, dict: Object.fromEntries(used.map((k) => [k, dict[k]])) };
}

const [mode, file] = process.argv.slice(2);
if (mode === 'missing') {
  const dict = dictionary();
  const french = new Set(Object.values(dict));
  const missing = [...new Set(lines(file))].filter((k) => !dict[k] && !french.has(k) && !/@|https?:\/\//.test(k));
  console.log(JSON.stringify(missing, null, 1));
  console.error(`${missing.length} strings without a French entry`);
} else if (mode === 'client') {
  const { keys, dict } = clientDictionary(file ? lines(file) : []);
  writeFileSync(CLIENT_KEYS, `${JSON.stringify(keys, null, 1)}\n`);
  writeFileSync(CLIENT_OUT, `${JSON.stringify(dict, null, 1)}\n`);
  console.log(`${CLIENT_OUT}: ${keys.length} strings`);
} else if (mode === 'check') {
  const problems = [];
  const dict = dictionary();
  if (JSON.stringify(clientDictionary().dict) !== JSON.stringify(readJson(CLIENT_OUT))) {
    problems.push(`${CLIENT_OUT} is out of date: run "node scripts/i18n.mjs client"`);
  }
  for (const [en, fr] of Object.entries(dict)) {
    if (/[\u2013\u2014]/.test(fr)) problems.push(`dash in: ${fr}`);
    if (fr !== fr.trim()) problems.push(`leading or trailing space in: ${JSON.stringify(fr)}`);
    if (dict[fr] && dict[fr] !== fr && fr !== en) problems.push(`"${fr}" is a French entry and also an English key with another translation`);
  }
  problems.forEach((p) => console.error(p));
  console.log(`${Object.keys(dict).length} entries, ${problems.length} problems`);
  process.exit(problems.length ? 1 : 0);
} else {
  console.error('usage: node scripts/i18n.mjs missing <file> | client [file] | check');
  process.exit(1);
}
