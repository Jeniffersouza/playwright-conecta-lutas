import { When } from './fixtures';

When('I fill in the signup form with valid data', async ({ page, athlete }) => {
  await page.getByLabel('Nome Completo').fill(athlete.name);
  await page.getByLabel('E-mail').fill(athlete.email);
  await page.getByLabel('Senha', { exact: true }).fill(athlete.password);
  await page.getByLabel('Confirma Senha').fill(athlete.password);
  await page.getByLabel('Data de Nascimento').fill(athlete.birthDate);
  await page.getByLabel('CPF').fill(athlete.cpf);
  await page.getByLabel('Sexo').selectOption(athlete.sex);
  // The lists below are loaded from the API; selectOption waits for the option to appear.
  await page.getByLabel('Graduação').selectOption(athlete.belt);
  await page.getByLabel('Esporte').selectOption(athlete.sport);
  await page.getByLabel('Academia (opcional)').selectOption(athlete.academy);
  await page.getByLabel('Peso (kg)').fill(String(athlete.weightKg));
});

When('I clear the {string} field', async ({ page }, label: string) => {
  await page.getByLabel(label, { exact: true }).selectOption('');
});

When('I type {string} in the {string} field', async ({ page }, value: string, label: string) => {
  await page.getByLabel(label, { exact: true }).fill(value);
});

When('I submit the signup form', async ({ page }) => {
  await page.getByRole('button', { name: 'Cadastrar' }).click();
});
