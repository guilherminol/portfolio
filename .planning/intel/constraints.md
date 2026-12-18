# Constraints (intel sintetizado)

- Fontes: SPECs `docs/designs/figma-wireframes.md`, `docs/designs/design-tokens-handoff.md`, `prototypes/compare/CHOICES.md`. 34 restrições.
- Tipos: `api-contract` 3, `schema` 5, `protocol` 6, `nfr` 20.
- Restrição de design system e de componente não tem tipo próprio. Usa o tipo mais próximo; quando nenhum serve, `nfr`. O `content:` de cada entrada diz qual é o caso.
- `content:` reproduz o texto da SPEC (verbatim), com os critérios de aceite que verificam a restrição.
- Nota de superação: `figma-wireframes.md`, `design-tokens-handoff.md` e `CHOICES.md` ainda usam o rótulo "Fase 2" para a dobra 6 (Assistente IA + Gerador de CV), os modais e o kit do chat. O ADR-0001 (locked) C10 e C14 põem tudo na Fase 4 (v2.0). Ver `.planning/INGEST-CONFLICTS.md` (INFO). As citações abaixo mantêm o texto original.

## figma-wireframes: mockups HTML em `prototypes/` como fonte da verdade (não Figma)
- source: docs/designs/figma-wireframes.md
- type: protocol
- content: Protocolo de handoff design → código (restrição de processo; registrada como `protocol`). "Mockups HTML em `prototypes/` como fonte da verdade > Figma com Dev Mode MCP (seat pago), Penpot, Figma free + MCP comunitário > o agente lê o protótipo aprovado com fidelidade total direto do git, sem seat, token ou servidor. Tradeoff aceito: os mockups nascem com ajuda do agente, não numa ferramenta visual de arrastar." Goal: "Esta unidade é a primeira etapa do gate de design: nenhuma linha de UI de produção sai antes de você aprovar cada dobra no navegador."

## figma-wireframes: conjunto de páginas do protótipo (índice + 14 dobras + 4 modais)
- source: docs/designs/figma-wireframes.md
- type: nfr
- content: Restrição de estrutura de entrega do protótipo; sem tipo próprio, registrada como `nfr`. "Página índice (`prototypes/wireframes/index.html`) listando e linkando todas as páginas de protótipo. 14 páginas de dobras: 7 dobras × 2 breakpoints (desktop 1440px, mobile 390px), páginas separadas. 4 páginas de modais da Fase 2: chat RAG e gerador de CV, cada um em desktop e mobile." Decisão: "Páginas separadas por breakpoint (1440px e 390px) > página única responsiva > validação explícita por tela e leitura sem ambiguidade pelo agente. Tradeoff aceito: mais arquivos no total." Aceite: "`prototypes/wireframes/index.html` abre com duplo clique (`file://`) e lista links para todas as páginas de protótipo"; "As 7 dobras do brief (Hero; Trajetória; Vitrine de Projetos (Bento Grid); Lab & Open Source; Mini Terminal; Assistente IA + Gerador de CV (Fase 2); Footer) têm página desktop (largura fixa 1440px) e página mobile (largura fixa 390px) — 14 arquivos"; "Os 4 modais da Fase 2 (chat RAG e gerador de CV × desktop e mobile) têm páginas dedicadas."

## figma-wireframes: contrato do módulo de conteúdo provisório (`content.js`)
- source: docs/designs/figma-wireframes.md
- type: api-contract
- content: "Módulo de conteúdo provisório bilíngue (PT/EN) compartilhado por todas as páginas, com idioma via parâmetro `?lang` (padrão PT). Contrato do módulo: um único `content.js` carregado por `<script>` comum (sem ES modules) em todas as páginas, expondo um objeto com chaves por dobra/elemento, onde cada string é um par `{ pt, en }`; a página escolhe o idioma pelo `?lang`." Decisão: "Módulo de conteúdo provisório bilíngue em `prototypes/` > texto inline no HTML; antecipar o `content-source` > fonte única para todas as páginas; migra para o `content-source` na Fase 2. Tradeoff aceito: o módulo nasce fora da estrutura final e pede migração depois." Aceite: "Nenhum texto de dobra está escrito direto no HTML — ajustar um texto no módulo de conteúdo muda a página correspondente." Fora: "Consolidação de dados reais (métricas, datas) → o módulo provisório usa os dados do brief; ajustes finos ficam para o `content-source`."

