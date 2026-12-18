# Plan: figma-wireframes

slug: figma-wireframes
title: Wireframes e protótipo hi-fi HTML — 7 dobras em Desktop 1440px e Mobile
base_commit: 6465bda7e0717b99baeabbc1c88e099d717e51a0

Execution rules (FLOW-04/FLOW-05/D-28):
- Plan size: 2-3 tasks, never more. One plan, one unit.
- Execution is sequential: one task at a time, each in a fresh-context executor — never in parallel (parallel executors on one plan collide on the git history).
- exactly one commit per task: code + red record + state together, and the declared commit_message is the message verified in the git log (D-36 cross-check).
- Non-exempt tasks are numbered first: tasks 1..(tasks_total - tasks_exempt); the gate --unit requires a red record for each of those prefixes (01-red.json, 02-red.json, ...). Exempt tasks come after them.
- Exemption rule (D-28): exempt: true requires exempt_reason — a task without a test (docs or config only) is declared exempt with a reason, never silently. The gate prints the exempt task count at the close.
- base_commit is filled by the orchestrator before the first dispatch, never by the planner.
- Fix tasks (an accepted finding of the review, or a fix of a red baseline) are appended after the plan is drafted, with id equal to tasks_total + 1 and a `fix_for` line (the id of the accepted finding, or `baseline` for a red-baseline fix). A fix task does not count in the 2-3 limit of the drafted plan. When a fix task comes after an exempt task, the numbering rule above no longer holds: the state lists the exempt ids in `exempt_task_ids`, and the gate reads that list instead of the prefix.
- `commit_messages` follows the execution order: the first tasks_done entries are the commits that exist (D-36); a task that runs before pending tasks enters the list at the index equal to tasks_done, before every message not committed yet.
- Paleta de componentes: `prototypes/compare/CHOICES.md` é a decisão que vincula cada dobra ao componente escolhido. Dobra 6 sai em estrutura cinza neutra (kit decidido na Fase 2). Tema (X1) é validado antes do hi-fi; wireframes são em cinza.

### Task 1: Fundação dos wireframes (content.js, índice, approvals)

- id: 1
- title: Fundação dos wireframes — módulo de conteúdo bilíngue, índice de páginas e APPROVALS.md
- exempt: false
- exempt_reason: —
- test_first: `prototypes/wireframes/check.mjs` roda três asserções que falham antes da tarefa: (1) `prototypes/wireframes/index.html` existe e todo link `<a href>` do índice aponta para arquivo existente na pasta; (2) `content.js` existe, é script comum (sem `import`/`export`) e expõe objeto com pares `{ pt, en }` para no mínimo as chaves `hero.title` e `header.tagline`; (3) `APPROVALS.md` existe. No HEAD atual todas falham — a pasta `prototypes/wireframes/` não existe (verificado antes da redação).
- red_record: .planning/glc/units/figma-wireframes/tasks/01-red.json
- files: ["prototypes/wireframes/check.mjs", "prototypes/wireframes/content.js", "prototypes/wireframes/index.html", "prototypes/wireframes/APPROVALS.md"]
- commit_message: "feat(figma-wireframes): scaffold foundation (content.js, index, approvals)"
- done_when: `node prototypes/wireframes/check.mjs --task1` sai sem erro: índice lista as 20 páginas previstas na spec (18 páginas de protótipo + estações de referência), todos os links resolvem, `content.js` carrega sem ES modules e o `APPROVALS.md` está criado com cabeçalho pronto para as linhas de aprovação.

### Task 2: Lote hero — calibração (desktop + mobile)

- id: 2
- title: Wireframes do hero em desktop 1440px e mobile 390px com os elementos globais
- exempt: false
- exempt_reason: —
- test_first: `check.mjs --task2` falha antes da tarefa: (1) `hero.desktop.html` e `hero.mobile.html` não existem; (2) quando existirem, precisam carregar `content.js` por `<script src>` comum, ler o idioma de `?lang` (padrão PT) e não conter texto de dobra hardcoded no corpo (as strings vêm de chaves `hero.*` e `header.*`). Hoje a asserção 1 falha (arquivos ausentes — verificado antes da redação).
- red_record: .planning/glc/units/figma-wireframes/tasks/02-red.json
- files: ["prototypes/wireframes/hero.desktop.html", "prototypes/wireframes/hero.mobile.html"]
- commit_message: "feat(figma-wireframes): hero wireframes desktop and mobile"
- done_when: `node prototypes/wireframes/check.mjs --task2` passa e o dono abre `hero.desktop.html` e `hero.mobile.html` via `file://`: fundo Dot Field, título com decodificação, badge de cargo, CTA Shimmer, header com `PT | EN` funcional, dock, barra de progresso e etiqueta de agente — em escala de cinza. Aprovação do hero registrada em `APPROVALS.md` (dobra, data, decisão).

