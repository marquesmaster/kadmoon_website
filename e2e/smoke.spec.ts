import { test, expect } from '@playwright/test';

test.describe('pages load', () => {
  const pages = [
    ['/', 'Custom software, built to run your business'],
    ['/services', 'What we build'],
    ['/services/crm', 'What it can include'],
    ['/services/erp', 'What it can include'],
    ['/services/internal-tools', 'What it can include'],
    ['/services/project-platforms', 'What it can include'],
    ['/services/web-apps', 'What it can include'],
    ['/services/microsoft-solutions', 'Power Automate'],
    ['/services/ai-development', 'What it can include'],
    ['/services/software-modernization', 'What it can include'],
    ['/services/field-service-management', 'Questions people ask'],
    ['/services/estimating-and-quoting', 'Questions people ask'],
    ['/blog/low-code-workflow-automation-tools', 'Key takeaways'],
    ['/products', 'Kadmoon Estimating'],
    ['/products/construction-estimating-software', 'What it does'],
    ['/products/construction-estimating-software/takeoff-software', 'How it works'],
    ['/products/construction-estimating-software/pricing', '$59'],
    ['/products/cmms-software', 'What it does'],
    ['/products/cmms-software/work-order-software', 'How it works'],
    ['/products/cmms-software/cloud-based-cmms', 'How it works'],
    ['/products/cmms-software/heavy-equipment-maintenance-software', 'How it works'],
    ['/products/cmms-software/pricing', 'Compare plans'],
    ['/services/property-management-software', 'What it can include'],
    ['/services/construction-accounting-software', 'What it can include'],
    ['/services/ehs-software', 'What it can include'],
    ['/services/landscaping-business-software', 'What it can include'],
    ['/method', 'Gate'],
    ['/pricing', 'Solutions hub'],
    ['/about', 'US custom-software company'],
    ['/contact', 'Project brief'],
    ['/blog', 'Search articles'],
    ['/blog/netsuite-alternatives', 'Key takeaways'],
    ['/blog/what-is-sharepoint', 'SharePoint'],
    ['/blog/category/microsoft', 'Microsoft'],
    ['/blog/soc-2-type-1-vs-type-2', 'Key takeaways'],
    ['/blog/staff-augmentation', 'Key takeaways'],
    ['/blog/category/security-and-compliance', 'HIPAA'],
    ['/teams', 'by the month'],
    ['/teams/dedicated-developers', 'What it includes'],
    ['/teams/staff-augmentation', 'What it includes'],
    ['/teams/ai-engineers', 'What it includes'],
    ['/teams/vciso', 'What it includes'],
    ['/teams/soc-2-readiness', 'What it includes'],
    ['/teams/hipaa-compliance', 'What it includes'],
    ['/teams/iso-27001', 'What it includes'],
    ['/teams/penetration-testing', 'What it includes'],
    ['/teams/ai-agents', 'What it includes'],
    ['/teams/ai-for-law-firms', 'What it includes'],
    ['/teams/pricing', '$7,900'],
    ['/privacy', 'Privacy'],
    ['/terms', 'Terms'],
  ] as const;

  for (const [path, text] of pages) {
    test(`GET ${path} renders`, async ({ page }) => {
      const res = await page.goto(path);
      expect(res?.status()).toBeLessThan(400);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('h1')).toBeVisible();
      await expect(page.locator('body')).toContainText(text);
    });
  }

  test('unknown URL shows the 404 page', async ({ page }) => {
    const res = await page.goto('/this-page-does-not-exist');
    expect(res?.status()).toBe(404);
    await expect(page.locator('h1')).toContainText('Page not found');
  });
});

test.describe('retired URLs redirect', () => {
  const redirects = [
    ['/process', '/method'],
    ['/cases', '/services'],
    ['/services/websites', '/services/web-apps'],
    ['/blog/low-code-workflow-automation-tool', '/blog/low-code-workflow-automation-tools'],
  ] as const;

  for (const [from, to] of redirects) {
    test(`${from} redirects to ${to}`, async ({ page }) => {
      await page.goto(from);
      expect(new URL(page.url()).pathname).toBe(to);
    });
  }
});

test('primary CTA points to the booking page', async ({ page }) => {
  await page.goto('/');
  const href = await page.getByRole('link', { name: 'Book a 30-minute call' }).first().getAttribute('href');
  expect(href).toContain('bookings.cloud.microsoft');
});

