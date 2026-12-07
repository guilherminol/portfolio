# Record — Task 13: Espaçamento entre blocos de saída do terminal (fix F7)

- unit: figma-wireframes
- task: 13
- fix_for: F7 (review.md — accepted)
- commit: 26c9bbec9ffa1526593ca8e477fca144920b5878
- commit_message: fix(figma-wireframes): terminal output block spacing
- base: 6465bda7e0717b99baeabbc1c88e099d717e51a0

## RED (capturado pelo executor via spawnSync, antes do conserto)

Comando: `node prototypes/wireframes/check.mjs --task13` → exit 1, `# fail 2`:

```
not ok 1 - task13: the printBlock gap element gets real height (height class like h-4 or textContent newline) in both terminal pages
not ok 2 - task13: no empty createTextNode pattern for the gap remains inside printBlock in either terminal page
```

## Gate

- Re-verificação do orquestrador: `gate --unit figma-wireframes --task 13` → `VERDICT: GREEN`, `glc-exit: 0`, `pass count: 32`, `red records: 1 of 1 expected (task 13)` (rodada de 2026-12-07T17:20:21.519Z).
- Suíte completa: 32/32, exit 0 (--task1 3, --task2 4, --task3 5, --task4 4, --task6 4, --task7 1, --task8 2, --task9 2, --task10 2, --task11 1, --task12 2, --task13 2 asserções).

## Verificação do orquestrador

- `git log --format="%H %s" -1 HEAD` → `26c9bbec... fix(figma-wireframes): terminal output block spacing` — igual à mensagem declarada.
- `git rev-list --count BASE..HEAD` → 13.
- `git show HEAD:.planning/glc/state.json` → `tasks_done: 13`.

## Conserto entregue (nos dois terminal pages)

- `printBlock`: linha do gap `gap.appendChild(document.createTextNode(""))` → `gap.className = "h-4"` — altura real entre comando e próximo bloco.
