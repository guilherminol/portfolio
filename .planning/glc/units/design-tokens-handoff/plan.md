# Plan: design-tokens-handoff

slug: design-tokens-handoff
title: Tokens do design system — paleta dark/neon validada e handoff estruturado
base_commit: d88884625b221245d9267007a68d5fd62474f81b

Execution rules (FLOW-04/FLOW-05/D-28):
- Plan size: 2-3 tasks, never more. One plan, one unit.
- Execution is sequential: one task at a time, each in a fresh-context executor — never in parallel (parallel executors on one plan collide on the git history).
- exactly one commit per task: code + red record + state together, and the declared commit_message is the message verified in the git log (D-36 cross-check).
- Non-exempt tasks are numbered first: tasks 1..(tasks_total - tasks_exempt); the gate --unit requires a red record for each of those prefixes (01-red.json, 02-red.json, ...). Exempt tasks come after them.
- Exemption rule (D-28): exempt: true requires exempt_reason — a task without a test (docs or config only) is declared exempt with a reason, never silently. The gate prints the exempt task count at the close.
- base_commit is filled by the orchestrator before the first dispatch, never by the planner.
- Fix tasks (an accepted finding of the review, or a fix of a red baseline) are appended after the plan is drafted, with id equal to tasks_total + 1 and a `fix_for` line (the id of the accepted finding, or `baseline` for a red-baseline fix). A fix task does not count in the 2-3 limit of the drafted plan. When a fix task comes after an exempt task, the numbering rule above no longer holds: the state lists the exempt ids in `exempt_task_ids`, and the gate reads that list instead of the prefix.
- `commit_messages` follows the execution order: the first tasks_done entries are the commits that exist (D-36); a task that runs before pending tasks enters the list at the index equal to tasks_done, before every message not committed yet.
- Referências vinculantes: `docs/designs/design-tokens-handoff.md` (spec aprovada) e `prototypes/compare/CHOICES.md`. O suite `check.mjs` existente continua passando — os modos novos são aditivos.

### Task 1: Fundação de tema — tokens.css, mecânica Tailwind inline e toggle nas 19 páginas

- id: 1
- title: tokens.css dual-theme + config Tailwind inline mapeando vars semânticas + botão de tema nas 18 páginas de conteúdo
- exempt: false
- exempt_reason: —
- test_first: `check.mjs` ganha modo `--tokens` com asserções, rodadas antes de tudo e falhando no HEAD atual (verificado: tokens.css não existe; 0 páginas referenciam tokens.css): (1) `prototypes/wireframes/tokens.css` existe, é CSS puro e define os dois temas (`:root` dark + `[data-theme="light"]` light) com a cobertura mínima da spec (fundo, card, borda, 3 níveis de texto, acento base/hover/glow, fontes mono+sans, espaçamento, ring de foco, barra de progresso, seleção, placeholder); (2) as 19 páginas carregam `tokens.css` por `<link>` e o Google Fonts das duas famílias; (3) as 19 páginas contêm o `tailwind.config` inline mapeando as cores semânticas (`bg`, `surface`, `border`, `text-1/2/3`, `accent`) para `var(--...)`; (4) as 18 páginas de conteúdo têm o botão de tema (`#theme-toggle`) no header — o index fica sem, conforme a spec.
- red_record: .planning/glc/units/design-tokens-handoff/tasks/01-red.json
- files: ["prototypes/wireframes/tokens.css", "prototypes/wireframes/check.mjs", "prototypes/wireframes/*.html (as 19 páginas recebem link de tokens, fontes, config e toggle)"]
- commit_message: "feat(design-tokens-handoff): tokens.css and theme-aware scaffolding"
- done_when: `node prototypes/wireframes/check.mjs --tokens` sai verde e todos os modos anteriores continuam verdes; o gate valida com `VERDICT: GREEN`. O visual ainda mostra classes neutras em parte (a pele semântica vem nas tarefas 2-3), mas o mecanismo inteiro está no lugar e o toggle alterna o `data-theme`.

### Task 2: Hero hi-fi nos dois temas (calibração com o dono)

