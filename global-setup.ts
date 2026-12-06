import { API_URL } from './playwright.config';

/**
 * Wakes up the API before the tests run.
 * On Render's free plan the API sleeps after 15 minutes without traffic,
 * and the first request can take about a minute.
 */
export default async function globalSetup(): Promise<void> {
  const deadline = Date.now() + 3 * 60_000;

  while (Date.now() < deadline) {
    try {
      const response = await fetch(`${API_URL}/swagger/v1/swagger.json`, {
        signal: AbortSignal.timeout(60_000),
      });
      if (response.ok) return;
    } catch {
      // Not awake yet: try again.
    }
    await new Promise((resolve) => setTimeout(resolve, 5_000));
  }

  throw new Error(`The API at ${API_URL} did not wake up within 3 minutes.`);
}
