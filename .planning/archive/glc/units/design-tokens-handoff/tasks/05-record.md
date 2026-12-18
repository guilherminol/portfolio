# Record — Task 5: Toggle de tema acessível dentro dos diálogos dos modais (fix F1)

- unit: design-tokens-handoff
- task: 5
- fix_for: F1 (findings.md — accepted)
- commit: c791784514e3a4dc225474500776ed84e2767a26
- commit_message: fix(design-tokens-handoff): theme toggle inside modal dialogs
- base (desta unidade): d88884625b221245d9267007a68d5fd62474f81b

## RED (capturado pelo executor via spawnSync, antes do conserto)

Comando: `node prototypes/wireframes/check.mjs --modal-toggle` → exit 1, `# fail 2`:

```
not ok 1 - task5: each modal page carries two data-theme-toggle buttons — the header toggle plus a second one inside the #modal-dialog header
not ok 2 - task5: the theme handler wires the toggles via querySelectorAll([data-theme-toggle]) with a click listener per button and flips data-theme without reload — binding is no longer getElementById alone
```

## Gate

- Re-verificação do orquestrador: `gate --unit design-tokens-handoff --task 5` → `VERDICT: GREEN`, `glc-exit: 0`, `pass count: 51`, `red records: 1 of 1 expected (task 5)` (rodada de 2026-12-07T22:26:35.067Z).
- Suíte completa: 51/51, exit 0 (--tokens 4, --task1 3, --task2 4, --task3 5, --task4 4, --task6 4, --task7 1, --task8 2, --task9 2, --task10 2, --task11 1, --task12 2, --task13 2, --task14 2, --hero-hifi 4, --spread 3, --responsive 4, --modal-toggle 2 asserções).

## Verificação do orquestrador

- `git log --format="%H %s" -1 HEAD` → `c7917845... fix(design-tokens-handoff): theme toggle inside modal dialogs` — igual à mensagem declarada.
- `git rev-list --count BASE..HEAD` → 8 (task-1, docs, task-2, task-3, docs paletas, task-4, docs validações, task-5).
- `git show HEAD:.planning/glc/state.json` → `tasks_done: 5` da unidade design-tokens-handoff.

## Conserto entregue (nas 4 páginas de modal)

- Header: botão existente ganhou `data-theme-toggle` (id mantido).
- Diálogo (`#modal-dialog`): segundo toggle no header do diálogo, mesmo padrão visual (◐), com `data-theme-toggle`.
- Handler: `flipTheme()` compartilhado — header via `getElementById`, diálogo via loop `querySelectorAll("[data-theme-toggle]")` (guard evita bind duplo no header). Mesmo comportamento: flip de `data-theme`, sem reload.