- id: 2
- title: hero.desktop e hero.mobile totalmente semânticos — zero neutral-, acento Lima, fontes finais
- exempt: false
- exempt_reason: —
- test_first: `check.mjs` ganha modo `--hero-hifi`, rodado antes e falhando no HEAD atual (hero.desktop.html tem 54 ocorrências de `neutral-` — contadas antes da redação): os dois hero pages têm ZERO utilities `neutral-` (grep), consomem as classes semânticas (`bg-bg`, `text-text-1` etc. conforme o mapping da tarefa 1), o acento Lima aparece nos pontos da spec (badge, foco, cursor do terminal, dots) e o canvas do Dot Field consome a tinta via `color` herdado de tokens.css.
- red_record: .planning/glc/units/design-tokens-handoff/tasks/02-red.json
- files: ["prototypes/wireframes/hero.desktop.html", "prototypes/wireframes/hero.mobile.html", "prototypes/wireframes/check.mjs"]
- commit_message: "feat(design-tokens-handoff): hero hi-fi in both themes"
- done_when: `--hero-hifi` verde, `--tokens` e todos os modos anteriores continuam verdes, o gate valida com `VERDICT: GREEN`, e o dono valida o hero com tema real nos dois temas (dark e light) — a aprovação vira linha no `APPROVALS.md` no commit da tarefa 3.

### Task 3: Tema espalhado — 17 páginas restantes + approval trail

- id: 3
- title: Aplicação da skin semântica nas demais páginas + index + linhas de aprovação no APPROVALS.md
- exempt: false
- exempt_reason: —
- test_first: `check.mjs` ganha modo `--spread`, rodado antes e falhando no HEAD atual: (1) um único grep confirma ZERO utilities `neutral-` em QUALQUER página da pasta (a regra sem exceção da spec); (2) o index.html tem tokens e skin mas nenhum botão de tema; (3) `APPROVALS.md` contém a linha do hero hi-fi com a decisão de tema. Hoje tudo falha (neutral- presente em todas, sem linha de aprovação do hero).
- red_record: .planning/glc/units/design-tokens-handoff/tasks/03-red.json
- files: ["prototypes/wireframes/{trajetoria,bento,lab,terminal,ia-cv,footer,modal-chat,modal-cv}.{desktop,mobile}.html (16 páginas)", "prototypes/wireframes/index.html", "prototypes/wireframes/APPROVALS.md", "prototypes/wireframes/check.mjs"]
- commit_message: "feat(design-tokens-handoff): theme applied to remaining pages"
- done_when: `--spread` verde, todos os modos anteriores continuam verdes, o gate valida com `VERDICT: GREEN`, o dono validou as dobras temáticas no navegador e cada aprovação tem linha no `APPROVALS.md`. Nenhuma estrutura ou texto muda — o diff por página toca só estilos e o toggle.

### Task 4: Layout responsivo sem scroll lateral (achado do dono na validação)

- id: 4
- fix_for: owner-finding-4 — "nao quero scroll lateral nas paginas, nem pc nem mobile. sem scroll e tudo centralizado claro, não é so remover a barra, é deixar tudo responsivo" (validação do dono, 2026-12-07; ordem direta no chat)
- title: Molduras fixas viram fluidas com breakpoints — zero scroll lateral em qualquer largura
- exempt: false
- exempt_reason: —
- test_first: `check.mjs` ganha modo `--responsive` com asserções nas 18 páginas com moldura + index, falhando no HEAD atual (18 páginas têm `w-[1440px]` ou `w-[390px]` — contadas): (1) ZERO utilities de largura fixa `w-[1440px]`/`w-[390px]` em qualquer página — as molduras viram `max-w-[1440px] w-full` / `max-w-[390px] w-full`; (2) o `<body>` (ou html) de cada página carrega `overflow-x-hidden`; (3) as páginas desktop contêm breakpoints responsivos (`md:` ou `lg:`) nos layouts internos para refluir em larguras menores; (4) o viewport meta existe em todas (guarda).
- red_record: .planning/glc/units/design-tokens-handoff/tasks/04-red.json
- files: ["prototypes/wireframes/*.html (as 19 páginas)", "prototypes/wireframes/check.mjs"]
- commit_message: "fix(design-tokens-handoff): responsive layout without horizontal scroll"
- done_when: `--responsive` verde, `--tokens`/`--hero-hifi`/`--spread` e todos os modos anteriores continuam verdes, o gate valida com `VERDICT: GREEN`, e o dono navega as páginas em larguras comuns (1366px, 1024px, 390px, 360px) sem nenhum scroll lateral e com o conteúdo centralizado.

