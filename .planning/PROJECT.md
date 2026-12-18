# Portfólio Guilhermino (guilhermino.tech)

## What This Is

Portfólio profissional interativo de Guilhermino Lucas Chaves Araújo, AI Engineer e Desenvolvedor Full Stack. O site conta a trajetória dele em PT e EN e apresenta projetos reais de IA em produção com arquitetura e decisões técnicas, voltado para recrutadores técnicos, Tech Leads e Engineering Managers no Brasil e no exterior. O domínio de produção é `guilhermino.tech`, hospedado na VPS própria.

## Core Value

Apresentar a trajetória e os projetos reais de IA do Guilhermino em PT e EN, fiel aos protótipos aprovados, legível para humanos e máquinas (SEO/GEO), e converter visitas em download de CV ou contato real.

## Requirements

### Validated

- ✓ **DES-01**: Wireframes e protótipo hi-fi HTML aprovados em Desktop 1440px e Mobile 390px cobrindo as 7 dobras e os 4 modais da Fase 4 — Phase 1 (2026-12-07, via `glc`)
- ✓ **DES-02**: Tokens do design system definidos em `prototypes/wireframes/tokens.css` (dark fosco Lima `#a3e635` padrão + light `#4d7c0f`, JetBrains Mono + Inter) e validados por `node prototypes/wireframes/check.mjs` (60/60 GREEN) — Phase 1 (2026-12-07, via `glc`)

### Active

- [ ] **CORE-01**: Fonte de dados tipada única em TypeScript derivada de `CV/content/profile.md` (PT e EN polido revisado pelo dono antes das telas)
- [ ] **CORE-02**: Internacionalização por rotas `/[locale]` (PT em `/`, EN em `/en`, `generateStaticParams`, detecção via `navigator.language` e seletor persistente) com renderização estática
- [ ] **CORE-03**: Shell global e tema dark/light (`tokens.css` literal no `globals.css`, script anti-flash, `next/font` JetBrains Mono + Inter, header, floating dock sem botão de chat, barra de progresso, cursor de agente e Footer)
- [ ] **CORE-04**: Dobras 1 a 5 (Hero, Trajetória com 4 experiências, Vitrine Bento, Lab & Open Source, Mini Terminal) fiel aos protótipos aprovados, respeitando 1 animação protagonista por dobra e `prefers-reduced-motion`
- [ ] **CORE-05**: PDFs de CV em PT e EN gerados via Career Tailor a partir de `profile.md`, validados pelo dono e servidos em `/public/cv/cv-pt.pdf` e `/public/cv/cv-en.pdf`
- [ ] **SEO-01**: `/llms.txt`, `sitemap.xml`, `robots.txt` (liberando `OAI-SearchBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`), JSON-LD, `hreflang` e Open Graph com foto do dono + tipografia, validados com Lighthouse CI
- [ ] **DEP-01**: Deploy automatizado direto em produção em `guilhermino.tech` via GitHub Actions + Docker Compose (Next.js `standalone`) + Caddy compartilhado na VPS

### Out of Scope

- Subdomínio ou ambiente separado de homologação — o Next.js substitui os protótipos direto em `guilhermino.tech` (ADR-0001 A1, C13)
- Qualquer referência a `guilhermino.dev` — domínio descartado por não ter DNS ativo (ADR-0001 A1)
- Duplicar a lógica do gerador de CV dentro do portfólio — a Fase 4 integra via API com o Career Tailor (`guilherminol/CV`) na VPS (ADR-0001 A5)
- Dobra 6 e botão de chat no dock durante a Fase 2 — ficam exclusivos para a Fase 4 / v2.0 (ADR-0001 C10)
- Endpoint público do home lab na v1.0 — a seção fica como mock estático para não expor serviços internos (ADR-0001 C9)
- `deploy.sh` antigo no repositório — fica fora do git; o pipeline novo nasce versionado na Fase 3 (ADR-0001 A6)
- Segredos, tokens ou dados sensíveis no repositório — o repo é público com `.planning/` commitado (ADR-0001 A7)
- Commits diretos na `main` ou coautoria de bot — todo trabalho segue branch por fase + Pull Request em nome de `guilherminol <guilherminolucasc@gmail.com>` (ADR-0001 B8)

## Context

- A Fase 1 (Design Gate) foi concluída em 2026-12-07 com a ferramenta anterior (`glc`), hoje arquivada em `.planning/archive/glc/`.
- Os protótipos HTML aprovados em `prototypes/wireframes/` e as escolhas em `prototypes/compare/CHOICES.md` são a fonte da verdade visual e funcional.
- O repositório `guilherminol/CV` (Career Tailor) mantém o perfil-mestre real em `content/profile.md` (PT-BR e EN) e serve como base dos dados reais da Fase 2 e da API de geração de CV na Fase 4.
- As regras de escrita em português simplificado e as 6 behavior rules em `AGENTS.md` continuam valendo para todo texto gerado pela IA neste projeto.
- A regra permanente do dono exige Discuss completo cobrindo todos os tópicos e repasse de todas as decisões ao dono antes de `Plan` ou `Execute` em qualquer fase.
- A Fase 2 tem um gate adicional obrigatório: revisão do texto em inglês (EN) pelo dono após montar `content-source` e antes de construir as telas (ADR-0001 C12).
- Perguntas abertas reservadas para o Discuss da Fase 2: quais 4 das 5 experiências entram na trajetória; nomes públicos/NDA por empresa e produto; métricas reais e suas fontes; curadoria dos 6 projetos de `profile.md` entre Bento principal e Lab; confirmação de licenças dos componentes das demos.

