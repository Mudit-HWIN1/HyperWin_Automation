import { expect, Locator, Page } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly emailInput: Locator;
  readonly phoneInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly emailTab: Locator;
  readonly phoneTab: Locator;
  readonly logoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.emailTab = page.getByRole('tab', { name: 'By email', exact: true });
    this.phoneTab = page.getByRole('tab', { name: 'By phone', exact: true });
    this.emailInput = page.locator('input[name="email"]');
    this.phoneInput = page.getByRole('textbox', { name: '00000 00000' });
    this.passwordInput = page.locator('input[name="password"]');
    this.submitButton = page.locator('button[type="submit"]');
    this.logoutButton = page.getByRole('button', { name: /^log\s*out$/i });
  }

  async expectVisible(): Promise<void> {
    if (await this.emailTab.isVisible()) {
      await this.emailTab.click();
    }
    await expect(this.emailInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
    await expect(this.submitButton).toBeVisible();
  }

  async signIn(identifier: string, password: string, method: 'email' | 'phone' = 'email'): Promise<void> {
    const tab = method === 'email' ? this.emailTab : this.phoneTab;
    const identifierInput = method === 'email' ? this.emailInput : this.phoneInput;

    if (await tab.isVisible()) {
      await tab.click();
    }
    await identifierInput.fill(identifier);
    await this.passwordInput.fill(password);
    await this.submitButton.click();

    await this.page.close();
  }
}