# Record — Task 2: Lote hero (desktop + mobile)

- unit: figma-wireframes
- task: 2
- commit: 5fe7d61f9a471deb63c81442f89e96231e00bd37
- commit_message: feat(figma-wireframes): hero wireframes desktop and mobile
- base: 6465bda7e0717b99baeabbc1c88e099d717e51a0

## RED (capturado pelo executor via spawnSync, antes da implementação)

Comando: `node prototypes/wireframes/check.mjs --task2` → exit 1

```
not ok 1 - task2: hero.desktop.html and hero.mobile.html exist
not ok 2 - task2: hero pages load content.js via plain <script src> (no ES modules) and read the language from ?lang with PT as default
not ok 3 - task2: hero pages carry no hard-coded hero or header text in the body — strings come from content.js keys
not ok 4 - task2: index.html links to both hero pages and every <a href> link resolves to an existing file
# tests 4 / # pass 0 / # fail 4
```

## Gate

- Re-verificação do orquestrador: `gate --unit figma-wireframes --task 2` → `VERDICT: GREEN`, `glc-exit: 0`, `pass count: 7`, `red records: 1 of 1 expected (task 2)` (rodada de 2026-12-06T16:41:53.555Z).
- `check.mjs --task2` pós-implementação: 4/4, exit 0; `--task1` segue 3/3, exit 0.

## Verificação do orquestrador

- `git log --format="%H %s" -1 HEAD` → `5fe7d61f9a471deb63c81442f89e96231e00bd37 feat(figma-wireframes): hero wireframes desktop and mobile` — igual à mensagem declarada.
- `git rev-list --count BASE..HEAD` → 2 (um commit por tarefa).
- `git show HEAD:.planning/glc/state.json` → `tasks_done: 2`.

## Entregue

- prototypes/wireframes/hero.desktop.html (1440px: Dot Field em cinza, H1 com decodificação no toggle PT|EN, badge, CTA Shimmer + secundário, header com PT|EN e ⌘K, dock, barra de progresso, etiqueta de agente seguindo o cursor)
- prototypes/wireframes/hero.mobile.html (390px: mesma estrutura, etiqueta estática, CTAs empilhados)
- check.mjs com modo --task2; content.js com novas chaves bilíngues; index.html linkando o hero
- Pendência deliberada: linha de aprovação do hero no APPROVALS.md entra no commit da tarefa 3, após validação do dono no navegador
