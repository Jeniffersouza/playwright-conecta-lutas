# BUG-002: A failed signup leaves a user without an athlete, and the email is lost

| Field | Value |
| --- | --- |
| **Severity** | Major: the person cannot sign up again with the same email |
| **Priority** | High |
| **Status** | Open |
| **Area** | `POST /api/Atleta/cadastrar-atleta` |
| **Requirement** | RF Cadastro de atletas e academias |
| **Environment** | API https://api-conectalutas.onrender.com |
| **Found on** | 2026-12-07 · reproduced 3 of 3 |
| **Automated test** | Not automated yet |

## Summary

Signup saves two records: first the **user** (login), then the **athlete**. They are not saved together in one transaction. When saving the athlete fails, the user stays in the database without an athlete. Trying again with the same email gives "E-mail já cadastrado.", but the account can log in.

## Steps to reproduce

1. Send a signup that fails when the athlete is saved. Today, leaving out `academiaId` does this (see [BUG-001](BUG-001-signup-without-academy-fails.md)):

   ```http
   POST /api/Atleta/cadastrar-atleta
   Content-Type: application/json

   {
     "nomeCompleto": "Atleta Teste",
     "email": "new.email@example.com",
     "password": "Teste@123",
     "dataNascimento": "1995-05-10T00:00:00",
     "cpf": "<valid CPF>",
     "sexo": 1,
     "graduacaoId": 1,
     "peso": 76.5,
     "esporteId": 1
   }
   ```

2. Send the same signup again, now with `"academiaId": 1`.
3. Log in with the same email and password: `POST /Usuario/login`.

## Expected result

- Step 1 fails and saves **nothing**.
- Step 2 creates the athlete: **201**.

## Actual result

| Step | Status | Body |
| --- | --- | --- |
| 1. First signup | 500 | (empty) |
| 2. Same email, now valid | **409** | `{"mensagem":"E-mail já cadastrado."}` |
| 3. Login | **200** | a valid token |

The user exists and can log in, but has no athlete profile. The person can never finish signing up with that email.

## Probable cause

In `AtletaController.CadastrarAtleta`, `_userManager.CreateAsync(usuario, ...)` saves the user first. Only afterwards does `_context.SaveChangesAsync()` save the athlete. There is no transaction around the two steps, so when the second step fails, the first is not undone.

## Impact

- One failure on the athlete step loses the email for good.
- Every failure leaves a broken account in the database.
- After logging in, the front searches for the athlete with `GET /api/Atleta/por-usuario/{id}`, does not find one, and sends the user to the home page.
