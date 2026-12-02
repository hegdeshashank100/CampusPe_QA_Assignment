/**
 * Scroll down the page incrementally so lazy-loaded assets are triggered.
 * @param {import('@playwright/test').Page} page
 */
async function scrollFullPage(page) {
  const height = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y <= height; y += 600) {
    await page.evaluate((pos) => window.scrollTo(0, pos), y);
    await page.waitForTimeout(150);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
}

/**
 * Attach pageerror listener and return collected runtime errors.
 * @param {import('@playwright/test').Page} page
 */
function trackPageErrors(page) {
  const errors = [];
  page.on('pageerror', (err) => errors.push(err.message));
  return errors;
}

module.exports = {
  scrollFullPage,
  trackPageErrors,
};
