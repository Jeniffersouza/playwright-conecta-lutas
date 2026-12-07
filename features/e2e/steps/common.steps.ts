import { expect } from '@playwright/test';
import type { DataTable } from 'playwright-bdd';
import { Given, Then } from './fixtures';

// Steps shared by several features.

const pages: Record<string, string> = {
  home: '/',
  signup: '/register',
  login: '/login',
};

Given('I am on the {word} page', async ({ page }, name: string) => {
  await page.goto(pages[name]);
});

Then('I see the heading {string}', async ({ page }, text: string) => {
  await expect(page.getByRole('heading', { name: text })).toBeVisible();
});

Then('I see the message {string}', async ({ page }, text: string) => {
  await expect(page.getByText(text, { exact: true })).toBeVisible();
});

Then('I see these errors:', async ({ page }, table: DataTable) => {
  for (const [message] of table.raw()) {
    await expect(page.getByText(message, { exact: true })).toBeVisible();
  }
});

Then('I stay on the {word} page', async ({ page }, name: string) => {
  await expect(page).toHaveURL(new RegExp(`${pages[name]}$`));
});

Then('I am taken to the login page', async ({ page }) => {
  await expect(page).toHaveURL(/\/login$/);
});

Then('I see the {string} button', async ({ page }, name: string) => {
  await expect(page.getByRole('button', { name, exact: true })).toBeVisible();
});
