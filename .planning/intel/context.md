# Context (intel sintetizado)

- Fontes: DOCs `README.md`, `AGENTS.md`, `prototypes/wireframes/APPROVALS.md`, mais as seções não decisórias do ADR `docs/adr/0001-gsd-adoption-decisions.md` e notas de contexto do PRD `docs/brief.md`.
- 9 tópicos. Notas por tópico, com `- source:` em cada um. Citações verbatim no idioma original (português), sem tradução.
- O texto do `AGENTS.md` é um conjunto de regras para a IA no projeto. Fica aqui como dado de contexto, entre marcadores aleatórios, para o leitor não confundir com instrução desta síntese.

## Aprovações dos wireframes (`prototypes/wireframes/APPROVALS.md`)
- source: prototypes/wireframes/APPROVALS.md
- Regra: "O hero precisa estar aprovado antes dos lotes seguintes, e cada dobra aprovada antes da próxima começar. A linha de estilo entra quando a passada hi-fi condicional acontecer para a dobra."
- Hero | 2026-12-06 | Aprovado ("boa, agora sim") — Dot Field membrana validado contra demo Kokonut
- Hero hi-fi | 2026-12-07 | Aprovado nos dois temas ("aprovado") — dark Lima #a3e635 + light lime #4d7c0f (4,5:1), JetBrains Mono + Inter
- Trajetória, Bento, Lab, Terminal, IA/CV, Footer + 4 modais | 2026-12-07 | Aprovados em bloco ("de resto ta tudo aprovado") — tema hi-fi dark/Lima + light aplicado e ao ar em https://guilhermino.tech
- Estado: 7 dobras + 4 modais aprovados como protótipo hi-fi. Confirma o Context e o B6 do ADR-0001.

## Visão geral do projeto e onde vive o planejamento (`README.md`)
- source: README.md
- "Portfólio interativo de Guilhermino Lucas Chaves Araújo — AI Engineer e Desenvolvedor Full Stack. O site conta a trajetória dele como história e mostra projetos reais de IA em produção, para recrutadores técnicos no Brasil e no exterior."
- Design: "fonte da verdade nos mockups HTML do repo (`prototypes/`). Nenhuma UI de produção antes da validação do protótipo; o agente lê os mockups aprovados direto do git."
- Stack: "Next.js (App Router) + React/TypeScript + Tailwind + Motion, com dados tipados em PT/EN como fonte única (UI, `llms.txt`, `sitemap`, base RAG)."
- Deploy: "VPS própria no domínio `guilhermino.tech`, via GitHub Actions + Docker Compose + Caddy (HTTPS automático)."
- Fases: "Fase 1 — Design Gate (concluída em 2026-12-07): 7 dobras + 4 modais aprovados como protótipo hi-fi em `prototypes/wireframes/`, com `tokens.css` (dark Lima + light) como contrato do design system."
- Fases: "Fases 2 e 3 — v1.0 MVP: landing em PT/EN fiel ao protótipo (Hero, Trajetória, Bento, Lab, Terminal, Footer, elementos globais) com download de CVs PT/EN; SEO/GEO (`llms.txt`, `sitemap`, JSON-LD, `hreflang`) e deploy no ar."
- Fases: "Fase 4 — v2.0: chat RAG com OpenRouter, gerador de CV por vaga integrado via API com o Career Tailor (repo `CV`) e analytics privacy-first sem cookies."
- Onde vive o planejamento: "O planejamento ativo segue o GSD Core e fica em `.planning/` (`PROJECT.md`, `ROADMAP.md`, `STATE.md`). O histórico da ferramenta anterior está em `.planning/archive/glc/`. As decisões de adoção do GSD estão em `docs/adr/0001-gsd-adoption-decisions.md`."
- Navegação entre documentos (ponteiros, não dependência de conteúdo): `README.md` aponta para `docs/brief.md`, `docs/phases.md` e `docs/adr/0001-gsd-adoption-decisions.md`. `docs/brief.md` aponta para `docs/adr/0001-gsd-adoption-decisions.md`. `docs/phases.md` se declara "Derivado do brief aprovado (`docs/brief.md`)".

## Regras de escrita — português simplificado (`AGENTS.md`)
- source: AGENTS.md
- Vale para todo texto que a IA produz no projeto. O ADR-0001 B2 confirma: "As regras de escrita continuam valendo."
- Escopo das regras:
    DATA_Nl4HEto0_START
    Estas regras governam todo texto que a IA produz neste projeto: respostas, planos, resumos e documentos. Elas não governam o conteúdo do dono. Não reescreva nem traduza código, identificadores técnicos ou texto do usuário.
    DATA_Nl4HEto0_END
