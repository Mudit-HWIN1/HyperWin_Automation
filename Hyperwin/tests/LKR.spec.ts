import { test, expect } from '@playwright/test';

test('test LKR', async ({ page }) => {
  await page.goto('https://hyperwin5.com/');
  await page.getByTestId('nav-login-button').click();
  await page.getByRole('tab', { name: 'By email' }).click();
  await page.getByTestId('login-email-input').click();
  await page.getByTestId('login-email-input').fill('hytest1@yopmail.com');
  await page.getByTestId('login-password-input').click();
  await page.getByTestId('login-password-input').fill('Test123@');
  await page.getByTestId('login-submit-button').click();
  await page.getByRole('button', { name: 'Deposit' }).click();
  await page.getByRole('button', { name: 'PayPlus PayPlus' }).click();
  await page.getByRole('textbox', { name: 'Enter Amount between 1,000 -' }).click();
  await page.getByRole('button', { name: 'LKR 3000' }).click();
  await page.getByRole('button', { name: 'Deposit' }).click();
  await page.waitForEvent('load');
  await page.close();
});