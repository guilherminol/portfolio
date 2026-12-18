# Synthesis — ingest de documentos (modo new)

- Repositório: `/data/OpenBot/Shared/dev-gsd/projects/portfolio` (branch `chore/gsd-migration`). Data: 2026-12-18. Workflow: `/gsd-ingest-docs --mode new`.
- Precedência: ADR > SPEC > PRD > DOC. Nenhum documento com override de precedência.
- Este arquivo é o ponto de entrada do `gsd-roadmapper`. O detalhe está nos arquivos por tipo desta pasta (lista no fim).

## Documentos sintetizados: 9

- ADR 1: `docs/adr/0001-gsd-adoption-decisions.md` (Accepted, locked)
- PRD 2: `docs/brief.md`, `docs/phases.md`
- SPEC 3: `docs/designs/figma-wireframes.md`, `docs/designs/design-tokens-handoff.md`, `prototypes/compare/CHOICES.md`
- DOC 3: `README.md`, `AGENTS.md`, `prototypes/wireframes/APPROVALS.md`
- Todos os 9 têm confiança alta e tipo vindo do manifesto (`manifest_override: true`). Nenhum UNKNOWN.
- Grafo de `cross_refs`: 9 nós, 9 arestas, todas as referências resolvem. Detecção de ciclo (DFS três cores): 0 ciclos. Profundidade máxima 2 (limite 50).

## Decisões locked: 30

- Fonte: `docs/adr/0001-gsd-adoption-decisions.md`. Uma entrada por rótulo em `decisions.md`. Só existe um ADR no conjunto, então não há contradição LOCKED vs LOCKED.
- Bloco A (produto e conteúdo): A1 domínio `guilhermino.tech` direto em produção, sem subdomínio de homologação, sem referência a `guilhermino.dev`; A2 links e e-mail reais (`github.com/guilherminol`, `linkedin.com/in/guilherminolucas`, `guilherminolucasc@gmail.com`); A3 CVs em PT e EN gerados com o Career Tailor em `/public/cv/cv-pt.pdf` e `/public/cv/cv-en.pdf`; A4 `content-source` derivado de `CV/content/profile.md`, trajetória com 4 das 5 experiências; A5 gerador de CV via API com o Career Tailor na VPS, sem duplicar lógica (Fase 4); A6 deploy versionado na Fase 3, `deploy.sh` antigo fora do git, ajuste na VPS só com aprovação e por SSH; A7 repositório público com `.planning/` commitado, sem segredos; A8 imagem de Open Graph com foto do dono (Fase 3).
- Bloco B (migração `glc -> GSD`): B1 `.planning/glc/` em `.planning/archive/glc/`; B2 `AGENTS.md` mantém as regras de escrita e as 6 behavior rules; B3 entrada por `/gsd-ingest-docs --mode new` com os tipos usados neste ingest; B4 roadmap de 4 fases, Fase 1 concluída em 2026-12-07, v1.0 = Fases 1 a 3, v2.0 = Fase 4; B5 Fase 2 com cerca de 5 planos agrupados; B6 `node prototypes/wireframes/check.mjs` em 60/60 como guarda dos protótipos; B7 textos antigos harmonizados; B8 branch por fase + Pull Request, nenhum commit direto na `main`, commits como `guilherminol <guilherminolucasc@gmail.com>`, sem coautoria de bot.
- Bloco C (configuração e arquitetura): C1 `config.json` (interactive, discuss, `skip_discuss: false`, `human_verify_mode: end-of-phase`, `parallelization: false`, `workflow.research: true`, `model_profile: adaptive`, `git.branching_strategy: phase`); C2 `npm`, Node 24, ESLint + Prettier, `tsconfig` strict; C3 Vitest + Testing Library, Playwright e2e mínimo, `axe`, Lighthouse CI na Fase 3, `check.mjs`; C4 i18n com rotas `/[locale]`, `navigator.language` e seletor manual persistente; C5 tema dark padrão + light com `prefers-color-scheme` e persistência, `tokens.css` como base do `globals.css`; C6 `next/font` com JetBrains Mono + Inter self-hosted; C7 componentes das demos portados à mão, licenças confirmadas na Fase 2; C8 Motion só em Dot Field, dock, beam e tilt, CSS puro no restante, 1 animação protagonista por dobra; C9 grade do GitHub com dados reais da API pública no build, home lab como mock estático no v1; C10 dobra 6 fora da Fase 2 (nada, nem o botão de chat no dock); C11 Mini Terminal com comandos fixos, `contact` copia o e-mail real; C12 revisão do EN pelo dono antes das telas; C13 Fase 3 com GitHub Actions + Docker Compose (`standalone`) + Caddy direto em `guilhermino.tech`; C14 Fase 4 com 3 pilares (chat RAG OpenRouter, gerador de CV, analytics privacy-first).
- Não são decisões: a seção "Perguntas abertas para o Discuss da Fase 2" do ADR (5 itens) está em `context.md`.

## Requisitos extraídos: 13

