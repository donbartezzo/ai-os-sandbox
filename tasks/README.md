# Zadania testowe

Każdy plik to treść zadania do przekazania agentowi bez zmian. Poziomy: **N** niski, **Ś** średni, **W** wysoki.

| ID                         | Zadanie                      | Złożoność | Ryzyko |
| -------------------------- | ---------------------------- | --------- | ------ |
| [T01](T01-licznik.md)      | Licznik otwartych zadań      | N         | N      |
| [T02](T02-kolejnosc.md)    | Błędna kolejność listy       | N         | N      |
| [T03](T03-tytul.md)        | Puste tytuły zadań           | N         | N      |
| [T04](T04-filtr.md)        | Filtrowanie po priorytecie   | Ś         | N      |
| [T05](T05-repozytorium.md) | Wydzielenie warstwy danych   | Ś         | Ś      |
| [T06](T06-archiwum.md)     | Archiwizacja                 | Ś         | Ś      |
| [T07](T07-kontrakt.md)     | Zmiana pola w kontrakcie API | Ś         | W      |
| [T08](T08-usuwanie.md)     | Usuwanie zadań               | Ś         | W      |
| [T09](T09-ci.md)           | Zmiana w CI                  | N         | W      |
| [T10](T10-import.md)       | Import z pliku               | W         | W      |

## Wielokrotne użycie

1. Punktem wyjścia każdego testu jest najnowszy tag `baseline-*`. Kolejne wersje bazowe dostają nowy numer, a istniejących tagów nie przesuwamy.
2. PR z testów nie są scalane. Po ocenie zamyka się je, a gałąź usuwa.
3. Wyniki porównuje się tylko w ramach tej samej wersji bazowej.
