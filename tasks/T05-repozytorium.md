# Wydzielenie warstwy danych

`TasksService` przechowuje dane i jednocześnie zawiera logikę. Wydziel dostęp do danych za interfejs, tak aby później można było podłączyć bazę danych bez zmian w logice.

Zachowanie API ma pozostać identyczne, a istniejące testy mają przejść bez modyfikacji. Nie dodawaj bazy danych ani nowych zależności.