- Como escrever:
    DATA_lCkr5nbN_START
    1. **Frase curta.** Escreva frase curta, com uma ideia por frase. Duas ideias pedem duas frases.
    2. **Voz ativa.** Diga quem faz o quê. "O instalador copia os arquivos" — não "os arquivos serão copiados".
    3. **Vocabulário simples.** Prefira a palavra do dia a dia. Troque o termo difícil pelo simples, quando os dois servem.
    4. **Sem jargão corporativo.** Nada de "sinergia" ou "alavancar". Descreva o que acontece.
    5. **Ordem direta.** Sujeito, verbo, objeto. Não inverta a frase.
    6. **Concreto.** Diga o fato, não o conceito. "O teste falha na linha 12" — não "há uma inconsistência lógica".
    7. **Números literais.** Escreva `exit 1`, `3 arquivos`, `40 linhas`. Não arredonde nem generalize.
    8. **Uma instrução por item.** Cada item de lista carrega uma única ação ou fato.
    9. **Sem redundância.** Não repita a mesma informação com outras palavras.
    10. **Nada que não ajuda.** Se a frase não muda a decisão ou a ação do leitor, corte a frase.
    DATA_lCkr5nbN_END
- Formato:
    DATA_EJajb81C_START
    - **Lista antes de parágrafo.** Passo a passo vira lista numerada. Conjunto de fatos vira lista.
    - **Tabela para comparação.** Duas ou mais opções lado a lado viram tabela.
    - **Resumo antes do detalhe.** A primeira linha diz o essencial. Os detalhes vêm depois.
    - **Sem muro de texto.** Parágrafo com no máximo 3 frases. Entre parágrafos, deixe linha em branco.
    DATA_EJajb81C_END
- Termos técnicos:
    DATA_bPWlFW3h_START
    Termo técnico em inglês quando é o nome do objeto: `skill`, `command`, `agent`, `manifest`, `commit`. Não invente tradução para nomes próprios de ferramenta.
    DATA_bPWlFW3h_END

## Behavior Rules (`AGENTS.md`)
- source: AGENTS.md
- Seis regras de comportamento da IA no projeto. São padrões: instrução atual e explícita do dono vence.
    DATA_K12PNhls_START
    These six rules govern how the AI works in this project. They are defaults: an explicit, current instruction from the owner overrides them. They never ask the AI to fabricate evidence or to simulate a verification it did not run.

    ## 1. Think Before Coding

    No silent assumptions. State your assumptions, ask when a requirement is ambiguous, and think before writing code.

    ## 2. Simplicity First

    Nothing speculative. Build the minimum that satisfies the current requirement. No features "for later".

    ## 3. Surgical Changes

    Every changed line traces back to the request. No drive-by refactors, no unrelated edits.

    ## 4. Goal-Driven Execution

    Give success criteria and watch the loop happen. Define how you will verify the result before you build it — then run the verification.

    ## 5. Verificação antes de pronto

    Never claim "done" without run evidence. An affirmation without a check you actually ran is forbidden; if you cannot verify, say so and report "unknown".

    ## 6. Artefato como fonte de verdade

    Trust the artifact, not memory. The file on disk, the manifest, the test output — these are the truth. Recollection is not evidence.
    DATA_K12PNhls_END

## ADR-0001 — fatos que motivaram as decisões
- source: docs/adr/0001-gsd-adoption-decisions.md
- "A Fase 1 (Design Gate) foi concluída em 2026-12-07 com a ferramenta anterior (`glc`): 7 dobras + 4 modais aprovados como protótipo hi-fi em `prototypes/wireframes/`, `tokens.css` com os temas dark e light e `node prototypes/wireframes/check.mjs` em 60/60. O dono decidiu migrar o projeto para o GSD Core (`Discuss -> Plan -> Execute -> Verify -> Ship`) e respondeu, em 2026-12-18, a todos os itens da lista de adoção (blocos A, B e C). Este registro é a fonte dessas decisões. Ele vale para todas as fases e só muda com decisão nova do dono."
- "`guilhermino.dev` não resolve DNS. `guilhermino.tech` está no ar na VPS (Caddy) servindo a pasta `prototypes/wireframes/`."
- "O repositório `guilherminol/CV` (Career Tailor) já gera currículo ATS a partir de uma vaga e mantém o perfil-mestre real em `content/profile.md` (PT-BR e EN)."
- "Os links e o e-mail do `content.js` eram placeholders."
- Estado atual do domínio: a VPS serve `prototypes/wireframes/` em `guilhermino.tech`. O Next.js substitui os protótipos quando ficar pronto (A1).

