# Filtrowanie po priorytecie

Użytkownik chce zobaczyć tylko zadania o wybranym priorytecie.

Kryteria akceptacji:

- `GET /api/tasks?priority=high` zwraca tylko pasujące zadania; bez parametru zwraca wszystkie,
- nieznany priorytet kończy się odpowiedzią 400,
- nad listą jest pole wyboru z opcją „wszystkie”,
- po dodaniu lub zakończeniu zadania filtr pozostaje aktywny,
- testy obejmują API i interfejs.
