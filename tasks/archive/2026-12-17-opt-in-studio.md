# Archived Task

Closed At: 2026-12-17T18:08:16.764Z
Result: PASS
Source File: tasks/todo.md

# Current Task

Task ID: 2026-12-17-opt-in-studio
Task Date: 2026-12-17
Task Status: ACTIVE

## Tryb pracy
FEATURE

Uzasadnienie trybu:
Opcjonalny sposób prowadzenia pracy zespołowej w repozytorium.

## Cel / Outcome
Udostępnić Studio na wyraźne polecenie z niezależnym recenzentem i jedną osobą odpowiedzialną za integrację.

## Kryteria sukcesu
- Profile można wczytać, audyt pozostaje bez zapisu, wykonawca otrzymuje zamknięty zakres i oddaje dowody do niezależnego odbioru. Bez obsługi delegacji agent raportuje ograniczenie.

## Priorytet / Blocker
Największy blocker teraz: Udostępnić Studio na wyraźne polecenie z niezależnym recenzentem i jedną osobą odpowiedzialną za integrację.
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
- AGENTS.md
- README.md
- docs/STUDIO.md
- .codex/agents/eggbot.toml
- .codex/agents/juicer.toml
- .codex/agents/wykonawca.toml
- tasks/todo.md
- tasks/archive/**
Kontrakty do przeczytania: AGENTS.md oraz tylko potrzebne docs dla tego taska
Pliki zakazane: wszystko poza allowlistą
Czego nie ruszać: pliki poza zakresem

## Zakres
Moduł: workflow
Pliki: AGENTS.md, README.md, docs/STUDIO.md, .codex/agents/eggbot.toml, .codex/agents/juicer.toml, .codex/agents/wykonawca.toml

## Reprodukcja / dowód problemu
W wersji 54a29cc brakowało instrukcji Studio i lokalnych profili recenzenta, wykonawcy i planisty.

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
Brak jawnego wywołania i podziału odpowiedzialności przy niezależnym odbiorze.

## Granice
Tylko instrukcje i profile projektu. Bez serwera, bazy, globalnej konfiguracji i zmian uprawnień.

## Kontrakt
Wyraźne polecenie Studio uruchamia procedurę. Prowadzący odpowiada za integrację i kontrolę końcową. Eggbot uzgadnia zakres, Juicer definiuje próbę i ocenia dowody, wykonawca realizuje jedną zmianę. Audyt pozostaje bez zapisów.

## Failure modes
Brak obsługi profili pozwala przekazać instrukcje ręcznie. Bez delegowania lub dowodów prowadzący zgłasza ograniczenie i nie przyznaje pełnego PASS Studio. Po dwóch próbach bez postępu zmienia metodę.

## Guard Scope
REQUIRED GUARDS:
- Jeden autor pliku, oddzielny odbiór i zachowanie trybu zadania.
NICE_TO_HAVE GUARDS:
- Brak.
OVERBUILD GUARDS:
- Bez osobnej infrastruktury i konfiguracji globalnej.
ParkingLot.md updated: NOT_NEEDED

## Plan
- [x] Opisać wywołanie Studio oraz zwykłe zadania.
- [x] Dodać profile i procedurę.
- [x] Sprawdzić składnię, odnośniki i ścieżki decyzji.

## Weryfikacja
Python 3.11 z tomllib, codex debug prompt-input, przegląd scenariuszy, node --test scripts/*.test.js i npm run gate:local.

## Definition of Done
Profile mają zgodne nazwy, opisy i instrukcje. Procedura respektuje audyt i informuje o braku recenzji. Zmiany instrukcji nie wymagają kompilacji.

## Review / Wyniki
Co zmieniono: Trzy lokalne profile, opcjonalne Studio w AGENTS.md, instrukcja i przykłady w README po polsku i angielsku.
Jak sprawdzono: tomllib wczytał 3 profile, 26 odnośników lokalnych prowadzi do istniejących ścieżek, Codex wczytał regułę AGENTS.md, testy Node 9/9. Odczyt instrukcji potwierdził rozdział ról w audycie, wdrożeniu i przy braku delegowania.
PASS / FAIL: PASS
Ryzyka: Sprawdzenie statyczne profili. Nie uruchamiano sesji z zespołem ani nie potwierdzono automatycznego wykrycia ról przez hosta.
Follow-up: Przy pierwszym zleceniu Studio sprawdzić delegowanie i odbiór na faktycznej zmianie.
