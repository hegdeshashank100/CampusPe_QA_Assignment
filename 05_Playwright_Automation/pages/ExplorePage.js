class ExplorePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.heading = page.locator('h1').first();
    this.internshipsLink = page.locator('a[href="/explore/internships"]').first();
    this.firstJobSlugLink = page.locator('a[href^="/job/"]').first();
  }

  async goto() {
    return this.page.goto('/explore', { waitUntil: 'networkidle' });
  }
}

module.exports = { ExplorePage };
