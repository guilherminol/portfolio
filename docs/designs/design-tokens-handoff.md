# Spec: design-tokens-handoff

## Goal

Esta unidade define e entrega os tokens do design system — a paleta dark/neon validada por você nas rodadas visuais (acento Lima `#a3e635`, base `#0A0A0B`/`#121215`/`#27272A`, tipografia JetBrains Mono + Inter) — em um único artefato (`tokens.css`) e aplica o tema nas 18 páginas de protótipo, que deixam de ser cinza e viram o **protótipo hi-fi**: a referência visual exata que a Fase 2 vai implementar. A aplicação segue o ritual hero-first: você aprova o hero com tema real antes do tema espalhar para as demais dobras. Com esta unidade, a Fase 1 completa o seu gate.

## Scope (in / out)

**Dentro (in):**

- `prototypes/wireframes/tokens.css` — o artefato de handoff com **dois temas completos**: dark (padrão) e light, na mesma estrutura de variáveis, trocados via `[data-theme="light"]` no `<html>`. Paleta dark do brief (`#0A0A0B`/`#121215`/`#27272A`); paleta light com os equivalentes claros (`#fafafa`/`#ffffff`/`#e4e4e7`, texto invertido em 3 níveis) e acento lime **escurecido para contraste sobre claro** (família `#65a30d`). Cada token documentado por comentário.
- Acento Lima `#a3e635` como acento do tema dark (base + variantes hover/glow sutil).
- Aplicação **theme-aware** nas **19 páginas HTML da pasta** (18 páginas de conteúdo + o `index.html`, que é catálogo): dark como padrão + **botão de tema no header** (dark/light, ao lado do PT | EN) reescrevendo o `data-theme` sem recarregar — sem persistência nos protótipos (localStorage é da Fase 2). As páginas viram o protótipo hi-fi nos dois temas. **Modo de arquivo fechado** (decisão adiada pela unidade anterior): o hi-fi **sobrescreve os arquivos no lugar** — sem páginas `*-hifi.html`; as versões cinza ficam no histórico do git. O `index.html` recebe tokens e a skin **sem o botão de tema** (é catálogo, não página de conteúdo).
- Tipografia formalizada: JetBrains Mono (títulos/tags/métricas) + Inter (corpo) via Google Fonts CDN com fallback nativo; três níveis de cor de texto por tema.
- **Mecanismo de aplicação** (fechado): config inline do `tailwind.config` no CDN de cada página mapeando cores semânticas (`bg`, `surface`, `border`, `text-1/2/3`, `accent`) para as variáveis de `tokens.css`; as páginas trocam as utilities cinzas (`bg-neutral-9xx`, `text-neutral-xxx`) pelas classes semânticas — o tema claro/escuro passa a funcionar apenas trocando o `data-theme`, sem tocar em classe nenhuma.
- **Tokens para cores fora do Tailwind** (um valor por tema, dark/light): tinta do canvas do Dot Field (o canvas já consome via `getComputedStyle(canvas).color`), glow do Magic Card (string JS no bento) e traço do beam do diagrama (SVG `stroke` no bento). Hero e bento consomem essas variáveis — no claro, tinta/glow/traço escurecem para permanecerem visíveis sobre `#fafafa`.
- Ritual hero-first: você valida o hero com tema real **nos dois temas** antes da aplicação nas demais dobras; cada aprovação vira linha no `APPROVALS.md` (incluindo a decisão de tema).
- `prefers-reduced-motion` e todos os comportamentos aprovados (membrana, shimmer, magnificação, toggle) preservados na pele nova.

**Fora (out):**

- Detecção automática de tema por sistema (`prefers-color-scheme`) — nos protótipos o padrão é dark com troca manual; a detecção automática e a persistência são da implementação de produção (Fase 2).
- Design de componentes novos — a unidade pinta os existentes, não cria nada estrutural.
- `next/font` e otimizações de fonte da produção — nos protótipos as fontes entram via CDN; a carga otimizada é da Fase 2.
- Mudança de conteúdo ou estrutura — tudo já aprovado na unidade anterior.
- Kit visual dos modais da Fase 2 — ganham o tema dark/Lima na pele, mas seguem estruturalmente neutros.

## Decisions and tradeoffs