## figma-wireframes: idioma via `?lang` na mesma página, sem persistência nos protótipos
- source: docs/designs/figma-wireframes.md
- type: protocol
- content: Convenção de idioma nos protótipos (negociação de idioma), registrada como `protocol`. "Idioma via `?lang` na mesma página (padrão PT) + botão `PT | EN` no header de todas as páginas > arquivos duplicados por idioma > 14 páginas em vez de 28, e a troca de idioma fica a um clique na própria página. Tradeoff aceito: nos protótipos o botão só reescreve o `?lang` da URL, sem persistência em `localStorage` — persistir a escolha é trabalho da implementação de produção (Fase 2)." Decisão: "PT e EN desde o wireframe > só PT > captura cedo o risco de texto em inglês (mais longo) quebrando o layout. Tradeoff aceito: o dobro de copy para validar por dobra." Aceite: "Toda página de protótipo abre em PT por padrão — na implementação de produção (Fase 2), o padrão passa a vir do idioma do navegador (`navigator.language`), conforme `docs/phases.md` (Fase 2) —, e o botão `PT | EN` do header troca o texto da página para EN sem sair do arquivo." Produção: ADR-0001 C4 (detecção por `navigator.language` + seletor manual persistente).

## figma-wireframes: abertura via `file://`, sem build nem servidor
- source: docs/designs/figma-wireframes.md
- type: protocol
- content: Protocolo de abertura e entrega dos protótipos, registrada como `protocol`. "Abertura via `file://`, sem build — Tailwind via CDN e módulo de conteúdo em script comum (sem ES modules) > dev server local > zero fricção para você abrir e validar. Tradeoff aceito: os protótipos dependem de internet para carregar o CDN do Tailwind." Goal: "Os wireframes abrem direto no navegador, sem build e sem servidor." Aceite: "`prototypes/wireframes/index.html` abre com duplo clique (`file://`) e lista links para todas as páginas de protótipo."

## figma-wireframes: elementos globais em todas as páginas
- source: docs/designs/figma-wireframes.md
- type: nfr
- content: Restrição de composição de UI (design system); sem tipo próprio, registrada como `nfr`. "Elementos globais representados em todas as páginas: header minimalista com botão de alternância `PT | EN`, floating dock, barra de progresso de scroll e cursor de agente em forma de etiqueta estática (chip `building context…` perto das áreas interativas) — a versão animada fica condicionada à passada hi-fi e à produção."

## figma-wireframes: wireframe em escala de cinza com texto real, sem animações
- source: docs/designs/figma-wireframes.md
- type: nfr
- content: Restrição visual do wireframe (design system), registrada como `nfr`. "Wireframes em escala de cinza com Tailwind via CDN, texto real, sem animações." Decisão: "Wireframe em cinza com texto real > blocos com lorem; quase hi-fi desde o início > valida estrutura e copy de uma vez; texto aprovado não se rediscute no hi-fi. Tradeoff aceito: escrever copy real antes do `content-source` existir." Aceite: "Os wireframes usam apenas tons de cinza; a paleta dark/neon só aparece na passada hi-fi."

## figma-wireframes: passada hi-fi condicional, por dobra
- source: docs/designs/figma-wireframes.md
- type: protocol
- content: Protocolo de validação (processo), registrado como `protocol`. "Passada hi-fi condicional, por dobra, após a aprovação do wireframe dela: o estilo (tema dark fosco `#0A0A0B` / `#121215` / `#27272A`, acentos neon e estados de micro-interação) só se fecha quando a passada começar, e o modo de arquivo (sobrescrever o wireframe ou criar `*-hifi.html`) é decidido nesse momento. A aprovação do wireframe não compromete o estilo do hi-fi." Aceite: "Se a passada hi-fi for executada, cada dobra com hi-fi aplica o tema escolhido na validação, com estados de hover, foco e expansão nos componentes interativos." Fechamento posterior: a SPEC `design-tokens-handoff.md` decidiu sobrescrever os arquivos no lugar, sem páginas `*-hifi.html` (ver entrada correspondente abaixo).

