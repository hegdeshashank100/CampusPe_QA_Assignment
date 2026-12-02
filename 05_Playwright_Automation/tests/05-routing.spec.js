const { test, expect } = require('../fixtures/baseFixture');

test.describe('SPA Direct Routing & Reload Resilience', () => {
  test('BUG-002: direct GET to /coming-soon/college should return HTTP 200 instead of 404', async ({ page }) => {
    const response = await page.goto('/coming-soon/college', { waitUntil: 'domcontentloaded' });
    // Actual (BUG-002): Server returns HTTP 404 on direct GET / page refresh
    expect(response?.status()).toBe(200);
  });
});