### Task 3: Demais dobras + modais neutros (+ hi-fi condicional)

- id: 3
- title: Wireframes das dobras 2–7 em desktop e mobile, 4 modais neutros e passada hi-fi condicional por aprovação
- exempt: false
- exempt_reason: —
- test_first: `check.mjs --task3` falha antes da tarefa: as 12 páginas de dobras (`trajetoria`, `bento`, `lab`, `terminal`, `ia-cv`, `footer` × `desktop`/`mobile`) e as 4 páginas de modais (`modal-chat`, `modal-cv` × `desktop`/`mobile`) não existem; quando existirem, o índice precisa linkar todas e nenhuma página pode ter texto de dobra fora de `content.js`. Hoje todas falham (arquivos ausentes — verificado antes da redação).
- red_record: .planning/glc/units/figma-wireframes/tasks/03-red.json
- files: ["prototypes/wireframes/{trajetoria,bento,lab,terminal,ia-cv,footer}.{desktop,mobile}.html", "prototypes/wireframes/{modal-chat,modal-cv}.{desktop,mobile}.html"]
- commit_message: "feat(figma-wireframes): remaining dobras and neutral modal wireframes"
- done_when: `node prototypes/wireframes/check.mjs --task3` passa (16 páginas novas, índice linka tudo, zero texto hardcoded), os modais 6 estão em estrutura cinza neutra sem kit definido, e cada dobra aprovada tem linha no `APPROVALS.md` — inclusive a decisão de estilo quando a passada hi-fi condicional acontecer para ela.

### Task 4: Conserto das animações do hero (achado do dono na validação)

- id: 4
- fix_for: owner-finding-1 — "as animacoes nao estao funcionando mas ainda sim ok até agr" (validação do hero no navegador pelo dono, 2026-12-06; aceito no chat: "ok")
- title: Shimmer com contraste, magnificação real do dock (G1A), Dot Field perceptível e re-decodificação no toggle PT|EN
- exempt: false
- exempt_reason: —
- test_first: `check.mjs` ganha modo `--task4` com asserções de mecanismo nos dois arquivos do hero, rodadas ANTES do conserto e falhando no HEAD atual (comprovado no diagnóstico: sweep branco sobre botão branco; dock sem `scale`; alpha do canvas 0.06 < piso 0.12; toggle sem chamada de decode): (1) o sweep do shimmer usa tom escuro sobre o botão claro (gradiente com `rgba(0, 0, 0` ou similar, não `rgba(255, 255, 255`); (2) o dock aplica `transform: scale` no hover com tooltip/label visível; (3) o Dot Field desenha com alpha ≥ 0.12 e raio ≥ 1.6px; (4) o handler do toggle PT|EN chama `decode` no título sem recarregar a página (mantém o `?lang` na URL via `history.replaceState`).
- red_record: .planning/glc/units/figma-wireframes/tasks/04-red.json
- files: ["prototypes/wireframes/hero.desktop.html", "prototypes/wireframes/hero.mobile.html", "prototypes/wireframes/check.mjs"]
- commit_message: "fix(figma-wireframes): hero animation visibility and dock magnification"
- done_when: `node prototypes/wireframes/check.mjs --task4` sai verde (e `--task1`/`--task2` continuam verdes), o gate valida a tarefa com `VERDICT: GREEN`, e o dono revalida o hero no navegador antes da tarefa 3 espalhar o padrão.

### Task 5: Dot Field responsivo ao hover (achado do dono na revalidação)

- id: 5
- fix_for: owner-finding-2 — "no modelo que vimos desses dots eles eram responsivos ao hover, precisamos colocar isso" (revalidação do hero pelo dono, 2026-12-06; ordem direta no chat)
- title: Pontos do Dot Field reagem ao cursor — acendem e crescem por proximidade, nos dois hero pages
- exempt: false
- exempt_reason: —
- test_first: `check.mjs` ganha modo `--task5` com asserção de mecanismo nos dois arquivos do hero, rodada antes do conserto e falhando no HEAD atual (o código do canvas não tem escuta de mouse nem uso de posição do ponteiro no loop de desenho): (1) o script do Dot Field registra `mousemove` (ou `pointermove`) sobre a página/canvas; (2) a posição do ponteiro entra no cálculo do frame — os pontos próximos ao cursor ganham alpha e raio maiores (boost por proximidade no loop de desenho).
- red_record: .planning/glc/units/figma-wireframes/tasks/05-red.json
- files: ["prototypes/wireframes/hero.desktop.html", "prototypes/wireframes/hero.mobile.html", "prototypes/wireframes/check.mjs"]
- commit_message: "fix(figma-wireframes): interactive dot field on hover"
- done_when: `node prototypes/wireframes/check.mjs --task5` sai verde (e `--task1`/`--task2`/`--task4` continuam verdes), o gate valida com `VERDICT: GREEN`, e o dono revalida o hero no navegador.