## figma-wireframes: ritual de aprovação hero-first e registro em `APPROVALS.md`
- source: docs/designs/figma-wireframes.md
- type: protocol
- content: Protocolo de validação (processo), registrado como `protocol`. "Validação hero primeiro, depois lotes por dobra > lotes em sequência sem calibração; tudo de uma vez > erro de base custa uma dobra, não dezoito páginas. Tradeoff aceito: mais idas e vindas no chat." Decisão: "Modais da Fase 2 como 4 páginas dedicadas > embutidos na dobra 6; deixar para o hi-fi > modal mobile vira tela cheia e pede validação própria. Tradeoff aceito: 4 arquivos a mais." Aceite: "`prototypes/wireframes/APPROVALS.md` registra uma linha por aprovação (dobra, data, decisão — inclusive a escolha de estilo quando a passada hi-fi acontecer), com o hero aprovado antes dos lotes seguintes e cada dobra aprovada antes da próxima começar." Registro resultante: `prototypes/wireframes/APPROVALS.md` (ver `context.md`).

## figma-wireframes: nenhum código de produção Next.js/React na unidade
- source: docs/designs/figma-wireframes.md
- type: nfr
- content: Gate de fase (regra de processo), registrada como `nfr`. Fora: "Componentes Next.js de produção → Fase 2, somente depois do gate aprovado." Aceite: "Nenhum código de produção Next.js/React foi criado — o que mudou no repositório vive só em `prototypes/` (verificável pelo `git status`)."

## figma-wireframes: limites de escopo da unidade (fora)
- source: docs/designs/figma-wireframes.md
- type: nfr
- content: Restrição de escopo; sem tipo próprio, registrada como `nfr`. Fora (out): "Handoff estruturado de tokens de design → unidade `design-tokens-handoff` (Fase 1)."; "Revisão profunda do copy em inglês → o EN nasce aqui em versão de validação; o polimento fica na unidade `content-source` (Fase 2)."; "Componentes Next.js de produção → Fase 2, somente depois do gate aprovado."; "Consolidação de dados reais (métricas, datas) → o módulo provisório usa os dados do brief; ajustes finos ficam para o `content-source`." Goal: "Todo o texto vem de um módulo de conteúdo provisório bilíngue (PT/EN) que mais tarde migra para o `content-source` da Fase 2."

## design-tokens-handoff: `tokens.css` único, CSS puro, dois temas completos
- source: docs/designs/design-tokens-handoff.md
- type: schema
- content: "`prototypes/wireframes/tokens.css` — o artefato de handoff com dois temas completos: dark (padrão) e light, na mesma estrutura de variáveis, trocados via `[data-theme="light"]` no `<html>`. Cada token documentado por comentário." Decisão: "`tokens.css` único como artefato de handoff > JSON + gerador; config de Tailwind separada > um arquivo de variáveis CSS consumido igual pelos protótipos (file://) e pela produção. Tradeoff aceito: sem tipagem estática dos tokens (que um JSON daria), compensada por documentação inline." Aceite: "`prototypes/wireframes/tokens.css` existe, é CSS puro (sem JS), e define os dois temas completos (dark padrão via `:root`, light via `[data-theme="light"]`), com cada variável documentada por comentário." Produção: ADR-0001 C5 ("`tokens.css` literal como base do `globals.css`").

## design-tokens-handoff: paleta dark e paleta light
- source: docs/designs/design-tokens-handoff.md
- type: schema
- content: Valores de token (schema de design tokens). "Paleta dark do brief (`#0A0A0B`/`#121215`/`#27272A`); paleta light com os equivalentes claros (`#fafafa`/`#ffffff`/`#e4e4e7`, texto invertido em 3 níveis)". Goal: "a paleta dark/neon validada por você nas rodadas visuais (acento Lima `#a3e635`, base `#0A0A0B`/`#121215`/`#27272A`, tipografia JetBrains Mono + Inter)".

