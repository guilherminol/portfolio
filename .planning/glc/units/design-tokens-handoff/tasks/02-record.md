# Record — Task 2: Hero hi-fi nos dois temas

- unit: design-tokens-handoff
- task: 2
- commit: f9e04aec3e287156f95f43ebe337a6a59db70bb8
- commit_message: feat(design-tokens-handoff): hero hi-fi in both themes
- base (desta unidade): d88884625b221245d9267007a68d5fd62474f81b

## RED (capturado pelo executor via spawnSync, antes do re-skin)

Comando: `node prototypes/wireframes/check.mjs --hero-hifi` → exit 1, `# fail 4` — 57 `neutral-` no hero.desktop, 58 no hero.mobile; zero classes semânticas; zero consumo do token de acento; fontes hardcoded.

## Gate

- Re-verificação do orquestrador: `gate --unit design-tokens-handoff --task 2` → `VERDICT: GREEN`, `glc-exit: 0`, `pass count: 42`, `red records: 1 of 1 expected (task 2)` (rodada de 2026-12-07T18:55:54.476Z).
- Suíte completa: 42/42, exit 0 (--tokens 4, --task1 3, --task2 4, --task3 5, --task4 4, --task6 4, --task7 1, --task8 2, --task9 2, --task10 2, --task11 1, --task12 2, --task13 2, --task14 2, --hero-hifi 4).

## Verificação do orquestrador

- `git log --format="%H %s" -1 HEAD` → `f9e04aec... feat(design-tokens-handoff): hero hi-fi in both themes` — igual à mensagem declarada.
- `git rev-list --count BASE..HEAD` → 3 (task-1 feat, docs dual-theme, task-2 feat).
- `git show HEAD:.planning/glc/state.json` → `tasks_done: 2` da unidade design-tokens-handoff.

## Pele aplicada (nos dois hero pages)

- Semântico total: body `bg-bg text-text-2`; moldura/header/dock/badge/etiqueta `bg-surface` + `border-border`; níveis `text-text-1/2/3`. Zero utilities `neutral-`.
- Acento Lima: badge (dot/texto/borda), glow do título via `var(--accent-glow)`, CTA primário `bg-accent`, hover do secundário `border-accent`, barra de progresso `bg-accent`.
- Dot Field theme-aware: `#dot-field { color: var(--dot-ink) }` — o JS existente relê a cada 500ms; zero linhas de JS mudadas.
- Fontes: `var(--font-mono)` no body, `font-sans` no subtítulo.
- Notas honestas do executor: (1) a palavra de acento do título virou glow na string inteira (envolver palavra em markup mudaria o comportamento do decode); (2) translúcidos `neutral/95` viraram `surface` opaco (modifiers de opacidade não funcionam sobre var() no CDN); sweep do shimmer segue `rgba(24,24,27,0.14)` (asserção task4 ativa).
