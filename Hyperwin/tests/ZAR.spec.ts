import { test, expect } from '@playwright/test';

test('test ZAR', async ({ page }) => {
  await page.goto('https://hyperwin1.com/');
  await page.getByTestId('nav-login-button').click();
  await page.getByRole('tab', { name: 'By email' }).click();
  await page.getByTestId('login-email-input').click();
  await page.getByTestId('login-email-input').fill('13116f22785b@hyperwin.org');
  await page.getByTestId('login-password-input').click();
  await page.getByTestId('login-password-input').fill('Test123@');
  await page.getByTestId('login-submit-button').click();
  await page.getByRole('button', { name: 'Deposit' }).click();
  await page.getByRole('button', { name: 'Bank Account (ZAR)' }).click();
  await page.getByRole('button', { name: 'ZAR 300' }).click();
  await page.getByRole('button', { name: 'Deposit' }).click();
  await page.waitForEvent('load');
  await page.close();
});