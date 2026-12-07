# BUG-001: Signup without an academy fails, although the form says it is optional

| Field | Value |
| --- | --- |
| **Severity** | Critical: athletes without an academy cannot sign up |
| **Priority** | High |
| **Status** | Open |
| **Area** | Athlete signup (`/register`) · `POST /api/Atleta/cadastrar-atleta` |
| **Requirement** | RF Cadastro de atletas e academias |
| **Environment** | https://conectalutas.netlify.app · API https://api-conectalutas.onrender.com · Chromium (Playwright 1.65) · Windows 11 |
| **Found on** | 2026-12-07 · reproduced 3 of 3 |
| **Automated test** | `@SIGNUP-04` in [`features/e2e/signup.feature`](../../features/e2e/signup.feature) (tagged `@bug @fail`) |

## Summary

The signup form labels the academy as **"Academia (opcional)"**. When an athlete leaves it empty, the API answers **500 Internal Server Error** and the page shows "Falha na comunicação com o servidor." The athlete is not created.

## Steps to reproduce

1. Open https://conectalutas.netlify.app/register.
2. Fill in every required field with valid data: name, a new email, password `Teste@123` in both password fields, birth date, a valid CPF, Sexo, Graduação, Esporte and Peso.
3. Leave **Academia (opcional)** and **Professor (opcional)** as "Selecione".
4. Click **Cadastrar**.

## Expected result

The athlete is created and the page shows "Atleta cadastrado com sucesso!", then goes to the login page.

## Actual result

The page shows **"Falha na comunicação com o servidor."** and stays on the form.

| Request | Status |
| --- | --- |
| Without `academiaId` | 500, with an empty body |
| Same data with `academiaId: 1` | 201, "Atleta cadastrado com sucesso!" |

The page says "communication failure" and not "signup failed" because of how the 500 reaches the browser. The response comes without the CORS header, so the browser blocks it (`net::ERR_FAILED`), and the page cannot read the status.

## Evidence

![The signup form with Academia empty shows "Falha na comunicação com o servidor."](images/bug-001-signup-without-academy.png)

## Probable cause

In the `Atleta` model, `AcademiaId` is an `int?` but also has `[Required]`. Because of that, the migration created the `AcademiaId` column as `NOT NULL`, and the database rejects the insert.

```csharp
[Required(ErrorMessage = "A academia é obrigatória.")]
public int? AcademiaId { get; set; }
```

The front treats the academy as optional (comment in `RegisterPage.jsx`: "Academia e Professor são opcionais no Figma"), so the two sides disagree.

## Impact

- Any athlete who does not choose an academy cannot sign up.
- Each failed attempt also leaves a broken account behind. See [BUG-002](BUG-002-failed-signup-leaves-orphan-user.md).