### Task 5: Toggle de tema acessível dentro dos diálogos dos modais (F1)

- id: 5
- fix_for: F1 (review.md — accepted: "Mesmo caso do F1 da unidade anterior — toggle inacessível não pode se repetir no contexto dos modais.")
- title: Segundo botão de tema dentro do diálogo das 4 páginas de modal, handler unificado por data-theme-toggle
- exempt: false
- exempt_reason: —
- test_first: `check.mjs` ganha modo `--modal-toggle`, rodado antes e falhando no HEAD atual (as 4 páginas de modal não têm toggle dentro do diálogo): cada uma das 4 páginas modal-*.html contém DOIS elementos com o atributo `data-theme-toggle` (o do header + um segundo dentro do `#modal-dialog`), e o handler do tema usa `querySelectorAll("[data-theme-toggle]")` (não `getElementById("theme-toggle")` sozinho).
- red_record: .planning/glc/units/design-tokens-handoff/tasks/05-red.json
- files: ["prototypes/wireframes/modal-chat.desktop.html", "prototypes/wireframes/modal-chat.mobile.html", "prototypes/wireframes/modal-cv.desktop.html", "prototypes/wireframes/modal-cv.mobile.html", "prototypes/wireframes/check.mjs"]
- commit_message: "fix(design-tokens-handoff): theme toggle inside modal dialogs"
- done_when: `--modal-toggle` verde e todos os modos anteriores continuam verdes; o gate valida com `VERDICT: GREEN`.

### Task 6: --text-3 do dark em contraste AA (F2)

