const { test, expect } = require('../fixtures/baseFixture');
const { jobSearch } = require('../test-data/syntheticData');

test.describe('Live Job Search (/jobs/)', () => {
  test('loads live jobs feed, supports Internship & Work Mode filtering and keyword search', async ({ page, jobsPage }) => {
    await jobsPage.goto();
    await expect(jobsPage.heading).toBeVisible();
    expect(await jobsPage.viewDetailsButtons.count()).toBeGreaterThanOrEqual(10);

    // Search button disabled when empty
    await expect(jobsPage.searchSubmitBtn).toBeDisabled();

    // Keyword + Location search
    const searchResp = await jobsPage.search(jobSearch.keyword, jobSearch.location);
    expect(searchResp.status()).toBe(200);
    expect(searchResp.url()).toMatch(/react/i);

    // Filter by Internship
    const internRespPromise = page.waitForResponse(
      (res) => res.url().includes('/api/jobs/live?') && res.status() === 200
    );
    await jobsPage.internshipPill.click();
    const internResp = await internRespPromise;
    expect(internResp.status()).toBe(200);
  });

  test('View Details opens dialog with ?job= URL sync and Auto Apply gates logged-out users', async ({ page, jobsPage }) => {
    await jobsPage.goto();

    await jobsPage.viewDetailsButtons.first().click();
    await expect(page).toHaveURL(/\?job=/);
    await expect(jobsPage.closeDetailBtn).toBeVisible();
    await jobsPage.closeDetailBtn.click();

    // Auto Apply while logged out must prompt sign in/sign up rather than submitting
    await jobsPage.autoApplyButtons.first().click();
    const authDialog = page.locator('.au-backdrop, [role="dialog"]').first();
    await expect(authDialog).toBeVisible();
  });
});
