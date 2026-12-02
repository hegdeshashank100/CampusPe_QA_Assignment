class JobsPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.heading = page.locator('h1', { hasText: 'Job Search' });
    this.searchInput = page.locator('input[placeholder="Ask CampusPe anything..."]').first();
    this.locationInput = page.locator('input[placeholder="Location"]').first();
    this.searchSubmitBtn = page.locator('button[type="submit"][aria-label="Search"]').first();
    this.viewDetailsButtons = page.locator('button:visible', { hasText: 'View Details' });
    this.autoApplyButtons = page.locator('button:visible', { hasText: /^Auto Apply$/ });
    this.workModeBtn = page.locator('button:visible', { hasText: 'Work Mode' }).first();
    this.internshipPill = page.locator('button:visible', { hasText: /^Internship$/ }).first();
    this.maybeLaterBtn = page.locator('button:visible', { hasText: 'Maybe later' }).first();
    this.closeDetailBtn = page.locator('button[aria-label="Close"]:visible').first();
  }

  async goto() {
    await this.page.goto('/jobs/', { waitUntil: 'networkidle' });
    await this.dismissWhatsAppModalIfPresent();
  }

  async dismissWhatsAppModalIfPresent() {
    if (await this.maybeLaterBtn.isVisible().catch(() => false)) {
      await this.maybeLaterBtn.click();
    }
  }

  async search(keyword, location = '') {
    await this.searchInput.fill(keyword);
    if (location) {
      await this.locationInput.fill(location);
    }
    const responsePromise = this.page.waitForResponse(
      (res) => res.url().includes('/api/jobs/live?') && res.status() === 200
    );
    await this.searchSubmitBtn.click();
    return responsePromise;
  }
}

module.exports = { JobsPage };