- id: 6
- fix_for: F2 (findings.md — accepted: "O token é contrato da Fase 2 — AA no dark evita herdar contraste abaixo do WCAG para texto pequeno.")
- title: Token --text-3 do tema dark sobe para #8b8b93 (≈5,8:1 sobre #0A0A0B)
- exempt: false
- exempt_reason: —
- test_first: `check.mjs` ganha modo `--aa-contrast`, rodado antes e falhando no HEAD atual (--text-3 dark = #71717A, ~4,06:1): o valor dark de `--text-3` em tokens.css é `#8b8b93` (ou mais claro) e o valor light permanece `#71717A` (que passa sobre #fafafa); asserção calcula o contraste real das duas variáveis sobre os fundos dos respectivos temas e exige ≥ 4,5:1 para ambas.
- red_record: .planning/glc/units/design-tokens-handoff/tasks/06-red.json
- files: ["prototypes/wireframes/tokens.css", "prototypes/wireframes/check.mjs"]
- commit_message: "fix(design-tokens-handoff): dark text-3 token passes AA contrast"
- done_when: `--aa-contrast` verde e todos os modos anteriores continuam verdes; o gate valida com `VERDICT: GREEN`.

### Task 7: Barra de progresso consome var(--progress) (F3)

- id: 7
- fix_for: F3 (findings.md — accepted: "O handoff só é confiável se o protótipo exercita os tokens que entrega — barra desacoplada do acento é a razão de existir token próprio.")
- title: #scroll-progress consome var(--progress) nas 19 páginas + comentário de contrato na escala --space-*
- exempt: false
- exempt_reason: —
- test_first: `check.mjs` ganha modo `--progress-token`, rodado antes e falhando no HEAD atual (zero ocorrências de `var(--progress` na pasta; a barra usa `bg-accent`): as 19 páginas têm o `#scroll-progress` com `bg-[var(--progress)]` (ou style var(--progress)) e NENHUMA página usa `bg-accent` na barra; tokens.css documenta nos comentários de `--space-*` que a escala é contrato de produção (não consumida por utilities nos protótipos).
- red_record: .planning/glc/units/design-tokens-handoff/tasks/07-red.json
- files: ["prototypes/wireframes/*.html (as 19 páginas)", "prototypes/wireframes/tokens.css", "prototypes/wireframes/check.mjs"]
- commit_message: "fix(design-tokens-handoff): scroll progress consumes progress token"
- done_when: `--progress-token` verde e todos os modos anteriores continuam verdes; o gate valida com `VERDICT: GREEN`.

### Task 8: Atributo SVG morto do beam removido (F4)

- id: 8
- fix_for: F4 (findings.md — accepted: "Atributo morto removido — a regra CSS cobre o tema e a Fase 2 copia o padrão certo.")
- title: bento.desktop/mobile removem o stroke="var(--beam-stroke)" da <line> (a regra CSS .beam-line cobre)
- exempt: false
- exempt_reason: —
- test_first: `check.mjs` ganha modo `--svg-stroke`, rodado antes e falhando no HEAD atual (o atributo `stroke="var(--beam-stroke)"` existe como atributo de apresentação nos dois bento pages — atributos SVG não resolvem var()): (1) nenhuma página contém o padrão `stroke="var(` como atributo; (2) o consumo real do token continua presente via CSS (`stroke: var(--beam-stroke)` na regra do beam em ambos os arquivos).
- red_record: .planning/glc/units/design-tokens-handoff/tasks/08-red.json
- files: ["prototypes/wireframes/bento.desktop.html", "prototypes/wireframes/bento.mobile.html", "prototypes/wireframes/check.mjs"]
- commit_message: "fix(design-tokens-handoff): remove dead svg stroke attribute"
- done_when: `--svg-stroke` verde e todos os modos anteriores continuam verdes; o gate valida com `VERDICT: GREEN`.

### Task 9: Rótulo acessível bilíngue no toggle de tema (F6)

- id: 9
- fix_for: F6 (findings.md — accepted: "Acessibilidade bilíngue com o mecanismo que já existe — custo mínimo, padrão herdado correto.")
- title: data-i18n-aria no #theme-toggle das 18 páginas + par globals.themeToggle no content.js
- exempt: false
- exempt_reason: —
- test_first: `check.mjs` ganha modo `--i18n-aria-toggle`, rodado antes e falhando no HEAD atual (o botão usa aria-label hardcoded em PT): (1) content.js contém o par `globals.themeToggle { pt, en }`; (2) nas 18 páginas de conteúdo, o `#theme-toggle` carrega `data-i18n-aria="globals.themeToggle"` e não tem mais o aria-label hardcoded em português (o applyContent existente preenche aria-label e title no toggle de idioma).
- red_record: .planning/glc/units/design-tokens-handoff/tasks/09-red.json
- files: ["prototypes/wireframes/content.js", "prototypes/wireframes/*.html (as 18 páginas de conteúdo)", "prototypes/wireframes/check.mjs"]
- commit_message: "fix(design-tokens-handoff): bilingual aria label on theme toggle"
- done_when: `--i18n-aria-toggle` verde e todos os modos anteriores continuam verdes; o gate valida com `VERDICT: GREEN`.

### Task 10: Asserção de breakpoints apertada — grade fixa não passa mais (F7)

- id: 10
- fix_for: F7 (findings.md — accepted: "Guarda de verdade contra regressão de grade fixa — protege a regra do zero scroll lateral.")
- title: --responsive passa a exigir colapso (grid-cols-1 md:grid-cols-N) para todo grid-cols-N ≥ 2 sem prefixo nas páginas desktop
- exempt: false
- exempt_reason: —
- test_first: a fix é de GUARDA de teste — o RED prova o buraco, não uma página quebrada: (1) o executor cria um fixture sintético em temp (cópia de uma página desktop com uma grade `grid-cols-6` SEM colapso) e demonstra que a asserção antiga (contador ≥2) PASSA nele — evidência do buraco; (2) aperta a asserção 3 do `--responsive`: toda grade `grid-cols-N` (N≥2) sem prefixo nas páginas desktop exige o par de colapso (`grid-cols-1 md:grid-cols-N`) na mesma sequência de classes; (3) demonstra a nova asserção FALHANDO no fixture e PASSANDO nas páginas reais; o fixture não entra no commit.
- red_record: .planning/glc/units/design-tokens-handoff/tasks/10-red.json
- files: ["prototypes/wireframes/check.mjs"]
- commit_message: "fix(design-tokens-handoff): tighten responsive grid collapse assertion"
- done_when: `--responsive` (apertado) verde nas páginas reais, o fixture sintético é reprovado pela asserção nova (demonstração gravada no 10-red.json), todos os modos anteriores continuam verdes; o gate valida com `VERDICT: GREEN`.