## design-tokens-handoff: acento Lima `#a3e635` e variante escurecida no tema light
- source: docs/designs/design-tokens-handoff.md
- type: schema
- content: Valores de token (schema de design tokens). "Acento Lima `#a3e635` como acento do tema dark (base + variantes hover/glow sutil)." "acento lime escurecido para contraste sobre claro (família `#65a30d`)". Decisão: "Acento Lima `#a3e635` > esmeralda (referência), ciano, violeta, âmbar > escolhido vendo 4 paletas renderizadas; o dono pediu a família verde e afinou entre 6 tons na rodada 2. Tradeoff aceito: violeta — a estética que ele navegou — descartada por ser o clichê de portfólio de IA." Tradeoff: "o Lima precisa de variante escurecida no claro (família `#65a30d`) — dois valores para o mesmo token." Aprovado (APPROVALS.md): "dark Lima #a3e635 + light lime #4d7c0f (4,5:1)".

## design-tokens-handoff: contraste mínimo de 4,5:1 do acento no tema light
- source: docs/designs/design-tokens-handoff.md
- type: nfr
- content: Requisito não funcional de acessibilidade. "No tema light, todo uso do acento (texto, borda, dots, glow, barra de progresso) usa a variante escurecida da família lime, e o valor escolhido garante contraste mínimo de 4,5:1 sobre o fundo claro para texto pequeno (a família desce até passar — ex.: `#4d7c0f` ≈ 4,9:1; `#65a30d` fica ~3:1 e não basta)."

## design-tokens-handoff: cobertura mínima de tokens (um valor por tema)
- source: docs/designs/design-tokens-handoff.md
- type: schema
- content: Schema de design tokens. "Os tokens cobrem no mínimo: fundo, card, borda, 3 níveis de texto, acento (base/hover/glow), famílias de fonte (mono + sans), escala de espaçamento, ring de foco, barra de progresso de scroll, cor de seleção (`::selection`) e cor de placeholder de input — um valor por tema para cada (o que não estiver no `tokens.css` viraria decisão solta na Fase 2, que herda o arquivo)."

## design-tokens-handoff: mecanismo de aplicação — `tailwind.config` inline mapeando cores semânticas; zero utilities `neutral-`
- source: docs/designs/design-tokens-handoff.md
- type: api-contract
- content: Contrato entre a config do Tailwind e as variáveis de `tokens.css`. "Mecanismo de aplicação (fechado): config inline do `tailwind.config` no CDN de cada página mapeando cores semânticas (`bg`, `surface`, `border`, `text-1/2/3`, `accent`) para as variáveis de `tokens.css`; as páginas trocam as utilities cinzas (`bg-neutral-9xx`, `text-neutral-xxx`) pelas classes semânticas — o tema claro/escuro passa a funcionar apenas trocando o `data-theme`, sem tocar em classe nenhuma." Aceite: "As 19 páginas carregam `tokens.css` e as fontes via CDN, com fallback nativo — e nenhuma utility `neutral-` permanece (zero ocorrências de `bg-neutral-`/`text-neutral-`/`border-neutral-` em qualquer página, sem exceções — verificável por um único grep na pasta)."

