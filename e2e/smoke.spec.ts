import { test, expect } from '@playwright/test';

test.describe('pages load', () => {
  const pages = [
    ['/', 'Custom software'],
    ['/platform', 'What we build'],
    ['/pricing', 'Fixed scope'],
    ['/services', 'What we build'],
    ['/services/crm', 'What it can include'],
    ['/services/erp', 'What it can include'],
    ['/services/management-tools', 'What it can include'],
    ['/services/project-platforms', 'What it can include'],
    ['/services/websites', 'What it can include'],
    ['/services/power-bi', 'What we build'],
    ['/services/microsoft-fabric', 'What we build'],
    ['/power-bi-for-finance', 'What we build'],
    ['/cases', 'representative builds'],
    ['/cases/executive-revenue-dashboard', 'representative builds'],
    ['/process', 'How we work'],
    ['/about', 'software team'],
    ['/blog', 'Insights'],
    ['/blog/software-on-demand-vs-software-house', 'software on demand'],
    ['/blog/build-vs-buy-software', 'build vs buy'],
    ['/blog/custom-software-development-cost', 'What determines the cost'],
    ['/blog/hubspot-alternatives-custom-crm', 'HubSpot alternatives'],
    ['/blog/netsuite-alternatives', 'NetSuite alternatives'],
    ['/blog/erp-integration', 'ERP integration'],
    ['/blog/category/crm', 'CRM'],
    ['/custom-software-development', 'United States'],
    ['/custom-software-development/austin-tx', 'What we build'],
    ['/privacy', 'Privacy'],
    ['/terms', 'Terms'],
  ] as const;

  for (const [path, text] of pages) {
    test(`GET ${path} renders`, async ({ page }) => {
      const res = await page.goto(path);
      expect(res?.status()).toBeLessThan(400);
      await expect(page.locator('h1')).toBeVisible();
      await expect(page.locator('body')).toContainText(text);
    });
  }

  test('unknown URL shows the 404 page', async ({ page }) => {
    await page.goto('/this-page-does-not-exist');
    await expect(page.locator('h1')).toContainText('moved on');
  });
});

test('floating contact popup opens', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => window.scrollTo(0, 900));
  await page.getByRole('button', { name: 'Start a project' }).first().click();
  await expect(page.getByRole('dialog', { name: 'Contact form' })).toBeVisible();
});

test('security headers are present', async ({ request }) => {
  const res = await request.get('/');
  const h = res.headers();
  expect(h['content-security-policy']).toBeTruthy();
  expect(h['strict-transport-security']).toBeTruthy();
  expect(h['x-frame-options']).toBe('DENY');
  expect(h['x-content-type-options']).toBe('nosniff');
});

test.describe('contact API guards', () => {
  test('GET is not allowed', async ({ request }) => {
    const res = await request.get('/api/contact');
    expect(res.status()).toBe(405);
  });

  test('non-JSON is rejected', async ({ request }) => {
    const res = await request.post('/api/contact', {
      headers: { 'content-type': 'text/plain' },
      data: 'x=1',
    });
    expect(res.status()).toBe(415);
  });

  test('invalid payload is rejected', async ({ request }) => {
    const res = await request.post('/api/contact', {
      data: { name: 'A', company: 'B' },
    });
    expect(res.status()).toBe(400);
  });

  test('honeypot submission returns generic success', async ({ request }) => {
    const res = await request.post('/api/contact', {
      data: {
        name: 'Bot',
        email: 'bot@example.com',
        company: 'X',
        message: 'hello there',
        company_website: 'spam',
      },
    });
    expect(res.status()).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
  });
});