- **Acento Lima `#a3e635`** > esmeralda (referência), ciano, violeta, âmbar > escolhido vendo 4 paletas renderizadas; o dono pediu a família verde e afinou entre 6 tons na rodada 2. *Tradeoff aceito: violeta — a estética que ele navegou — descartada por ser o clichê de portfólio de IA.*
- **JetBrains Mono + Inter** > pilha nativa do sistema, IBM Plex, Geist > identidade "dev engenheiro" consistente em qualquer sistema — o recrutador vê a mesma fonte no Windows, Mac ou celular. *Tradeoff aceito: webfonts via CDN nos protótipos; a carga otimizada (`next/font`) é da Fase 2.*
- **Dois temas desde o design system (dark padrão + light via toggle)** > dark-only, como o brief originalmente pedia > o dono mandou incluir o claro agora; os tokens nascem completos e a produção herda o toggle pronto. *Tradeoff aceito: o Lima precisa de variante escurecida no claro (família `#65a30d`) — dois valores para o mesmo token. Nota de superação: as menções a "dark-only" em `docs/brief.md` (direção visual) e `docs/phases.md` (critérios da Fase 1) ficam superadas por esta unidade — dark é o padrão, claro é acréscimo pedido pelo dono; os dois docs já foram emendados.*
- **`tokens.css` único como artefato de handoff** > JSON + gerador; config de Tailwind separada > um arquivo de variáveis CSS consumido igual pelos protótipos (file://) e pela produção. *Tradeoff aceito: sem tipagem estática dos tokens (que um JSON daria), compensada por documentação inline.*
- **Aplicação theme-aware nas 18 páginas fecha o hi-fi nesta unidade** > só o artefato; hero piloto > fecha o gate da Fase 1 com a validação real do tema no contexto completo, não em amostra. *Tradeoff aceito: unidade maior (18 páginas de pele) — mitigada pelo ritual hero-first.*
- **Toggle manual de tema nos protótipos (dark padrão), sem persistência** > `prefers-color-scheme` automático + localStorage > a validação fica sob controle do validador; detecção automática e persistência são da produção. *Tradeoff aceito: validar o claro exige clicar no toggle.*
- **Fontes via Google Fonts CDN nos protótipos** > self-host nos protótipos > consistente com a regra file:// sem build. *Tradeoff aceito: dependência de internet nos protótipos (mesma já aceita do Tailwind CDN).*

## Acceptance criteria

- [ ] `prototypes/wireframes/tokens.css` existe, é CSS puro (sem JS), e define **os dois temas completos** (dark padrão via `:root`, light via `[data-theme="light"]`), com cada variável documentada por comentário.
- [ ] Os tokens cobrem no mínimo: fundo, card, borda, 3 níveis de texto, acento (base/hover/glow), famílias de fonte (mono + sans), escala de espaçamento, **ring de foco, barra de progresso de scroll, cor de seleção (`::selection`) e cor de placeholder de input** — um valor por tema para cada (o que não estiver no `tokens.css` viraria decisão solta na Fase 2, que herda o arquivo).
- [ ] As 19 páginas carregam `tokens.css` e as fontes via CDN, com fallback nativo — e **nenhuma utility `neutral-` permanece** (zero ocorrências de `bg-neutral-`/`text-neutral-`/`border-neutral-` em qualquer página, sem exceções — verificável por um único grep na pasta).
- [ ] O botão de tema no header alterna dark ↔ light sem recarregar a página, em todas as 18 páginas; dark é o padrão.
- [ ] O hero validado **nos dois temas** tem linha própria no `APPROVALS.md` (dobra, data, decisão de tema) antes do tema espalhar para as demais dobras.
- [ ] No tema light, **todo uso do acento** (texto, borda, dots, glow, barra de progresso) usa a variante escurecida da família lime, e o valor escolhido garante **contraste mínimo de 4,5:1 sobre o fundo claro para texto pequeno** (a família desce até passar — ex.: `#4d7c0f` ≈ 4,9:1; `#65a30d` fica ~3:1 e não basta).
- [ ] Todos os comportamentos aprovados continuam funcionando na pele nova: membrana do Dot Field, shimmer, magnificação do dock, toggle PT | EN, guardas de `prefers-reduced-motion`.
- [ ] Nenhuma estrutura ou texto muda — o diff de cada página toca só estilos e o toggle de tema (verificável pelo `git diff` da aplicação).
