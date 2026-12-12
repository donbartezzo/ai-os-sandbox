# ai-os-sandbox

Syntetyczna aplikacja do testowania agentów AI: prosta lista zadań. Nie jest produktem, nie zawiera prawdziwych danych i nie służy do wdrożenia.

| Projekt        | Rola                                     |
| -------------- | ---------------------------------------- |
| `apps/web`     | Angular: lista i formularz               |
| `apps/api`     | NestJS: REST, dane tylko w pamięci       |
| `libs/shared`  | wspólny kontrakt, walidacja i sortowanie |
| `apps/web-e2e` | Playwright                               |

```bash
corepack enable && pnpm install
pnpm start    # http://localhost:4200, API na 127.0.0.1:3000
pnpm check    # format, lint, testy, build, typecheck
pnpm e2e      # wymaga: pnpm exec playwright install chromium
```

Przykładowe zadania dla agentów są w [`tasks/`](tasks/README.md).

Aplikacja ma celowo pozostawione niedoskonałości, które są przedmiotem tych zadań. Zewnętrzne zgłoszenia i pull requesty nie są przyjmowane.
