import { expect } from '@playwright/test';
import { Then, When } from './fixtures';

// A 1x1 PNG: the API requires a cover photo when a championship is created.
const COVER = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
  'base64',
);

function championship(name: string) {
  return {
    Nome: name,
    DataInicio: '2030-06-01T09:00:00',
    DataFim: '2030-06-02T18:00:00',
    SobreEvento: 'Campeonato criado por teste automatizado.',
    LocalEvento: 'Ginásio de Teste',
    TaxaInscricao: '50',
    Premiacoes: 'Medalhas',
    MaxInscritos: '100',
    IdadeMinima: '16',
    IdadeMaxima: '60',
    LinkRegulamento: 'https://conectalutas.netlify.app',
    LinkInscricao: 'https://conectalutas.netlify.app',
  };
}

When('I request the list of championships', async ({ request, world }) => {
  world.response = await request.get('/Campeonato');
});

When('I create a championship named {string}', async ({ request, world }, name: string) => {
  world.response = await request.post('/Campeonato', {
    multipart: { ...championship(name), Foto: { name: 'cover.png', mimeType: 'image/png', buffer: COVER } },
  });
  if (world.response.status() === 201) world.championshipId = (await world.response.json()).id;
});

When('I create a championship with no data', async ({ request, world }) => {
  world.response = await request.post('/Campeonato', { multipart: {} });
});

When('I request the championship', async ({ request, world }) => {
  world.response = await request.get(`/Campeonato/${world.championshipId}`);
});

When('I rename the championship to {string}', async ({ request, world }, name: string) => {
  // JSON body: numbers must be sent as numbers, not as the text used in the form.
  world.response = await request.put(`/Campeonato/${world.championshipId}`, {
    data: { ...championship(name), TaxaInscricao: 50, MaxInscritos: 100, IdadeMinima: 16, IdadeMaxima: 60 },
  });
});

When('I delete the championship', async ({ request, world }) => {
  world.response = await request.delete(`/Campeonato/${world.championshipId}`);
  if (world.response.status() === 204) world.championshipDeleted = true; // nothing left to clean up
});

Then('the championship name is {string}', async ({ world }, name: string) => {
  expect((await world.response!.json()).nome).toBe(name);
});
