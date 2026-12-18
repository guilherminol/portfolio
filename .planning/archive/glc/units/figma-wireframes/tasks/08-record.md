# Record — Task 8: Guard de movimento reduzido para shimmer e decode (fix F2)

- unit: figma-wireframes
- task: 8
- fix_for: F2 (review.md — accepted)
- commit: 0a612bd6e06ee8f2dc2e85959958b6c9e94423cc
- commit_message: fix(figma-wireframes): reduced motion guards for shimmer and decode
- base: 6465bda7e0717b99baeabbc1c88e099d717e51a0

## RED (capturado pelo executor via spawnSync, antes do conserto)

Comando: `node prototypes/wireframes/check.mjs --task8` → exit 1, `# fail 2` — sem `@media (prefers-reduced-motion: reduce)` no `<style>` dos heroes; `decode` sem assinatura/guarda de `reduceMotion`.

## Gate

- Re-verificação do orquestrador: `gate --unit figma-wireframes --task 8` → `VERDICT: GREEN`, `glc-exit: 0`, `pass count: 23`, `red records: 1 of 1 expected (task 8)` (rodada de 2026-12-07T16:49:41.208Z).
- Suíte completa: 23/23, exit 0 (--task1 3, --task2 4, --task3 5, --task4 4, --task6 4, --task7 1, --task8 2 asserções).

## Verificação do orquestrador

- `git log --format="%H %s" -1 HEAD` → `0a612bd6... fix(figma-wireframes): reduced motion guards for shimmer and decode` — igual à mensagem declarada.
- `git rev-list --count BASE..HEAD` → 8.
- `git show HEAD:.planning/glc/state.json` → `tasks_done: 8`.

## Conserto entregue (nos dois hero pages)

- `<style>`: novo bloco `@media (prefers-reduced-motion: reduce) { .shimmer::after { animation: none; } }`.
- Script: `reduceMotion` (matchMedia) içado para o escopo do IIFE; `decode(el, text, reduceMotion)` escreve o texto final direto quando ativo (sem rAF); os dois call sites (carga inicial + re-decode do toggle) passam a guarda.
