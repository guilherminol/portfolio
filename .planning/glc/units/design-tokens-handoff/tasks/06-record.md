# Record — Task 6: --text-3 do dark em contraste AA (fix F2)

- unit: design-tokens-handoff
- task: 6
- fix_for: F2 (findings.md — accepted)
- commit: 92261929e723af5c0a80cf40aba9ac88eeae6416
- commit_message: fix(design-tokens-handoff): dark text-3 token passes AA contrast
- base (desta unidade): d88884625b221245d9267007a68d5fd62474f81b

## RED (capturado pelo executor via spawnSync, antes do conserto)

Comando: `node prototypes/wireframes/check.mjs --aa-contrast` → exit 1:

```
not ok 1 - aa-contrast: tokens.css defines --text-3 for the dark theme (:root) at #8b8b93 or lighter AND that value computes >= 4.5:1 contrast over the dark background #0A0A0B
  # #71717A (luminância 0.1673 < 0.2606 de #8b8b93) + 4.09:1 — abaixo do mínimo AA de 4.5:1
```
(Asserções 2-3 — guard do light e hierarquia — passavam no RED, como previsto.)

## Gate

- Re-verificação do orquestrador: `gate --unit design-tokens-handoff --task 6` → `VERDICT: GREEN`, `glc-exit: 0`, `pass count: 54`, `red records: 1 of 1 expected (task 6)` (rodada de 2026-12-07T22:33:40.309Z).
- Suíte completa: 54/54, exit 0 (--aa-contrast 3, --tokens 4, --task1 3, --task2 4, --task3 5, --task4 4, --task6 4, --task7 1, --task8 2, --task9 2, --task10 2, --task11 1, --task12 2, --task13 2, --task14 2, --hero-hifi 4, --spread 3, --responsive 4, --modal-toggle 2 asserções).

## Verificação do orquestrador

- `git log --format="%H %s" -1 HEAD` → `92261929... fix(design-tokens-handoff): dark text-3 token passes AA contrast` — igual à mensagem declarada.
- `git rev-list --count BASE..HEAD` → 9.
- `git show HEAD:.planning/glc/state.json` → `tasks_done: 6` da unidade design-tokens-handoff.

## Conserto entregue

- tokens.css: dark `:root` `--text-3: #71717A` → `#8b8b93` (≈5,8:1 sobre #0A0A0B). Light `--text-3` (#71717A sobre #fafafa, ~4,67:1) intocado. Hierarquia preservada (text-3 < text-2 em luminância).
- check.mjs: modo `--aa-contrast` (3 asserções: AA dark ≥ 4,5:1 com piso #8b8b93, guard do light, hierarquia de luminância).
