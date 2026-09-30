import { test, expect } from '@playwright/test';

test('test INR', async ({ page }) => {
  await page.goto('https://hyperwin5.com/');
  await page.getByTestId('nav-login-button').click();
  await page.getByRole('tab', { name: 'By email' }).click();
  await page.getByTestId('login-email-input').click();
  await page.getByTestId('login-email-input').fill('test4@yopmail.com');
  await page.getByTestId('login-email-input').press('Tab');
  await page.getByTestId('login-password-input').fill('Test123@');
  await page.getByTestId('login-submit-button').click();
  await page.getByRole('button', { name: 'INR' }).click();
  await page.getByRole('button', { name: 'Deposit' }).click();
  await page.getByRole('button', { name: 'Intent Intent' }).click();
  await page.getByRole('button', { name: 'INR 1000' }).click();
  await page.getByRole('button', { name: 'Deposit' }).click();
  await page.waitForEvent('load');
  await page.close();
});