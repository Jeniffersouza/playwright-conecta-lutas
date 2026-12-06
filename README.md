# playwright-conecta-lutas

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

End-to-end and API tests for [Conecta Lutas](https://conectalutas.netlify.app), a platform for martial arts championships (jiu-jitsu), built with **Playwright** and **TypeScript**.

> 🚧 Work in progress. This project replaces the team's earlier [Cypress suite](https://github.com/ConectaLutas/Cypress_ConectaLutas).

## System under test

| Part | Technology | URL |
| --- | --- | --- |
| Frontend | React | https://conectalutas.netlify.app |
| API | .NET 8, MySQL | https://api-conectalutas.onrender.com (Swagger) |

Source code: [github.com/ConectaLutas](https://github.com/ConectaLutas?tab=repositories).

## Test projects

| Project | Folder | What it covers |
| --- | --- | --- |
| `e2e` | `tests/e2e` | User flows in the browser |
| `api` | `tests/api` | API endpoints, with no browser |

**The API sleeps.** It runs on a free plan that sleeps after 15 minutes without traffic. A [global setup](global-setup.ts) wakes it up once before the tests start, so no single test fails because of a slow first request.

## How to run

Requires [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install
npx playwright install chromium
npm test             # all tests
npm run test:e2e     # browser tests only
npm run test:api     # API tests only
npm run report       # open the HTML report
```

The tests run against the live site by default. To test another environment, set `FRONT_URL` and `API_URL`.

## License

[MIT](LICENSE)
