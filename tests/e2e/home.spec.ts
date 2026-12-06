import { test, expect } from '@playwright/test';

test.describe('Home page', () => {
  test('should show the welcome message and the upcoming championships section', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByRole('heading', { name: 'Bem-vindo ao Conecta Lutas' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Próximos Campeonatos' })).toBeVisible();
  });
});
