import type { APIResponse } from '@playwright/test';
import { test as base, createBdd } from 'playwright-bdd';
import { newAthlete, type Athlete } from '../../../support/test-data';

/** What one API scenario remembers between steps. */
export type ApiWorld = {
  response?: APIResponse;
  championshipId?: number;
  championshipDeleted?: boolean;
};

export const test = base.extend<{ athlete: Athlete; world: ApiWorld }>({
  athlete: async ({}, use) => {
    await use(newAthlete());
  },

  world: async ({ request }, use) => {
    const world: ApiWorld = {};
    await use(world);
    // Cleanup: delete the championship the scenario created, even if a step failed.
    if (world.championshipId && !world.championshipDeleted) await request.delete(`/Campeonato/${world.championshipId}`);
  },
});

export const { Given, When, Then } = createBdd(test);
