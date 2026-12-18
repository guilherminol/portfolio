# Record — Task 1: Fundação dos wireframes

- unit: figma-wireframes
- task: 1
- commit: c13dedbf17a5ab9ca2f049c0f7d412554e7e5a2e
- commit_message: feat(figma-wireframes): scaffold foundation (content.js, index, approvals)
- base: 6465bda7e0717b99baeabbc1c88e099d717e51a0

## RED (capturado pelo executor via spawnSync, antes da implementação)

Comando: `node prototypes/wireframes/check.mjs --task1` → exit 1

```
not ok 1 - task1: index.html exists and every <a href> link resolves to a file inside prototypes/wireframes/
not ok 2 - task1: content.js loads as a plain file:// script and exposes bilingual { pt, en } keys (hero.title, header.tagline)
not ok 3 - task1: APPROVALS.md exists
# tests 3 / # pass 0 / # fail 3
```

## Gate

- Rodada 1 (RED esperado): `VERDICT: RED — cause: suite`, `glc-exit: 1` — falhou apenas nas 3 asserções da tarefa; nada além, nenhum `baseline still open`.
- Rodada 2 (pós-implementação): `VERDICT: GREEN`, `glc-exit: 0`, `pass count: 3`, `red records: 1 of 1 expected (task 1)`.
- Re-verificação do orquestrador: `gate --unit figma-wireframes --task 1` → `VERDICT: GREEN`, `glc-exit: 0` (suite: `node prototypes/wireframes/check.mjs`, rodada de 2026-12-06T16:35:08.891Z).

## Verificação do orquestrador

- `git log --format="%H %s" -1 HEAD` → `c13dedbf17a5ab9ca2f049c0f7d412554e7e5a2e feat(figma-wireframes): scaffold foundation (content.js, index, approvals)` — igual à mensagem declarada.
- `git rev-list --count BASE..HEAD` → 1 (um commit por tarefa).
- `git show HEAD:.planning/glc/state.json` → `tasks_done: 1`, `position.base` presente — estado viaja dentro do commit.

## Arquivos entregues

- prototypes/wireframes/check.mjs (suite; modos --task2/--task3 a crescer nas tarefas 2 e 3)
- prototypes/wireframes/content.js (window.CONTENT bilíngue; hero.title e header.tagline como {pt,en}; demais seções semeadas)
- prototypes/wireframes/index.html (18 páginas pendentes como texto sem link + 2 referências)
- prototypes/wireframes/APPROVALS.md (cabeçalho + tabela vazia)
- .planning/glc/units/figma-wireframes/tasks/01-red.json
