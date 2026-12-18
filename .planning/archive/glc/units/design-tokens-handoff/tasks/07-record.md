# Record — Task 7: Barra de progresso consome var(--progress) (fix F3)

- unit: design-tokens-handoff
- task: 7
- fix_for: F3 (findings.md — accepted)
- commit: 61af7bbf20b9b53cfe393ce55f91cf6da47be775
- commit_message: fix(design-tokens-handoff): scroll progress consumes progress token
- base (desta unidade): d88884625b221245d9267007a68d5fd62474f81b

## RED (capturado pelo executor via spawnSync, antes do conserto)

Comando: `node prototypes/wireframes/check.mjs --progress-token` → exit 1, `# fail 2`:

```
not ok 1 - progress-token: every page's #scroll-progress element consumes var(--progress) (class bg-[var(--progress)] or inline style) and no scroll-progress element uses bg-accent
not ok 2 - progress-token: tokens.css --space-* comment block states the spacing scale is a production contract (Fase 2) the prototype utilities do not consume
```

## Gate

- Re-verificação do orquestrador: `gate --unit design-tokens-handoff --task 7` → `VERDICT: GREEN`, `glc-exit: 0`, `pass count: 56`, `red records: 1 of 1 expected (task 7)` (rodada de 2026-12-07T22:40:20.115Z).
- Suíte completa: 56/56, exit 0 (--tokens 4, --task1 3, --task2 4, --task3 5, --task4 4, --task6 4, --task7 1, --task8 2, --task9 2, --task10 2, --task11 1, --task12 2, --task13 2, --task14 2, --hero-hifi 4, --spread 3, --responsive 4, --modal-toggle 2, --aa-contrast 3, --progress-token 2 asserções).

## Verificação do orquestrador

- `git log --format="%H %s" -1 HEAD` → `61af7bbf... fix(design-tokens-handoff): scroll progress consumes progress token` — igual à mensagem declarada.
- `git rev-list --count BASE..HEAD` → 10.
- `git show HEAD:.planning/glc/state.json` → `tasks_done: 7` da unidade design-tokens-handoff.

## Conserto entregue

- 18 páginas (as que têm a barra — index não tem): `#scroll-progress` com `bg-[var(--progress)]` no lugar de `bg-accent`.
- tokens.css: comentário no bloco `--space-*` registrando a escala como contrato de produção (Fase 2), não consumida por utilities nos protótipos.
- check.mjs: modo `--progress-token` (2 asserções), aditivo.