## design-tokens-handoff: aplicação theme-aware nas 19 páginas, dark padrão, toggle sem persistência
- source: docs/designs/design-tokens-handoff.md
- type: nfr
- content: Restrição de aplicação do design system; sem tipo próprio, registrada como `nfr`. "Aplicação theme-aware nas 19 páginas HTML da pasta (18 páginas de conteúdo + o `index.html`, que é catálogo): dark como padrão + botão de tema no header (dark/light, ao lado do PT | EN) reescrevendo o `data-theme` sem recarregar — sem persistência nos protótipos (localStorage é da Fase 2). As páginas viram o protótipo hi-fi nos dois temas. Modo de arquivo fechado (decisão adiada pela unidade anterior): o hi-fi sobrescreve os arquivos no lugar — sem páginas `*-hifi.html`; as versões cinza ficam no histórico do git. O `index.html` recebe tokens e a skin sem o botão de tema (é catálogo, não página de conteúdo)." Decisão: "Aplicação theme-aware nas 18 páginas fecha o hi-fi nesta unidade > só o artefato; hero piloto > fecha o gate da Fase 1 com a validação real do tema no contexto completo, não em amostra. Tradeoff aceito: unidade maior (18 páginas de pele) — mitigada pelo ritual hero-first."; "Toggle manual de tema nos protótipos (dark padrão), sem persistência > `prefers-color-scheme` automático + localStorage > a validação fica sob controle do validador; detecção automática e persistência são da produção. Tradeoff aceito: validar o claro exige clicar no toggle." Fora: "Detecção automática de tema por sistema (`prefers-color-scheme`) — nos protótipos o padrão é dark com troca manual; a detecção automática e a persistência são da implementação de produção (Fase 2)." Aceite: "O botão de tema no header alterna dark ↔ light sem recarregar a página, em todas as 18 páginas; dark é o padrão." Produção: ADR-0001 C5 (auto-detecção por `prefers-color-scheme` + persistência).

## design-tokens-handoff: tokens para cores fora do Tailwind (Dot Field, Magic Card, beam)
- source: docs/designs/design-tokens-handoff.md
- type: api-contract
- content: Contrato de consumo dos tokens por componentes que não usam utilities do Tailwind. "Tokens para cores fora do Tailwind (um valor por tema, dark/light): tinta do canvas do Dot Field (o canvas já consome via `getComputedStyle(canvas).color`), glow do Magic Card (string JS no bento) e traço do beam do diagrama (SVG `stroke` no bento). Hero e bento consomem essas variáveis — no claro, tinta/glow/traço escurecem para permanecerem visíveis sobre `#fafafa`."

## design-tokens-handoff: tipografia JetBrains Mono + Inter
- source: docs/designs/design-tokens-handoff.md
- type: schema
- content: Tokens de tipografia (schema de design tokens). "Tipografia formalizada: JetBrains Mono (títulos/tags/métricas) + Inter (corpo) via Google Fonts CDN com fallback nativo; três níveis de cor de texto por tema." Decisão: "JetBrains Mono + Inter > pilha nativa do sistema, IBM Plex, Geist > identidade "dev engenheiro" consistente em qualquer sistema — o recrutador vê a mesma fonte no Windows, Mac ou celular. Tradeoff aceito: webfonts via CDN nos protótipos; a carga otimizada (`next/font`) é da Fase 2."; "Fontes via Google Fonts CDN nos protótipos > self-host nos protótipos > consistente com a regra file:// sem build. Tradeoff aceito: dependência de internet nos protótipos (mesma já aceita do Tailwind CDN)." Fora: "`next/font` e otimizações de fonte da produção — nos protótipos as fontes entram via CDN; a carga otimizada é da Fase 2." Produção: ADR-0001 C6 (`next/font`, self-hosted).

## design-tokens-handoff: ritual hero-first nos dois temas
- source: docs/designs/design-tokens-handoff.md
- type: protocol
- content: Protocolo de validação (processo), registrado como `protocol`. "Ritual hero-first: você valida o hero com tema real nos dois temas antes da aplicação nas demais dobras; cada aprovação vira linha no `APPROVALS.md` (incluindo a decisão de tema)." Aceite: "O hero validado nos dois temas tem linha própria no `APPROVALS.md` (dobra, data, decisão de tema) antes do tema espalhar para as demais dobras." Executado: "Hero hi-fi | 2026-12-07 | Aprovado nos dois temas" (`prototypes/wireframes/APPROVALS.md`).

## design-tokens-handoff: comportamentos aprovados e `prefers-reduced-motion` preservados
- source: docs/designs/design-tokens-handoff.md
- type: nfr
- content: Requisito não funcional (comportamento e acessibilidade). "`prefers-reduced-motion` e todos os comportamentos aprovados (membrana, shimmer, magnificação, toggle) preservados na pele nova." Aceite: "Todos os comportamentos aprovados continuam funcionando na pele nova: membrana do Dot Field, shimmer, magnificação do dock, toggle PT | EN, guardas de `prefers-reduced-motion`."

