// Rebuilds public/brand from the logo used on the site (components/Logo.tsx).
// Run: node internal/brand/build.mjs (set PW_CHROME to a Chromium binary if needed)
import { chromium } from 'playwright';
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const out = path.join(root, 'public/brand');
const font = readFileSync(path.join(root, 'app/fonts/outfit-variable.woff2')).toString('base64');

const INK = '#0A0E1D';
const CRIMSON = '#E11D48';
const SOFT = '#FF5C7A';
const WHITE = '#FFFFFF';
const BLACK = '#000000';

// The monogram is drawn in a 42x44 box (viewBox 3.5 2 42 44 on the site).
const mark = ({ stem, arm = SOFT, leg = CRIMSON }) =>
  `<path d="M20.12 23 27.66 15.8 41.5 42H30.6Z" fill="${leg}"/>` +
  `<path d="M17 15.6 27.4 6h12.2L17 27.6Z" fill="${arm}"/>` +
  `<rect x="7.5" y="6" width="9.5" height="36" rx="2.2" fill="${stem}"/>`;

const fontCss = `<defs><style>@font-face{font-family:'Outfit';font-weight:100 900;src:url(data:font/woff2;base64,${font}) format('woff2')}</style></defs>`;
const svg = (w, h, body, defs = '') =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w * 2}" height="${h * 2}" role="img" aria-label="Kadmoon"><title>Kadmoon</title>${defs}${body}</svg>\n`;
const word = (x, y, size, fill, anchor = 'start') =>
  `<text x="${x}" y="${y}" font-family="Outfit, sans-serif" font-weight="400" font-size="${size}" letter-spacing="${(size * 0.14).toFixed(2)}" text-anchor="${anchor}" fill="${fill}">KADMOON</text>`;

const symbol = (c) => svg(512, 512, `<g transform="translate(256 256) scale(10) translate(-24.5 -24)">${mark(c)}</g>`);
const avatar = (bg, c) =>
  svg(512, 512, `<rect width="512" height="512" rx="120" fill="${bg}"/><g transform="translate(256 256) scale(7.4) translate(-24.5 -24)">${mark(c)}</g>`);
const horizontal = (c, text) =>
  svg(
    1260,
    300,
    `<g transform="translate(60 150) scale(4.4) translate(-7.5 -24)">${mark(c)}</g>${word(248, 205, 150, text)}`,
    fontCss,
  );
// Letter-spacing adds a trailing gap, so the centred word is shifted by half of it.
const vertical = (c, text) =>
  svg(
    720,
    420,
    `<g transform="translate(360 150) scale(5) translate(-24.5 -24)">${mark(c)}</g>${word(366, 365, 84, text, 'middle')}`,
    fontCss,
  );

const mono = (c) => ({ stem: c, arm: c, leg: c });
const files = {
  'kadmoon-symbol': symbol({ stem: INK }),
  'kadmoon-symbol-dark': symbol({ stem: WHITE }),
  'kadmoon-symbol-white': symbol(mono(WHITE)),
  'kadmoon-symbol-black': symbol(mono(BLACK)),
  'kadmoon-avatar': avatar(CRIMSON, mono(WHITE)),
  'kadmoon-avatar-dark': avatar(INK, { stem: WHITE }),
  'kadmoon-logo': horizontal({ stem: INK }, INK),
  'kadmoon-logo-dark': horizontal({ stem: WHITE }, WHITE),
  'kadmoon-logo-white': horizontal(mono(WHITE), WHITE),
  'kadmoon-logo-vertical': vertical({ stem: INK }, INK),
  'kadmoon-logo-vertical-dark': vertical({ stem: WHITE }, WHITE),
  'kadmoon-logo-vertical-white': vertical(mono(WHITE), WHITE),
};

const browser = await chromium.launch(
  process.env.PW_CHROME ? { executablePath: process.env.PW_CHROME } : {},
);
const page = await browser.newPage();
const png = async (name, markup, bg) => {
  await page.setContent(`<html><body style="margin:0;background:${bg ?? 'transparent'}"><div id="x" style="display:inline-block;line-height:0">${markup}</div></body></html>`);
  await page.evaluate(() => document.fonts.ready);
  await page.locator('#x').screenshot({ path: path.join(out, `${name}.png`), omitBackground: !bg });
};
for (const [name, markup] of Object.entries(files)) {
  writeFileSync(path.join(out, `${name}.svg`), markup);
  await png(name, markup);
}

// Preview sheet: every version on the background it is meant for.
const onDark = (n) => /dark|white/.test(n) || n === 'kadmoon-avatar';
const cells = Object.entries(files)
  .map(([n, m]) => {
    const h = n.includes('logo') && !n.includes('vertical') ? 60 : 120;
    return `<div style="background:${onDark(n) ? INK : '#F3F4F8'};padding:28px;border-radius:14px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;height:190px"><div style="height:${h}px;display:flex">${m.replace(/width="\d+" height="\d+"/, 'height="100%"')}</div><div style="font:13px sans-serif;color:${onDark(n) ? '#A7AEC6' : '#4B5166'}">${n}</div></div>`;
  })
  .join('');
await page.setViewportSize({ width: 1400, height: 900 });
await png('previa', `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:18px;padding:24px;width:1352px;background:#fff;line-height:1.2">${cells}</div>`, '#fff');
await browser.close();
console.log(`wrote ${Object.keys(files).length} logos to public/brand`);
