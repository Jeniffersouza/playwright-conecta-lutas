import { defineConfig, devices } from '@playwright/test';
import { defineBddProject } from 'playwright-bdd';
import { API_URL, FRONT_URL } from './env';

export default defineConfig({
  fullyParallel: true,
  // The API runs on a small free server: more parallel tests only make it slower.
  workers: 4,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],

  // The API runs on a free plan that sleeps after 15 minutes without traffic.
  // The global setup wakes it up once, before any test runs.
  globalSetup: './global-setup.ts',
  timeout: 60_000,
  expect: { timeout: 10_000 },

  use: {
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },

  projects: [
    {
      // Browser scenarios written in Gherkin (features/e2e/*.feature)
      ...defineBddProject({
        name: 'e2e',
        features: 'features/e2e/*.feature',
        steps: 'features/e2e/steps/*.ts',
      }),
      use: { ...devices['Desktop Chrome'], baseURL: FRONT_URL },
    },
    {
      // API scenarios written in Gherkin (features/api/*.feature)
      ...defineBddProject({
        name: 'api',
        features: 'features/api/*.feature',
        steps: 'features/api/steps/*.ts',
      }),
      use: { baseURL: API_URL, extraHTTPHeaders: { Accept: 'application/json' } },
    },
  ],
});