test('contact form validates and submits', async ({ page }) => {
  await page.route('**/api/contact', (route) => route.fulfill({ json: { ok: true } }));
  await page.goto('/contact');
  await page.getByLabel('Name').fill('Jane Doe');
  await page.getByLabel('Work email').fill('jane@example.com');
  await page.getByLabel('Company', { exact: true }).fill('Acme');
  await page.getByLabel('Message').fill('We need an internal tool.');
  await page.getByRole('button', { name: 'Send project brief' }).click();
  await expect(page.getByRole('status')).toContainText('on its way');
});

test('mobile menu opens and lists the services', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await page.goto('/');
  // The button is server-rendered; a click before hydration does nothing, so retry.
  await expect(async () => {
    if (!(await page.locator('#mobile-menu').isVisible())) {
      await page.getByRole('button', { name: 'Open menu' }).click();
    }
    await expect(page.locator('#mobile-menu')).toContainText('Microsoft solutions', { timeout: 1000 });
  }).toPass({ timeout: 10000 });
});

test('blog search filters the list', async ({ page }) => {
  await page.goto('/blog');
  await page.getByLabel('Search articles').fill('power automate');
  await expect(page.getByRole('status')).not.toContainText(/^0 /);
  await expect(page.locator('a[href^="/blog/"]').first()).toBeVisible();
});

test('home showcase switches between system screens', async ({ page }) => {
  await page.goto('/');
  const stage = page.getByTestId('showcase-stage');
  await expect(stage).toHaveAttribute('data-active', 'crm');
  await page.getByRole('tab', { name: 'Logistics' }).click();
  await expect(stage).toHaveAttribute('data-active', 'logistics');
});

test('home hero shows a system window', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByTestId('hero-screens')).toBeVisible();
});

test('service page shows its system screen', async ({ page }) => {
  await page.goto('/services/field-service-management');
  await expect(page.getByTestId('service-screen')).toBeVisible();
  await expect(page.getByTestId('service-screen').getByText('Dispatch board').first()).toBeAttached();
});

test('method page lists the ready systems', async ({ page }) => {
  await page.goto('/method');
  await expect(page.getByTestId('method-timeline')).toBeVisible();
  await expect(page.locator('#ready-systems')).toContainText('Ready systems');
});

test('article shows its table of contents on desktop', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/blog/netsuite-alternatives');
  await expect(page.getByTestId('article-toc')).toBeVisible();
});

test('blog index shows the most searched topics', async ({ page }) => {
  await page.goto('/blog');
  await expect(page.getByTestId('blog-featured').locator('a')).toHaveCount(6);
});

test('service page links to related articles', async ({ page }) => {
  await page.goto('/services/erp');
  await expect(page.getByTestId('service-articles').locator('a')).toHaveCount(3);
});

test('pricing page lists the price drivers', async ({ page }) => {
  await page.goto('/pricing');
  await expect(page.getByTestId('price-drivers').locator('h3')).toHaveCount(4);
});

test('contact form preselects the service from the URL', async ({ page }) => {
  await page.goto('/contact?service=inventory-management');
  await expect(page.locator('#f-need')).toHaveValue('Inventory management');
});

test('footer links to the solution, system and industry pages', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('footer a[href^="/services/"]')).toHaveCount(38);
});

test('home links to solutions, systems and articles', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByTestId('home-solutions').locator('a')).toHaveCount(32);
  await expect(page.getByTestId('home-products').locator('a[href^="/products/"]')).toHaveCount(19);
  await expect(page.getByTestId('home-articles').locator('a')).toHaveCount(3);
});

test('article links to the service page that matches its topic', async ({ page }) => {
  await page.goto('/blog/field-service-management-software');
  await expect(page.locator('main a[href="/services/field-service-management"]').first()).toBeVisible();
});

test('floating button opens a short form that submits', async ({ page }) => {
  await page.route('**/api/contact', (route) => route.fulfill({ json: { ok: true } }));
  await page.goto('/pricing');
  await page.evaluate(() => localStorage.setItem('kadmoon-consent', 'denied'));
  await page.reload();
  await expect(async () => {
    if (!(await page.locator('#quick-brief').isVisible())) {
      await page.getByTestId('floating-contact').click();
    }
    await expect(page.locator('#quick-brief')).toBeVisible({ timeout: 1000 });
  }).toPass({ timeout: 10000 });
  await page.locator('#q-name').fill('Jane Doe');
  await page.locator('#q-email').fill('jane@acme.com');
  await page.locator('#q-company').fill('Acme Corp');
  await page.locator('#q-message').fill('We need an inventory system.');
  await page.locator('#quick-brief button[type="submit"]').click();
  await expect(page.locator('#quick-brief').getByRole('status')).toContainText('Thanks');
});

