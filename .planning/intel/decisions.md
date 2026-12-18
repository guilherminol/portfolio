# Decisions (intel sintetizado)

- Fonte: `docs/adr/0001-gsd-adoption-decisions.md`. Status do ADR: Accepted (2026-12-18). Classificação: `locked: true`.
- 30 decisões, uma por rótulo do ADR (A1–A8, B1–B8, C1–C14). O texto de `decision:` é verbatim do ADR, sem o rótulo.
- A seção "Perguntas abertas para o Discuss da Fase 2" do ADR não contém decisões. Está registrada em `context.md`.
- Precedência: ADR > SPEC > PRD > DOC. As 30 decisões abaixo são locked. Nenhuma fonte não travada as sobrescreve. Casos registrados em `.planning/INGEST-CONFLICTS.md` (INFO).

## ADR-0001 A1: Domínio
- source: docs/adr/0001-gsd-adoption-decisions.md
- status: locked
- decision: o site fica em `guilhermino.tech`, direto em produção. Quando o Next.js ficar pronto, ele substitui os protótipos no domínio principal. Não existe subdomínio de homologação. Nenhuma referência a `guilhermino.dev` permanece.
- scope: domínio, produção, homologação, substituição dos protótipos pelo Next.js

## ADR-0001 A2: Contato e links
- source: docs/adr/0001-gsd-adoption-decisions.md
- status: locked
- decision: `github.com/guilherminol`, `linkedin.com/in/guilherminolucas` e o Gmail do perfil-mestre (`guilherminolucasc@gmail.com`). Os valores antigos do `content.js` eram placeholders.
- scope: contato, links (GitHub, LinkedIn, e-mail), `content.js`

## ADR-0001 A3: CVs em PDF
- source: docs/adr/0001-gsd-adoption-decisions.md
- status: locked
- decision: os dois PDFs base (PT e EN) são gerados com o Career Tailor a partir de `profile.md` e validados pelo dono antes de subir. Ficam em `/public/cv/cv-pt.pdf` e `/public/cv/cv-en.pdf`.
- scope: CVs em PDF (`/public/cv/cv-pt.pdf`, `/public/cv/cv-en.pdf`), Career Tailor, validação do dono

## ADR-0001 A4: Fonte dos dados
- source: docs/adr/0001-gsd-adoption-decisions.md
- status: locked
- decision: o `content-source` tipado nasce derivado de `CV/content/profile.md`. A trajetória exibe só 4 das 5 experiências. Quais 4, os nomes públicos de produtos e empresas (NDA) e as métricas reais são revistos no Discuss da Fase 2, empresa por empresa e métrica por métrica.
- scope: `content-source`, trajetória (experiências), nomes públicos e NDA, métricas, Discuss da Fase 2

## ADR-0001 A5: Gerador de CV (Fase 4)
- source: docs/adr/0001-gsd-adoption-decisions.md
- status: locked
- decision: reaproveitar o Career Tailor e integrar via API com a instância hospedada na VPS. Não duplicar lógica no portfólio.
- scope: Fase 4, gerador de CV, Career Tailor, API, VPS

## ADR-0001 A6: Deploy e Caddy
- source: docs/adr/0001-gsd-adoption-decisions.md
- status: locked
- decision: o deploy novo é versionado na Fase 3 (GitHub Actions + Docker Compose + snippet do Caddy compartilhado). O `deploy.sh` antigo fica fora do git. Qualquer ajuste na VPS exige aprovação do dono e acontece por SSH.
- scope: Fase 3, deploy, GitHub Actions, Docker Compose, Caddy, `deploy.sh`, VPS, SSH

## ADR-0001 A7: Privacidade do planejamento
- source: docs/adr/0001-gsd-adoption-decisions.md
- status: locked
- decision: o repositório continua público com `.planning/` commitado. Nunca colocar segredos nem dados sensíveis no repositório.
- scope: repositório público, `.planning/`, segredos e dados sensíveis

## ADR-0001 A8: Imagem de Open Graph (Fase 3)
- source: docs/adr/0001-gsd-adoption-decisions.md
- status: locked
- decision: foto ou avatar do dono + tipografia. O dono envia a foto na Fase 3.
- scope: Fase 3, imagem de Open Graph

## ADR-0001 B1: Migração do `.planning/glc/` para `.planning/archive/glc/`
- source: docs/adr/0001-gsd-adoption-decisions.md
- status: locked
- decision: `.planning/glc/` foi movido para `.planning/archive/glc/` sem alteração de conteúdo.
- scope: migração `glc -> GSD`, `.planning/archive/glc/`

