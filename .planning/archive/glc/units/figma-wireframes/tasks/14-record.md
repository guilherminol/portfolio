# Record — Task 14: Texto do índice descreve as animações reais (fix F8)

- unit: figma-wireframes
- task: 14
- fix_for: F8 (review.md — accepted)
- commit: 25d1ae5bea420b0d276a6babedbd49392b60e641
- commit_message: fix(figma-wireframes): index describes real animation state
- base: 6465bda7e0717b99baeabbc1c88e099d717e51a0

## RED (capturado pelo executor via spawnSync, antes do conserto)

Comando: `node prototypes/wireframes/check.mjs --task14` → exit 1, 0/2 — a frase "sem animações" estava presente e a descrição real ausente.

## Gate

- Re-verificação do orquestrador: `gate --unit figma-wireframes --task 14` → `VERDICT: GREEN`, `glc-exit: 0`, `pass count: 34`, `red records: 1 of 1 expected (task 14)` (rodada de 2026-12-07T17:26:15.808Z).
- Suíte completa: 34/34, exit 0 (--task1 3, --task2 4, --task3 5, --task4 4, --task6 4, --task7 1, --task8 2, --task9 2, --task10 2, --task11 1, --task12 2, --task13 2, --task14 2 asserções).

## Verificação do orquestrador

- `git log --format="%H %s" -1 HEAD` → `25d1ae5b... fix(figma-wireframes): index describes real animation state` — igual à mensagem declarada.
- `git rev-list --count BASE..HEAD` → 14 (um commit por tarefa: 1, 2, 4, 5, 6, 3 + os 8 fixes da review).
- `git show HEAD:.planning/glc/state.json` → `tasks_done: 14`.
- `state.mjs verify` → `14 of 14 inside`, `glc-exit: 0`.

## Conserto entregue

- index.html linha 19: "Escala de cinza, sem animações." → "Escala de cinza; animações apenas onde o dono aprovou (hero Dot Field membrana, shimmer e micro-interações por dobra)."
