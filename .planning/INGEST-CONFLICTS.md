## Conflict Detection Report

### BLOCKERS (0)

Nenhum.

### WARNINGS (0)

Nenhuma.

### INFO (5)

[INFO] Auto-resolved: ADR > PRD/SPEC na alocação de fase da dobra 6 (Assistente IA + Gerador de CV), dos modais e do gerador de CV
  Found: rótulos de fase antigos ("Fase 2") em docs/brief.md ("Assistente IA + Gerador de CV (Fase 2)"; "as rotas de API da Fase 2 ficam no mesmo app"; "O gerador de CV da Fase 2 nunca inventa experiências"), em docs/designs/figma-wireframes.md ("4 páginas de modais da Fase 2"; "Modais da Fase 2 como 4 páginas dedicadas"; "Os 4 modais da Fase 2"), em prototypes/compare/CHOICES.md ("Dobra 6 (chat + gerador de CV): kit decidido na Fase 2, como o dono pediu") e em docs/designs/design-tokens-handoff.md ("Kit visual dos modais da Fase 2")
  Note: docs/adr/0001-gsd-adoption-decisions.md (Accepted, locked) vence as fontes não travadas. B4: "`v2.0` = Fase 4 (IA, CV e Analytics)". C10: "Dobra 6 na Fase 2: não implementar nada, nem o botão de chat no dock. Fica para a Fase 4." C14: "Fase 4 (v2.0): manter os 3 pilares: chat RAG com OpenRouter; gerador de CV integrado via API com o Career Tailor hospedado na VPS; analytics privacy-first sem cookies". docs/phases.md já está coerente ("A dobra 6 (Assistente IA + Gerador de CV) fica para a Fase 4: nenhum botão de chat no dock nesta fase"). O intel sintetizado trata dobra 6, modais, chat RAG e gerador de CV como Fase 4 (v2.0). As citações verbatim em constraints.md e context.md mantêm o rótulo original, com a nota de superação.

[INFO] Auto-resolved: ADR > PRD no domínio (`guilhermino.tech`)
  Found: docs/brief.md ainda cita `guilhermino.dev` ("decisão de 2026-12-18; o domínio substitui o `guilhermino.dev` citado na primeira versão deste brief")
  Note: docs/adr/0001-gsd-adoption-decisions.md A1 (locked): "o site fica em `guilhermino.tech`, direto em produção. Quando o Next.js ficar pronto, ele substitui os protótipos no domínio principal. Não existe subdomínio de homologação. Nenhuma referência a `guilhermino.dev` permanece." Consequências: "`guilhermino.dev` deixa de ser citado no projeto. Se o dono quiser usá-lo um dia, será uma decisão nova." O ADR vence. A menção no brief é nota de superação, não decisão concorrente. Domínio vigente: `guilhermino.tech`, direto em produção, sem homologação. Nenhum outro documento do conjunto cita `guilhermino.dev`.

[INFO] Auto-resolved: SPEC > PRD no tema claro (dark-only superado)
  Found: docs/designs/design-tokens-handoff.md — "Dois temas desde o design system (dark padrão + light via toggle) > dark-only, como o brief originalmente pedia" e "as menções a "dark-only" em `docs/brief.md` (direção visual) e `docs/phases.md` (critérios da Fase 1) ficam superadas por esta unidade — dark é o padrão, claro é acréscimo pedido pelo dono; os dois docs já foram emendados"
  Note: docs/brief.md ("dark mode fosco como padrão, com tema claro incluso por decisão do dono") e docs/phases.md ("paleta dark fosca como padrão, com tema claro incluso por decisão do dono") já estão emendados. Não há contradição viva. O ADR-0001 C5 (locked) confirma: "dark padrão + light, com auto-detecção por `prefers-color-scheme` e persistência". Tema dark é o padrão; light é acréscimo. Os protótipos usam troca manual sem persistência (SPEC); a produção ganha auto-detecção e persistência (ADR C5).

[INFO] Auto-resolved: ADR > PRD/SPEC em nomes públicos e métricas (provisórios até o Discuss da Fase 2)
  Found: docs/brief.md nomeia empresas, formação e projetos ("liderança de arquitetura de IA na Group Software, pioneirismo em GenAI na H&P, base de front-end na The Brooklyn Brothers e formação em Ciência de Dados e IA na PUC Minas"; "SafeEntry AI, infraestrutura MCP, AgendaFacilitada.com"); prototypes/compare/CHOICES.md lista métricas no uso do Number Ticker ("19 tools, 250+ testes")
  Note: docs/adr/0001-gsd-adoption-decisions.md (locked) A4: "Quais 4, os nomes públicos de produtos e empresas (NDA) e as métricas reais são revistos no Discuss da Fase 2, empresa por empresa e métrica por métrica." Seção "Perguntas abertas para o Discuss da Fase 2": "Estas perguntas não estão decididas." (itens 1 a 4: experiências exibidas, nomes públicos e NDA, métricas reais e fonte, projetos no Bento x Lab). O ADR vence. Nomes, NDA e métricas do brief e do CHOICES.md são provisórios até o dono decidir no Discuss da Fase 2. Não viram requisito fechado nem número fixo no roadmap. As perguntas abertas estão registradas em context.md, não em decisions.md nem em requirements.md.

[INFO] Auto-resolved: SPEC > PRD na ferramenta de design (mockups HTML, não Figma)
  Found: docs/brief.md — riscos "Gate do Figma adia código" e "A curadoria no Figma é a mitigação"
  Note: docs/designs/figma-wireframes.md — "Mockups HTML em `prototypes/` como fonte da verdade > Figma com Dev Mode MCP (seat pago), Penpot, Figma free + MCP comunitário > o agente lê o protótipo aprovado com fidelidade total direto do git". O próprio brief (Tech stack) diz "Mockups HTML no repo — fonte da verdade do design". README.md confirma: "fonte da verdade nos mockups HTML do repo (`prototypes/`)". A SPEC vence. É resíduo de terminologia, não decisão concorrente: "Gate do Figma" significa o gate de design do protótipo HTML. A fonte da verdade do design são os mockups HTML em `prototypes/`.
