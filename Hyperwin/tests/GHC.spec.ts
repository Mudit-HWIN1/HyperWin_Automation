import { test, expect } from '@playwright/test';

test('test GHC', async ({ page }) => {
  await page.goto('https://hyperwin4.com/');
  await page.getByTestId('nav-login-button').click();
  await page.getByText('By phoneBy email').click();
  await page.getByRole('tab', { name: 'By email' }).click();
  await page.getByTestId('login-email-input').click();
  await page.getByTestId('login-email-input').fill('31c4f78ef685@hyperwin.org');
  await page.getByTestId('login-password-input').click();
  await page.getByTestId('login-password-input').fill('Test123@');
  await page.getByTestId('login-submit-button').click();
  await page.getByRole('button', { name: 'Deposit' }).click();
  await page.getByRole('button', { name: 'Mobile Money' }).click();
  const networkSelector = page.getByRole('combobox');
  await expect(networkSelector).toBeVisible();
  await networkSelector.click();
  await page.getByRole('option', { name: 'AirtelTigo Money' }).click();
  const amountInput = page.getByRole('textbox', { name: 'Enter Amount between 12 -' });
  await expect(amountInput).toBeVisible();
  await amountInput.click();
  await amountInput.fill('20');
  await page.getByRole('button', { name: 'Deposit' }).click();
  await page.waitForEvent('load');
  await page.close();
});