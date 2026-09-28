import { expect, type Locator, type Page } from '@playwright/test';

export class ForgotPasswordPage {
	readonly page: Page;
	readonly emailTab: Locator;
	readonly phoneTab: Locator;
	readonly emailInput: Locator;
	readonly countryCodeInput: Locator;
	readonly phoneInput: Locator;
	readonly sendOtpButton: Locator;

	constructor(page: Page) {
		this.page = page;
		this.emailTab = page.getByRole('tab', { name: 'By email', exact: true });
		this.phoneTab = page.getByRole('tab', { name: 'By phone', exact: true });
		this.emailInput = page.getByRole('textbox', { name: 'Email', exact: true });
		this.countryCodeInput = page.getByRole('textbox', { name: 'Country code', exact: true });
		this.phoneInput = page.getByRole('textbox', { name: '000 000 000', exact: true });
		this.sendOtpButton = page.getByRole('button', { name: 'Send OTP', exact: true });
	}

	async goto(): Promise<void> {
		await this.page.goto('/forgot-password', { waitUntil: 'commit' });
	}

	async expectVisible(method: 'email' | 'phone' = 'email'): Promise<void> {
		const tab = method === 'email' ? this.emailTab : this.phoneTab;
		const identifierInput = method === 'email' ? this.emailInput : this.phoneInput;

		if (await tab.isVisible()) {
			await tab.click();
		}

		await expect(identifierInput).toBeVisible();
		await expect(this.sendOtpButton).toBeVisible();
	}

	async requestOtp(identifier: string, method: 'email' | 'phone' = 'email'): Promise<void> {
		if (!identifier.trim()) {
			throw new Error(`A ${method} is required to request a password reset`);
		}

		await this.expectVisible(method);
		const identifierInput = method === 'email' ? this.emailInput : this.phoneInput;
		await identifierInput.fill(identifier.trim());
		await this.sendOtpButton.click();
	}
}
