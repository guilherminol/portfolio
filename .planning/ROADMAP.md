# Roadmap: Portfólio Guilhermino

## Overview

O projeto entrega o portfólio profissional bilíngue (PT/EN) em `guilhermino.tech` em dois milestones: `v1.0` (Fases 1 a 3: Design Gate já concluído, MVP Core Front-end em Next.js e SEO/GEO + Deploy em produção na VPS) e `v2.0` (Fase 4: Chat RAG com OpenRouter, Gerador de CV integrado via API ao Career Tailor e Analytics privacy-first).

## Milestones

- 🚧 **v1.0 Launch** - Phases 1-3 (in progress: Phase 1 complete, Phase 2 next)
- 📋 **v2.0 IA & Analytics** - Phase 4 (planned)

## Phases

**Phase Numbering:**
- Integer phases (1, 2, 3, 4): Planned milestone work
- Decimal phases (2.1, 2.2): Urgent insertions (marked with INSERTED)

- [x] **Phase 1: Design Gate (Mockups HTML)** - Protótipo hi-fi aprovado em Desktop 1440px e Mobile 390px com `tokens.css` (dark + light) e `check.mjs` em 60/60 (concluída em 2026-12-07 via `glc`)
- [ ] **Phase 2: MVP Core Front-end** - App Next.js bilíngue (PT/EN) com fonte tipada única derivada de `CV/content/profile.md`, dobras 1 a 5 + Footer, shell global e CVs PDF em `/public/cv/`
- [ ] **Phase 3: SEO, GEO & Launch** - `/llms.txt`, `sitemap.xml`, `robots.txt`, JSON-LD, `hreflang`, Open Graph com foto do dono, Lighthouse CI e deploy automatizado em `guilhermino.tech`
- [ ] **Phase 4: IA, Automação & Analytics (v2.0)** - Chat RAG via OpenRouter, Gerador de CV integrado via API ao Career Tailor na VPS e analytics privacy-first sem cookies

## Phase Details

### Phase 1: Design Gate (Mockups HTML)
**Goal**: Validar os protótipos HTML hi-fi e os tokens do design system antes de escrever qualquer código de UI de produção.
**Depends on**: Nothing (first phase)
**Requirements**: DES-01, DES-02
**Success Criteria** (what must be TRUE):
  1. Todas as 7 dobras e os 4 modais da Fase 4 existem como mockups HTML hi-fi aprovados pelo dono em Desktop 1440px e Mobile 390px (`prototypes/wireframes/APPROVALS.md`).
  2. Os tokens de cor, contraste AA, tipografia e espaçamento dos temas dark (padrão) e light estão fechados em `prototypes/wireframes/tokens.css`.
  3. `node prototypes/wireframes/check.mjs` passa 60/60 (GREEN) e o histórico da execução `glc` está preservado em `.planning/archive/glc/`.
**Plans**: 2 units complete (`figma-wireframes` 14/14, `design-tokens-handoff` 10/10, completed 2026-12-07 via `glc`)
**UI hint**: yes

### Phase 2: MVP Core Front-end
**Goal**: Visitantes no Brasil e no exterior navegam pelo portfólio completo em PT (`/`) e EN (`/en`), fiel aos protótipos aprovados, com dados reais derivados de `CV/content/profile.md`, alternância de tema e download dos CVs em PDF.
**Depends on**: Phase 1
**Requirements**: CORE-01, CORE-02, CORE-03, CORE-04, CORE-05
**Success Criteria** (what must be TRUE):
  1. O site renderiza estaticamente em `/` (PT) e `/en` (EN), detecta o idioma do navegador na primeira visita e preserva a escolha manual do visitante, com todo o texto presente no HTML inicial e revisado pelo dono em inglês antes das telas.
  2. O tema alterna entre dark (padrão) e light sem flash inicial, consome `tokens.css` literal no `globals.css`, carrega JetBrains Mono e Inter via `next/font` e omite a Dobra 6 e o botão de chat no dock.
  3. As dobras 1 a 5 e o Footer reproduzem o protótipo aprovado em Desktop e Mobile (Dot Field, Trajetória com 4 experiências reais, Bento de Projetos, Lab & Open Source com grade real do GitHub no build + home lab estático, Mini Terminal com `contact` copiando o e-mail real), respeitando no máximo 1 animação protagonista por dobra e `prefers-reduced-motion`.
  4. Os botões de download entregam `/public/cv/cv-pt.pdf` e `/public/cv/cv-en.pdf` gerados pelo Career Tailor e validados pelo dono.
  5. A suíte automatizada (`npm test` com Vitest + Testing Library, Playwright e2e mínimo, `axe` e `node prototypes/wireframes/check.mjs` 60/60) e o build Next.js passam sem erros.
