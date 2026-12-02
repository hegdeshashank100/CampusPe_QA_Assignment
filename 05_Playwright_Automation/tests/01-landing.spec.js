const { test, expect } = require('../fixtures/baseFixture');
const { scrollFullPage, trackPageErrors } = require('../utils/helpers');

test.describe('CampusPe Landing Page', () => {
  test('homepage loads successfully with HTTP 200, hero heading, and zero uncaught errors', async ({ page, landingPage }) => {
    const pageErrors = trackPageErrors(page);
    const response = await landingPage.goto();

    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle(/CampusPe/i);
    await expect(landingPage.heroHeading).toContainText('Connect 10X Faster.');
    await expect(landingPage.headerSignInBtn).toBeVisible();
    await expect(landingPage.headerSignUpBtn).toBeVisible();
    expect(pageErrors).toEqual([]);
  });

  test('all landing page images render with non-zero dimensions after full scroll', async ({ page, landingPage }) => {
    await landingPage.goto();
    await scrollFullPage(page);
    const brokenImages = await landingPage.getBrokenImages();
    expect(brokenImages).toEqual([]);
  });

  test('header Jobs button navigates to /jobs feed', async ({ page, landingPage }) => {
    await landingPage.goto();
    await landingPage.navigateToJobs();
    await expect(page).toHaveURL(/\/jobs/);
    await expect(page.locator('h1', { hasText: 'Job Search' })).toBeVisible();
  });
});
