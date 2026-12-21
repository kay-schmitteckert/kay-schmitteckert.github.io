import { chromium } from '@playwright/test';
import { readFileSync } from 'node:fs';
const font = readFileSync(
  'node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2',
).toString('base64');
const serif = readFileSync(
  'node_modules/@fontsource-variable/newsreader/files/newsreader-latin-wght-italic.woff2',
).toString('base64');
const browser = await chromium.launch({ channel: 'chrome', headless: true });
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    deviceScaleFactor: 1,
  });
  await page.setContent(`<!doctype html><html lang="en"><style>
  @font-face{font-family:Manrope;src:url(data:font/woff2;base64,${font})} @font-face{font-family:Newsreader;src:url(data:font/woff2;base64,${serif});font-style:italic}
  *{box-sizing:border-box}body{margin:0;width:1200px;height:630px;background:#f7f6f2;color:#202620;font-family:Manrope;padding:52px 64px}header{display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #d8dbd1;padding-bottom:25px}strong{font-size:23px;font-weight:600}small{font-size:12px;letter-spacing:1px;color:#62675e}h1{font-size:66px;line-height:1.12;font-weight:500;letter-spacing:-3px;margin:44px 0 22px}em{font-family:Newsreader;color:#ad4324;font-size:1.1em}p{font-size:17px;color:#62675e;line-height:1.8;margin:0}footer{position:absolute;bottom:48px;left:64px;right:64px;display:flex;justify-content:space-between;border-top:1px solid #d8dbd1;padding-top:21px;font-size:12px;color:#62675e}.dot{color:#ad4324}.mark{font-size:35px;letter-spacing:-3px;margin-right:18px}</style><header><strong><span class="mark">ks<span class="dot">.</span></span> Kay Schmitteckert</strong><small>PRINCIPAL SOFTWARE ARCHITECT · SAP</small></header><h1>Building secure, interoperable<br/><em>AI systems</em> for the enterprise.</h1><p>Hands-on engineering. Applied AI.<br/>Strategic technology partnerships.</p><footer><span>APPLIED AI & AGENT INTEROPERABILITY</span><span>Karlsruhe, Germany</span></footer></html>`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: 'public/social-preview.png' });
} finally {
  await browser.close();
}
