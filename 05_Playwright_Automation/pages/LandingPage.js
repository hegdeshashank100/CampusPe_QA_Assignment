class LandingPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.heroHeading = page.locator('h1').first();
    this.headerJobsBtn = page.locator('header button:visible', { hasText: 'Jobs' }).first();
    this.headerSignInBtn = page.locator('header button:visible', { hasText: 'Sign In' }).first();
    this.headerSignUpBtn = page.locator('header button:visible', { hasText: 'Sign Up' }).first();
    this.exploreJobsHeroBtn = page.locator('button:visible', { hasText: 'Explore Jobs' }).first();
  }

  async goto() {
    return this.page.goto('/', { waitUntil: 'networkidle' });
  }

  async openSignIn() {
    await this.headerSignInBtn.click();
  }

  async openSignUp() {
    await this.headerSignUpBtn.click();
  }

  async navigateToJobs() {
    await this.headerJobsBtn.click();
    await this.page.waitForURL('**/jobs**');
  }

  async getBrokenImages() {
    return this.page.evaluate(() =>
      Array.from(document.querySelectorAll('img'))
        .filter((img) => !img.complete || img.naturalWidth === 0)
        .map((img) => img.getAttribute('src'))
    );
  }
}

module.exports = { LandingPage };