## design-tokens-handoff: nenhuma mudança de estrutura ou de texto
- source: docs/designs/design-tokens-handoff.md
- type: nfr
- content: Restrição de escopo da aplicação do tema, registrada como `nfr`. Fora: "Design de componentes novos — a unidade pinta os existentes, não cria nada estrutural."; "Mudança de conteúdo ou estrutura — tudo já aprovado na unidade anterior." Aceite: "Nenhuma estrutura ou texto muda — o diff de cada página toca só estilos e o toggle de tema (verificável pelo `git diff` da aplicação)."

## design-tokens-handoff: dois temas desde o design system (superação do dark-only)
- source: docs/designs/design-tokens-handoff.md
- type: nfr
- content: Restrição de design system, registrada como `nfr`. "Dois temas desde o design system (dark padrão + light via toggle) > dark-only, como o brief originalmente pedia > o dono mandou incluir o claro agora; os tokens nascem completos e a produção herda o toggle pronto. Tradeoff aceito: o Lima precisa de variante escurecida no claro (família `#65a30d`) — dois valores para o mesmo token. Nota de superação: as menções a "dark-only" em `docs/brief.md` (direção visual) e `docs/phases.md` (critérios da Fase 1) ficam superadas por esta unidade — dark é o padrão, claro é acréscimo pedido pelo dono; os dois docs já foram emendados." Caso registrado em `.planning/INGEST-CONFLICTS.md` (INFO). Confirmado pelo ADR-0001 C5 (locked): dark padrão + light.

## design-tokens-handoff: kit visual dos modais — estrutura neutra com pele dark/Lima
- source: docs/designs/design-tokens-handoff.md
- type: nfr
- content: Restrição de design system, registrada como `nfr`. Fora: "Kit visual dos modais da Fase 2 — ganham o tema dark/Lima na pele, mas seguem estruturalmente neutros." Rótulo "Fase 2" superado pelo ADR-0001 C10 e C14 (modais e dobra 6 são da Fase 4).

## CHOICES: componentes — elementos globais (dock, cursor/etiqueta, ⌘K + PT|EN, scroll progress)
- source: prototypes/compare/CHOICES.md
- type: nfr
- content: Escolha vinculante de componentes (design system/componentes); sem tipo próprio, registrada como `nfr`. "Este arquivo é a decisão que os wireframes seguem." Escolhidos: "G1 · Dock | G1A Floating Dock | Aceternity | Dock flutuante global"; "G3 · Cursor/etiqueta | G3A Following Pointer | Aceternity | Etiqueta do agente segue o cursor"; "G3/G4 · Conteúdo da etiqueta | G4A Thinking State | Beautiful UI | Padrão visual do "building context…""; "G5 · ⌘K + PT|EN | G5A Command | shadcn | Menu de comandos + base do seletor". Em aberto (com tratamento definido): "G2 · Scroll progress: o efeito não dá para julgar em screenshot. Wireframe sai com o default G2A (Magic UI); a escolha final acontece na prática, durante a validação no navegador."

## CHOICES: componentes — Hero
- source: prototypes/compare/CHOICES.md
- type: nfr
- content: Escolha vinculante de componentes; sem tipo próprio, registrada como `nfr`. "H1 · Fundo do hero | H1D Dot Field | Kokonut UI | Fundo animado do hero"; "H2 · Título | H2A Hyper Text | Magic UI | Decodificação na troca de idioma"; "H3 · Badge de cargo | H3A Badge | shadcn | Badge com neon via CSS nosso"; "H4 · CTA primário | H4A Shimmer Button | Magic UI | "Baixar CV" / "Explorar Projetos"".

## CHOICES: componentes — Trajetória
- source: prototypes/compare/CHOICES.md
- type: nfr
- content: Escolha vinculante de componentes; sem tipo próprio, registrada como `nfr`. "T1 · Guião da trajetória | T1B Timeline | Aceternity | Linha com marcos e badges de data"; "T2 · Métricas | T2A Number Ticker | Magic UI | 19 tools, 250+ testes"; "T3 · Mostrar mais | T3B Expandable Card | Aceternity | Expansão dos marcos". Nota: "19 tools, 250+ testes" descreve o uso do componente. Quais métricas reais aparecem é pergunta aberta do ADR-0001 (item 3), decidida no Discuss da Fase 2.

