# Agent-Ready Workflow

Cel tego dokumentu: projektowac taski tak, zeby agent mogl wykonac je lokalnie, deterministycznie i z dowodem PASS/FAIL.

Zacznij od `AGENTS.md`. Poniższe procedury stosuj tylko do pasujących zadań. W trybie `audit-only` oceniaj istniejące materiały bez zapisu, tworzenia wariantów ani uruchamiania renderu.

## Porównanie A/B

Gdy użytkownik chce porównać dwa rozwiązania, ustal wspólny punkt wyjścia, dane, ograniczenia i miarę sukcesu. Wybierz najmniejszą próbkę, która ujawni różnicę.

- Przy wyraźnym zleceniu pracy równoległej przydziel po jednym agencie na wariant. Dla zmian kodu użyj osobnych worktree z tego samego commita. Rozdziel też pliki wynikowe. Bez zlecenia delegacji porównaj warianty samodzielnie.
- Obie próby muszą mieścić się w dozwolonym zakresie. Zachowaj zaakceptowaną wersję. Porównaj ten sam scenariusz, sprzęt i rozdzielczość. Przy zmianach wizualnych pokaż ten sam moment obok siebie, w ruchu dla animacji.
- Podaj wyniki dla każdego kryterium, kompromisy i rekomendację. Jeśli oba warianty zawodzą, wskaż gdzie. Samo porównanie kończy się bez scalania i wdrożenia.

## Odbiór nagrania lub animacji

1. Ustal dokładną wersję i zakres. Obejrzyj cały oceniany materiał w normalnym tempie z dźwiękiem, jeśli go zawiera. Sprawdź płynność ruchu, kontakt postaci z podłożem i przedmiotami, czas na przeczytanie tekstu oraz synchronizację dźwięku z obrazem.
2. Przy usterce podaj czas i objaw. Obejrzyj podejrzany fragment klatka po klatce. Jeśli zlecono poprawki, popraw w zakresie zadania i zweryfikuj całą wynikową wersję ponownie.
3. Rozdziel pomiary techniczne, odtworzenie i akceptację użytkownika. Jeśli brakuje pełnego odtworzenia, wskaż obejrzany zakres i oznacz odbiór jako `HOLD_FOR_PLAYBACK`. Nie przyznawaj PASS za pełny odbiór na podstawie klatek, transkrypcji lub metadanych.

## Długa praca z limitem czasu (Persistent)

Używaj przy zadaniu z samodzielnie sprawdzalnym wynikiem. Tryb i budżet wybiera użytkownik. Nie obiecuj pracy w tle bez potwierdzenia, że jest dostępna. Limit czasu nie określa limitu kosztów ani zgody na płatne operacje.

Przykład polecenia na noc

> Do 7:00 czasu warszawskiego napraw eksport raportu w WebKit. Zachowaj publiczne API. Odtwórz błąd, sprawdź treść wyeksportowanego PDF i uruchom testy regresji. Zakończ wcześniej, gdy spełnisz kryteria. Bez publikacji.

Przy zmianie wskazówek zachowaj cel, dotychczasowe wyniki i termin, o ile użytkownik ich nie zmienił. Ponownie sprawdź części, na które wpłynęła korekta. Gdy zabraknie czasu lub dalszy postęp wymaga decyzji, podaj ostatni zweryfikowany wynik, podjęte decyzje i niespełnione kryteria. Częściowy sukces nie daje PASS dla całości.

## Tryby pracy

Kazdy task musi miec tryb:

- `MINIMAL_FIX` - maly bugfix, max 3 pliki, max 50 LOC, bez zmiany kontraktu i architektury.
- `CONTENT_FIX` - copy, statyczna tresc albo maly UI polish, max 3 pliki, max 80 LOC, bez runtime/danych/source of truth.
- `RUNTIME_FIX` - API, worker, parser, kolejka, cache, provider, UI status, fetchowanie, integracja.
- `STRUCTURE_FIX` - duzy plik, zaleznosci, granice modulow, god file.
- `FEATURE` - nowa funkcja albo nowe zachowanie.
- `AUDIT` - analiza bez kodowania.

Nie kazdy task odpala pelna procedure. Drobny fix potrzebuje root cause, minimalnego fixa i najblizszego testu. Runtime, struktura i feature wymagaja kontraktu, failure modes, Guard Scope i planu testow.

## Escalation

Jesli brakuje danych do bezpiecznej zmiany, nie koduj.

Uzyj formatu:

```text
ESCALATION:

Brakujace dane:
- ...

Czego nie moge potwierdzic:
- ...

Ryzyko kodowania teraz:
- ...

Najmniejszy nastepny krok:
- audit / test / log / reprodukcja

Status: BLOCKED_BY_MISSING_EVIDENCE
```

## Guard Scope

Dla `RUNTIME_FIX`, `STRUCTURE_FIX` i `FEATURE` podziel guardy:

