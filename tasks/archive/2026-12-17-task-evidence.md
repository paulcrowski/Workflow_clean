# Archived Task

Closed At: 2026-12-17T18:03:23.518Z
Result: PASS
Source File: tasks/todo.md

# Current Task

Task ID: 2026-12-17-task-evidence
Task Date: 2026-12-17
Task Status: ACTIVE

## Tryb pracy
RUNTIME_FIX

Uzasadnienie trybu:
Task utworzony przez task lifecycle.

## Cel / Outcome
Zachować pełne kryteria zadania i odrzucać PASS bez udokumentowanej zmiany i weryfikacji.

## Kryteria sukcesu
- Całe kryterium trafia do zadania i archiwum. Niepełny PASS zatrzymuje walidację bez zapisu. FAIL i stan oczekiwania działają.

## Priorytet / Blocker
Największy blocker teraz: Zachować pełne kryteria zadania i odrzucać PASS bez udokumentowanej zmiany i weryfikacji.
Dowód blockera: polecenie użytkownika i aktualny task
Czy ten task rusza blocker: TAK
Jeśli NIE, powód: NOT_APPLICABLE
Dlaczego mimo to robimy teraz: nie dotyczy
Warunek powrotu do blockera: nie dotyczy

## Kontekst dla agenta
Moduł: workflow
Tryb zmiany: code-change
Maksymalny zakres plików: allowlista z taska
Dozwolone pliki do zmiany:
- scripts/task-lifecycle.js
- scripts/check-task.js
- scripts/task-review.js
- scripts/task-lifecycle.test.js
- docs/TASK_LIFECYCLE.md
- tasks/todo.md
- tasks/archive/**
Kontrakty do przeczytania: AGENTS.md oraz tylko potrzebne docs dla tego taska
Pliki zakazane: wszystko poza allowlistą
Czego nie ruszać: pliki poza zakresem

## Zakres
Moduł: workflow
Pliki: scripts/task-lifecycle.js, scripts/check-task.js, scripts/task-review.js, scripts/task-lifecycle.test.js, docs/TASK_LIFECYCLE.md

## Reprodukcja / dowód problemu
Na poprzedniej wersji wszystkie 4 nowe testy zawiodły. Zadanie z 2 października miało PASS przy pustym podsumowaniu.

## Escalation
Czy brakuje danych do bezpiecznej zmiany?
NIE

Jeśli TAK:
Brakujące dane: brak
Czego nie da się potwierdzić: brak
Ryzyko kodowania teraz: niskie po utrzymaniu scope locka
Najmniejszy następny krok: wykonać najmniejszą zmianę z allowlisty

## Klasyfikacja
REQUIRED

Uzasadnienie:
Zmiana jest wymagana dla aktualnego stanu workflow.

## Diagnoza
Parser listy odrzucał część kryterium po przecinku. Zamknięcie zapisywało sam werdykt.

## Granice
CLI zadania i kontrola wpisu. Bez zmian istniejących archiwów, listy plików i sposobu zapisu na dysk.

## Kontrakt
Wejście to pełny tekst kryteriów i sekcja podsumowania. Aktywne zadanie może czekać na test. Udokumentowany PASS lub FAIL pozwala na archiwizację i powrót do READY_FOR_NEXT_TASK.

## Failure modes
Puste, domyślne i sprzeczne pola przy PASS mają zatrzymać zamknięcie przed zapisem. Powtórne zamknięcie gotowego zadania ma zostać odrzucone. Bez ponawiania błędów walidacji.

## Guard Scope
REQUIRED GUARDS:
- Wspólna kontrola wyniku zadania przed zapisem i przy sprawdzaniu.
NICE_TO_HAVE GUARDS:
- Brak.
OVERBUILD GUARDS:
- Bez automatycznego uruchamiania poleceń z treści zadania.
ParkingLot.md updated: NOT_NEEDED

## Plan
- [x] Odtworzyć na starym CLI. Zachować przecinki i sprawdzić wynik przed zapisem.
- [x] Porównać obie ścieżki walidacji, stan zadania po błędzie i po zamknięciu.

## Weryfikacja
node --test scripts/*.test.js
CHECK_TASK_FILE dla 15 archiwów, git diff --check i npm run gate:local.

## Definition of Done
Próby regresji przechodzą, niepoprawne zamknięcie nie zmienia zadania, brak zmian poza zakresem. Projekt nie wymaga kompilacji.

## Review / Wyniki
Co zmieniono: Zachowano pełny tekst kryterium i dodano walidację podsumowania w obu poleceniach.
Jak sprawdzono: 4 testy regresji od FAIL do PASS. Z 15 archiwów jedynie nieuzasadniony PASS z 2 października został odrzucony.
PASS / FAIL: PASS
Ryzyka: Kontrola formatu nie potwierdza prawdziwości opisu testu.
Follow-up: brak.