**Plans**: TBD (~5 planos agrupados após Discuss completo da Fase 2: fundação + dobras agrupadas; gate de revisão do EN pelo dono antes das telas)
**UI hint**: yes

### Phase 3: SEO, GEO & Launch
**Goal**: Buscadores e LLMs indexam corretamente o portfólio em PT e EN e `guilhermino.tech` entra no ar em produção na VPS substituindo os protótipos via pipeline automatizado.
**Depends on**: Phase 2
**Requirements**: SEO-01, DEP-01
**Success Criteria** (what must be TRUE):
  1. `/llms.txt`, `sitemap.xml`, `robots.txt` (liberando `OAI-SearchBot`, `ClaudeBot`, `PerplexityBot` e `Google-Extended`), JSON-LD (`Person`, `ProfilePage`, `SoftwareSourceCode`), `hreflang` e Open Graph (foto do dono + tipografia) são gerados da fonte tipada e válidos no build.
  2. Lighthouse CI valida performance, acessibilidade, boas práticas e SEO no build de produção.
  3. Merge na `main` dispara GitHub Actions, constrói a imagem Docker (Next.js `standalone`) e atualiza `guilhermino.tech` na VPS sob Caddy com HTTPS automático, política de restart e monitor de uptime.
**Plans**: TBD (definido após Discuss completo da Fase 3)
**UI hint**: yes

### Phase 4: IA, Automação & Analytics (v2.0)
**Goal**: Recrutadores conversam com o assistente RAG sobre a carreira real, geram um CV ATS-ready para uma vaga via API do Career Tailor e o dono acompanha o funil de recrutamento sem cookies.
**Depends on**: Phase 3
**Requirements**: V2-01, V2-02, V2-03
**Success Criteria** (what must be TRUE):
  1. A Dobra 6 e o botão de chat no dock ficam ativos; o chat RAG (Next.js API + OpenRouter) responde exclusivamente a partir da base real com chips de perguntas sugeridas.
  2. O Gerador de CV consome a API do Career Tailor hospedado na VPS (sem duplicar lógica), detecta o idioma da vaga (PT/EN) e gera preview + PDF ATS-ready sem inventar experiências.
  3. O analytics privacy-first registra visitantes únicos (hash SHA-256 diário), tempo ativo, profundidade de scroll, conversão de CV e GeoIP local na VPS, sem cookies e aderente a LGPD/GDPR.
**Plans**: TBD (milestone v2.0, definido após Discuss completo da Fase 4)
**UI hint**: yes

## Progress

**Execution Order:**
Phases execute in numeric order: 1 → 2 → 3 → 4

| Phase | Milestone | Plans Complete | Status | Completed |
|-------|-----------|----------------|--------|-----------|
| 1. Design Gate (Mockups HTML) | v1.0 | 2/2 (via `glc`) | Complete | 2026-12-07 |
| 2. MVP Core Front-end | v1.0 | 0/TBD | Not started (Discuss pending) | - |
| 3. SEO, GEO & Launch | v1.0 | 0/TBD | Not started | - |
| 4. IA, Automação & Analytics | v2.0 | 0/TBD | Planned | - |
