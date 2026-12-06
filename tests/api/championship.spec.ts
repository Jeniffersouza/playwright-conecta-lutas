import { test, expect } from '@playwright/test';

test.describe('Championships API', () => {
  test('should list championships', async ({ request }) => {
    const response = await request.get('/Campeonato');

    expect(response.status()).toBe(200);
    expect(Array.isArray(await response.json())).toBe(true);
  });
});
