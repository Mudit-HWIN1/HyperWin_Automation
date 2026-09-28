import { test, expect } from '../src/fixtures/test';
import { reserveNextRegistrationIndex } from './registrationSequence';


test.describe('HyperWin Web Page Automation', () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.goto();
  });

  test('loads the UAT home page', async ({ homePage }) => {
    await homePage.expectLoaded();
  });

    
  test('shows the primary match navigation', async ({ homePage }) => {
    await expect(homePage.searchButton).toBeVisible();
    await expect(homePage.hotMatchesButton).toBeVisible();
    await expect(homePage.liveMatchesButton).toBeVisible();
    await expect(homePage.upcomingMatchesButton).toBeVisible();
    await expect(homePage.casinoButton).toBeVisible();
    await expect(homePage.sportsButton).toBeVisible();
  });

test('logs in with configured UAT credentials', async ({ homePage, loginPage, page }) => {
  test.setTimeout(90_000);

    const email = process.env.HYPERWIN_EMAIL?.trim();
    const phone = process.env.HYPERWIN_PHONE?.trim();
    const password = process.env.HYPERWIN_PASSWORD?.trim();
    const loginMethod = process.env.HYPERWIN_LOGIN_METHOD?.trim().toLowerCase() || 'email';
    const identifier = loginMethod === 'phone' ? phone : email;

    // Skip if credentials are not configured
    if ((loginMethod !== 'email' && loginMethod !== 'phone') || !identifier || !password) {
      test.skip(
        true,
        'Set HYPERWIN_LOGIN_METHOD, the matching identifier, and HYPERWIN_PASSWORD in .env'
      );
      return;
    }

    // Open Hyperwin
    await homePage.goto();

    // Open the login form
    await homePage.openLogin();

    // Enter credentials and sign in
    await loginPage.signIn(identifier, password, loginMethod);

    // Verify successful login
    await expect(loginPage.logoutButton).toBeVisible({ timeout: 15000 });
    await page.close();
  });
  test('navigates to the registration page', async ({ homePage, registrationPage }) => {
    await homePage.registrationButton.click();
    await registrationPage.expectVisible();
  });

  test('opens the forgot password page', async ({ forgotPasswordPage }) => {
    await forgotPasswordPage.goto();
    await forgotPasswordPage.expectVisible('email');
  });

  test.describe('registration with manual OTP', () => {
    test('registers a new uniquely named UAT user', async ({ homePage, registrationPage, loginPage, page }) => {
      test.setTimeout(5 * 60_000);

      const password = process.env.HYPERWIN_REGISTRATION_PASSWORD?.trim()
        || process.env.HYPERWIN_PASSWORD?.trim();

      if (!password) {
        test.skip(true, 'Set HYPERWIN_REGISTRATION_PASSWORD or HYPERWIN_PASSWORD to enable user registration tests');
        return;
      }

      const index = reserveNextRegistrationIndex();
      const domain = process.env.HYPERWIN_REGISTRATION_EMAIL_DOMAIN?.trim() || 'yopmail.com';
      const email = `autest${index}@${domain}`;

      await homePage.registrationButton.click();
      await registrationPage.expectVisible('email');
      await registrationPage.register({ method: 'email', email, password, acceptTerms: true });

      await page.pause();
      await expect(loginPage.logoutButton).toBeVisible({ timeout: 15000 });
      await page.close();
    });
  });
});