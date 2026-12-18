# Record — Task 7: Correção do toggle PT|EN em file:// (fix F1)

- unit: figma-wireframes
- task: 7
- fix_for: F1 (review.md — accepted)
- commit: 2bab33929a9e059407869ab0e08d055550106530
- commit_message: fix(figma-wireframes): lang toggle applies content before replaceState
- base: 6465bda7e0717b99baeabbc1c88e099d717e51a0

## RED (capturado pelo executor via spawnSync, antes do conserto)

Comando: `node prototypes/wireframes/check.mjs --task7` → exit 1

```
not ok 1 - task7: lang toggle applies content (and title re-decode where present) before touching the URL and wraps history.replaceState in try/catch in all 18 prototype pages
  # hero.desktop.html: applyContent() vem DEPOIS de history.replaceState — violação de ordem + replaceState desprotegido nas 18 páginas
```

## Gate

- Re-verificação do orquestrador: `gate --unit figma-wireframes --task 7` → `VERDICT: GREEN`, `glc-exit: 0`, `pass count: 21`, `red records: 1 of 1 expected (task 7)` (rodada de 2026-12-07T16:40:25.867Z).
- Suíte completa: 21/21, exit 0 (--task1 3/3, --task2 4/4, --task3 5/5, --task4 4/4, --task6 4/4, --task7 1/1).

## Verificação do orquestrador

- `git log --format="%H %s" -1 HEAD` → `2bab3392... fix(figma-wireframes): lang toggle applies content before replaceState` — igual à mensagem declarada.
- `git rev-list --count BASE..HEAD` → 7.
- `git show HEAD:.planning/glc/state.json` → `tasks_done: 7`.

## Conserto entregue (nas 18 páginas)

- Handler do `#lang-toggle`: flip do idioma → `applyContent()` → re-decode do título (quando existe) → `try { history.replaceState(...) } catch (e) {}`. Em file:// o idioma troca e a URL fica sem `?lang` (silencioso); em produção a URL continua sendo atualizada.
