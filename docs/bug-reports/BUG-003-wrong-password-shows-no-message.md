# BUG-003: Login with a wrong password shows no message

| Field | Value |
| --- | --- |
| **Severity** | Major: the user gets no feedback and does not know what went wrong |
| **Priority** | Medium |
| **Status** | Open |
| **Area** | Login page (`/login`) |
| **Requirement** | RNF Segurança · RNF Usabilidade |
| **Environment** | https://conectalutas.netlify.app · Chromium (Playwright 1.65) · Windows 11 |
| **Found on** | 2026-12-07 · reproduced 3 of 3 |
| **Automated test** | `@LOGIN-02` in [`features/e2e/login.feature`](../../features/e2e/login.feature) (tagged `@bug @fail`) |

## Summary

When an athlete types a wrong password, the API correctly refuses the login. But the login page shows **no message at all**: the button goes back to "Entrar" and nothing else changes.

## Steps to reproduce

1. Have an athlete account, for example one created on `/register`.
2. Open https://conectalutas.netlify.app/login.
3. Type the account's email and the password `Errada@123`.
4. Click **Entrar**.

## Expected result

The page shows a message such as **"E-mail ou senha inválidos."** and stays on the login page.

## Actual result

The page stays on `/login` with no message.

| Where | What happens |
| --- | --- |
| API `POST /Usuario/login` | **401** `{"mensagem":"E-mail ou senha inválidos."}` (correct) |
| Login page | No message shown |

## Evidence

![The login page after a wrong password: no message is shown](images/bug-003-wrong-password.png)

## Probable cause

In `LoginPage.jsx`, the `catch` block that handles a failed login is empty: it only has a comment. The API message is never passed to `setError`, so nothing appears on the page.

```jsx
} catch (err) {
  // ... (seu tratamento de erro de login)
}
```

## Impact

- The user cannot tell a wrong password from a slow or broken site, and may keep retrying.
- The API already sends a safe message that does not say which field is wrong. The page only needs to show it.