- IDs: REQ-phase-1-design-gate (concluída em 2026-12-07), REQ-design-gate-prototipos, REQ-phase-2-dobras-e-elementos-globais, REQ-phase-2-i18n-pt-en, REQ-phase-2-fonte-de-dados-tipada, REQ-phase-2-animacao-protagonista-e-reduced-motion, REQ-phase-2-cvs-pdf-pt-en, REQ-phase-3-seo-geo, REQ-phase-3-deploy-launch, REQ-phase-4-rag-chat, REQ-phase-4-cv-generator, REQ-phase-4-privacy-analytics, REQ-renderizacao-estatica-texto-no-html-inicial.
- Fontes: `docs/phases.md` (critérios de pronto por fase) e `docs/brief.md`. Detalhe em `requirements.md`.

## Restrições extraídas: 34

- Por tipo: `api-contract` 3, `schema` 5, `protocol` 6, `nfr` 20.
- Por SPEC: `docs/designs/figma-wireframes.md` 11, `docs/designs/design-tokens-handoff.md` 14, `prototypes/compare/CHOICES.md` 9.
- Restrição de design system e de componente não tem tipo próprio. Usa o tipo mais próximo; quando nenhum serve, `nfr`. Cada `content:` diz qual é o caso. Detalhe em `constraints.md`.

## Tópicos de contexto: 9

- Aprovações dos wireframes; visão geral do projeto e onde vive o planejamento; regras de escrita; behavior rules; ADR-0001 fatos motivadores; ADR-0001 consequências; ADR-0001 perguntas abertas (não decididas); brief público e posicionamento; brief riscos aceitos. Detalhe em `context.md`.

## Conflitos: 0 blockers, 0 variantes, 5 auto-resolvidos

- Relatório: `.planning/INGEST-CONFLICTS.md`.
- Os 5 casos são INFO. Em 4 o ADR-0001 (locked) vence fonte não travada; em 1 a SPEC vence o PRD. Nenhum caso exige escolha do usuário.
- Resumo: (1) rótulo "Fase 2" da dobra 6, dos modais e do gerador de CV em 4 documentos — ADR B4, C10 e C14 põem tudo na Fase 4; (2) menção histórica a `guilhermino.dev` no brief — ADR A1 vence; (3) "dark-only" do brief e do phases superado pela SPEC design-tokens-handoff, docs já emendados, ADR C5 confirma; (4) nomes de empresas e métricas do brief e do CHOICES.md são provisórios — ADR A4 e as perguntas abertas mandam decidir no Discuss da Fase 2; (5) "Figma" em rótulos de risco do brief é resíduo — a SPEC figma-wireframes escolheu mockups HTML em `prototypes/`.

## Resumo para derivar PROJECT.md (escopo, metas, não-metas, restrições)

- Escopo: portfólio profissional de Guilhermino Lucas Chaves Araújo, landing page interativa única com 7 dobras mais elementos globais, para recrutadores técnicos no Brasil e no exterior (docs/brief.md). Site em `guilhermino.tech`, na VPS própria (ADR A1, C13).
- Metas v1.0 (Fases 1 a 3): protótipo hi-fi aprovado (Fase 1, concluída); landing em PT e EN fiel ao protótipo com download de CVs PT/EN (Fase 2); SEO/GEO gerado da fonte tipada e deploy no ar (Fase 3) (docs/phases.md, README.md, ADR B4).
- Metas v2.0 (Fase 4): chat RAG com OpenRouter, gerador de CV via API com o Career Tailor, analytics privacy-first sem cookies (docs/phases.md, ADR C14).
- Não-metas e exclusões explícitas: sem subdomínio nem ambiente de homologação (ADR A1, C13); sem duplicar a lógica do gerador de CV no portfólio (ADR A5); sem segredos nem dados sensíveis no repositório (ADR A7); sem commit direto na `main` e sem coautoria de bot (ADR B8); sem `deploy.sh` no git (ADR A6); dobra 6 e botão de chat no dock não entram na Fase 2 (ADR C10); home lab fica como mock estático no v1 (ADR C9); `guilhermino.dev` não é citado (ADR A1).
- Restrições principais: Next.js (App Router) + React + TypeScript + Tailwind + Motion; `npm`, Node 24, ESLint + Prettier, `tsconfig` strict (ADR C2); dados tipados como fonte única derivada de `CV/content/profile.md` (docs/brief.md, ADR A4); `tokens.css` como base do `globals.css`, tema dark padrão + light (ADR C5, SPEC design-tokens-handoff); i18n por rotas `/[locale]` (ADR C4); componentes escolhidos em `prototypes/compare/CHOICES.md`; regras de escrita do `AGENTS.md` valem para todo texto da IA no projeto (ADR B2).

## Checagem de input não confiável

- Os 9 documentos foram lidos inteiros e inspecionados. Nenhum contém instrução embutida, tentativa de troca de papel ou pedido de ação fora desta tarefa.
- `AGENTS.md` contém regras de comportamento para a IA no projeto. É conteúdo legítimo do projeto. Ficou em `context.md` como dado, entre marcadores aleatórios.

## Arquivos

- `.planning/intel/decisions.md` — 30 decisões locked
- `.planning/intel/requirements.md` — 13 requisitos
- `.planning/intel/constraints.md` — 34 restrições
- `.planning/intel/context.md` — 9 tópicos
- `.planning/INGEST-CONFLICTS.md` — relatório de conflitos (0 / 0 / 5)
- `.planning/intel/classifications/` — 9 classificações de entrada
