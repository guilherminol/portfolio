# Record — Task 6: Dot Field com comportamento de membrana do demo Kokonut (fix)

- unit: figma-wireframes
- task: 6
- fix_for: owner-finding-3 — "ainda ism ta diferente, simula o uso no navegador pra ver o comportamento em https://kokonutui.com/docs/backgrounds/dot-field" (revalidação do dono, 2026-12-06; ordem direta no chat). Referência portada: fonte oficial MIT em kokonutui.com/r/dot-field.json.
- commit: dcc767533a4d3f21ede4007a3d50e8f87f680dff
- commit_message: fix(figma-wireframes): dot field membrane behavior from kokonut demo
- base: 6465bda7e0717b99baeabbc1c88e099d717e51a0

## RED (capturado pelo executor via spawnSync, antes do port)

Comando: `node prototypes/wireframes/check.mjs --task6` → exit 1, `# fail 4` — membrana ausente; faixas de tamanho ausentes + `sin(d.phase` presente; sem swipe/choque; sem reduced-motion/máscara.

## Port entregue (nos dois hero pages)

- Membrana de molas: `ANCHOR 26`, `COUPLING 340`, `DAMPING 2.4`, passo fixo `STEP = 1/120`, arrays `ox/oy/vx/vy`.
- Halftone ocioso: ruído Perlin semeado (seed 7), amostrado a cada 3º ponto, deriva `NOISE_SPEED 0.07`.
- Ponteiro: swipe entrega velocidade em `POINTER_RADIUS 72` (ganho 14/s, teto 2600px/s, empurrão lateral 0.45).
- Clique: anel de choque (`SHOCK_SPEED 620`, força 5200, vida 1.3s, máx. 3); cliques em elementos interativos não geram choque.
- Desenho: 10 faixas de tamanho, um `Path2D` por faixa, `globalAlpha = 0.2 + (0.32*b)/9`; `sin(d.phase` removido.
- Extras: `prefers-reduced-motion` via matchMedia (quadro estático), campo dorme quando assenta (`REST_SPEED 2`/`REST_OFFSET 0.15`), DPR teto 2, máscara radial de borda (`mask-composite: intersect`), cinza mantido (`#d4d4d4`).
- Modo `--task5` (brilho por proximidade — abordagem substituída pelo achado do dono) removido do check.mjs; `05-red.json` permanece como história. A asserção dotfield da task 4 passou a aceitar ambos os mecanismos, nome inalterado.

## Gate

- Re-verificação do orquestrador: `gate --unit figma-wireframes --task 6` → `VERDICT: GREEN`, `glc-exit: 0`, `pass count: 15`, `red records: 1 of 1 expected (task 6)` (rodada de 2026-12-06T18:38:53.783Z).
- Suíte completa: 15/15, exit 0 (`--task6` 4/4; `--task1` 3/3; `--task2` 4/4; `--task4` 4/4).

## Verificação do orquestrador

- `git log --format="%H %s" -1 HEAD` → `dcc76753... fix(figma-wireframes): dot field membrane behavior from kokonut demo` — igual à mensagem declarada.
- `git rev-list --count BASE..HEAD` → 5 (task 1, task 2, fix 4, fix 5, fix 6; task 3 pendente).
- `git show HEAD:.planning/glc/state.json` → `tasks_done: 5`; mensagem do fix 6 no índice 4.
