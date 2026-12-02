const { test, expect } = require('../fixtures/baseFixture');
const { syntheticUser } = require('../test-data/syntheticData');

test.describe('Authentication & Registration Modals', () => {
  test('Sign In modal validates empty/malformed inputs and toggles password visibility', async ({ landingPage, authModal }) => {
    await landingPage.goto();
    await landingPage.openSignIn();

    await expect(authModal.dialog).toBeVisible();
    await expect(authModal.submitBtn).toBeDisabled();

    await authModal.emailInput.fill(syntheticUser.emailMalformed);
    await authModal.passwordInput.fill(syntheticUser.passwordValidLen);
    await expect(authModal.submitBtn).toBeDisabled();

    await expect(authModal.passwordInput).toHaveAttribute('type', 'password');
    await authModal.togglePasswordBtn.click();
    await expect(authModal.passwordInput).toHaveAttribute('type', 'text');
    await authModal.togglePasswordBtn.click();
    await expect(authModal.passwordInput).toHaveAttribute('type', 'password');

    await authModal.forgotPasswordBtn.click();
    await expect(authModal.dialog).toContainText('Reset Password');
    await expect(authModal.submitBtn).toBeDisabled();
  });

  test('Candidate Sign Up enforces Terms agreement and password length boundaries', async ({ landingPage, authModal }) => {
    await landingPage.goto();
    await landingPage.openSignUp();
    await authModal.candidateRoleBtn.click();

    await expect(authModal.dialog).toContainText('Create Account');
    await authModal.nameInput.fill(syntheticUser.name);
    await authModal.mobileInput.fill(syntheticUser.mobileValidFormat);
    await authModal.emailInput.fill(syntheticUser.emailNonExistent);
    await authModal.passwordInput.fill(syntheticUser.passwordValidLen);

    // Terms unchecked keeps submit disabled
    await expect(authModal.submitBtn).toBeDisabled();

    // Checking terms enables submit for valid synthetic values (not submitted to avoid creating account)
    await authModal.termsCheckbox.check();
    await expect(authModal.submitBtn).toBeEnabled();

    // Short password (<8 chars) disables submit
    await authModal.passwordInput.fill(syntheticUser.passwordShort);
    await expect(authModal.submitBtn).toBeDisabled();
  });

  test('BUG-001: Sign Up "I’m Hiring" card should route to /coming-soon/company', async ({ page, landingPage, authModal }) => {
    await landingPage.goto();
    await landingPage.openSignUp();
    await authModal.hiringRoleBtn.click();

    // Expected: /coming-soon/company; Actual (BUG-001): /coming-soon/college
    await expect(page).toHaveURL(/\/coming-soon\/company/);
  });
});
