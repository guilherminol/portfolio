# Record — Task 3: Demais dobras + modais neutros

- unit: figma-wireframes
- task: 3
- commit: 5539c230640dbec601faf5332bd3c26073d1508f
- commit_message: feat(figma-wireframes): remaining dobras and neutral modal wireframes
- base: 6465bda7e0717b99baeabbc1c88e099d717e51a0

## RED (capturado pelo executor via spawnSync, antes da implementação)

Comando: `node prototypes/wireframes/check.mjs --task3` → exit 1, `# fail 5`:

```
task3: all 16 new pages exist — 6 dobras x desktop/mobile plus the 4 Fase-2 modal pages
task3: index.html links all 18 prototype pages (hero 2 + dobras 12 + modais 4) and every <a href> link resolves
task3: every new page loads content.js via plain <script src>, reads ?lang with PT as default and carries no hard-coded dobra text in the body — strings come from content.js keys
task3: every new page carries the global elements — header, floating dock, scroll progress and agent tag markers
task3: every new page declares a prefers-reduced-motion guard (matchMedia check) for its animations
```

## Gate

- Per-task (orquestrador): `gate --unit figma-wireframes --task 3` → `VERDICT: GREEN`, `glc-exit: 0`, `pass count: 20` (2026-12-06T18:53:19.589Z).
- Unidade inteira (orquestrador, após a última tarefa): `gate --unit figma-wireframes` → `red records: 6 of 6 expected`, `pass count: 20`, `VERDICT: GREEN`, `glc-exit: 0` (2026-12-06T18:53:23.014Z).
- Suíte completa: 20/20, exit 0.

## Verificação do orquestrador

- `git log --format="%H %s" -1 HEAD` → `5539c230... feat(figma-wireframes): remaining dobras and neutral modal wireframes` — igual à mensagem declarada.
- `git rev-list --count BASE..HEAD` → 6 (um commit por tarefa concluída: 1, 2, 4, 5, 6, 3).
- `git show HEAD:.planning/glc/state.json` → `tasks_done: 6`.

## Entregue

- 16 páginas: trajetoria, bento, lab, terminal, ia-cv, footer × desktop/mobile + modal-chat e modal-cv × desktop/mobile.
- content.js com copy real bilíngue em todas as seções; index.html linkando as 18 páginas; APPROVALS.md com a linha do Hero (única — demais dobras aguardam validação do dono).
- Padrões por CHOICES.md: T1B/T2A/T3B, B1B/B2A/B3A/B4A/B5C, L1B/L2B/L3B, M1B/M2A, F1A/F2B; dobra 6 neutra (kit na Fase 2); `prefers-reduced-motion` em todas as páginas.
