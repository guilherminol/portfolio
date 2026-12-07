# Record — Task 9: Links de CV e llms.txt como placeholders (fix F3)

- unit: figma-wireframes
- task: 9
- fix_for: F3 (review.md — accepted)
- commit: abc042ef3fd2c0b1c6b7624e4e6e39918b7d62a3
- commit_message: fix(figma-wireframes): footer cv links as commented placeholders
- base: 6465bda7e0717b99baeabbc1c88e099d717e51a0

## RED (capturado pelo executor via spawnSync, antes do conserto)

Comando: `node prototypes/wireframes/check.mjs --task9` → exit 1, `# fail 2`:

```
not ok 1 - task9: no <a href> link ... starts with / (absolute path breaks over file://)  [6 hrefs absolutos — 3 por página]
not ok 2 - task9: cv-pt, cv-en and llms.txt anchors use href="#" with the production-path HTML comment
```

## Gate

- Re-verificação do orquestrador: `gate --unit figma-wireframes --task 9` → `VERDICT: GREEN`, `glc-exit: 0`, `pass count: 25`, `red records: 1 of 1 expected (task 9)` (rodada de 2026-12-07T16:56:17.823Z).
- Suíte completa: 25/25, exit 0 (--task1 3, --task2 4, --task3 5, --task4 4, --task6 4, --task7 1, --task8 2, --task9 2 asserções).

## Verificação do orquestrador

- `git log --format="%H %s" -1 HEAD` → `abc042ef... fix(figma-wireframes): footer cv links as commented placeholders` — igual à mensagem declarada.
- `git rev-list --count BASE..HEAD` → 9.
- `git show HEAD:.planning/glc/state.json` → `tasks_done: 9`.

## Conserto entregue (nos dois footer pages)

- Os 3 âncoras (cv-pt, cv-en, llms.txt) viraram `href="#"` com comentários `<!-- produção: /public/cv/cv-pt.pdf -->`, `<!-- produção: /public/cv/cv-en.pdf -->`, `<!-- produção: /llms.txt -->`.
- Labels, estilo e fiação bilíngue intactos; botão copiar e-mail segue funcional.

## Nota de honestidade do executor

O primeiro ciclo foi recusado pelo gate (`field "task" must be 9` — o record gravava string, o gate exige número). O executor refez o ciclo de forma limpa: `git checkout` dos footers, novo RED capturado por spawnSync, novo record, fix reaplicado. Nenhum campo digitado à mão.
