# Learnings — design-tokens-handoff

## O que funcionou

- **Validação visual em rodadas** (paletas → família verde → A/B menta/lima): o dono escolheu vendo render real, não descrição. Virou o padrão da Fase 2.
- **Review com acesso ao código real**: o revisor (com ordem para abrir os HTMLs) achou os 7 achados grounded — F1 (toggle sob overlay) e F4 (atributo SVG morto) eram invisíveis no diff numérico.
- **Fix tasks um por um**: 6 fixes sequenciais, cada um com RED/GREEN/gate/commit — a suíte cresceu de 45 para 60 asserções sem quebrar nada.
- **Deploy contínuo via GitHub → VPS**: push + `deploy.sh` (pull + rsync) colocou o site ao ar em minutos e virou o fluxo oficial de homol.

## O que surpreendeu

- `history.replaceState` lança SecurityError em file:// — a validação real (F1) pegou o que o gate estrutural não podia.
- Atributos de apresentação SVG não resolvem `var()` (F4) — o beam funcionava "de acaso" via CSS.
- O token `--text-3` do dark passava despercebido há duas unidades (4,06:1) — o review de contraste calculado (F2) agora é guard (`--aa-contrast`).
- O `--spread` como último gate (grep único de zero `neutral-`) se mostrou a asserção mais forte do arquivo.

## Para as próximas unidades

- Fase 2 copia padrões dos protótipos: os padrões certos agora estão no hi-fi (classes semânticas, tokens, guards) — a Fase 2 lê `tokens.css` e as páginas como referência.
- F5 (documentação de superfície: index.html + CHOICES.md) ficou agendada: passada texto-only imediatamente pós-fechamento, antes da Fase 2 começar conteúdo.
- Tema claro incluído por decisão do dono: brief e phases emendados — a produção herda toggle + auto-detecção + persistência.
