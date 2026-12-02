const { test, expect } = require('../fixtures/baseFixture');

test.describe('Explore Directory & SEO Job Detail Pages', () => {
  test('navigates from /explore to /explore/internships and individual /job/<slug> page', async ({ page, explorePage }) => {
    const res = await explorePage.goto();
    expect(res?.status()).toBe(200);
    await expect(explorePage.heading).toContainText('Explore jobs in India');

    await explorePage.internshipsLink.click();
    await expect(page).toHaveURL(/\/explore\/internships/);
    await expect(explorePage.heading).toContainText('Internships in India');

    await explorePage.firstJobSlugLink.click();
    await expect(page).toHaveURL(/\/job\//);
    await expect(page.locator('a', { hasText: /Apply/i }).first()).toBeVisible();
  });
});
