import { test, expect } from '@playwright/test';

test('test PKR', async ({ page }) => {
  await page.goto('https://hyperwin4.com/');
  await page.getByTestId('nav-login-button').click();
  await page.getByRole('tab', { name: 'By email' }).click();
  await page.getByTestId('login-email-input').click();
  await page.getByTestId('login-email-input').click();
  await page.getByTestId('login-password-input').click();
  await page.getByTestId('login-email-input').fill('hyptest@yopmail.com');
  await page.getByTestId('login-password-input').fill('Test123@');
  await page.getByTestId('login-submit-button').click();
  await page.getByRole('button', { name: 'Deposit' }).click();
  await page.getByRole('button', { name: 'Easypaisa Easypaisa' }).click();
  await page.getByRole('button', { name: 'PKR 800' }).click();
  await page.getByRole('button', { name: 'Deposit' }).click();
  await page.waitForEvent('load'); 
  await page.close();
});