# BUG-004: Anyone can create, edit and delete data through the API without logging in

| Field | Value |
| --- | --- |
| **Severity** | Critical (security): anyone on the internet can change or delete the platform's data |
| **Priority** | High |
| **Status** | Open |
| **Area** | API write endpoints: championships, sports, belts, academies, teachers, categories |
| **Requirement** | RNF Segurança |
| **Environment** | API https://api-conectalutas.onrender.com |
| **Found on** | 2026-12-06 · reproduced 3 of 3 on 2026-12-10 |
| **Automated tests** | `@SEC-01` and `@SEC-02` in [`features/api/security.feature`](../../features/api/security.feature) (8 tests, tagged `@bug @fail`) |

## Summary

On the site, only an administrator sees the **Criar Campeonato** button. But the API does not check who is calling. With no token at all, anyone can create, edit and delete championships, and create sports, belts, academies, teachers and categories. The protection exists only in the user interface.

## Steps to reproduce

These requests do not change any data. They prove the missing check without creating anything.

1. Send each request below **without** an `Authorization` header. Use an empty body, or an id that does not exist.
2. Compare the answers with the endpoints that are protected.

A protected endpoint checks the token **first**, so it answers 401 before it reads the body or looks for the id. An unprotected endpoint skips that check, so it answers 400 (invalid body) or 404 (not found) instead.

## Expected result

**401 Unauthorized** for every request that writes data, as already happens for enrolment and bracket generation.

## Actual result

The same answers in all 3 runs:

| Request (no token) | Expected | Actual |
| --- | --- | --- |
| `POST /Campeonato` (empty form) | 401 | **400** |
| `PUT /Campeonato/999999` (empty body) | 401 | **400** |
| `DELETE /Campeonato/999999` | 401 | **404** |
| `POST /api/Esporte` (empty body) | 401 | **400** |
| `POST /api/Graduacao` (empty body) | 401 | **400** |
| `POST /api/Academia/cadastrar` (empty body) | 401 | **400** |
| `POST /api/Professor/cadastrar` (empty body) | 401 | **400** |
| `POST /api/Categoria` (empty body) | 401 | **400** |
| `POST /api/Inscricao/1/inscrever` (protected, for comparison) | 401 | 401 ✓ |
| `POST /api/Chave/1/gerar-chave` (protected, for comparison) | 401 | 401 ✓ |

**With valid data, the requests succeed.** The automated test `@API-CHAMP-01` in [`features/api/championship.feature`](../../features/api/championship.feature) sends no token. It still creates a championship (201), edits it (204) and deletes it (204). The test deletes it again at the end, so it leaves no data behind.

## Probable cause

The controllers for championships, sports, belts, academies, teachers and categories have no `[Authorize]` attribute. `InscricaoController` and `ChaveController` already use it:

```csharp
[HttpPost("{campeonatoId}/inscrever")]
[Authorize(AuthenticationSchemes = JwtBearerDefaults.AuthenticationScheme)]
```

The front already sends the token on every request (an interceptor in `src/api/api.js`). Adding `[Authorize]` would not break the site for logged-in users. Ideally the API should also check the user's role, so that only an administrator can manage championships, as the interface suggests.

## Impact

- Anyone can delete every championship with a simple loop over the ids.
- Anyone can create fake championships, sports or academies, and they would show on the public site and in the signup form.
- Deleting a championship also deletes its categories and every enrolment in it, because the database deletes them in cascade (`OnDelete(DeleteBehavior.Cascade)` in the migrations). Athletes would lose their enrolments with no warning.
- Hiding the button on the site gives a false sense of security: the API is public, and its Swagger page lists every endpoint.
