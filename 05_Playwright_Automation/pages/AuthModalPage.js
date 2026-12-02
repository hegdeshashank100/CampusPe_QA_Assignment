class AuthModalPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.dialog = page.locator('.au-backdrop, [role="dialog"]').first();
    this.emailInput = this.dialog.locator('input[type="email"]');
    this.passwordInput = this.dialog.locator('input[placeholder*="password" i]').first();
    this.submitBtn = this.dialog.locator('button[type="submit"]');
    this.togglePasswordBtn = this.dialog.locator('button[aria-label*="password" i]').first();
    this.forgotPasswordBtn = this.dialog.locator('button', { hasText: 'Forgot password?' }).first();
    this.candidateRoleBtn = this.dialog.locator('button:visible', { hasText: 'Candidate' }).first();
    this.collegeRoleBtn = this.dialog.locator('button:visible', { hasText: 'I Represent a College' }).first();
    this.hiringRoleBtn = this.dialog.locator('button:visible', { hasText: 'Hiring' }).first();
    this.nameInput = this.dialog.locator('input[placeholder*="name" i]');
    this.mobileInput = this.dialog.locator('input[placeholder*="mobile" i]');
    this.termsCheckbox = this.dialog.locator('input[type="checkbox"]');
  }
}

module.exports = { AuthModalPage };
