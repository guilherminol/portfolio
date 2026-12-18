# Record — Task 5: Dot Field responsivo ao hover (fix)

- unit: figma-wireframes
- task: 5
- fix_for: owner-finding-2 — "no modelo que vimos desses dots eles eram responsivos ao hover, precisamos colocar isso" (revalidação do dono, 2026-12-06; ordem direta no chat)
- commit: b0625cd101b6ca7c03f762eddad1c72626f73730
- commit_message: fix(figma-wireframes): interactive dot field on hover
- base: 6465bda7e0717b99baeabbc1c88e099d717e51a0

## RED (capturado pelo executor via spawnSync, antes do conserto)

Comando: `node prototypes/wireframes/check.mjs --task5` → exit 1

```
not ok 1 - task5: dot field script registers a mousemove or pointermove listener in both hero pages
not ok 2 - task5: dot field draw loop boosts dot alpha and radius by pointer proximity (distance check against pointer coords) in both hero pages
# tests 2 / # pass 0 / # fail 2
```

## Gate

- Re-verificação do orquestrador: `gate --unit figma-wireframes --task 5` → `VERDICT: GREEN`, `glc-exit: 0`, `pass count: 13`, `red records: 1 of 1 expected (task 5)` (rodada de 2026-12-06T18:21:27.901Z).
- Suíte: `--task5` 2/2, `--task1` 3/3, `--task2` 4/4, `--task4` 4/4 — todas exit 0.

## Verificação do orquestrador

- `git log --format="%H %s" -1 HEAD` → `b0625cd1... fix(figma-wireframes): interactive dot field on hover` — igual à mensagem declarada.
- `git rev-list --count BASE..HEAD` → 4 (commits: task 1, task 2, fix 4, fix 5; task 3 pendente).
- `git show HEAD:.planning/glc/state.json` → `tasks_done: 4`.

## Conserto entregue (nos dois hero pages)

- `mousemove` em `window` com coordenadas relativas ao canvas via `getBoundingClientRect()`; `mouseleave` zera o ponteiro.
- No laço de desenho: alcance de 140px com falloff smoothstep — alpha até 0.65 e raio até 3px (via `ctx.scale` em torno do `ctx.arc`, preservando o raio base 1.8 da asserção da task 4).
- Fora do alcance: base mantida (alpha 0.12–0.40, raio 1.8). Estética cinza preservada.
