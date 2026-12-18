---
status: Accepted
date: 2026-12-18
owners: Guilhermino Lucas Chaves Araújo
---
# ADR-0001: Adoção do GSD Core e decisões de produto do portfólio

## Context

A Fase 1 (Design Gate) foi concluída em 2026-12-07 com a ferramenta anterior (`glc`): 7 dobras + 4 modais aprovados como protótipo hi-fi em `prototypes/wireframes/`, `tokens.css` com os temas dark e light e `node prototypes/wireframes/check.mjs` em 60/60. O dono decidiu migrar o projeto para o GSD Core (`Discuss -> Plan -> Execute -> Verify -> Ship`) e respondeu, em 2026-12-18, a todos os itens da lista de adoção (blocos A, B e C). Este registro é a fonte dessas decisões. Ele vale para todas as fases e só muda com decisão nova do dono.

Fatos que motivaram as decisões:

- `guilhermino.dev` não resolve DNS. `guilhermino.tech` está no ar na VPS (Caddy) servindo a pasta `prototypes/wireframes/`.
- O repositório `guilherminol/CV` (Career Tailor) já gera currículo ATS a partir de uma vaga e mantém o perfil-mestre real em `content/profile.md` (PT-BR e EN).
- Os links e o e-mail do `content.js` eram placeholders.

## Decision

Todas as decisões abaixo foram tomadas pelo dono. Os rótulos A1–A8, B1–B8 e C1–C14 são os da lista de adoção.

### Produto e conteúdo (bloco A)

- **A1 Domínio:** o site fica em `guilhermino.tech`, direto em produção. Quando o Next.js ficar pronto, ele substitui os protótipos no domínio principal. Não existe subdomínio de homologação. Nenhuma referência a `guilhermino.dev` permanece.
- **A2 Contato e links:** `github.com/guilherminol`, `linkedin.com/in/guilherminolucas` e o Gmail do perfil-mestre (`guilherminolucasc@gmail.com`). Os valores antigos do `content.js` eram placeholders.
- **A3 CVs em PDF:** os dois PDFs base (PT e EN) são gerados com o Career Tailor a partir de `profile.md` e validados pelo dono antes de subir. Ficam em `/public/cv/cv-pt.pdf` e `/public/cv/cv-en.pdf`.
- **A4 Fonte dos dados:** o `content-source` tipado nasce derivado de `CV/content/profile.md`. A trajetória exibe só 4 das 5 experiências. Quais 4, os nomes públicos de produtos e empresas (NDA) e as métricas reais são revistos no Discuss da Fase 2, empresa por empresa e métrica por métrica.
- **A5 Gerador de CV (Fase 4):** reaproveitar o Career Tailor e integrar via API com a instância hospedada na VPS. Não duplicar lógica no portfólio.
- **A6 Deploy e Caddy:** o deploy novo é versionado na Fase 3 (GitHub Actions + Docker Compose + snippet do Caddy compartilhado). O `deploy.sh` antigo fica fora do git. Qualquer ajuste na VPS exige aprovação do dono e acontece por SSH.
- **A7 Privacidade do planejamento:** o repositório continua público com `.planning/` commitado. Nunca colocar segredos nem dados sensíveis no repositório.
- **A8 Imagem de Open Graph (Fase 3):** foto ou avatar do dono + tipografia. O dono envia a foto na Fase 3.

### Migração `glc -> GSD` (bloco B)

- **B1:** `.planning/glc/` foi movido para `.planning/archive/glc/` sem alteração de conteúdo.
- **B2:** `AGENTS.md` mantém as regras de escrita em português simplificado e as 6 behavior rules. Só os marcadores `glc:rules` saíram. As regras de escrita continuam valendo.
- **B3:** entrada no GSD por `/gsd-ingest-docs --mode new`, com `docs/brief.md` e `docs/phases.md` como PRD, `docs/designs/*.md` e `prototypes/compare/CHOICES.md` como SPEC, e este ADR.
- **B4 Roadmap:** 4 fases, com a Fase 1 marcada concluída em 2026-12-07 (via `glc`). `v1.0` = Fases 1 a 3 (Design Gate + MVP + Launch). `v2.0` = Fase 4 (IA, CV e Analytics).
- **B5 Tamanho da Fase 2:** uma fase com cerca de 5 planos agrupados (fundação + dobras agrupadas).
- **B6 Baseline dos protótipos:** `prototypes/wireframes/index.html` voltou a dizer "animações apenas onde o dono aprovou" e `check.mjs` registra 60/60. `node prototypes/wireframes/check.mjs` faz parte dos testes do projeto como guarda dos protótipos.
- **B7 Harmonização:** os textos antigos foram harmonizados antes de inicializar o GSD: domínio `guilhermino.tech`, numeração de 4 fases em `README.md`, `docs/brief.md`, `docs/phases.md` e `content.js`, e a referência quebrada de `prototypes/compare/CHOICES.md` foi corrigida.
- **B8 Fluxo Git:** branch por fase + Pull Request. Nenhum commit direto na `main`. Commits sempre no nome de `guilherminol <guilherminolucasc@gmail.com>`, sem coautoria de bot.