## Constraints

- **Tech stack**: Next.js (App Router) + React + TypeScript (`strict`) + Tailwind CSS + Motion, com `npm`, Node 24, ESLint e Prettier — definido no brief e ADR-0001 C2.
- **Design gate**: Nenhuma UI de produção sai antes da validação do protótipo; `prototypes/wireframes/` e `tokens.css` são a fonte da verdade e `node prototypes/wireframes/check.mjs` (60/60) permanece nos testes do projeto — ADR-0001 B6, C5.
- **Componentes e animações**: Componentes das demos portados à mão com Motion nos destaques (Dot Field, dock, beam, tilt) e CSS puro no restante, no máximo 1 animação protagonista por dobra e `prefers-reduced-motion` global — ADR-0001 C7, C8.
- **i18n e fontes**: Rotas `/[locale]` (PT `/` e EN `/en`) com renderização estática para SEO/GEO; `next/font` com JetBrains Mono + Inter self-hosted — ADR-0001 C4, C6.
- **Testes**: Vitest + Testing Library, Playwright e2e mínimo (navegação, idioma, tema), `axe` acessibilidade, `check.mjs` dos protótipos, validação visual manual na v1 e Lighthouse CI na Fase 3 — ADR-0001 C3.
- **Infra e Git**: VPS própria com Docker Compose (`standalone`) e Caddy compartilhado (mudanças na VPS via SSH só com aprovação do dono); branch por fase + Pull Request, commits como `guilherminol <guilherminolucasc@gmail.com>` — ADR-0001 A6, B8, C13.

## Key Decisions

<decisions>
| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Domínio `guilhermino.tech` direto em produção, sem `.dev` e sem subdomínio de homologação (ADR-0001 A1, C13) | `.dev` não resolve DNS; `.tech` já está no ar na VPS | ✓ Locked |
| Links reais (`github.com/guilherminol`, `linkedin.com/in/guilherminolucas`, `guilherminolucasc@gmail.com`) (ADR-0001 A2) | Valores antigos do `content.js` eram placeholders | ✓ Locked |
| PDFs `/public/cv/cv-pt.pdf` e `cv-en.pdf` gerados com o Career Tailor e validados pelo dono (ADR-0001 A3) | Reaproveita ferramenta real já existente do dono | ✓ Locked |
| `content-source` derivado de `CV/content/profile.md` com 4 experiências; nomes, NDA e métricas revisados no Discuss da Fase 2 (ADR-0001 A4) | Fonte única real sem inventar métricas nem violar NDA | ✓ Locked |
| Gerador de CV da Fase 4 integrado via API com Career Tailor na VPS (ADR-0001 A5, C14) | Evita duplicar motor ATS já construído em `guilherminol/CV` | ✓ Locked |
| Roadmap em 4 fases (Fase 1 concluída em 2026-12-07 via `glc`), `v1.0` = Fases 1-3 e `v2.0` = Fase 4 (ADR-0001 B4) | Preserva histórico aprovado e separa lançamento MVP de recursos de IA V2 | ✓ Locked |
| Fase 2 agrupada em cerca de 5 planos (fundação + dobras agrupadas) com gate de revisão do EN antes das telas (ADR-0001 B5, C12) | Equilibra tamanho dos planos no GSD e qualidade do inglês internacional | ✓ Locked |
| Branch por fase + Pull Request, sem commits diretos na `main`, autoria `guilherminol` sem coautoria de bot (ADR-0001 B8) | Garante revisão humana antes de qualquer merge na `main` | ✓ Locked |
| Rotas `/[locale]`, script próprio anti-flash + `tokens.css` literal no `globals.css`, componentes portados à mão com Motion nos destaques (ADR-0001 C4-C8) | Habilita `hreflang`, garante fidelidade 1:1 aos protótipos e evita visual genérico | ✓ Locked |
| Dobra 6 fora da Fase 2, grade GitHub real no build com cache/fallback, home lab mock estático no v1 (ADR-0001 C9-C10) | Entrega v1.0 limpa onde tudo no ar funciona e sem expor serviços internos | ✓ Locked |
</decisions>

## Evolution

This document evolves at phase transitions and milestone boundaries. After each phase, update Validated/Active requirements, Key Decisions outcomes, and Context to keep `.planning/PROJECT.md` accurate.

---
*Last updated: 2026-12-18 after `/gsd-ingest-docs --mode new` (ADR-0001)*
