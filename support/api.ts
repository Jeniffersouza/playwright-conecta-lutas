import type { APIRequestContext, APIResponse } from '@playwright/test';
import { API_URL } from '../env';
import type { Athlete } from './test-data';

type Named = { id: number; nome: string };

async function idByName(request: APIRequestContext, path: string, nome: string): Promise<number> {
  const list: Named[] = await (await request.get(`${API_URL}${path}`)).json();
  const item = list.find((x) => x.nome === nome);
  if (!item) throw new Error(`"${nome}" not found in ${path}. Is the base data seeded?`);
  return item.id;
}

/**
 * Signs up an athlete through the API.
 * Uses the full API address, so it also works from the e2e project (whose baseURL is the site).
 */
export async function signUpAthlete(request: APIRequestContext, athlete: Athlete): Promise<APIResponse> {
  return request.post(`${API_URL}/api/Atleta/cadastrar-atleta`, {
    data: {
      nomeCompleto: athlete.name,
      email: athlete.email,
      password: athlete.password,
      dataNascimento: `${athlete.birthDate}T00:00:00`,
      cpf: athlete.cpf,
      sexo: athlete.sex === 'Masculino' ? 1 : 2,
      graduacaoId: await idByName(request, '/api/Graduacao', athlete.belt),
      peso: athlete.weightKg,
      esporteId: await idByName(request, '/api/Esporte', athlete.sport),
      academiaId: await idByName(request, '/api/Academia', athlete.academy),
    },
  });
}
