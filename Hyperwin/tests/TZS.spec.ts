import { test, expect } from '@playwright/test';

test('test TZS', async ({ page }) => {
  await page.goto('https://hyperwin3.com/');
  await page.getByTestId('nav-login-button').click();
  await page.getByRole('tab', { name: 'By email' }).click();
  await page.getByTestId('login-email-input').click();
  await page.getByTestId('login-email-input').fill('1e304d37c893@hyperwin.org');
  await page.getByTestId('login-password-input').click();
  await page.getByTestId('login-password-input').fill('Test123@');
  await page.getByTestId('login-submit-button').click();
  await page.getByRole('button', { name: 'Deposit' }).click();
  await page.getByRole('button', { name: 'Mobile Money' }).click();
  const networkSelector = page.getByRole('combobox');
  await expect(networkSelector).toBeVisible();
  await networkSelector.click();
  await page.getByRole('option', { name: 'Airtel Tanzania' }).click();
  await page.getByRole('button', { name: 'TZS 8000', exact: true }).click();
  await page.getByRole('button', { name: 'Deposit' }).click();
  await page.waitForEvent('load');
  await page.close();
});