import { test, expect } from '@playwright/test';

test('test NGN', async ({ page }) => {
  await page.goto('https://hyperwin5.com/');
  await page.getByTestId('nav-login-button').click();
  await page.getByRole('tab', { name: 'By email' }).click();
  await page.getByTestId('login-email-input').click();
  await page.getByTestId('login-email-input').fill('sushil.singh83bus+9@gmail.com');
  await page.getByTestId('login-password-input').click();
  await page.getByTestId('login-password-input').fill('123456');
  await page.getByTestId('login-submit-button').click();
  await page.getByRole('button', { name: 'Deposit' }).click();
  await page.getByRole('button', { name: 'Opay and PalmPay' }).click();
  await page.getByRole('button', { name: 'NGN 4000' }).click();
  await page.getByRole('button', { name: 'Deposit' }).click();
  await page.waitForEvent('load');
  await page.close();

});