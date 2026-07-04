import { test, expect } from '@playwright/test';

test.describe('Login UI - practice-test-login', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/practice-test-login/');
  });

  test('logs in successfully with valid credentials', async ({ page }) => {
    await page.locator('#username').fill('student');
    await page.locator('#password').fill('Password123');
    await page.locator('#submit').click();

    await expect(page).toHaveURL(/logged-in-successfully/);
    await expect(page.locator('body')).toContainText('Congratulations');
  });

  test('shows an error for an invalid username', async ({ page }) => {
    await page.locator('#username').fill('wrongStudent');
    await page.locator('#password').fill('Password123');
    await page.locator('#submit').click();

    await expect(page.locator('#error')).toBeVisible();
    await expect(page.locator('#error')).toHaveText('Your username is invalid!');
  });

  test('shows an error for an invalid password', async ({ page }) => {
    await page.locator('#username').fill('student');
    await page.locator('#password').fill('wrongPassword');
    await page.locator('#submit').click();

    await expect(page.locator('#error')).toBeVisible();
    await expect(page.locator('#error')).toHaveText('Your password is invalid!');
  });
});
