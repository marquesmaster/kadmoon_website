// Renders internal/overview/deck.html to public/kadmoon-overview.pdf.
// Run: node internal/overview/build.mjs
import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
const browser = await chromium.launch(
  process.env.PW_CHROME ? { executablePath: process.env.PW_CHROME } : {},
);
const page = await browser.newPage();
await page.goto('file://' + path.join(here, 'deck.html'));
await page.evaluate(() => document.fonts.ready);
await page.pdf({
  path: path.join(here, '../../public/kadmoon-overview.pdf'),
  width: '1280px',
  height: '720px',
  printBackground: true,
});
await browser.close();
