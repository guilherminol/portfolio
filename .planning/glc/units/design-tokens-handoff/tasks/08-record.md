# Record — Task 8: Atributo SVG morto do beam removido (fix F4)

- unit: design-tokens-handoff
- task: 8
- fix_for: F4 (findings.md — accepted)
- commit: 2d199e661cdff3af0ec1c07ffcbd315b55b78d64
- commit_message: fix(design-tokens-handoff): remove dead svg stroke attribute
- base (desta unidade): d88884625b221245d9267007a68d5fd62474f81b

## RED (capturado pelo executor via spawnSync, antes do conserto)

Comando: `node prototypes/wireframes/check.mjs --svg-stroke` → exit 1:

```
not ok 1 - svgstroke: no stroke="var( presentation attribute remains in bento.desktop.html or bento.mobile.html [1 atributo morto por página]
ok 2 - svgstroke: the .beam-line CSS rule consuming var(--beam-stroke) still exists [guard — passou no RED como previsto]
```

## Gate

- Re-verificação do orquestrador: `gate --unit design-tokens-handoff --task 8` → `VERDICT: GREEN`, `glc-exit: 0`, `pass count: 58`, `red records: 1 of 1 expected (task 8)` (rodada de 2026-12-07T22:45:19.010Z).
- Suíte completa: 58/58, exit 0 (--tokens 4, --task1 3, --task2 4, --task3 5, --task4 4, --task6 4, --task7 1, --task8 2, --task9 2, --task10 2, --task11 1, --task12 2, --task13 2, --task14 2, --hero-hifi 4, --spread 3, --responsive 4, --modal-toggle 2, --aa-contrast 3, --progress-token 2, --svg-stroke 2 asserções).

## Verificação do orquestrador

- `git log --format="%H %s" -1 HEAD` → `2d199e66... fix(design-tokens-handoff): remove dead svg stroke attribute` — igual à mensagem declarada.
- `git rev-list --count BASE..HEAD` → 11.
- `git show HEAD:.planning/glc/state.json` → `tasks_done: 8` da unidade design-tokens-handoff.

## Conserto entregue (nos dois bento pages)

- Atributo morto `stroke="var(--beam-stroke)"` removido da `<line>` do beam (apresentação SVG não resolve var()).
- `stroke-width`/`stroke-dasharray` e a regra CSS `.beam-line { stroke: var(--beam-stroke) }` intocados — o consumo real do token via CSS permanece.
