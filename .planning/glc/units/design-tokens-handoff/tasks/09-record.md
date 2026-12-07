# Record — Task 9: Rótulo acessível bilíngue no toggle de tema (fix F6)

- unit: design-tokens-handoff
- task: 9
- fix_for: F6 (findings.md — accepted)
- commit: cf36cbc47f9a8314198146b4035ba9afe8560bdd
- commit_message: fix(design-tokens-handoff): bilingual aria label on theme toggle
- base (desta unidade): d88884625b221245d9267007a68d5fd62474f81b

## RED (capturado pelo executor via spawnSync, antes do conserto)

Comando: `node prototypes/wireframes/check.mjs --i18n-aria-toggle` → exit 1, `# fail 2`:

```
not ok 1 - i18ntoggle: content.js exposes CONTENT.globals.themeToggle as a bilingual { pt, en } pair
not ok 2 - i18ntoggle: every content page #theme-toggle carries data-i18n-aria="globals.themeToggle" and no hardcoded aria-label="Alternar tema remains on the button
```

## Gate

- Re-verificação do orquestrador: `gate --unit design-tokens-handoff --task 9` → `VERDICT: GREEN`, `glc-exit: 0`, `pass count: 60`, `red records: 1 of 1 expected (task 9)` (rodada de 2026-12-07T22:51:36.769Z).
- Suíte completa: 60/60, exit 0 (--tokens 4, --task1 3, --task2 4, --task3 5, --task4 4, --task6 4, --task7 1, --task8 2, --task9 2, --task10 2, --task11 1, --task12 2, --task13 2, --task14 2, --hero-hifi 4, --spread 3, --responsive 4, --modal-toggle 2, --aa-contrast 3, --progress-token 2, --svg-stroke 2, --i18n-aria-toggle 2 asserções).

## Verificação do orquestrador

- `git log --format="%H %s" -1 HEAD` → `cf36cbc4... fix(design-tokens-handoff): bilingual aria label on theme toggle` — igual à mensagem declarada.
- `git rev-list --count BASE..HEAD` → 12.
- `git show HEAD:.planning/glc/state.json` → `tasks_done: 9` da unidade design-tokens-handoff.

## Conserto entregue

- content.js: `globals.themeToggle { pt: "Alternar tema (dark/light)", en: "Toggle theme (dark/light)" }`.
- 18 páginas de conteúdo: `#theme-toggle` com `data-i18n-aria="globals.themeToggle"`, aria-label hardcoded em PT removido (o applyContent existente popula aria-label + title na troca de idioma).
- Os 4 toggles dentro dos diálogos dos modais ficaram intocados (escopo F1 fechado na task 5).
