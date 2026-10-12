# Archived Task

Closed At: 2026-10-12T10:35:09.574Z
Result: PASS
Source File: tasks/todo.md

# Current Task

Task ID: 2026-10-12-context-session-and-claude-adapter
Task Date: 2026-10-12
Task Status: ACTIVE

## Tryb pracy
CONTENT_FIX

Uzasadnienie trybu:
Agent wybral najmniejszy bezpieczny tryb pracy.

## Cel / Outcome
Uściślić zasady sesji i MCP oraz odchudzić adapter Claude.

## Kryteria sukcesu
- Punkty 2 3 4 wdrożone; diff i gate:local PASS.

## Priorytet / Blocker
Największy blocker teraz: niedokładne zasady zarządzania kontekstem.
Dowód blockera: próg 15–20 wymian i blanket OFF dla MCP.
Czy ten task rusza blocker: TAK
Jeśli NIE, powód: NOT_APPLICABLE
Dlaczego mimo to robimy teraz: nie dotyczy
Warunek powrotu do blockera: nie dotyczy

## Kontekst dla agenta
Moduł: workflow
Tryb zmiany: code-change
Dozwolone pliki do zmiany:
- CLAUDE.md
- docs/CONTEXT_BUDGET_GUARD.md
- tasks/todo.md
- tasks/archive/**
Kontrakty do przeczytania: tylko pliki potrzebne do taska
Czego nie ruszać: pliki poza zakresem

## Zakres
Moduł: workflow
Pliki: CLAUDE.md, docs/CONTEXT_BUDGET_GUARD.md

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
Root cause: sztywny próg 15–20 wymian, założenie always-on MCP i powtórzenia w adapterze.
Dowód: poprzedni audyt oraz odczyt obu dokumentów.
Minimalny fix: kryteria użyteczności kontekstu, odroczone schematy, adapter z importem AGENTS.md.
Test: odczyt diffu i zgodność z kontraktem; bez testów powielających copy.

## Plan
- [ ] Przeczytać tylko pliki potrzebne do zmiany.
- [ ] Wykonać minimalny diff.
- [ ] Uruchomić weryfikację.

## Weryfikacja
Odczyt diffu: zachowane zasady punktu 1 i AGENTS.md; brak stałego TTL lub modelu.
git diff --check
npm run --silent gate:local
Expected result: PASS.

## Review / Wyniki
Co zmieniono: sesja, MCP, adapter; bez zmian konfiguracji hosta.
Jak sprawdzono: odczyt diffu (37 zmienionych linii dokumentacji), git diff --check PASS, gate:local PASS.
PASS / FAIL: PASS
Ryzyka: brak pomiaru ekonomicznych oszczędności.
Follow-up: brak.
