// Prints /resume to public/cv.pdf, so the PDF always matches the site's data.
// Usage: start the site (npm run dev or npm start), then: npm run cv [-- http://localhost:3000]
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';

// Playwright is a dev tool, not a site dependency: install it globally or with `npm i -D playwright`.
const {chromium} = createRequire(import.meta.url)('playwright');

const base = process.argv[2] || process.env.CV_BASE || 'http://localhost:3000';
const out = fileURLToPath(new URL('../public/cv.pdf', import.meta.url));

const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  const res = await page.goto(`${base}/resume`, {waitUntil: 'networkidle'});
  if (!res || !res.ok()) throw new Error(`GET ${base}/resume returned ${res && res.status()}`);
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({path: out, format: 'A4', preferCSSPageSize: true, printBackground: true});
  console.log(`Wrote ${out}`);
} finally {
  await browser.close();
}
