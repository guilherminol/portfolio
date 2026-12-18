# Record — Task 12: ARIA correto nos chips do terminal (fix F6)

- unit: figma-wireframes
- task: 12
- fix_for: F6 (review.md — accepted)
- commit: 8117c388e2daed714db82696da9fe503e1fb49a6
- commit_message: fix(figma-wireframes): terminal chips use group role
- base: 6465bda7e0717b99baeabbc1c88e099d717e51a0

## RED (capturado pelo executor via spawnSync, antes do conserto)

Comando: `node prototypes/wireframes/check.mjs --task12` → exit 1, `# fail 2`:

```
not ok 1 - task12: the chips container #tags uses role=group in both terminal pages
not ok 2 - task12: no role=listbox remains anywhere in either terminal page
```

## Gate

- Re-verificação do orquestrador: `gate --unit figma-wireframes --task 12` → `VERDICT: GREEN`, `glc-exit: 0`, `pass count: 30`, `red records: 1 of 1 expected (task 12)` (rodada de 2026-12-07T17:14:48.218Z).
- Suíte completa: 30/30, exit 0 (--task1 3, --task2 4, --task3 5, --task4 4, --task6 4, --task7 1, --task8 2, --task9 2, --task10 2, --task11 1, --task12 2 asserções).

## Verificação do orquestrador

- `git log --format="%H %s" -1 HEAD` → `8117c388... fix(figma-wireframes): terminal chips use group role` — igual à mensagem declarada.
- `git rev-list --count BASE..HEAD` → 12.
- `git show HEAD:.planning/glc/state.json` → `tasks_done: 12`.

## Conserto entregue

- terminal.desktop.html (linha 69) e terminal.mobile.html (linha 65): `role="listbox"` → `role="group"` no container dos chips.
