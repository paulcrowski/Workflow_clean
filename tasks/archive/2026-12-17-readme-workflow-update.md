# Archived Task

Closed At: 2026-12-17T18:13:36.160Z
Result: PASS
Source File: tasks/todo.md

# Current Task

Task ID: 2026-12-17-readme-workflow-update
Task Date: 2026-12-17
Task Status: ACTIVE

## Tryb pracy
CONTENT_FIX

Uzasadnienie trybu:
Agent wybral najmniejszy bezpieczny tryb pracy.

## Cel / Outcome
Opisać w README po polsku i angielsku ostatnie trzy zmiany, ich korzyści i ograniczenia.

## Kryteria sukcesu
- Obie wersje odpowiadają skryptom i procedurze Studio, pokazują przykład oraz wyjaśniają koszt i granice weryfikacji.

## Priorytet / Blocker
Największy blocker teraz: Opisać w README po polsku i angielsku ostatnie trzy zmiany, ich korzyści i ograniczenia.
Dowód blockera: polecenie użytkownika i aktualny task
Czy ten task rusza blocker: TAK
Jeśli NIE, powód: NOT_APPLICABLE
Dlaczego mimo to robimy teraz: nie dotyczy
Warunek powrotu do blockera: nie dotyczy

## Kontekst dla agenta
Moduł: workflow
Tryb zmiany: code-change
Dozwolone pliki do zmiany:
- README.md
- tasks/todo.md
- tasks/archive/**
Kontrakty do przeczytania: tylko pliki potrzebne do taska
Czego nie ruszać: pliki poza zakresem

## Zakres
Moduł: workflow
Pliki: README.md

## Escalation
Czy brakuje danych do bezpiecznej zmiany?
NIE

Jeśli TAK:
Status: BLOCKED_BY_MISSING_EVIDENCE
Najmniejszy następny krok: audit albo test reprodukcyjny

## Klasyfikacja
REQUIRED

Uzasadnienie:
Zmiana jest wymagana dla aktualnego outcome.

## Diagnoza
README pomijało nowe warunki PASS, zachowanie kryteriów z przecinkami i koszt opcjonalnego Studio. Przykład zamknięcia zadania pomijał opis weryfikacji.

## Plan
- [x] Porównać opis z procedurami i skryptami.
- [x] Uzupełnić obie wersje językowe i przykład zamykania zadania.
- [x] Zweryfikować odnośniki i przykłady.

## Weryfikacja
Przegląd różnic, porównanie z wersją 7e2890e, sprawdzenie lokalnych linków i node --test scripts/*.test.js.

## Review / Wyniki
Co zmieniono: README po polsku i angielsku opisuje korzyści, koszty, ograniczenia i wymagane pola przed zamknięciem zadania.
Jak sprawdzono: Odczyt obu wersji i porównanie z kodem, 23 poprawne odnośniki lokalne, 9 z 9 testów Node przeszło.
PASS / FAIL: PASS
Ryzyka: Koszt Studio zależy od zadania i modelu. Nie mierzono czasu ani zużycia tokenów.
Follow-up: brak.
