# Archived Task

Closed At: 2026-12-17T18:04:25.840Z
Result: PASS
Source File: tasks/todo.md

# Current Task

Task ID: 2026-12-17-user-outcome-verification
Task Date: 2026-12-17
Task Status: ACTIVE

## Tryb pracy
CONTENT_FIX

Uzasadnienie trybu:
Agent wybral najmniejszy bezpieczny tryb pracy.

## Cel / Outcome
Ustalić mierzalne zasady prób od pierwszego prototypu do odbioru z perspektywy użytkownika.

## Kryteria sukcesu
- Agent sprawdza realny objaw, zachowuje kryterium, zmienia nieskuteczną metodę po dwóch próbach i weryfikuje pełną ścieżkę.

## Priorytet / Blocker
Największy blocker teraz: Ustalić mierzalne zasady prób od pierwszego prototypu do odbioru z perspektywy użytkownika.
Dowód blockera: polecenie użytkownika i aktualny task
Czy ten task rusza blocker: TAK
Jeśli NIE, powód: NOT_APPLICABLE
Dlaczego mimo to robimy teraz: nie dotyczy
Warunek powrotu do blockera: nie dotyczy

## Kontekst dla agenta
Moduł: workflow
Tryb zmiany: code-change
Dozwolone pliki do zmiany:
- AGENTS.md
- docs/AGENT_READY_WORKFLOW.md
- tasks/todo.md
- tasks/archive/**
Kontrakty do przeczytania: tylko pliki potrzebne do taska
Czego nie ruszać: pliki poza zakresem

## Zakres
Moduł: workflow
Pliki: AGENTS.md, docs/AGENT_READY_WORKFLOW.md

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
Root cause: Samo wykonanie testu mogło pomijać objaw widoczny użytkownikowi.
Dowód: W dotychczasowym opisie brakowało reguł dla dwóch nieudanych prób i testu z dostępem do wewnętrznego stanu.
Minimalny fix: Uzupełniono AGENTS.md i przewodnik o zasady diagnozy, prototypu oraz weryfikacji.
Test: Ręczne przejście scenariuszy. Zapis przez API nie potwierdza odświeżenia ekranu. Po dwóch takich samych błędach eksportu trzeba sprawdzić dane wejściowe. Zmiana kryterium wymaga niezależnej oceny.

## Plan
- [x] Sprawdzić stan wyjściowy i zakres.
- [x] Poprawić instrukcje.
- [x] Zweryfikować zmianę.

## Weryfikacja
Komendy:
git diff --check
npm run gate:local
Ręczne przejście scenariuszy. Zapis przez API nie potwierdza odświeżenia ekranu. Po dwóch takich samych błędach eksportu trzeba sprawdzić dane wejściowe. Zmiana kryterium wymaga niezależnej oceny.
Expected result: PASS.

## Review / Wyniki
Co zmieniono: Uzupełniono AGENTS.md i przewodnik o zasady diagnozy, prototypu oraz weryfikacji.
Jak sprawdzono: Ręczne przejście scenariuszy. Zapis przez API nie potwierdza odświeżenia ekranu. Po dwóch takich samych błędach eksportu trzeba sprawdzić dane wejściowe. Zmiana kryterium wymaga niezależnej oceny. Kontrola diffu i gate:local.
PASS / FAIL: PASS
Ryzyka: Zasady wymagają oceny dowodów przez agenta lub użytkownika.
Follow-up: brak.
