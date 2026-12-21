import { chromium } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { resolve, extname } from 'node:path';

const base = process.env.TEST_BASE ?? '/';
const types = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.pdf': 'application/pdf',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml',
  '.txt': 'text/plain',
};
const server = createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(
      new URL(req.url, 'http://localhost').pathname,
    );
    if (!pathname.startsWith(base)) {
      res.writeHead(404).end();
      return;
    }
    const path = resolve('dist', pathname.slice(base.length) || 'index.html');
    assert(path.startsWith(resolve('dist') + '/'));
    res.setHeader(
      'Content-Type',
      types[extname(path)] ?? 'application/octet-stream',
    );
    res.end(await readFile(path));
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((done) => server.listen(0, '127.0.0.1', done));
const address = `http://127.0.0.1:${server.address().port}${base}`;
const browser = await chromium.launch({ channel: 'chrome', headless: true });
await mkdir('tmp/screenshots', { recursive: true });
try {
  for (const width of [320, 390, 768, 1440]) {
    for (const theme of ['light', 'dark']) {
      const context = await browser.newContext({
        viewport: { width, height: 1000 },
        colorScheme: theme,
        reducedMotion: 'reduce',
      });
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', (error) => errors.push(error.message));
      page.on('response', (response) => {
        if (response.status() >= 400)
          errors.push(`${response.status()} ${response.url()}`);
      });
      await page.goto(address);
      await page.evaluate(() => document.fonts.ready);
      assert.equal(
        await page.locator('html').getAttribute('data-theme'),
        theme,
      );
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
        `Horizontal overflow at ${width} ${theme}`,
      );
      assert.equal(await page.locator('h1').count(), 1);
      assert.equal(await page.locator('.project-row:visible').count(), 6);
      await page
        .getByRole('button', { name: 'Publications', exact: true })
        .click();
      assert.equal(await page.locator('.project-row:visible').count(), 1);
      await page
        .getByRole('button', { name: 'Open source', exact: true })
        .click();
      assert.equal(await page.locator('.project-row:visible').count(), 1);
      await page.getByRole('button', { name: 'All', exact: true }).click();
      assert.equal(await page.locator('.project-row:visible').count(), 6);
      const audit = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
        .analyze();
      assert.deepEqual(
        audit.violations.map((v) => ({
          id: v.id,
          nodes: v.nodes.map((n) => n.target),
        })),
        [],
        `Accessibility at ${width} ${theme}`,
      );
      const cv = await page.locator('a[download]').first().getAttribute('href');
      const response = await context.request.get(new URL(cv, address).href);
      assert.equal(response.status(), 200);
      assert((await response.body()).subarray(0, 5).toString() === '%PDF-');
      const fragments = await page
        .locator('a[href^="#"]')
        .evaluateAll((links) =>
          links.map((link) => link.getAttribute('href').slice(1)),
        );
      for (const id of fragments)
        assert.equal(await page.locator(`[id="${id}"]`).count(), 1);
      await page.evaluate(() => window.scrollTo(0, 0));
      if (width === 390 || width === 1440)
        await page.screenshot({
          path: `tmp/screenshots/${width}-${theme}.png`,
          fullPage: true,
        });
      await page
        .getByRole('button', {
          name: `Switch to ${theme === 'light' ? 'dark' : 'light'} mode`,
        })
        .click();
      await page.reload();
      assert.equal(
        await page.locator('html').getAttribute('data-theme'),
        theme === 'light' ? 'dark' : 'light',
      );
      assert.deepEqual(errors, []);
      console.log(
        `PASS ${width}px ${theme}: layout, WCAG AA, filters, CV, links, theme persistence`,
      );
      await context.close();
    }
  }
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
  });
  const page = await context.newPage();
  await page.goto(address);
  assert.equal(await page.locator('.project-row:visible').count(), 6);
  assert.equal(await page.locator('.project-filters:visible').count(), 0);
  assert.equal(await page.locator('.theme-toggle:visible').count(), 0);
  assert.equal(await page.locator('h1').count(), 1);
  await context.close();
  const seo = await browser.newPage();
  await seo.goto(address);
  const canonical = await seo
    .locator('link[rel=canonical]')
    .getAttribute('href');
  assert(canonical.endsWith(base), `Canonical must include base ${base}`);
  for (const asset of [
    'social-preview.png',
    'favicon.svg',
    'sitemap.xml',
    'robots.txt',
  ]) {
    assert.equal(
      (await seo.request.get(new URL(asset, address).href)).status(),
      200,
      asset,
    );
  }
  console.log(
    `PASS progressive enhancement, SEO assets, canonical ${canonical}`,
  );
} finally {
  await browser.close();
  await new Promise((done) => server.close(done));
}
