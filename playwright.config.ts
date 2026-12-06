import { defineConfig, devices } from '@playwright/test';

export const FRONT_URL = process.env.FRONT_URL ?? 'https://conectalutas.netlify.app';
export const API_URL = process.env.API_URL ?? 'https://api-conectalutas.onrender.com';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],

  // The API runs on a free plan that sleeps after 15 minutes without traffic.
  // The global setup wakes it up once, before any test runs.
  globalSetup: './global-setup.ts',
  timeout: 60_000,

  use: {
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },

  projects: [
    {
      name: 'e2e',
      testDir: './tests/e2e',
      use: { ...devices['Desktop Chrome'], baseURL: FRONT_URL },
    },
    {
      name: 'api',
      testDir: './tests/api',
      use: { baseURL: API_URL, extraHTTPHeaders: { Accept: 'application/json' } },
    },
  ],
});