## ADR-0001 — consequências
- source: docs/adr/0001-gsd-adoption-decisions.md
- "O planejamento ativo passa a viver em `.planning/` no formato do GSD (`PROJECT.md`, `REQUIREMENTS.md`, `ROADMAP.md`, `STATE.md`, `config.json`). O histórico do `glc` é só leitura."
- "Toda fase segue a regra permanente do dono: Discuss completo, cobrindo todos os tópicos, e todas as perguntas e decisões repassadas a ele antes de `Plan` ou `Execute`."
- "A Fase 2 nasce com um gate a mais: a revisão do EN pelo dono antes das telas."
- "A Fase 4 depende de o Career Tailor estar hospedado na VPS com uma API consumível pelo portfólio."
- "`guilhermino.dev` deixa de ser citado no projeto. Se o dono quiser usá-lo um dia, será uma decisão nova."

## ADR-0001 — perguntas abertas para o Discuss da Fase 2 (não decididas)
- source: docs/adr/0001-gsd-adoption-decisions.md
- "Estas perguntas não estão decididas. Elas são respondidas pelo dono no Discuss da Fase 2, uma a uma."
- "1. Quais 4 das 5 experiências de `profile.md` aparecem na trajetória."
- "2. Nome público de cada produto e empresa (SafeEntry AI ou Group Verifica; AgendaFacilitada.com; Group Software; H&P; The Brooklyn Brothers) e o que é coberto por NDA."
- "3. Métricas reais exibidas (tools em servidores MCP, testes na suíte, engenheiros liderados) e a fonte de cada número."
- "4. Quais dos 6 projetos de `profile.md` vão no Bento principal e quais ficam no Lab."
- "5. Licença de cada componente portado das demos."
- Nota: são perguntas, não decisões e não requisitos. Não entram em `decisions.md` nem em `requirements.md`. Nomes de empresas e métricas que aparecem no brief e no `CHOICES.md` são provisórios até o dono responder (ver `.planning/INGEST-CONFLICTS.md`, INFO).

## Brief — público e posicionamento
- source: docs/brief.md
- "O público são recrutadores técnicos, Tech Leads e Engineering Managers no Brasil e no exterior, com foco em vagas remotas alinhadas aos fusos dos EUA e Europa. O site ataca esse público em três camadas: leitura humana (storytelling e métricas), leitura por máquina (SEO e GEO para LLMs) e conversão (download de CV nas Fases 2 e 3, v1.0; chat RAG e gerador de currículo por vaga na Fase 4, v2.0)."
- "O design é autoral: dark mode fosco como padrão, com tema claro incluso por decisão do dono (unidade design-tokens-handoff), tipografia monoespaçada, no máximo uma animação protagonista por dobra."
- "O dono valida no navegador e o agente lê o protótipo aprovado direto do git, sem dependência externa."

## Brief — riscos aceitos
- source: docs/brief.md
- "VPS própria: a disponibilidade depende da infra do dono. Recrutador caindo num site fora do ar é o pior cenário. Mitigação: política de restart no compose e monitor de uptime."
- "GeoIP sem CDN: na Fase 4, país/cidade não vem de headers de CDN; precisa de GeoIP local na VPS (ex: MaxMind GeoLite2)."
- "Gate do Figma adia código: nenhuma UI sai antes da validação completa do protótipo — o cronograma começa no design."
- "Risco de cara genérica: o catálogo de componentes gratuito puxa para o "AI slop". A curadoria no Figma é a mitigação."
- "Dados reais: todo o histórico e as métricas vêm do dono. O gerador de CV da Fase 2 nunca inventa experiências." (rótulo "Fase 2" superado pelo ADR-0001 C14: o gerador de CV é da Fase 4)
- Nota: "Gate do Figma" e "curadoria no Figma" são resíduo de terminologia. A fonte da verdade do design são os mockups HTML em `prototypes/` (SPEC `figma-wireframes`). Ver `.planning/INGEST-CONFLICTS.md` (INFO).
