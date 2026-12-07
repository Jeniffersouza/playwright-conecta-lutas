import { test as base, createBdd } from 'playwright-bdd';
import { newAthlete, type Athlete } from '../../../support/test-data';

/**
 * Data shared by the steps of one scenario.
 * Every scenario gets its own new athlete, so scenarios never depend on each other.
 */
export const test = base.extend<{ athlete: Athlete }>({
  athlete: async ({}, use) => {
    await use(newAthlete());
  },
});

export const { Given, When, Then } = createBdd(test);