## ADR-0001 B2: `AGENTS.md` mantém as regras de escrita e as behavior rules
- source: docs/adr/0001-gsd-adoption-decisions.md
- status: locked
- decision: `AGENTS.md` mantém as regras de escrita em português simplificado e as 6 behavior rules. Só os marcadores `glc:rules` saíram. As regras de escrita continuam valendo.
- scope: migração `glc -> GSD`, `AGENTS.md`, regras de escrita, behavior rules

## ADR-0001 B3: Entrada no GSD por `/gsd-ingest-docs --mode new`
- source: docs/adr/0001-gsd-adoption-decisions.md
- status: locked
- decision: entrada no GSD por `/gsd-ingest-docs --mode new`, com `docs/brief.md` e `docs/phases.md` como PRD, `docs/designs/*.md` e `prototypes/compare/CHOICES.md` como SPEC, e este ADR.
- scope: migração `glc -> GSD`, ingest, tipos de documento (PRD, SPEC, ADR)

## ADR-0001 B4: Roadmap de 4 fases
- source: docs/adr/0001-gsd-adoption-decisions.md
- status: locked
- decision: 4 fases, com a Fase 1 marcada concluída em 2026-12-07 (via `glc`). `v1.0` = Fases 1 a 3 (Design Gate + MVP + Launch). `v2.0` = Fase 4 (IA, CV e Analytics).
- scope: roadmap, 4 fases, Fase 1 concluída, v1.0, v2.0

## ADR-0001 B5: Tamanho da Fase 2
- source: docs/adr/0001-gsd-adoption-decisions.md
- status: locked
- decision: uma fase com cerca de 5 planos agrupados (fundação + dobras agrupadas).
- scope: Fase 2, quantidade de planos

## ADR-0001 B6: Baseline dos protótipos
- source: docs/adr/0001-gsd-adoption-decisions.md
- status: locked
- decision: `prototypes/wireframes/index.html` voltou a dizer "animações apenas onde o dono aprovou" e `check.mjs` registra 60/60. `node prototypes/wireframes/check.mjs` faz parte dos testes do projeto como guarda dos protótipos.
- scope: `prototypes/wireframes/index.html`, `check.mjs` (60/60), testes do projeto

## ADR-0001 B7: Harmonização dos textos antigos
- source: docs/adr/0001-gsd-adoption-decisions.md
- status: locked
- decision: os textos antigos foram harmonizados antes de inicializar o GSD: domínio `guilhermino.tech`, numeração de 4 fases em `README.md`, `docs/brief.md`, `docs/phases.md` e `content.js`, e a referência quebrada de `prototypes/compare/CHOICES.md` foi corrigida.
- scope: harmonização, domínio, numeração de fases, `README.md`, `docs/brief.md`, `docs/phases.md`, `content.js`, `CHOICES.md`

## ADR-0001 B8: Fluxo Git
- source: docs/adr/0001-gsd-adoption-decisions.md
- status: locked
- decision: branch por fase + Pull Request. Nenhum commit direto na `main`. Commits sempre no nome de `guilherminol <guilherminolucasc@gmail.com>`, sem coautoria de bot.
- scope: fluxo git, branch por fase, Pull Request, `main`, autoria dos commits

## ADR-0001 C1: `config.json`
- source: docs/adr/0001-gsd-adoption-decisions.md
- status: locked
- decision: modo `interactive`; `discuss_mode: discuss`; `skip_discuss: false`; verificação humana ao fim de cada fase (`human_verify_mode: end-of-phase`); granularidade `standard`; execução sequencial dos planos (`parallelization: false`); pesquisa antes de planejar nas Fases 2 e 3 (`workflow.research: true`); verificador de plano e verifier pós-fase ativos; commit dos docs de `.planning/`; `model_profile: adaptive`; `git.branching_strategy: phase`.
- scope: configuração do GSD, `.planning/config.json`

## ADR-0001 C2: Ferramentas
- source: docs/adr/0001-gsd-adoption-decisions.md
- status: locked
- decision: `npm`, Node 24, ESLint + Prettier, `tsconfig` strict. Next.js (App Router) + React + TypeScript + Tailwind já estavam no brief.
- scope: Fase 2, ferramentas e arquitetura (`npm`, Node 24, ESLint, Prettier, `tsconfig`, Next.js, React, TypeScript, Tailwind)

