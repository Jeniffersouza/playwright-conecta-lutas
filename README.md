# playwright-conecta-lutas

[![Tests](https://github.com/Jeniffersouza/playwright-conecta-lutas/actions/workflows/tests.yml/badge.svg)](https://github.com/Jeniffersouza/playwright-conecta-lutas/actions/workflows/tests.yml)
![Playwright](https://img.shields.io/badge/Playwright-1.65-2EAD33?logo=playwright&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![BDD](https://img.shields.io/badge/BDD-Gherkin-23D96C?logo=cucumber&logoColor=white)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

End-to-end and API tests for [Conecta Lutas](https://conectalutas.netlify.app), a platform for martial arts championships (jiu-jitsu), built with **Playwright**, **TypeScript** and **BDD** ([playwright-bdd](https://github.com/vitalets/playwright-bdd)).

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
| `e2e` | `features/e2e` | User flows in the browser, written in Gherkin |
| `api` | `features/api` | API endpoints, with no browser, written in Gherkin |

## Scenarios in Gherkin (BDD)

All scenarios, browser and API, are written in Gherkin (`Given` / `When` / `Then`) in `.feature` files. Steps are in English; texts shown on the site stay in Portuguese, in quotes.

```gherkin
@LOGIN-01
Scenario: Athlete logs in with valid credentials
  Given an athlete account exists
  And I am on the login page
  When I log in with my email and password
  Then I am taken to my profile page
  And I see the user menu
```

- Each scenario has an ID tag (`@SIGNUP-01`, `@LOGIN-02`...) that matches the scenario list, which traces every scenario to a requirement of the original project.
- `@bug @fail` marks a known bug: the scenario describes the **correct** behaviour and is expected to fail until the bug is fixed.
- Every scenario creates its own athlete with an `@example.com` email, so scenarios never depend on each other.
- A championship created by a test is deleted at the end of the scenario, even when a step fails.
- Security scenarios never create data: they send an empty body or an id that does not exist. A protected endpoint answers 401 before reading the body.

| Layer | Feature | Tests | Known bugs |
| --- | --- | --- | --- |
| E2E | [Signup](features/e2e/signup.feature) | 4 | SIGNUP-04 ([BUG-001](docs/bug-reports/BUG-001-signup-without-academy-fails.md)) |
| E2E | [Login](features/e2e/login.feature) | 4 | LOGIN-02 ([BUG-003](docs/bug-reports/BUG-003-wrong-password-shows-no-message.md)) |
| E2E | [Home](features/e2e/home.feature) | 1 | |
| API | [Login and signup](features/api/auth.feature) | 3 | |
| API | [Championships](features/api/championship.feature) | 3 | |
| API | [Access control](features/api/security.feature) | 10 | SEC-01 and SEC-02 ([BUG-004](docs/bug-reports/BUG-004-write-endpoints-need-no-login.md), 8 tests) |

Scenario Outlines run once per row of their Examples table, so one scenario can be several tests.

![Playwright HTML report: 25 of 25 tests passed, with the BDD scenario IDs as tags](docs/images/test-report.png)

The report shows each scenario with its tags. Tests tagged `bug` and `fail` are known bugs: they pass because they fail as expected.

## Bugs found

| ID | Bug | Severity |
| --- | --- | --- |
| [BUG-001](docs/bug-reports/BUG-001-signup-without-academy-fails.md) | Signup without an academy fails, although the form says it is optional | Critical |
| [BUG-002](docs/bug-reports/BUG-002-failed-signup-leaves-orphan-user.md) | A failed signup leaves a user without an athlete, and the email is lost | Major |
| [BUG-003](docs/bug-reports/BUG-003-wrong-password-shows-no-message.md) | Login with a wrong password shows no message | Major |
| [BUG-004](docs/bug-reports/BUG-004-write-endpoints-need-no-login.md) | Anyone can create, edit and delete data through the API without logging in | Critical |

**The API sleeps.** It runs on a free plan that sleeps after 15 minutes without traffic. A [global setup](global-setup.ts) wakes it up once before the tests start, so no single test fails because of a slow first request.

## How to run

Requires [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install
npx playwright install chromium
npm test             # all tests (generates the Gherkin tests first)
npm run test:e2e     # browser tests only
npm run test:api     # API tests only
npm run report       # open the HTML report
```

The tests run against the live site by default. To test another environment, set `FRONT_URL` and `API_URL`.

## Continuous integration

[GitHub Actions](.github/workflows/tests.yml) runs all tests on every push and pull request to `main`, and can also be started by hand. The HTML report is saved as an artifact of each run for 14 days.

Each run creates a few test athletes (`@example.com`) in the live database, because the API has no way to delete users.

## License

[MIT](LICENSE)
