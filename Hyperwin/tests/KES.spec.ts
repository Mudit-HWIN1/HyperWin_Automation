import { test, expect } from '@playwright/test';

test('test KES', async ({ page }) => {
  await page.goto('https://hyperwin2.com/');
  await page.getByTestId('nav-login-button').click();
  await page.getByRole('tab', { name: 'By email' }).click();
  await page.getByTestId('login-email-input').click();
  await page.getByTestId('login-email-input').fill('5a865e73f7f5@hyperwin.org');
  await page.getByTestId('login-password-input').click();
  await page.getByTestId('login-password-input').fill('Test123@');
  await page.getByTestId('login-submit-button').click();
  await page.getByRole('button', { name: 'Deposit' }).click();
  await page.getByRole('button', { name: 'Mobile Money (MoMo)' }).click();
  const networkSelector = page.getByRole('combobox');
  await expect(networkSelector).toBeVisible();
  await networkSelector.click();
  await page.getByRole('option', { name: 'MPESA' }).click();
  await page.getByRole('textbox', { name: '000 000*' }).click();
  await page.getByRole('textbox', { name: '000 000*' }).fill('243 567 890');
  await page.getByRole('textbox', { name: 'Enter Amount between 300 -' }).click();
  await page.getByRole('textbox', { name: 'Enter Amount between 300 -' }).fill('500');
  await page.getByRole('button', { name: 'KES 500', exact: true }).click();
  await page.getByRole('button', { name: 'Deposit' }).click();
  await page.waitForEvent('load');
  await page.close();
});