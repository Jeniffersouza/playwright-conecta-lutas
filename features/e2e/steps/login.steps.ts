import { expect, type Page } from '@playwright/test';
import { signUpAthlete } from '../../../support/api';
import { Given, When, Then } from './fixtures';

// Login hashes the password on a small free server, so it can take longer than the default wait.
const LOGIN_TIMEOUT = 30_000;

async function logIn(page: Page, email: string, password: string) {
  await page.getByLabel('E-mail').fill(email);
  await page.getByLabel('Senha').fill(password);
  await page.getByRole('button', { name: 'Entrar' }).click();
}

// Creates the account through the API, so login scenarios do not depend on the signup page.
Given('an athlete account exists', async ({ request, athlete }) => {
  const response = await signUpAthlete(request, athlete);
  expect(response.status(), await response.text()).toBe(201);
});

Given('I am logged in', async ({ page, athlete }) => {
  await page.goto('/login');
  await logIn(page, athlete.email, athlete.password);
  await expect(page.getByRole('button', { name: 'Menu do usuário' })).toBeVisible({ timeout: LOGIN_TIMEOUT });
});

When('I log in with my email and password', async ({ page, athlete }) => {
  await logIn(page, athlete.email, athlete.password);
});

When('I log in with my email and the password {string}', async ({ page, athlete }, password: string) => {
  await logIn(page, athlete.email, password);
});

When('I submit the login form', async ({ page }) => {
  await page.getByRole('button', { name: 'Entrar' }).click();
});

When('I choose {string} in the user menu', async ({ page }, item: string) => {
  await page.getByRole('button', { name: 'Menu do usuário' }).click();
  await page.getByRole('button', { name: item }).click();
});

Then('I am taken to my profile page', async ({ page }) => {
  await expect(page).toHaveURL(/\/perfil\/\d+$/, { timeout: LOGIN_TIMEOUT });
});

Then('I see the user menu', async ({ page }) => {
  await expect(page.getByRole('button', { name: 'Menu do usuário' })).toBeVisible();
});
