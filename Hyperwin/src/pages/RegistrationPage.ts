import { expect, type Locator, type Page } from '@playwright/test';

export type RegistrationDetails = {
	method?: 'email' | 'phone';
	firstName?: string;
	lastName?: string;
	email?: string;
	phone?: string;
	password: string;
	confirmPassword?: string;
	promoCode?: string;
	acceptTerms?: boolean;
};

export class RegistrationPage {
	readonly page: Page;
	readonly emailTab: Locator;
	readonly phoneTab: Locator;
	readonly firstNameInput: Locator;
	readonly lastNameInput: Locator;
	readonly emailInput: Locator;
	readonly phoneInput: Locator;
	readonly passwordInput: Locator;
	readonly confirmPasswordInput: Locator;
	readonly promoCodeInput: Locator;
	readonly termsCheckbox: Locator;
	readonly submitButton: Locator;

	constructor(page: Page) {
		this.page = page;
		this.emailTab = page.getByRole('tab', { name: 'By email', exact: true });
		this.phoneTab = page.getByRole('tab', { name: 'By phone', exact: true });
		this.firstNameInput = page.locator('input[name="firstName"], input[autocomplete="given-name"]');
		this.lastNameInput = page.locator('input[name="lastName"], input[autocomplete="family-name"]');
		this.emailInput = page.getByTestId('reg-email-input');
		this.phoneInput = page.locator('input[name="phone"], input[autocomplete="tel"], input[placeholder="00000 00000"]');
		this.passwordInput = page.locator('input[name="password"]');
		this.confirmPasswordInput = page.locator('input[name="confirmPassword"], input[name="passwordConfirmation"]');
		this.promoCodeInput = page.locator('input[name="promoCode"], input[name="promo_code"]');
		this.termsCheckbox = page.getByRole('checkbox', { name: /terms|conditions/i });
		this.submitButton = page.getByRole('button', { name: /register|create account|sign up/i }).last();
	}

	async expectVisible(method: 'email' | 'phone' = 'phone'): Promise<void> {
		const tab = method === 'email' ? this.emailTab : this.phoneTab;
		const identifierInput = method === 'email' ? this.emailInput : this.phoneInput;

		if (await tab.isVisible()) {
			await tab.click();
		}

		await expect(identifierInput).toBeVisible();
		await expect(this.passwordInput).toBeVisible();
		await expect(this.submitButton).toBeVisible();
	}

	async register(details: RegistrationDetails): Promise<void> {
		const method = details.method ?? (details.email ? 'email' : 'phone');
		const tab = method === 'email' ? this.emailTab : this.phoneTab;
		const identifierInput = method === 'email' ? this.emailInput : this.phoneInput;
		const identifier = method === 'email' ? details.email : details.phone;

		if (!identifier) {
			throw new Error(`A ${method} is required for registration`);
		}

		if (await tab.isVisible()) {
			await tab.click();
		}

		if (details.firstName) await this.firstNameInput.fill(details.firstName);
		if (details.lastName) await this.lastNameInput.fill(details.lastName);
		await identifierInput.fill(identifier);
		await this.passwordInput.fill(details.password);
		if (details.confirmPassword) await this.confirmPasswordInput.fill(details.confirmPassword);
		if (details.promoCode) await this.promoCodeInput.fill(details.promoCode);
		if (details.acceptTerms) await this.termsCheckbox.check();

		await this.submitButton.click();
        
        await this.page.close();
	}
}
