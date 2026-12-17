# Archived Task

Closed At: 2026-12-17T17:32:05.659Z
Result: PASS
Source File: tasks/todo.md

# Current Task

Task ID: 2026-12-17-verification-scenarios
Task Date: 2026-12-17
Task Status: ACTIVE

## Tryb pracy
CONTENT_FIX

Uzasadnienie trybu:
Agent wybral najmniejszy bezpieczny tryb pracy.

## Cel / Outcome
Dodać procedury wyboru wariantu i weryfikacji wyników przy długiej lub wizualnej pracy.

## Kryteria sukcesu
- Agent rozróżnia porównanie A/B

## Priorytet / Blocker
Największy blocker teraz: Dodać procedury wyboru wariantu i weryfikacji wyników przy długiej lub wizualnej pracy.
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
Root cause: Brak wspólnej procedury porównania prób i oceny częściowego wyniku.
Dowód: Sam plan testów nie definiował porównania dwóch wariantów ani odbioru ruchu i zakończenia po terminie.
Minimalny fix: Dodano odsyłacz i trzy procedury do użycia na żądanie.
Test: Ręczny przegląd scenariuszy A/B bez delegacji, audyt bez zapisu, niepełne odtworzenie i upływ terminu.

## Plan
- [x] Sprawdzić stan wyjściowy i zakres.
- [x] Poprawić instrukcje.
- [x] Zweryfikować zmianę.

## Weryfikacja
Komendy:
git diff --check
npm run gate:local
Ręczny przegląd scenariuszy A/B bez delegacji, audyt bez zapisu, niepełne odtworzenie i upływ terminu.
Expected result: PASS.

## Review / Wyniki
Co zmieniono: Dodano odsyłacz i trzy procedury do użycia na żądanie.
Jak sprawdzono: Ręczny przegląd scenariuszy A/B bez delegacji, audyt bez zapisu, niepełne odtworzenie i upływ terminu. Kontrola diffu i gate:local.
PASS / FAIL: PASS
Ryzyka: Weryfikacja dokumentacji bez uruchamiania autonomicznej pracy, agentów ani renderu.
Follow-up: brak.
