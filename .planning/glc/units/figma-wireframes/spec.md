# Spec: figma-wireframes

## Goal

Esta unidade entrega os wireframes de validação do site inteiro como páginas HTML estáticas em `prototypes/wireframes/`: as 7 dobras em desktop (1440px) e mobile (390px), os 4 wireframes dos modais da Fase 2 e uma página índice. Todo o texto vem de um módulo de conteúdo provisório bilíngue (PT/EN) que mais tarde migra para o `content-source` da Fase 2. Os wireframes abrem direto no navegador, sem build e sem servidor. Esta unidade é a primeira etapa do gate de design: nenhuma linha de UI de produção sai antes de você aprovar cada dobra no navegador.

## Scope (in / out)

**Dentro (in):**

- Página índice (`prototypes/wireframes/index.html`) listando e linkando todas as páginas de protótipo.
- 14 páginas de dobras: 7 dobras × 2 breakpoints (desktop 1440px, mobile 390px), páginas separadas.
- 4 páginas de modais da Fase 2: chat RAG e gerador de CV, cada um em desktop e mobile.
- Módulo de conteúdo provisório bilíngue (PT/EN) compartilhado por todas as páginas, com idioma via parâmetro `?lang` (padrão PT). Contrato do módulo: um único `content.js` carregado por `<script>` comum (sem ES modules) em todas as páginas, expondo um objeto com chaves por dobra/elemento, onde cada string é um par `{ pt, en }`; a página escolhe o idioma pelo `?lang`.
- `prototypes/wireframes/APPROVALS.md` registrando cada aprovação (dobra, data, decisão).
- Elementos globais representados em todas as páginas: header minimalista com botão de alternância `PT | EN`, floating dock, barra de progresso de scroll e cursor de agente em forma de etiqueta estática (chip `building context…` perto das áreas interativas) — a versão animada fica condicionada à passada hi-fi e à produção.
- Wireframes em escala de cinza com Tailwind via CDN, texto real, sem animações.
- Passada hi-fi **condicional**, por dobra, após a aprovação do wireframe dela: o estilo (tema dark fosco `#0A0A0B` / `#121215` / `#27272A`, acentos neon e estados de micro-interação) só se fecha quando a passada começar, e o modo de arquivo (sobrescrever o wireframe ou criar `*-hifi.html`) é decidido nesse momento. A aprovação do wireframe não compromete o estilo do hi-fi.

**Fora (out):**

- Handoff estruturado de tokens de design → unidade `design-tokens-handoff` (Fase 1).
- Revisão profunda do copy em inglês → o EN nasce aqui em versão de validação; o polimento fica na unidade `content-source` (Fase 2).
- Componentes Next.js de produção → Fase 2, somente depois do gate aprovado.
- Consolidação de dados reais (métricas, datas) → o módulo provisório usa os dados do brief; ajustes finos ficam para o `content-source`.

## Decisions and tradeoffs

- **Mockups HTML em `prototypes/` como fonte da verdade** > Figma com Dev Mode MCP (seat pago), Penpot, Figma free + MCP comunitário > o agente lê o protótipo aprovado com fidelidade total direto do git, sem seat, token ou servidor. *Tradeoff aceito: os mockups nascem com ajuda do agente, não numa ferramenta visual de arrastar.*
- **Wireframe em cinza com texto real** > blocos com lorem; quase hi-fi desde o início > valida estrutura e copy de uma vez; texto aprovado não se rediscute no hi-fi. *Tradeoff aceito: escrever copy real antes do `content-source` existir.*
- **Módulo de conteúdo provisório bilíngue em `prototypes/`** > texto inline no HTML; antecipar o `content-source` > fonte única para todas as páginas; migra para o `content-source` na Fase 2. *Tradeoff aceito: o módulo nasce fora da estrutura final e pede migração depois.*
- **PT e EN desde o wireframe** > só PT > captura cedo o risco de texto em inglês (mais longo) quebrando o layout. *Tradeoff aceito: o dobro de copy para validar por dobra.*
- **Páginas separadas por breakpoint (1440px e 390px)** > página única responsiva > validação explícita por tela e leitura sem ambiguidade pelo agente. *Tradeoff aceito: mais arquivos no total.*
- **Idioma via `?lang` na mesma página (padrão PT) + botão `PT | EN` no header de todas as páginas** > arquivos duplicados por idioma > 14 páginas em vez de 28, e a troca de idioma fica a um clique na própria página. *Tradeoff aceito: nos protótipos o botão só reescreve o `?lang` da URL, sem persistência em `localStorage` — persistir a escolha é trabalho da implementação de produção (Fase 2).*
- **Modais da Fase 2 como 4 páginas dedicadas** > embutidos na dobra 6; deixar para o hi-fi > modal mobile vira tela cheia e pede validação própria. *Tradeoff aceito: 4 arquivos a mais.*
- **Validação hero primeiro, depois lotes por dobra** > lotes em sequência sem calibração; tudo de uma vez > erro de base custa uma dobra, não dezoito páginas. *Tradeoff aceito: mais idas e vindas no chat.*
- **Abertura via `file://`, sem build** — Tailwind via CDN e módulo de conteúdo em script comum (sem ES modules) > dev server local > zero fricção para você abrir e validar. *Tradeoff aceito: os protótipos dependem de internet para carregar o CDN do Tailwind.*

## Acceptance criteria

- [ ] `prototypes/wireframes/index.html` abre com duplo clique (`file://`) e lista links para todas as páginas de protótipo.
- [ ] As 7 dobras do brief (Hero; Trajetória; Vitrine de Projetos (Bento Grid); Lab & Open Source; Mini Terminal; Assistente IA + Gerador de CV (Fase 2); Footer) têm página desktop (largura fixa 1440px) e página mobile (largura fixa 390px) — 14 arquivos.
- [ ] Os 4 modais da Fase 2 (chat RAG e gerador de CV × desktop e mobile) têm páginas dedicadas.
- [ ] Toda página de protótipo abre em PT por padrão — na implementação de produção (Fase 2), o padrão passa a vir do idioma do navegador (`navigator.language`), conforme `docs/phases.md` (Fase 2) —, e o botão `PT | EN` do header troca o texto da página para EN sem sair do arquivo.
- [ ] Nenhum texto de dobra está escrito direto no HTML — ajustar um texto no módulo de conteúdo muda a página correspondente.
- [ ] Os wireframes usam apenas tons de cinza; a paleta dark/neon só aparece na passada hi-fi.
- [ ] Se a passada hi-fi for executada, cada dobra com hi-fi aplica o tema escolhido na validação, com estados de hover, foco e expansão nos componentes interativos.
- [ ] `prototypes/wireframes/APPROVALS.md` registra uma linha por aprovação (dobra, data, decisão — inclusive a escolha de estilo quando a passada hi-fi acontecer), com o hero aprovado antes dos lotes seguintes e cada dobra aprovada antes da próxima começar.
- [ ] Nenhum código de produção Next.js/React foi criado — o que mudou no repositório vive só em `prototypes/` (verificável pelo `git status`).