- `REQUIRED GUARDS` - konieczne do aktualnego taska.
- `NICE_TO_HAVE GUARDS` - dobre, ale nie teraz.
- `OVERBUILD GUARDS` - nie robic w tym tasku.

Implementuj tylko `REQUIRED`. Reszte zapisz do `ParkingLot.md`, jesli jest uzyteczna.

## Od objawu do odbioru

Dla błędu potwierdź wersję i środowisko zgłoszenia. Zapisz działanie użytkownika, oczekiwany skutek i objaw. Przed poprawką sprawdź, czy próba wykrywa właśnie ten objaw.

```text
REPRO -> FAIL -> FIX -> PASS
```

Powtórz próbę na tych samych danych i ustawieniach. Jeśli problemu nie udało się odtworzyć, podaj brakujący dowód. Jeśli sam test jest błędny, uzasadnij zmianę oczekiwania osobno i uzyskaj niezależną ocenę przed uznaniem wyniku. Nie wyłączaj nieudanej próby, żeby zaliczyć zadanie.

### Nowy pomysł

Zanim rozbudujesz rozwiązanie, sprawdź jedną pełną ścieżkę w istniejącym produkcie. Przykładowo przy eksporcie zacznij od jednego raportu i otwórz pobrany plik. Sprawdź wartości i format. Dopiero po tej próbie rozszerzaj funkcję w uzgodnionym zakresie.

Gdy uwaga jest ogólna, np. „tu się gubię”, odtwórz konkretny moment. Wskaż, co użytkownik widział, a co jest hipotezą. Przydatny może być fragment nagrania lub podobny sprawdzony widok. Wybierz jedną zmianę i ustal, po czym poznasz poprawę.

### Brak postępu

Po dwóch próbach bez nowych informacji podaj oczekiwany i rzeczywisty wynik oraz odrzucone hipotezy. Przed kolejną próbą zmień sposób diagnozy. Przykładowo gdy dwie poprawki eksportu dają ten sam zły wynik, porównaj dane wejściowe z zawartością pliku przed dalszą edycją. To limit nieskutecznej metody. Nie ponawiaj operacji z efektem ubocznym bez sprawdzenia jej stanu i zasad ponawiania.

### Dowód dla każdego kryterium

- Powtarzalne kontrole automatyzuj w istniejących testach lub skryptach. Przy nawrocie błędu zachowaj próbę, która go wykrywa. Dla ocen wymagających człowieka zapisz kroki i kryterium odbioru w dozwolonym miejscu.
- Przejdź cały zmieniony scenariusz zwykłym interfejsem, także po integracji. Dla usługi użyj jej publicznego kontraktu. Zachowaj granice uprawnień i osobną zgodę na publikację.
- Wskaż wersję, obserwację i dowód dla każdego kryterium. Ujawnij użycie atrap, bezpośredniego odczytu stanu lub skrótów. Test API może potwierdzić zapis. Do potwierdzenia, że użytkownik zobaczy zmianę po odświeżeniu, trzeba sprawdzić także ekran.
- Gdy brakuje środowiska lub oceny człowieka, podaj sprawdzony zakres i brakującą próbę. Nie oznaczaj całego zadania jako `PASS`.

## Dobry task

Dobry task jest:
- scoped,
- closed loop,
- reproducible,
- deterministic,
- non-global.

Regula praktyczna:
Planuj zmiany w limitach trybu z `AGENTS.md`. Liczenie zmian i wyłączenia opisuje `scripts/check-diff-size.js`. Jeśli diagnoza wymaga przeczytania ponad 20 plików, podziel analizę na etapy.

**Zmiany instrukcji.** Porównuj jedną regułę naraz na tych samych zadaniach, z tym samym modelem, ustawieniami i stanem początkowym. Uwzględnij małą poprawkę, audyt bez zapisu i błąd z niepoprawnymi danymi. Porównaj wynik, dowody, naruszenia zakresu i koszt całego zadania, jeśli jest dostępny. Zachowaj uproszczenie tylko przy utrzymaniu jakości i zabezpieczeń. Samo skrócenie tekstu nie mierzy skuteczności agenta.

## Standard taska

Kazdy task powinien miec:

```text
CEL:
...

ZAKRES:
Modul: ...
Pliki: ...
Poza zakresem: ...

REPRO:
...

WERYFIKACJA:
...

PASS:
...

FAIL:
...
```

Bez tego agent bedzie zgadywal.

## Minimalny format przed kodowaniem

Dla `MINIMAL_FIX`:
- tryb,
- root cause,
- dowod,
- minimalny fix,
- najblizszy test.

Dla `CONTENT_FIX`:
- tryb,
- root cause,
- dowod,
- minimalny fix,
- test albo visual/render proof.

Dla `RUNTIME_FIX` / `STRUCTURE_FIX` / `FEATURE`:
- tryb,
- diagnoza,
- granice,
- kontrakt,
- failure modes,
- Guard Scope,
- plan testow,
- plan zmiany.

Dla `AUDIT`:
- fakty,
- dowody,
- ryzyka,
- minimalny plan naprawczy,
- zero kodu.
