import { randomInt } from 'node:crypto';

/** An athlete with unique data, so tests can run many times against the same database. */
export type Athlete = {
  name: string;
  email: string;
  password: string;
  birthDate: string; // YYYY-MM-DD
  cpf: string; // 11 digits, valid check digits
  sex: 'Masculino' | 'Feminino';
  belt: string;
  sport: string;
  academy: string;
  weightKg: number;
};

/**
 * Builds a new athlete. Emails use @example.com, a domain reserved for tests.
 * The API has no endpoint to delete users, so these accounts stay in the database.
 */
export function newAthlete(): Athlete {
  const id = `${Date.now()}${randomInt(1000, 9999)}`;
  return {
    name: `Atleta Teste ${id}`,
    email: `qa.athlete.${id}@example.com`,
    password: 'Teste@123',
    birthDate: '1995-05-10',
    cpf: newCpf(),
    sex: 'Masculino',
    belt: 'Branca',
    sport: 'Jiu-Jitsu',
    academy: 'Academia Exemplo',
    weightKg: 76.5,
  };
}

/** Generates a random CPF with valid check digits (the signup form validates them). */
export function newCpf(): string {
  const digits = Array.from({ length: 9 }, () => randomInt(0, 10));
  if (new Set(digits).size === 1) digits[0] = (digits[0] + 1) % 10; // all-equal CPFs are invalid

  for (const length of [9, 10]) {
    const sum = digits.slice(0, length).reduce((acc, digit, i) => acc + digit * (length + 1 - i), 0);
    const rest = 11 - (sum % 11);
    digits.push(rest >= 10 ? 0 : rest);
  }
  return digits.join('');
}