test('floating button is not shown on the contact page', async ({ page }) => {
  await page.goto('/contact');
  await expect(page.getByTestId('floating-contact')).toHaveCount(0);
});

test('overview PDF is served', async ({ request }) => {
  const res = await request.get('/kadmoon-overview.pdf');
  expect(res.status()).toBe(200);
  expect(res.headers()['content-type']).toContain('pdf');
});

test('security headers are present', async ({ request }) => {
  const res = await request.get('/');
  const h = res.headers();
  expect(h['content-security-policy']).toBeTruthy();
  expect(h['x-frame-options']).toBe('DENY');
});

test('sitemap lists the service pages', async ({ request }) => {
  const res = await request.get('/sitemap.xml');
  expect(res.status()).toBe(200);
  expect(await res.text()).toContain('/services/microsoft-solutions');
});

test('blog feed and llms.txt are served', async ({ request }) => {
  const feed = await request.get('/blog/feed.xml');
  expect(feed.ok()).toBeTruthy();
  expect(await feed.text()).toContain('<rss version="2.0"');
  const llms = await request.get('/llms.txt');
  expect(llms.ok()).toBeTruthy();
  const index = await llms.text();
  expect(index).toContain('/services/crm');
  expect(index).toContain('## Key facts');
  expect(index).toContain('/llms-full.txt');
  expect(index).toContain('/fr/pricing');
  expect(index).toContain('with the best prices in the market');
});

test('llms-full.txt holds the complete reference', async ({ request }) => {
  const res = await request.get('/llms-full.txt');
  expect(res.ok()).toBeTruthy();
  const text = await res.text();
  for (const part of [
    '## Pricing model for custom systems',
    'What the monthly subscription covers',
    '### CRM',
    '## Products',
    'per seat per month',
    '## Kadmoon Teams',
    'United States and Canada',
  ]) {
    expect(text).toContain(part);
  }
  expect(text).not.toMatch(/[\u2013\u2014]/);
  expect(text).not.toContain('undefined');
});

test('robots.txt names the AI crawlers', async ({ request }) => {
  const text = await (await request.get('/robots.txt')).text();
  for (const bot of ['GPTBot', 'OAI-SearchBot', 'ClaudeBot', 'PerplexityBot', 'Google-Extended']) {
    expect(text).toContain(`User-Agent: ${bot}`);
  }
  expect(text).toContain('Sitemap: ');
});

test('article shows example system screens', async ({ page }) => {
  await page.goto('/blog/lease-management-software');
  await expect(page.getByTestId('post-screen')).toHaveCount(3);
  await expect(page.locator('body')).not.toContainText('[[screen:');
});

test('services page lists the industry systems', async ({ page }) => {
  await page.goto('/services');
  await expect(page.locator('main a[href="/services/manufacturing-erp"]').first()).toBeVisible();
});

test('legacy sitemap lists the old URLs', async ({ request }) => {
  const res = await request.get('/sitemap-legacy.xml');
  expect(res.status()).toBe(200);
  expect(await res.text()).toContain('/power-bi/');
});

test('sitemap uses change dates, not the build time', async ({ request }) => {
  const xml = await (await request.get('/sitemap.xml')).text();
  const dates = new Set([...xml.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map((m) => m[1]));
  expect(dates.size).toBeGreaterThan(1);
});

test('site switch moves between Software and Teams', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const sw = page.getByTestId('site-switch');
  await expect(sw.getByRole('link', { name: 'Software' })).toHaveAttribute('aria-current', 'page');
  await sw.getByRole('link', { name: 'Teams' }).click();
  await expect(page).toHaveURL(/\/teams$/);
  await expect(page.getByTestId('site-switch').getByRole('link', { name: 'Teams' })).toHaveAttribute('aria-current', 'page');
  await expect(page.locator('header nav[aria-label="Main"]')).toContainText('vCISO');
});