### Configuração do GSD (bloco C1)

- **C1 `config.json`:** modo `interactive`; `discuss_mode: discuss`; `skip_discuss: false`; verificação humana ao fim de cada fase (`human_verify_mode: end-of-phase`); granularidade `standard`; execução sequencial dos planos (`parallelization: false`); pesquisa antes de planejar nas Fases 2 e 3 (`workflow.research: true`); verificador de plano e verifier pós-fase ativos; commit dos docs de `.planning/`; `model_profile: adaptive`; `git.branching_strategy: phase`.

### Ferramentas e arquitetura da Fase 2 (bloco C2–C12)

- **C2 Ferramentas:** `npm`, Node 24, ESLint + Prettier, `tsconfig` strict. Next.js (App Router) + React + TypeScript + Tailwind já estavam no brief.
- **C3 Testes e verificação:** Vitest + Testing Library; Playwright e2e mínimo (navegação, idioma, tema); `axe` para acessibilidade; validação visual manual no navegador no v1; Lighthouse CI na Fase 3; `check.mjs` como guarda dos protótipos.
- **C4 i18n:** rotas `/[locale]` (PT padrão em `/`, EN em `/en`, `generateStaticParams`, `hreflang`) + detecção por `navigator.language` + seletor manual persistente.
- **C5 Tema:** dark padrão + light, com auto-detecção por `prefers-color-scheme` e persistência. Script próprio mínimo anti-flash. `tokens.css` literal como base do `globals.css`.
- **C6 Fontes:** `next/font` com JetBrains Mono + Inter self-hosted.
- **C7 Componentes das demos:** portar à mão a partir do protótipo aprovado, com Motion. Confirmar licenças item a item na Fase 2.
- **C8 Animações:** Motion apenas para Dot Field, dock, beam e tilt; CSS puro no restante. Manter 1 animação protagonista por dobra e `prefers-reduced-motion` global.
- **C9 Lab & Open Source:** a grade do GitHub usa dados reais da API pública (`guilherminol`) no build, com cache e fallback estático. "O home lab, ao vivo" fica como mock estático no v1. Os projetos e experimentos partem dos 6 projetos reais de `profile.md`; o Discuss da Fase 2 cura o que entra no Bento principal e o que fica no Lab.
- **C10 Dobra 6 na Fase 2:** não implementar nada, nem o botão de chat no dock. Fica para a Fase 4.
- **C11 Mini Terminal:** comandos e respostas fixos vindos da fonte tipada; o comando `contact` copia o e-mail real.
- **C12 Revisão do inglês:** o `content-source` é montado em PT e EN polido a partir de `profile.md`. A execução para e o dono revisa o EN antes de construir as telas.

### Roadmap das Fases 3 e 4 (bloco C13–C14)

- **C13 Fase 3:** GitHub Actions + Docker Compose (Next.js `standalone`) + Caddy na VPS, direto em `guilhermino.tech`, sem ambiente separado de homologação.
- **C14 Fase 4 (v2.0):** manter os 3 pilares: chat RAG com OpenRouter; gerador de CV integrado via API com o Career Tailor hospedado na VPS; analytics privacy-first sem cookies (hash SHA-256 diário, LGPD/GDPR).

## Consequences

- O planejamento ativo passa a viver em `.planning/` no formato do GSD (`PROJECT.md`, `REQUIREMENTS.md`, `ROADMAP.md`, `STATE.md`, `config.json`). O histórico do `glc` é só leitura.
- Toda fase segue a regra permanente do dono: Discuss completo, cobrindo todos os tópicos, e todas as perguntas e decisões repassadas a ele antes de `Plan` ou `Execute`.
- A Fase 2 nasce com um gate a mais: a revisão do EN pelo dono antes das telas.
- A Fase 4 depende de o Career Tailor estar hospedado na VPS com uma API consumível pelo portfólio.
- `guilhermino.dev` deixa de ser citado no projeto. Se o dono quiser usá-lo um dia, será uma decisão nova.

## Perguntas abertas para o Discuss da Fase 2

Estas perguntas não estão decididas. Elas são respondidas pelo dono no Discuss da Fase 2, uma a uma.

1. Quais 4 das 5 experiências de `profile.md` aparecem na trajetória.
2. Nome público de cada produto e empresa (SafeEntry AI ou Group Verifica; AgendaFacilitada.com; Group Software; H&P; The Brooklyn Brothers) e o que é coberto por NDA.
3. Métricas reais exibidas (tools em servidores MCP, testes na suíte, engenheiros liderados) e a fonte de cada número.
4. Quais dos 6 projetos de `profile.md` vão no Bento principal e quais ficam no Lab.
5. Licença de cada componente portado das demos.
