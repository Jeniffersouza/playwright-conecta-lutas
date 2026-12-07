import { expect } from '@playwright/test';
import type { DataTable } from 'playwright-bdd';
import { signUpAthlete } from '../../../support/api';
import { newCpf } from '../../../support/test-data';
import { Given, When, Then } from './fixtures';

Given('an athlete account exists', async ({ request, athlete }) => {
  const response = await signUpAthlete(request, athlete);
  expect(response.status(), await response.text()).toBe(201);
});

When('I log in through the API with my email and the password {string}', async ({ request, athlete, world }, password: string) => {
  world.response = await request.post('/Usuario/login', { data: { email: athlete.email, password } });
});

When('I sign up through the API again with the same email', async ({ request, athlete, world }) => {
  // Same email, but a new CPF, so only the email is repeated.
  world.response = await signUpAthlete(request, { ...athlete, cpf: newCpf() });
});

When('I send {word} {word} without a token', async ({ request, world }, method: string, path: string) => {
  // Empty body: never creates data, even on endpoints that are not protected.
  world.response = await request.fetch(path, { method, data: method === 'DELETE' ? undefined : {} });
});

Then('the response status is {int}', async ({ world }, status: number) => {
  expect(world.response!.status(), await world.response!.text()).toBe(status);
});

Then('the response message is {string}', async ({ world }, message: string) => {
  const body = await world.response!.json();
  expect(body.mensagem ?? body.message).toBe(message);
});

Then('the response has a JWT token', async ({ world }) => {
  const { token } = await world.response!.json();
  // A JWT has three base64url parts separated by dots.
  expect(token).toMatch(/^[\w-]+\.[\w-]+\.[\w-]+$/);
});

Then('the response is a list', async ({ world }) => {
  expect(Array.isArray(await world.response!.json())).toBe(true);
});

Then('the response has errors for these fields:', async ({ world }, table: DataTable) => {
  const { errors } = await world.response!.json();
  for (const [field] of table.raw()) {
    expect(errors, `error for ${field}`).toHaveProperty(field);
  }
});