### Task 6: Dot Field com comportamento de membrana do demo Kokonut (achado do dono na revalidação)

- id: 6
- fix_for: owner-finding-3 — "ainda ism ta diferente, simula o uso no navegador pra ver o comportamento em https://kokonutui.com/docs/backgrounds/dot-field" (revalidação do dono, 2026-12-06; ordem direta no chat). Diagnóstico do orquestrador com o fonte oficial do componente (registry `kokonutui.com/r/dot-field.json`, MIT): o modelo real é uma membrana de molas com deslocamento por velocidade do ponteiro, tamanho por compressão, ruído halftone em repouso e onda de choque no clique — não um brilho por proximidade.
- title: Port do modelo físico do DotField Kokonut para os dois hero pages (script comum, file://)
- exempt: false
- exempt_reason: —
- test_first: `check.mjs` ganha modo `--task6` com asserções de mecanismo nos dois hero pages, falhando no HEAD atual: (1) o Dot Field usa modelo de molas com deslocamento — presença dos marcadores `ANCHOR`, `COUPLING`, passo fixo `STEP` e arrays de deslocamento/velocidade (`ox/oy/vx/vy`); (2) os pontos são desenhados por FAIXAS DE TAMANHO com alpha por faixa (`globalAlpha` a partir de 0.2) e a oscilação senoidal antiga (`sin(d.phase`) não existe mais; (3) o ponteiro transfere velocidade (constantes de raio/ganho do ponteiro, ex. `POINTER_RADIUS` ~72 e ganho) e o clique dispara onda de choque (`pointerdown` + choque); (4) `prefers-reduced-motion` é respeitado (`matchMedia`) e o canvas tem máscara de borda radial (`mask-image`/`maskImage`).
- red_record: .planning/glc/units/figma-wireframes/tasks/06-red.json
- files: ["prototypes/wireframes/hero.desktop.html", "prototypes/wireframes/hero.mobile.html", "prototypes/wireframes/check.mjs"]
- commit_message: "fix(figma-wireframes): dot field membrane behavior from kokonut demo"
- done_when: `node prototypes/wireframes/check.mjs --task6` sai verde (e `--task1`/`--task2`/`--task4`/`--task5` continuam verdes — as asserções antigas do Dot Field, sin/alpha-boost, saem de cena junto com o código que as avaliava), o gate valida com `VERDICT: GREEN`, e o dono revalida o hero no navegador contra a demo de referência.

### Task 7: Correção do toggle PT|EN em file:// (F1)

- id: 7
- fix_for: F1 (review.md — accepted: "Quebra o cenário principal de validação — o toggle PT\|EN é o coração do i18n dos protótipos e precisa funcionar no duplo clique.")
- title: Toggle PT|EN aplica o conteúdo antes de tocar na URL, com replaceState protegido, nas 18 páginas
- exempt: false
- exempt_reason: —
- test_first: `check.mjs` ganha modo `--task7` com asserção nas 18 páginas, rodada antes do conserto e falhando no HEAD atual (o handler chama `history.replaceState` antes de `applyContent()`, sem try/catch): no handler do `#lang-toggle`, `applyContent()` (e o re-decode do título quando existir) é chamado ANTES de qualquer `history.replaceState`, e o `replaceState` está dentro de `try { ... } catch (e) {}`.
- red_record: .planning/glc/units/figma-wireframes/tasks/07-red.json
- files: ["prototypes/wireframes/*.html (as 18 páginas de protótipo)", "prototypes/wireframes/check.mjs"]
- commit_message: "fix(figma-wireframes): lang toggle applies content before replaceState"
- done_when: `node prototypes/wireframes/check.mjs --task7` sai verde e todos os modos anteriores continuam verdes; o gate valida com `VERDICT: GREEN`.

### Task 8: Guard de movimento reduzido para shimmer e decode (F2)

- id: 8
- fix_for: F2 (review.md — accepted: "A regra da spec manda respeitar prefers-reduced-motion em TODAS as animações — shimmer e decode estavam de fora.")
- title: prefers-reduced-motion desliga o sweep do shimmer e a animação do decode nos dois hero pages
- exempt: false
- exempt_reason: —
- test_first: `check.mjs` ganha modo `--task8` com asserções nos dois hero pages, falhando no HEAD atual: (1) existe `@media (prefers-reduced-motion: reduce)` no `<style>` desligando a animação do shimmer (`animation: none` para o `::after` do `.shimmer`); (2) o caminho do `decode` consulta `reduceMotion` (matchMedia) e, quando ativo, escreve o texto final direto sem rAF.
- red_record: .planning/glc/units/figma-wireframes/tasks/08-red.json
- files: ["prototypes/wireframes/hero.desktop.html", "prototypes/wireframes/hero.mobile.html", "prototypes/wireframes/check.mjs"]
- commit_message: "fix(figma-wireframes): reduced motion guards for shimmer and decode"
- done_when: `node prototypes/wireframes/check.mjs --task8` sai verde e todos os modos anteriores continuam verdes; o gate valida com `VERDICT: GREEN`.

### Task 9: Links de CV e llms.txt como placeholders (F3)

- id: 9
- fix_for: F3 (review.md — accepted: "Placeholders com comentário — os PDFs reais são entregue da Fase 3 (deploy), e prototypes/ não deve guardar CV.")
- title: Footer troca os hrefs absolutos de CV/llms.txt por placeholders comentados, desktop e mobile
- exempt: false
- exempt_reason: —
- test_first: `check.mjs` ganha modo `--task9` com asserção nos dois footer pages, falhando no HEAD atual (os hrefs `/public/cv/...` e `/llms.txt` existem nos arquivos): nenhum `<a href>` nos footer pages começa com `/` (caminho absoluto quebra em file://); os três links (cv-pt, cv-en, llms.txt) ficam `href="#"` com comentário HTML apontando o caminho de produção.
- red_record: .planning/glc/units/figma-wireframes/tasks/09-red.json
- files: ["prototypes/wireframes/footer.desktop.html", "prototypes/wireframes/footer.mobile.html", "prototypes/wireframes/check.mjs"]
- commit_message: "fix(figma-wireframes): footer cv links as commented placeholders"
- done_when: `node prototypes/wireframes/check.mjs --task9` sai verde e todos os modos anteriores continuam verdes; o gate valida com `VERDICT: GREEN`.

### Task 10: Magnificação do dock (G1A) nas 16 páginas novas (F4)

- id: 10
- fix_for: F4 (review.md — accepted: "O dock é elemento global — a escolha G1A vale para o site inteiro, não só para o hero.")
- title: Dock ganha escala no hover e magnificação JS nas 16 páginas que o hero já tem
- exempt: false
- exempt_reason: —
- test_first: `check.mjs` ganha modo `--task10` com asserção nas 16 páginas novas (trajetoria, bento, lab, terminal, ia-cv, footer × desktop/mobile + os 4 modais), falhando no HEAD atual (o dock delas é estático): cada página contém a regra CSS `.dock-btn:hover { transform: scale(` (ou equivalente com transição), e as páginas desktop contêm o mecanismo JS de magnificação por proximidade do cursor (mesma assinatura do hero: função de dock magnification listener de mousemove sobre o nav do dock).
- red_record: .planning/glc/units/figma-wireframes/tasks/10-red.json
- files: ["prototypes/wireframes/trajetoria.desktop.html", "prototypes/wireframes/trajetoria.mobile.html", "prototypes/wireframes/bento.desktop.html", "prototypes/wireframes/bento.mobile.html", "prototypes/wireframes/lab.desktop.html", "prototypes/wireframes/lab.mobile.html", "prototypes/wireframes/terminal.desktop.html", "prototypes/wireframes/terminal.mobile.html", "prototypes/wireframes/ia-cv.desktop.html", "prototypes/wireframes/ia-cv.mobile.html", "prototypes/wireframes/footer.desktop.html", "prototypes/wireframes/footer.mobile.html", "prototypes/wireframes/modal-chat.desktop.html", "prototypes/wireframes/modal-chat.mobile.html", "prototypes/wireframes/modal-cv.desktop.html", "prototypes/wireframes/modal-cv.mobile.html", "prototypes/wireframes/check.mjs"]
- commit_message: "fix(figma-wireframes): dock magnification on all pages"
- done_when: `node prototypes/wireframes/check.mjs --task10` sai verde e todos os modos anteriores continuam verdes; o gate valida com `VERDICT: GREEN`.

### Task 11: Comentário do bento mobile documenta o B5C desktop-only (F5)

- id: 11
- fix_for: F5 (review.md — accepted: "Tilt é interação de hover — touch não tem hover; o comentário passa a documentar a decisão.")
- title: Comentário do head do bento.mobile.html passa a dizer que o B5C tilt é apenas desktop
- exempt: false
- exempt_reason: —
- test_first: `check.mjs` ganha modo `--task11` com asserção no bento.mobile.html, falhando no HEAD atual: o comentário do head da página NÃO promete tilt para o mobile (não contém "B5C" sem a qualificação) e contém a menção de que o tilt do card destaque é apenas desktop ("B5C tilt apenas no desktop" ou equivalente). Redundância proposital: a asserção prende o texto documental ao código real.
- red_record: .planning/glc/units/figma-wireframes/tasks/11-red.json
- files: ["prototypes/wireframes/bento.mobile.html", "prototypes/wireframes/check.mjs"]
- commit_message: "fix(figma-wireframes): bento mobile head comment documents desktop-only tilt"
- done_when: `node prototypes/wireframes/check.mjs --task11` sai verde e todos os modos anteriores continuam verdes; o gate valida com `VERDICT: GREEN`.

### Task 12: ARIA correto nos chips do terminal (F6)

- id: 12
- fix_for: F6 (review.md — accepted: "ARIA correto é barato e os protótipos validam a estrutura de acessibilidade da produção.")
- title: Container dos chips do terminal troca role="listbox" por role="group", desktop e mobile
- exempt: false
- exempt_reason: —
- test_first: `check.mjs` ganha modo `--task12` com asserção nos dois terminal pages, falhando no HEAD atual (o container usa role="listbox"): o container dos chips usa role="group" e nenhum `role="listbox"` permanece no arquivo.
- red_record: .planning/glc/units/figma-wireframes/tasks/12-red.json
- files: ["prototypes/wireframes/terminal.desktop.html", "prototypes/wireframes/terminal.mobile.html", "prototypes/wireframes/check.mjs"]
- commit_message: "fix(figma-wireframes): terminal chips use group role"
- done_when: `node prototypes/wireframes/check.mjs --task12` sai verde e todos os modos anteriores continuam verdes; o gate valida com `VERDICT: GREEN`.

### Task 13: Espaçamento entre blocos de saída do terminal (F7)

- id: 13
- fix_for: F7 (review.md — accepted: "Legibilidade da saída do terminal faz parte da validação visual da dobra.")
- title: Gap entre comando e próximo bloco de saída ganha altura real, desktop e mobile
- exempt: false
- exempt_reason: —
- test_first: `check.mjs` ganha modo `--task13` com asserção nos dois terminal pages, falhando no HEAD atual (o gap usa text node vazio, altura 0): o divisor de blocos no `printBlock` ganha altura real — classe `h-4` (ou textContent `"\n"` com o pai `whitespace-pre-wrap`) — e a asserção confirma que o text node vazio `createTextNode("")` do gap não existe mais.
- red_record: .planning/glc/units/figma-wireframes/tasks/13-red.json
- files: ["prototypes/wireframes/terminal.desktop.html", "prototypes/wireframes/terminal.mobile.html", "prototypes/wireframes/check.mjs"]
- commit_message: "fix(figma-wireframes): terminal output block spacing"
- done_when: `node prototypes/wireframes/check.mjs --task13` sai verde e todos os modos anteriores continuam verdes; o gate valida com `VERDICT: GREEN`.

### Task 14: Texto do índice descreve as animações reais (F8)

- id: 14
- fix_for: F8 (review.md — accepted: "O índice é a porta de entrada da validação — o texto precisa descrever o que está na tela.")
- title: index.html troca "sem animações" pela descrição real (animações onde o dono aprovou)
- exempt: false
- exempt_reason: —
- test_first: `check.mjs` ganha modo `--task14` com asserção no index.html, falhando no HEAD atual: a página NÃO contém mais a frase "sem animações" e contém a descrição real (menção a "animações" com a qualificação de que existem onde aprovado — ex.: "animações apenas onde o dono aprovou").
- red_record: .planning/glc/units/figma-wireframes/tasks/14-red.json
- files: ["prototypes/wireframes/index.html", "prototypes/wireframes/check.mjs"]
- commit_message: "fix(figma-wireframes): index describes real animation state"
- done_when: `node prototypes/wireframes/check.mjs --task14` sai verde e todos os modos anteriores continuam verdes; o gate valida com `VERDICT: GREEN`.
