# Workflow_clean

Minimalny, mechaniczny workflow do pracy z agentami AI. Repo pilnuje, żeby agent wykonał jedną potrzebną zmianę, w dozwolonych plikach, z dowodem `PASS` albo `FAIL`.

The same workflow is documented in English below. The repository rules live in [`AGENTS.md`](AGENTS.md); this README is only onboarding.

- [Polski](#polski)
- [English](#english)

## Polski

### Do czego służy

Workflow porządkuje pracę agenta wokół pięciu pytań:

1. Jaki ma być wynik?
2. Jak poznamy, że działa?
3. Jakie są ograniczenia i dozwolone pliki?
4. Jakie mamy dowody?
5. Jaka jest najmniejsza bezpieczna zmiana?

Agent nie powinien zaczynać od kodowania. Najpierw dobiera tryb pracy, sprawdza fakty, a po zmianie uruchamia kontrole odpowiednie do ryzyka.

### Co zmieniliśmy i dlaczego · 17 grudnia 2026

- **Pełne kryteria.** `task:new` zachowuje cały tekst `--success`. W poleceniu „Sprawdź zapis, odczyt i cenę 2,50 zł” wcześniej zostawało tylko „Sprawdź zapis”.
- **Co stoi za `PASS`.** [Kontrola wyniku](scripts/task-review.js) odrzuca puste i domyślne opisy zmian lub weryfikacji. Samo `--result PASS` nie nadpisze zapisanego `FAIL`. Skrypt sprawdza wpis, a ocenę dowodu pozostawia recenzentowi.
- **Szybsza informacja zwrotna.** Nową funkcję zaczynamy od jednej działającej ścieżki. Przy błędzie powtarzamy te same kroki przed poprawką i po niej, aż do wyniku widocznego dla użytkownika. Po dwóch próbach bez postępu zmieniamy sposób diagnozy.

#### Wcześniejsze zmiany z tego dnia

- **Krótsze plany i raporty.** W [instrukcji agenta](AGENTS.md) uprościliśmy formularze, żeby od razu było widać wynik, dowód i ograniczenia.
- **Samodzielna praca.** Agent sprawdza zastrzeżenia na podstawie faktów, przy przeszkodzie szuka innej drogi w dozwolonym zakresie i kończy niezależne części zadania. Przy dłuższej pracy informuje o postępach.
- **Jasne limity.** Dokumentacja odpowiada teraz [kontroli rozmiaru zmian](scripts/check-diff-size.js). W trybach `RUNTIME_FIX`, `STRUCTURE_FIX` i `FEATURE` limit wynosi 12 liczonych plików i 250 dodanych lub usuniętych linii łącznie. Sam odczyt pliku nie zużywa limitu.
- **Sprawdzanie wyników.** [Przewodnik](docs/AGENT_READY_WORKFLOW.md) opisuje, jak porównywać warianty A/B na tych samych danych, oceniać nagrania po pełnym odtworzeniu i kończyć pracę w trybie Persistent w ustalonym czasie. Dzięki temu wiadomo, co agent rzeczywiście sprawdził i co pozostaje do zrobienia.

Żeby ocenić zmianę instrukcji, porównaj wyniki na tych samych zadaniach przy tych samych ustawieniach modelu. Sama długość instrukcji nie mówi, czy agent pracuje lepiej.

### Opcjonalny tryb Studio

Napisz „Studio, napraw znikanie koszyka po odświeżeniu i sprawdź liczbę produktów”. Jeden agent ustali zakres, drugi przygotuje próbę i niezależnie oceni poprawkę, a trzeci ją wykona. Główny agent połączy zmiany i sprawdzi wynik. Zwykłe zadania pozostają jednoosobowe, o ile nie poprosisz o delegowanie.

Druga para oczu przydaje się, gdy łatwo przeoczyć część zadania. Uzgodnienia i dodatkowe próby mogą jednak kosztować więcej czasu i tokenów. Przy drobnej poprawce zwykle wystarczy jeden agent. Gdy narzędzie nie obsługuje delegowania, agent zgłasza brak niezależnej recenzji.

Do wersji lite dołącz [instrukcję Studio](docs/STUDIO.md) i [trzy profile](.codex/agents/) tylko wtedy, gdy chcesz korzystać z tego trybu. Zachowaj ścieżki i istniejące ustawienia projektu.

### Start bez programowania (lite)

Nie musisz od razu instalować skryptów. Skopiuj do swojego projektu dwa pliki: `AGENTS.md` i `CLAUDE.md`. Codex czyta `AGENTS.md`, a Claude Code przez `CLAUDE.md` wczytuje ten sam plik.

Możesz też poprosić agenta: `Dodaj do tego projektu AGENTS.md i CLAUDE.md z github.com/paulcrowski/Workflow_clean. Niczego nie nadpisuj bez pytania.`

W wersji lite agent opisuje task w rozmowie zamiast `task:new`. Pełną wersję ze skryptami i bramami dodasz, gdy projekt urośnie.

### Szybki start

```bash
npm install
npm run hooks:install
npm run gate:local
```

Jeżeli pracujesz przez Codexa, wystarczy opisać cel normalnym językiem, na przykład: `Napraw błąd logowania i pokaż, jak to sprawdziłeś.` Agent dobiera tryb, zakres i weryfikację.

### Tryby pracy

| Tryb | Kiedy używać |
| --- | --- |
| `MINIMAL_FIX` | Mały bugfix, maksymalnie 3 pliki i 50 liczonych linii. |
| `CONTENT_FIX` | Copy, dokumentacja, statyczna treść albo mały UI polish bez runtime i danych. |
| `RUNTIME_FIX` | API, worker, parser, kolejka, cache, provider, dane albo status UI. |
| `STRUCTURE_FIX` | Granice modułów, zależności, duży plik albo god file. |
| `FEATURE` | Nowe zachowanie lub nowa funkcja. |
| `AUDIT` | Diagnoza bez kodowania i bez zmian w plikach. |

Nie używaj `CONTENT_FIX` do API, auth, bazy danych, workerów, providerów, security, danych użytkownika ani źródła prawdy.

### Praca nad taskiem

Dla zmian kodu agent może utworzyć bieżący task:

```bash
npm run task:new -- \
  --slug simple-fix \
  --mode MINIMAL_FIX \
  --change-mode code-change \
  --files src/example.js \
  --outcome "Naprawić prosty błąd" \
  --success "gate:local przechodzi"
```

Komenda tworzy `tasks/todo.md`, ustawia tryb i twardą allowlistę plików. Nie trzeba ręcznie wypełniać formularza.

Przed zamknięciem agent uzupełnia pola `Co zmieniono` i `Jak sprawdzono` w sekcji `Review / Wyniki` w `tasks/todo.md`. Po udanej weryfikacji może zamknąć zadanie.

```bash
npm run task:close -- --result PASS
```

Gotowy task trafia do `tasks/archive/`, a `tasks/todo.md` wraca do `READY_FOR_NEXT_TASK`.

### Audyt tylko do odczytu

Gdy prosisz o audyt, agent ma czytać kod, konfigurację i logi, ale nie może zapisywać taska, archiwum, `ParkingLot.md` ani plików projektu. Najpierw zbiera dostępne dowody. Dopiero gdy nadal brakuje informacji, zgłasza `BLOCKED_BY_MISSING_EVIDENCE` i wskazuje najmniejszy następny krok.

### Zakres i weryfikacja

Każdy task kodujący wskazuje:

- `Tryb zmiany: code-change` albo `release-build`,
- `Dozwolone pliki do zmiany`,
- kryterium sukcesu,
- sposób sprawdzenia wyniku.

Najważniejsze bramy:

```bash
npm run gate:local   # lokalnie; hook pre-commit
npm run gate:pr      # to samo co gate:local; hook pre-push i GitHub Actions
npm run gate:main    # alias gate:pr
```

Wszystkie trzy uruchamiają ten sam zestaw kontroli. Różni je tylko moment. GitHub Actions uruchamia `gate:pr` wyłącznie przy pull requeście do `main`. Bezpośredni push na `main` sprawdza tylko lokalny hook `pre-push`, więc po sklonowaniu repo uruchom `npm run hooks:install`.

Bramy sprawdzają formularz i świeżość taska, scope lock, rozmiar diffu, duże pliki, import boundaries oraz wymagane `lint`, `typecheck`, `test` i `build`, gdy repo zawiera aplikację.

Po `PASS` nie uruchamiaj w kółko tych samych kontroli. Poszerz weryfikację dopiero po kolejnej zmianie, błędzie albo nierozstrzygniętym ryzyku.

### Modele i koszty

Workflow nie wymaga konkretnego modelu. Tańszy model może obsługiwać proste, dobrze określone zadania; mocniejszy model ma sens przy niepewnej diagnozie, trudnej regresji albo większym ryzyku. Model i poziom reasoning wybiera użytkownik. Nie zmieniaj ich automatycznie bez uzasadnienia.

### Gdzie są zasady

- [`AGENTS.md`](AGENTS.md) — krótki, zawsze ładowany kontrakt agenta.
- [`docs/AGENT_READY_WORKFLOW.md`](docs/AGENT_READY_WORKFLOW.md) — projektowanie taska jako `REPRO -> FAIL -> FIX -> PASS`.
- [`docs/CONTEXT_BUDGET_GUARD.md`](docs/CONTEXT_BUDGET_GUARD.md) — kontekst, skille, narzędzia i koszt pracy.
- [`docs/ARCHITECTURE_GUARDS.md`](docs/ARCHITECTURE_GUARDS.md) — runtime, API, workerzy i dane.
- [`docs/CODE_STRUCTURE_GUARDS.md`](docs/CODE_STRUCTURE_GUARDS.md) — granice modułów i duże pliki.
- `scripts/` — mechaniczne kontrole taska, scope, diffu i projektu.

Po utworzeniu aplikacji dopnij do `package.json` prawdziwe komendy `lint`, `typecheck`, `test` i `build`. Starter workflow nie udaje testów aplikacji, której jeszcze nie ma.

## English

### What it is

Workflow_clean is a small, mechanical workflow for AI-assisted projects. It keeps each change scoped, reviewable, and backed by a `PASS` or `FAIL` result.

The agent works outcome-first:

1. define the outcome,
2. define success criteria,
3. identify constraints and allowed files,
4. collect available evidence,
5. make the smallest safe change.

The agent should inspect the facts before coding and choose verification that matches the risk.

### What changed and why · December 17, 2026

- **Complete criteria.** `task:new` keeps the full `--success` text. A request like “Check saving, loading and the price of €2.50” used to stop at “Check saving”.
- **What backs a `PASS`.** The [review check](scripts/task-review.js) rejects blank or default change and verification descriptions. Passing `--result PASS` cannot override a recorded `FAIL`. The script checks the entry. A reviewer still needs to assess the evidence.
- **Earlier feedback.** We start new features with one working path. For bugs, we repeat the same steps before and after the fix and check what the user sees. After two attempts without progress, we change how we investigate.

#### Earlier changes that day

- **Shorter plans and reports.** We simplified the templates in the [agent instructions](AGENTS.md) so readers can quickly find the result, evidence, and limitations.
- **More independent work.** The agent checks feedback against the evidence, tries another approach within scope when blocked, and finishes independent parts of the task. It shares progress during longer runs.
- **Clear limits.** The documentation now matches the [diff size check](scripts/check-diff-size.js). For `RUNTIME_FIX`, `STRUCTURE_FIX`, and `FEATURE`, the limits are 12 counted files and 250 lines of additions and deletions combined. Reading a file does not count toward the limit.
- **Verifying results.** The [guide](docs/AGENT_READY_WORKFLOW.md) explains how to compare A/B variants using the same data, review recordings through full playback, and finish Persistent runs within an agreed time budget. This makes it clear what the agent verified and what remains open.

To evaluate changes to the instructions, compare results on the same tasks with the same model settings. Instruction length alone tells us little about agent performance.

### Optional Studio mode

Try “Studio, fix the cart disappearing on refresh and verify the item count.” One agent scopes the change, another defines the acceptance check and independently reviews the fix, and a third implements it. The lead agent integrates and verifies the result. Ordinary tasks stay with one agent unless you ask for delegation.

An independent reviewer can catch missed requirements. Coordination and extra checks can cost more time and tokens, so one agent is usually enough for a small fix. If the tool cannot delegate, the agent reports that independent review was unavailable.

For a lite installation, include the [Studio guide](docs/STUDIO.md) and [three profiles](.codex/agents/) only if you want this mode. Keep their relative paths and preserve existing project settings.

### Start without coding (lite)

You do not need the scripts on day one. Copy two files into your project: `AGENTS.md` and `CLAUDE.md`. Codex reads `AGENTS.md`; Claude Code loads the same file through `CLAUDE.md`.

You can also ask the agent: `Add AGENTS.md and CLAUDE.md from github.com/paulcrowski/Workflow_clean to this project. Do not overwrite anything without asking.`

In lite mode the agent describes the task in the conversation instead of running `task:new`. Add the full version with scripts and gates when the project grows.

### Quick start

```bash
npm install
npm run hooks:install
npm run gate:local
```

When using Codex, describe the goal in normal language, for example: `Fix the login bug and show how you verified it.` The agent chooses the work mode, scope, and verification.

### Work modes

| Mode | Use it for |
| --- | --- |
| `MINIMAL_FIX` | A small bugfix, up to 3 files and 50 counted lines. |
| `CONTENT_FIX` | Copy, documentation, static content, or small UI polish without runtime or data changes. |
| `RUNTIME_FIX` | APIs, workers, parsers, queues, caches, providers, data, or UI status. |
| `STRUCTURE_FIX` | Module boundaries, dependencies, large files, or god files. |
| `FEATURE` | New behavior or a new feature. |
| `AUDIT` | Diagnosis without coding or file changes. |

Do not use `CONTENT_FIX` for APIs, auth, databases, workers, providers, security, user data, or source-of-truth state.

### Task lifecycle

For code changes, the agent can create the current task:

```bash
npm run task:new -- \
  --slug simple-fix \
  --mode MINIMAL_FIX \
  --change-mode code-change \
  --files src/example.js \
  --outcome "Fix the simple bug" \
  --success "gate:local passes"
```

This creates `tasks/todo.md`, selects the work mode, and records the file allowlist. You do not need to fill the form by hand.

Before closing the task, the agent fills in `Co zmieniono` (what changed) and `Jak sprawdzono` (how it was verified) under `Review / Wyniki` in `tasks/todo.md`. Once verification succeeds, the agent can close the task.

```bash
npm run task:close -- --result PASS
```

The completed task is archived in `tasks/archive/`, and `tasks/todo.md` is reset to `READY_FOR_NEXT_TASK`.

### Read-only audits

For an audit, the agent may inspect code, configuration, and logs, but it must not write a task, archive, `ParkingLot.md`, or project files. It gathers available evidence first. If evidence is still missing, it reports `BLOCKED_BY_MISSING_EVIDENCE` and names the smallest next step.

### Scope and verification

Every code task declares its change mode, allowed files, success criteria, and verification method. Run:

```bash
npm run gate:local   # locally; pre-commit hook
npm run gate:pr      # same as gate:local; pre-push hook and GitHub Actions
npm run gate:main    # alias for gate:pr
```

All three run the same checks; only the moment differs. GitHub Actions runs `gate:pr` only on pull requests to `main`. A direct push to `main` is checked only by the local `pre-push` hook, so run `npm run hooks:install` after cloning.

The gates check task completeness and freshness, scope lock, diff size, large files, import boundaries, and real `lint`, `typecheck`, `test`, and `build` scripts when the repository contains an application.

After a `PASS`, do not repeat the same checks without a new change, failure, or unresolved risk.

### Models and cost

The workflow is model-independent. Use a lower-cost model for clear, routine work and a stronger model when diagnosis is uncertain, the regression is difficult, or the risk is high. The user chooses the model and reasoning level; the workflow does not switch models silently.

### Where the rules live

- [`AGENTS.md`](AGENTS.md) — the short always-on agent contract.
- [`docs/AGENT_READY_WORKFLOW.md`](docs/AGENT_READY_WORKFLOW.md) — task design as `REPRO -> FAIL -> FIX -> PASS`.
- [`docs/CONTEXT_BUDGET_GUARD.md`](docs/CONTEXT_BUDGET_GUARD.md) — context, skills, tools, and cost.
- [`docs/ARCHITECTURE_GUARDS.md`](docs/ARCHITECTURE_GUARDS.md) — runtime, APIs, workers, and data.
- [`docs/CODE_STRUCTURE_GUARDS.md`](docs/CODE_STRUCTURE_GUARDS.md) — module boundaries and large files.
- `scripts/` — mechanical task, scope, diff, and project checks.

Once an application exists, add real `lint`, `typecheck`, `test`, and `build` commands to `package.json`. The starter does not pretend to test an application that is not there yet.
