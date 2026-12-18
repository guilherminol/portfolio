# Requirements: Portfólio Guilhermino

**Defined:** 2026-12-18
**Core Value:** Apresentar a trajetória e os projetos reais de IA do Guilhermino em PT e EN, fiel aos protótipos aprovados, legível para humanos e máquinas (SEO/GEO), e converter visitas em download de CV ou contato real.

## v1.0 Requirements

Requisitos dos milestones de lançamento (Fases 1 a 3). Cada requisito mapeia para exatamente uma fase.

### Design Gate (Fase 1 — Concluída)

- [x] **DES-01**: Wireframes e protótipo de alta fidelidade em HTML aprovados pelo dono em Desktop 1440px e Mobile 390px, cobrindo as 7 dobras, micro-interações e os 4 modais da Fase 4 (`prototypes/wireframes/`, fonte da verdade antes de qualquer UI de produção).
- [x] **DES-02**: Tokens do design system definidos em `prototypes/wireframes/tokens.css` (tema dark fosco Lima `#a3e635` padrão + light `#4d7c0f`, JetBrains Mono + Inter) e validados por `node prototypes/wireframes/check.mjs` (60/60 GREEN).

### MVP Core Front-end (Fase 2)

- [ ] **CORE-01**: Fonte de dados tipada única em TypeScript derivada de `CV/content/profile.md` (contatos reais, 4 experiências e projetos curados no Discuss da Fase 2, PT e EN polido revisado pelo dono antes das telas), alimentando a UI, `/llms.txt`, `sitemap.xml` e a futura base RAG.
- [ ] **CORE-02**: Internacionalização em PT e EN por rotas `/[locale]` (PT padrão em `/`, EN em `/en`, `generateStaticParams`), com detecção automática via `navigator.language`, seletor manual persistente e renderização estática preservando todo o texto no HTML inicial.
- [ ] **CORE-03**: Shell global e sistema de temas dark/light com `tokens.css` literal no `globals.css`, script próprio anti-flash (`prefers-color-scheme` + persistência), `next/font` (JetBrains Mono + Inter self-hosted), header, floating dock (sem botão de chat), barra de progresso, cursor de agente e Footer.
- [ ] **CORE-04**: Dobras 1 a 5 (Hero com Dot Field, Trajetória com 4 experiências, Vitrine Bento de Projetos, Lab & Open Source com grade real do GitHub no build + home lab em mock estático, Mini Terminal com comandos fixos e `contact` copiando e-mail real) fiéis aos protótipos aprovados, portadas à mão com Motion nos destaques e CSS puro no restante, no máximo 1 animação protagonista por dobra e `prefers-reduced-motion` global, validadas com Vitest + Testing Library, Playwright e2e mínimo, `axe` e `check.mjs`.
- [ ] **CORE-05**: PDFs de CV em PT e EN gerados via Career Tailor (`guilherminol/CV`) a partir de `profile.md`, validados pelo dono e disponíveis em `/public/cv/cv-pt.pdf` e `/public/cv/cv-en.pdf`.

### SEO, GEO & Launch (Fase 3)

- [ ] **SEO-01**: `/llms.txt`, `sitemap.xml`, `robots.txt` (liberando `OAI-SearchBot`, `ClaudeBot`, `PerplexityBot` e `Google-Extended`), JSON-LD (`Person`, `ProfilePage`, `SoftwareSourceCode`), `hreflang` e Open Graph (com foto/avatar do dono + tipografia) gerados a partir da fonte tipada, validados com Lighthouse CI.
- [ ] **DEP-01**: Pipeline de deploy automatizado em produção direto em `guilhermino.tech` via GitHub Actions + Docker Compose (Next.js `standalone`, política de restart e monitor de uptime) + snippet do Caddy compartilhado na VPS (com HTTPS automático), substituindo os protótipos sem ambiente separado de homologação.

## v2.0 Requirements

Escopo planejado para o milestone v2.0 (Fase 4).

### IA, Automação & Analytics (Fase 4)

- **V2-01**: Chat RAG sobre a carreira nas rotas de API do Next.js via OpenRouter, respondendo exclusivamente da base real e com chips de perguntas sugeridas (ativa a Dobra 6 e o botão de chat no dock).
- **V2-02**: Gerador de CV sob demanda ATS-ready integrado via API com o Career Tailor (`guilherminol/CV`) hospedado na VPS (sem duplicar lógica), cruzando a descrição da vaga com o perfil-mestre, detectando PT/EN e gerando preview + PDF.
- **V2-03**: Analytics privacy-first sem cookies aderente a LGPD/GDPR (visitantes únicos por hash SHA-256 diário, tempo ativo de leitura, profundidade de scroll, conversão de CV e GeoIP local na VPS).

## Out of Scope

| Feature | Reason |
|---------|--------|
| Domínio `guilhermino.dev` | Sem DNS ativo; produção usa `guilhermino.tech` (ADR-0001 A1) |
| Subdomínio ou ambiente separado de homologação | Deploy entra direto em produção em `guilhermino.tech` (ADR-0001 A1, C13) |
| Duplicar motor de geração de CV no Next.js | Reaproveita o Career Tailor via API na VPS (ADR-0001 A5) |
| Dobra 6 e botão de chat no dock na v1.0 | Evita elementos sem função no MVP; entra na Fase 4 (ADR-0001 C10) |
| Endpoint real do home lab na v1.0 | Evita expor rede/serviços internos; mock estático na v1.0 (ADR-0001 C9) |
| Comparação visual automatizada por screenshot na v1.0 | Validação visual humana no navegador pelo dono (ADR-0001 C3) |
| Versionar o `deploy.sh` antigo de homologação | Pipeline novo nasce limpo na Fase 3 (ADR-0001 A6) |

## Traceability

| Requirement | Phase | Milestone | Status |
|-------------|-------|-----------|--------|
| DES-01 | Phase 1 | v1.0 | Complete (2026-12-07) |
| DES-02 | Phase 1 | v1.0 | Complete (2026-12-07) |
| CORE-01 | Phase 2 | v1.0 | Pending |
| CORE-02 | Phase 2 | v1.0 | Pending |
| CORE-03 | Phase 2 | v1.0 | Pending |
| CORE-04 | Phase 2 | v1.0 | Pending |
| CORE-05 | Phase 2 | v1.0 | Pending |
| SEO-01 | Phase 3 | v1.0 | Pending |
| DEP-01 | Phase 3 | v1.0 | Pending |
| V2-01 | Phase 4 | v2.0 | Planned |
| V2-02 | Phase 4 | v2.0 | Planned |
| V2-03 | Phase 4 | v2.0 | Planned |

**Coverage:**
- v1.0 requirements: 9 total (2 complete, 7 pending)
- v2.0 requirements: 3 total (3 planned)
- Mapped to phases: 12/12 ✓
- Unmapped: 0 ✓

---
*Requirements defined: 2026-12-18*
*Last updated: 2026-12-18 after `/gsd-ingest-docs --mode new` (ADR-0001)*