test('Teams hub lists every Teams page and the placements', async ({ page }) => {
  await page.goto('/teams');
  await expect(page.getByTestId('team-lines').locator('a[href^="/teams/"]')).toHaveCount(10);
  await expect(page.getByTestId('placements')).toContainText('LHH');
});

test('Teams prices appear only on the Teams pricing page', async ({ page }) => {
  for (const path of ['/teams', '/teams/dedicated-developers', '/teams/vciso', '/teams/ai-for-law-firms']) {
    await page.goto(path);
    await expect(page.locator('main')).not.toContainText('$7,900');
    await expect(page.locator('main')).not.toContainText('$3,500');
  }
});

test('contact form preselects a Teams service from the URL', async ({ page }) => {
  await page.goto('/contact?service=vciso');
  await expect(page.locator('#f-need')).toHaveValue('vCISO');
});

test('Teams articles link to their Teams pages', async ({ page }) => {
  for (const [path, href] of [
    ['/blog/soc-2-type-1-vs-type-2', '/teams/soc-2-readiness'],
    ['/blog/iso-27001-certification-cost', '/teams/iso-27001'],
    ['/blog/hipaa-risk-assessment', '/teams/hipaa-compliance'],
    ['/blog/staff-augmentation', '/teams/staff-augmentation'],
    ['/blog/hire-ai-engineers', '/teams/ai-engineers'],
    ['/blog/ai-receptionist-for-law-firms', '/teams/ai-for-law-firms'],
  ]) {
    await page.goto(path);
    await expect(page.locator(`main a[href="${href}"]`).first()).toBeVisible();
    await expect(page.locator('main')).not.toContainText('$7,900');
  }
});

test('Teams home shows the full set of sections', async ({ page }) => {
  await page.goto('/teams');
  await expect(page.locator('h1')).toContainText('tech staffing agency');
  await expect(page.getByTestId('teams-shortlist')).toBeVisible();
  await expect(page.getByTestId('teams-disciplines').locator('a')).toHaveCount(5);
  await expect(page.getByTestId('teams-models').locator('tbody tr')).toHaveCount(5);
  await expect(page.getByTestId('teams-timeline').locator('li')).toHaveCount(6);
  await expect(page.getByTestId('teams-compare').locator('tbody tr')).toHaveCount(6);
  await expect(page.getByTestId('teams-articles').locator('a')).toHaveCount(6);
});

test('Teams service pages carry content sections, a table and articles', async ({ page }) => {
  for (const slug of ['dedicated-developers', 'vciso', 'soc-2-readiness', 'ai-for-law-firms']) {
    await page.goto(`/teams/${slug}`);
    await expect(page.getByTestId('team-section').first()).toBeVisible();
    await expect(page.getByTestId('team-table')).toBeVisible();
    await expect(page.getByTestId('team-articles').locator('a').first()).toBeVisible();
  }
});

test('pricing page shows the two website models', async ({ page }) => {
  await page.goto('/pricing');
  await expect(page.getByTestId('website-models').locator('h3')).toHaveCount(2);
});

test('home and service pages show how a system is billed', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByTestId('billing').locator('h3')).toHaveCount(3);
  await page.goto('/services/crm');
  await expect(page.getByTestId('billing').locator('a[href="/pricing"]')).toBeVisible();
  await page.goto('/services/software-modernization');
  await expect(page.getByTestId('billing')).toHaveCount(0);
});

test('solutions hub page lists the common combinations', async ({ page }) => {
  await page.goto('/services/solutions-hub');
  await expect(page.getByTestId('hub-combos').locator('h3')).toHaveCount(4);
  await expect(page.getByTestId('hub-combos').locator('a[href="/services/crm"]').first()).toBeVisible();
});