## CHOICES: componentes — Vitrine de Projetos (Bento)
- source: prototypes/compare/CHOICES.md
- type: nfr
- content: Escolha vinculante de componentes; sem tipo próprio, registrada como `nfr`. "B1 · Grid do bento | B1B Bento Grid | Magic UI | Vitrine de projetos"; "B2 · Hover do card | B2A Magic Card | Magic UI | Brilho radial seguindo o mouse"; "B3 · Diagrama vivo | B3A Animated Beam | Magic UI | Client → MCP → pgvector → LLM"; "B4 · Mini ADRs | B4A Collapsible | shadcn | Mesmo componente do "Mostrar mais""; "B5 · Card destaque | B5C 3D Card Effect | Aceternity | Tilt 3D no card principal".

## CHOICES: componentes — Lab & Open Source
- source: prototypes/compare/CHOICES.md
- type: nfr
- content: Escolha vinculante de componentes; sem tipo próprio, registrada como `nfr`. "L1 · Lista do lab | L1B Minimal Card | Cult UI | Lista sóbria de experimentos"; "L2 · Construção pública | L2B GitHub Activity | Rare UI | Atividade animada"; "L3 · Vitrine do lab | L3B Browser Window | Cult UI | Home lab em janela mock". Relacionado (ADR-0001 C9): a grade do GitHub usa dados reais da API pública no build; "O home lab, ao vivo" fica como mock estático no v1.

## CHOICES: componentes — Mini Terminal
- source: prototypes/compare/CHOICES.md
- type: nfr
- content: Escolha vinculante de componentes; sem tipo próprio, registrada como `nfr`. "M1 · Terminal | M1B Terminal | Magic UI | Janela do terminal"; "M2 · Chips de comandos | M2A Tags | Kibo UI | skills, projects, whoami…". Relacionado (ADR-0001 C11): comandos e respostas fixos vindos da fonte tipada; o comando `contact` copia o e-mail real.

## CHOICES: componentes — Footer
- source: prototypes/compare/CHOICES.md
- type: nfr
- content: Escolha vinculante de componentes; sem tipo próprio, registrada como `nfr`. "F1 · Copiar e-mail | F1A Copy Button | Cult UI | Feedback de "Copiado!""; "F2 · Status do sistema | F2B Status | Kibo UI | "All systems operational"".

## CHOICES: dobra 6 (chat + gerador de CV) — sem kit comprometido
- source: prototypes/compare/CHOICES.md
- type: nfr
- content: Escolha de componentes com item em aberto (tratamento definido); sem tipo próprio, registrada como `nfr`. "Dobra 6 (chat + gerador de CV): kit decidido na Fase 2, como o dono pediu. Os 4 wireframes dos modais saem como estrutura neutra com tema hi-fi dark/Lima + light aplicado (unidade design-tokens-handoff), sem compromisso com nenhum kit." Rótulo "Fase 2" superado pelo ADR-0001 C10 e C14: a dobra 6 e seus modais são da Fase 4 (v2.0). Ver `.planning/INGEST-CONFLICTS.md` (INFO).

## CHOICES: tema (tokens) — presets validados; hi-fi dark/Lima + light aprovado
- source: prototypes/compare/CHOICES.md
- type: nfr
- content: Item em aberto com tratamento definido (design system); sem tipo próprio, registrada como `nfr`. "X1 · Tema (tokens): validação de presets antes do protótipo hi-fi (o dono não achou os presets no screenshot; serão testados no tweakcn na hora). Wireframes saíram do cinza: tema hi-fi dark/Lima + light aplicado e aprovado (unidade design-tokens-handoff fechada) — nada bloqueia." Origem do arquivo: "Fonte: capturas das demos reais, vistas em tela em dez/2026 (a página de comparativo não entrou no repositório)."
