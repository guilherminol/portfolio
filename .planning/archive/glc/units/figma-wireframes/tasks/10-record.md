# Record — Task 10: Magnificação do dock (G1A) nas 16 páginas novas (fix F4)

- unit: figma-wireframes
- task: 10
- fix_for: F4 (review.md — accepted)
- commit: dc610ff66ef1c33f81059e7b0ebf1610133a1955
- commit_message: fix(figma-wireframes): dock magnification on all pages
- base: 6465bda7e0717b99baeabbc1c88e099d717e51a0

## RED (capturado pelo executor via spawnSync, antes do conserto)

Comando: `node prototypes/wireframes/check.mjs --task10` → exit 1, `# fail 2` — 16 docks estáticos (sem regra CSS de scale no hover; sem magnificação JS nas desktop).

## Gate

- Re-verificação do orquestrador: `gate --unit figma-wireframes --task 10` → `VERDICT: GREEN`, `glc-exit: 0`, `pass count: 27`, `red records: 1 of 1 expected (task 10)` (rodada de 2026-12-07T17:03:35.486Z).
- Suíte completa: 27/27, exit 0 (--task1 3, --task2 4, --task3 5, --task4 4, --task6 4, --task7 1, --task8 2, --task9 2, --task10 2 asserções).

## Verificação do orquestrador

- `git log --format="%H %s" -1 HEAD` → `dc610ff6... fix(figma-wireframes): dock magnification on all pages` — igual à mensagem declarada.
- `git rev-list --count BASE..HEAD` → 10.
- `git show HEAD:.planning/glc/state.json` → `tasks_done: 10`.

## Conserto entregue (nas 16 páginas)

- CSS `.dock-btn` com transição e `.dock-btn:hover { transform: scale(1.35) }` nas 16 páginas (comentário adaptado: desktop menciona o JS, mobile menciona touch).
- Função `startDockMagnification` portada verbatim do hero para as 8 páginas desktop, ativação sob `if (!reduceMotion)`.
- Hero e APPROVALS.md intocados.
