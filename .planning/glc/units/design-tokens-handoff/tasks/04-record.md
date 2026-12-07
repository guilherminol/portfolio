# Record — Task 4: Layout responsivo sem scroll lateral (fix owner-finding-4)

- unit: design-tokens-handoff
- task: 4
- fix_for: owner-finding-4 — "nao quero scroll lateral nas paginas, nem pc nem mobile. sem scroll e tudo centralizado claro, não é so remover a barra, é deixar tudo responsivo" (validação do dono, 2026-12-07; ordem direta no chat)
- commit: 8a285854736c62ecb945cd3e369b7b9dc88187e9
- commit_message: fix(design-tokens-handoff): responsive layout without horizontal scroll
- base (desta unidade): d88884625b221245d9267007a68d5fd62474f81b

## RED (capturado pelo executor via spawnSync, antes do conserto)

Comando: `node prototypes/wireframes/check.mjs --responsive` → exit 1, 3 asserções falhando: 18 molduras fixas `w-[1440px]`/`w-[390px]` (1 por página); nenhum `overflow-x-hidden` nos bodies; zero breakpoints `md:`/`lg:` nas páginas desktop. (Asserção 4 — viewport meta — passou como guard, previsto no brief.)

## Gate

- Re-verificação do orquestrador: `gate --unit design-tokens-handoff --task 4` → `VERDICT: GREEN`, `glc-exit: 0`, `pass count: 49`, `red records: 1 of 1 expected (task 4)` (rodada de 2026-12-07T21:47:27.854Z).
- Suíte completa: 49/49, exit 0 (--tokens 4, --task1 3, --task2 4, --task3 5, --task4 4, --task6 4, --task7 1, --task8 2, --task9 2, --task10 2, --task11 1, --task12 2, --task13 2, --task14 2, --hero-hifi 4, --spread 3, --responsive 4 asserções).

## Verificação do orquestrador

- `git log --format="%H %s" -1 HEAD` → `8a285854... fix(design-tokens-handoff): responsive layout without horizontal scroll` — igual à mensagem declarada.
- `git rev-list --count BASE..HEAD` → 6 (task-1, docs dual-theme, task-2, task-3, docs paletas, task-4).
- `git show HEAD:.planning/glc/state.json` → `tasks_done: 4` da unidade design-tokens-handoff.

## Conserto entregue (90 substituições exatas em 19 páginas)

- Molduras: `w-[1440px]` → `max-w-[1440px] w-full` (9 desktop); `w-[390px]` → `max-w-[390px] w-full` (9 mobile).
- `overflow-x-hidden` no body das 19 páginas.
- Breakpoints responsivos nos internos: header/paddings `px-4 md:px-12`, bento `grid-cols-1 md:grid-cols-6` + col-spans responsivos, footer `md:grid-cols-3`, métricas `md:grid-cols-3`, ia-cv `md:grid-cols-2`, overlays de modal `p-4 md:p-12`, hero `px-8 py-16 md:px-28 md:py-28` + título `text-4xl md:text-6xl` + CTA `flex-wrap`.
- GitHub activity grids (lab): células fixas viraram fluidas (`auto-cols-fr` + `aspect-square w-full`) — decomprimem em telas estreitas.
- Intocado: tokens.css, cores, fontes, acento, comportamentos, APPROVALS.md, nomes de asserções existentes.
