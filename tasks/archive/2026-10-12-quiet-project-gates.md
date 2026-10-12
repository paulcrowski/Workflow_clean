# Archived Task

Closed At: 2026-10-12T10:33:01.851Z
Result: PASS
Source File: tasks/todo.md

# Current Task

Task ID: 2026-10-12-quiet-project-gates
Task Date: 2026-10-12
Task Status: ACTIVE

## Tryb pracy
RUNTIME_FIX

## Cel / Outcome
Ograniczyć output gateów bez utraty diagnostyki.

## Kryteria sukcesu
Pełny log na dysku, krótki output, exit status i fail-closed; testy oraz gate:local PASS.

## Priorytet / Blocker
Największy blocker teraz: nieograniczony output komend w kontekście.
Dowód blockera: stdio inherit w check-project-gates.js.
Czy ten task rusza blocker: TAK
Jeśli NIE, powód: NOT_APPLICABLE
Dlaczego mimo to robimy teraz: nie dotyczy
Warunek powrotu do blockera: nie dotyczy

## Kontekst dla agenta
Moduł: workflow
Tryb zmiany: code-change
Maksymalny zakres plików: allowlista z taska
Dozwolone pliki do zmiany:
- scripts/check-project-gates.js
- scripts/check-project-gates.test.js
- docs/CONTEXT_BUDGET_GUARD.md
- tasks/todo.md
- tasks/archive/**
Kontrakty do przeczytania: AGENTS.md oraz tylko potrzebne docs dla tego taska
Pliki zakazane: wszystko poza allowlistą
Czego nie ruszać: pliki poza zakresem

## Zakres
Runner gateów i zasada ograniczania outputu; bez zmiany obowiązkowych kontroli.

## Reprodukcja / dowód problemu
Test regresyjny uruchamia npm z outputem ponad 1 MiB. Przed fixem cały output jest widoczny.

## Escalation
Dane do bezpiecznej zmiany zebrane; brak brakujących dowodów.

## Klasyfikacja
REQUIRED: zatwierdzony punkt 1 audytu.

## Diagnoza
Root cause: stdio inherit przekazuje pełny stdout/stderr projektu do kontekstu.
Dowód: scripts/check-project-gates.js:52.
Minimalny fix: log na dysku oraz ograniczona diagnostyka, bez buforowania całego outputu.

## Granice
Wyłącznie prezentacja wyniku istniejących gateów. Bez zmian wymaganych skryptów, konfiguracji modeli/MCP, retry i timeoutów.

## Kontrakt
INPUT: istniejące skrypty npm i konfiguracja gate.
STATUSES: VALIDATING -> RUNNING -> PASS lub FAIL; FAIL kończy flow.
SUCCESS: krótki wynik, exit 0 i ścieżka pełnego logu.
ERRORS: pełny log i ostatnie 4096 bajtów; zachowany kod npm, sygnał jako 128+numer, błąd startu jako 1.
SIDE EFFECTS: prywatne logi i fixture testów w systemowym katalogu tymczasowym; każdy run ma osobny katalog.
SOURCE OF TRUTH: status zakończenia procesu. Brak retry; ponowienie jawnie uruchamia gate od początku.

## Failure modes
Duży stdout/stderr: zapis do pliku bez limitu bufora w pamięci.
Błąd npm: zatrzymanie kolejnych gateów i diagnostyka.
Sygnał lub brak npm: FAIL, nigdy PASS.
Błąd zapisu logu: przerwanie przed uruchomieniem komendy.
Brak skryptu/placeholder: odrzucenie przed execution.
Dry-run/no-app: brak execution i logów.

## Guard Scope
REQUIRED: pełny log, exit status, zatrzymanie flow, regresje.
ParkingLot.md updated: NOT_NEEDED

## Plan
Test FAIL -> minimalny fix -> testy i gate PASS -> commit -> task:close.

## Weryfikacja
node --test --test-reporter=dot scripts/check-project-gates.test.js
npm run --silent gate:local
git diff --check
Expected result: testy i gatey PASS.

## Definition of Done
Testy failure-first, scope i obowiązkowe kontrole PASS.

## Review / Wyniki
Co zmieniono: output do prywatnych logów; przy FAIL tail 4096 B; status npm/sygnału zachowany.
Jak sprawdzono: baseline 3 FAIL; po fixie 5 testów PASS, gate:local PASS, git diff --check PASS.
PASS / FAIL: PASS
Ryzyka: logi tymczasowe zachowywane lokalnie.
Follow-up: osobny CONTENT_FIX dla sesji/MCP/CLAUDE.
