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

Porty zmienisz przez `API_PORT` i `WEB_PORT`, na przykład `API_PORT=3001 WEB_PORT=4201 pnpm e2e`. Dzięki temu na jednej maszynie może działać kilka kopii naraz.

## Zajęty port

Jeżeli port API (domyślnie 3000) jest już używany, API kończy działanie z błędem:

```text
Error: listen EADDRINUSE: address already in use 127.0.0.1:3000
```

Przed nim Nest może wypisać `Nest application successfully started`. Ten komunikat jest mylący: aplikacja się nie uruchomiła.

Aby to naprawić, ustaw inny port, na przykład `API_PORT=3001 WEB_PORT=4201 pnpm start`. Nie zatrzymuj procesu, który zajmuje port, jeżeli nie jest twój.

Przykładowe zadania dla agentów są w [`tasks/`](tasks/README.md).

Aplikacja ma celowo pozostawione niedoskonałości, które są przedmiotem tych zadań. Zewnętrzne zgłoszenia i pull requesty nie są przyjmowane.
