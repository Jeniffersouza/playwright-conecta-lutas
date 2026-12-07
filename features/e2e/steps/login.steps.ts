import { expect, type Page } from '@playwright/test';
import { API_URL } from '../../../env';
import { Given, When, Then } from './fixtures';

async function logIn(page: Page, email: string, password: string) {
  await page.getByLabel('E-mail').fill(email);
  await page.getByLabel('Senha').fill(password);
  await page.getByRole('button', { name: 'Entrar' }).click();
}

// Creates the account through the API, so login scenarios do not depend on the signup page.
Given('an athlete account exists', async ({ request, athlete }) => {
  const esportes: { id: number; nome: string }[] = await (await request.get(`${API_URL}/api/Esporte`)).json();
  const academias: { id: number; nome: string }[] = await (await request.get(`${API_URL}/api/Academia`)).json();
  const graduacoes: { id: number; nome: string }[] = await (await request.get(`${API_URL}/api/Graduacao`)).json();

  const response = await request.post(`${API_URL}/api/Atleta/cadastrar-atleta`, {
    data: {
      nomeCompleto: athlete.name,
      email: athlete.email,
      password: athlete.password,
      dataNascimento: `${athlete.birthDate}T00:00:00`,
      cpf: athlete.cpf,
      sexo: athlete.sex === 'Masculino' ? 1 : 2,
      graduacaoId: graduacoes.find((g) => g.nome === athlete.belt)!.id,
      peso: athlete.weightKg,
      esporteId: esportes.find((e) => e.nome === athlete.sport)!.id,
      academiaId: academias.find((a) => a.nome === athlete.academy)!.id,
    },
  });
  expect(response.status(), await response.text()).toBe(201);
});

Given('I am logged in', async ({ page, athlete }) => {
  await page.goto('/login');
  await logIn(page, athlete.email, athlete.password);
  await expect(page.getByRole('button', { name: 'Menu do usuário' })).toBeVisible();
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
  await expect(page).toHaveURL(/\/perfil\/\d+$/);
});

Then('I see the user menu', async ({ page }) => {
  await expect(page.getByRole('button', { name: 'Menu do usuário' })).toBeVisible();
});