test.describe('French version', () => {
  const pages = ['/fr', '/fr/services', '/fr/services/crm', '/fr/pricing', '/fr/method', '/fr/about', '/fr/contact', '/fr/products', '/fr/teams', '/fr/teams/pricing', '/fr/privacy', '/fr/terms'];
  for (const path of pages) {
    test(`GET ${path} renders in French`, async ({ page }) => {
      const res = await page.goto(path);
      expect(res?.status()).toBeLessThan(400);
      await expect(page.locator('html')).toHaveAttribute('lang', 'fr-CA');
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('footer')).toContainText('Tous droits réservés.');
    });
  }

  test('French pages link to French pages and declare both languages', async ({ page }) => {
    await page.goto('/fr/pricing');
    await expect(page.locator('h1')).toContainText('abonnement mensuel');
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://kadmoon.com/fr/pricing');
    await expect(page.locator('link[hreflang="en-US"]')).toHaveAttribute('href', 'https://kadmoon.com/pricing');
    await expect(page.locator('link[hreflang="fr-CA"]')).toHaveAttribute('href', 'https://kadmoon.com/fr/pricing');
    await expect(page.locator('header a[href="/fr/services"]').first()).toBeAttached();
    await expect(page.locator('header nav a[href="/services"]')).toHaveCount(0);
    // The blog exists in English only.
    await expect(page.locator('header a[href="/blog"]').first()).toBeAttached();
  });

  test('English pages declare the French version and stay in English', async ({ page }) => {
    await page.goto('/pricing');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en-US');
    await expect(page.locator('link[hreflang="fr-CA"]')).toHaveAttribute('href', 'https://kadmoon.com/fr/pricing');
    await expect(page.locator('footer')).toContainText('All rights reserved.');
  });

  test('language switch moves between the two versions of a page', async ({ page }) => {
    await page.goto('/services/crm');
    await page.getByTestId('language-switch').getByRole('link', { name: 'FR' }).click();
    await expect(page).toHaveURL(/\/fr\/services\/crm$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr-CA');
    await page.getByTestId('language-switch').getByRole('link', { name: 'EN' }).click();
    await expect(page).toHaveURL(/\/services\/crm$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en-US');
  });

  test('mobile menu and contact form are in French', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 800 });
    await page.goto('/fr/contact');
    await expect(page.getByLabel('Courriel professionnel')).toBeVisible();
    await expect(async () => {
      if (!(await page.locator('#mobile-menu').isVisible())) {
        await page.getByRole('button', { name: 'Ouvrir le menu' }).click();
      }
      await expect(page.locator('#mobile-menu a[href="/fr/pricing"]')).toContainText('Tarification', { timeout: 1000 });
    }).toPass({ timeout: 10000 });
  });

  test('article cards on French pages show the reading time in French', async ({ page }) => {
    await page.goto('/fr/services/crm');
    await expect(page.locator('main')).toContainText('min de lecture');
    await expect(page.locator('main')).not.toContainText('min read');
  });

  test('contact form sends the language of the page', async ({ page }) => {
    let sent: { lang?: string } = {};
    await page.route('**/api/contact', async (route) => {
      sent = route.request().postDataJSON();
      await route.fulfill({ json: { ok: true } });
    });
    await page.goto('/fr/contact');
    await page.getByLabel('Nom').fill('Jane Doe');
    await page.getByLabel('Courriel professionnel').fill('jane@example.com');
    await page.getByLabel('Entreprise', { exact: true }).fill('Acme');
    await page.getByLabel('Message').fill('Bonjour');
    await page.getByRole('button', { name: 'Envoyer la description du projet' }).click();
    await expect(page.getByRole('status')).toContainText('Votre message est en route');
    expect(sent.lang).toBe('fr');
  });

  test('sitemap lists the French pages', async ({ request }) => {
    const xml = await (await request.get('/sitemap.xml')).text();
    expect(xml).toContain('https://kadmoon.com/fr/services/crm');
    expect(xml).toContain('hreflang="fr-CA"');
    expect(xml).not.toContain('https://kadmoon.com/fr/blog');
  });
});

test('footer links to the company profiles', async ({ page }) => {
  await page.goto('/');
  const links = page.getByTestId('social-links');
  await expect(links.getByRole('link', { name: 'Kadmoon on LinkedIn' })).toHaveAttribute('href', 'https://www.linkedin.com/company/kadmoon/');
  await expect(links.getByRole('link', { name: 'Kadmoon on Instagram' })).toHaveAttribute('href', 'https://www.instagram.com/kadmoonusa/');
});

test('phone number is shown and linked', async ({ page }) => {
  await page.goto('/contact');
  const phone = page.getByTestId('footer-phone');
  await expect(phone).toHaveText('+1 (469) 572-8914');
  await expect(phone).toHaveAttribute('href', 'tel:+14695728914');
  await expect(page.locator('main a[href="tel:+14695728914"]')).toBeVisible();
  const ld = await page.locator('script[type="application/ld+json"]').allTextContents();
  expect(ld.join('')).toContain('"telephone":"+14695728914"');
});
