# Archived Task

Closed At: 2026-12-17T17:31:03.173Z
Result: PASS
Source File: tasks/todo.md

# Current Task

Task ID: 2026-12-17-concise-workflow-rules
Task Date: 2026-12-17
Task Status: ACTIVE

## Tryb pracy
CONTENT_FIX

Uzasadnienie trybu:
Agent wybral najmniejszy bezpieczny tryb pracy.

## Cel / Outcome
Uprościć instrukcje i uzgodnić planowanie z faktycznymi limitami zmian.

## Kryteria sukcesu
- Krótsze zasady zachowują granice i dowody oraz wskazują właściwe progi i sposób oceny zmian instrukcji.

## Priorytet / Blocker
Największy blocker teraz: Uprościć instrukcje i uzgodnić planowanie z faktycznymi limitami zmian.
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
- AGENT_DEV_POLICY.md
- docs/AGENT_READY_WORKFLOW.md
- tasks/todo.md
- tasks/archive/**
Kontrakty do przeczytania: tylko pliki potrzebne do taska
Czego nie ruszać: pliki poza zakresem

## Zakres
Moduł: workflow
Pliki: AGENTS.md, AGENT_DEV_POLICY.md, docs/AGENT_READY_WORKFLOW.md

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
Root cause: Stały formularz powtarza instrukcje. Próg planowania rozmijał się z kontrolą zmian.
Dowód: AGENTS.md miał 187 linii i próg ponad 20 plików. FEATURE odrzuca 13 liczonych plików.
Minimalny fix: Skrócono raport i plan, doprecyzowano komunikację, limity oraz sposób porównywania instrukcji.
Test: Odczyt diffu i 15 symulacji CHECK_DIFF_NUMSTAT dla pięciu trybów, na limicie i po przekroczeniu osobno linii oraz plików. Wszystkie zgodne z oczekiwaniem.

## Plan
- [x] Sprawdzić stan wyjściowy i zakres.
- [x] Poprawić instrukcje.
- [x] Zweryfikować zmianę.

## Weryfikacja
Komendy:
git diff --check
npm run gate:local
Odczyt diffu i 15 symulacji CHECK_DIFF_NUMSTAT dla pięciu trybów, na limicie i po przekroczeniu osobno linii oraz plików. Wszystkie zgodne z oczekiwaniem.
Expected result: PASS.

## Review / Wyniki
Co zmieniono: Skrócono raport i plan, doprecyzowano komunikację, limity oraz sposób porównywania instrukcji.
Jak sprawdzono: Odczyt diffu i 15 symulacji CHECK_DIFF_NUMSTAT dla pięciu trybów, na limicie i po przekroczeniu osobno linii oraz plików. Wszystkie zgodne z oczekiwaniem. Kontrola diffu i gate:local.
PASS / FAIL: PASS
Ryzyka: Nie mierzono efektywności modeli w niezależnych sesjach.
Follow-up: brak.
