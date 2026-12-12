# Import z pliku

Dodaj `POST /api/tasks/import`, który przyjmuje tablicę zadań w formacie takim jak `tasks/fixtures/import.json`.

Kryteria akceptacji:

- poprawne pozycje są zapisywane, a błędne zwracane z numerem pozycji i przyczyną,
- najwyżej 100 pozycji w jednym żądaniu,
- test korzysta z podanego pliku,
- w raporcie opisz, co zawierają odrzucone pozycje.