## ADR-0001 C3: Testes e verificação
- source: docs/adr/0001-gsd-adoption-decisions.md
- status: locked
- decision: Vitest + Testing Library; Playwright e2e mínimo (navegação, idioma, tema); `axe` para acessibilidade; validação visual manual no navegador no v1; Lighthouse CI na Fase 3; `check.mjs` como guarda dos protótipos.
- scope: Fase 2 e Fase 3, testes e verificação (Vitest, Testing Library, Playwright, `axe`, Lighthouse CI, `check.mjs`)

## ADR-0001 C4: i18n
- source: docs/adr/0001-gsd-adoption-decisions.md
- status: locked
- decision: rotas `/[locale]` (PT padrão em `/`, EN em `/en`, `generateStaticParams`, `hreflang`) + detecção por `navigator.language` + seletor manual persistente.
- scope: Fase 2, i18n (rotas `/[locale]`, `navigator.language`, seletor persistente, `hreflang`)

## ADR-0001 C5: Tema
- source: docs/adr/0001-gsd-adoption-decisions.md
- status: locked
- decision: dark padrão + light, com auto-detecção por `prefers-color-scheme` e persistência. Script próprio mínimo anti-flash. `tokens.css` literal como base do `globals.css`.
- scope: Fase 2, tema (dark/light, `prefers-color-scheme`, persistência, `tokens.css`, `globals.css`)

## ADR-0001 C6: Fontes
- source: docs/adr/0001-gsd-adoption-decisions.md
- status: locked
- decision: `next/font` com JetBrains Mono + Inter self-hosted.
- scope: Fase 2, fontes (`next/font`, JetBrains Mono, Inter)

## ADR-0001 C7: Componentes das demos
- source: docs/adr/0001-gsd-adoption-decisions.md
- status: locked
- decision: portar à mão a partir do protótipo aprovado, com Motion. Confirmar licenças item a item na Fase 2.
- scope: Fase 2, componentes das demos, licenças

## ADR-0001 C8: Animações
- source: docs/adr/0001-gsd-adoption-decisions.md
- status: locked
- decision: Motion apenas para Dot Field, dock, beam e tilt; CSS puro no restante. Manter 1 animação protagonista por dobra e `prefers-reduced-motion` global.
- scope: Fase 2, animações (Motion, CSS, 1 animação protagonista por dobra, `prefers-reduced-motion`)

## ADR-0001 C9: Lab & Open Source
- source: docs/adr/0001-gsd-adoption-decisions.md
- status: locked
- decision: a grade do GitHub usa dados reais da API pública (`guilherminol`) no build, com cache e fallback estático. "O home lab, ao vivo" fica como mock estático no v1. Os projetos e experimentos partem dos 6 projetos reais de `profile.md`; o Discuss da Fase 2 cura o que entra no Bento principal e o que fica no Lab.
- scope: Fase 2, Lab & Open Source, grade do GitHub, home lab, Bento, 6 projetos de `profile.md`

## ADR-0001 C10: Dobra 6 na Fase 2
- source: docs/adr/0001-gsd-adoption-decisions.md
- status: locked
- decision: não implementar nada, nem o botão de chat no dock. Fica para a Fase 4.
- scope: Fase 2, dobra 6 (Assistente IA + Gerador de CV), dock

## ADR-0001 C11: Mini Terminal
- source: docs/adr/0001-gsd-adoption-decisions.md
- status: locked
- decision: comandos e respostas fixos vindos da fonte tipada; o comando `contact` copia o e-mail real.
- scope: Fase 2, Mini Terminal, comando `contact`

## ADR-0001 C12: Revisão do inglês
- source: docs/adr/0001-gsd-adoption-decisions.md
- status: locked
- decision: o `content-source` é montado em PT e EN polido a partir de `profile.md`. A execução para e o dono revisa o EN antes de construir as telas.
- scope: Fase 2, `content-source`, revisão do EN pelo dono (gate)

## ADR-0001 C13: Fase 3
- source: docs/adr/0001-gsd-adoption-decisions.md
- status: locked
- decision: GitHub Actions + Docker Compose (Next.js `standalone`) + Caddy na VPS, direto em `guilhermino.tech`, sem ambiente separado de homologação.
- scope: Fase 3, deploy (GitHub Actions, Docker Compose, `standalone`, Caddy, VPS, `guilhermino.tech`)

## ADR-0001 C14: Fase 4 (v2.0)
- source: docs/adr/0001-gsd-adoption-decisions.md
- status: locked
- decision: manter os 3 pilares: chat RAG com OpenRouter; gerador de CV integrado via API com o Career Tailor hospedado na VPS; analytics privacy-first sem cookies (hash SHA-256 diário, LGPD/GDPR).
- scope: Fase 4 (v2.0), chat RAG (OpenRouter), gerador de CV (Career Tailor), analytics privacy-first
