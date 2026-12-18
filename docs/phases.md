# Phases: Portfólio Guilhermino (guilhermino.tech)

Derivado do brief aprovado (`docs/brief.md`). Uma seção por fase: objetivo, critérios de pronto e escopo previsto. O detalhe de cada plano nasce no Discuss e no Plan da própria fase, no GSD Core. Numeração em 4 fases: v1.0 reúne as Fases 1 a 3, v2.0 é a Fase 4.

## Phase 1 — Design Gate (Mockups HTML) — concluída em 2026-12-07

**Objetivo:** validar os protótipos HTML antes de qualquer código de produção — o gate definido no brief. Os mockups em `prototypes/` são a fonte da verdade; o agente os lê do git.

**Critérios de pronto:** wireframes e protótipo de alta fidelidade aprovados pelo dono, cobrindo Desktop 1440px, Mobile, estados de micro-interações e os modais da Fase 4. Tokens do design system (paleta dark fosca como padrão, com tema claro incluso por decisão do dono, tipografia, espaçamentos) definidos nos mockups e prontos para handoff.

**Escopo previsto:** `figma-wireframes` (wireframes + protótipo hi-fi, 14/14), `design-tokens-handoff` (10/10). Gate `GREEN` com `node prototypes/wireframes/check.mjs` (60 asserções). Registro do histórico em `.planning/archive/glc/`.

## Phase 2 — MVP Core Front-end

**Objetivo:** implementar as dobras 1–5 e 7 (Hero, Trajetória, Vitrine de Projetos, Lab & Open Source, Mini Terminal, Footer) e os elementos globais, fiel ao protótipo aprovado. A dobra 6 (Assistente IA + Gerador de CV) fica para a Fase 4: nenhum botão de chat no dock nesta fase.

**Critérios de pronto:** landing completa em PT e EN com detecção automática de idioma e seletor manual persistente, dados vindos da fonte tipada única (derivada do perfil-mestre `CV/content/profile.md`), no máximo uma animação protagonista por dobra, respeitando `prefers-reduced-motion`. PDFs de CV (PT/EN) disponíveis em `/public/cv/`.

**Escopo previsto:** `content-source`, `i18n-engine`, `global-shell`, `hero-section`, `trajectory-timeline`, `projects-bento`, `lab-opensource`, `mini-terminal`, `footer-section` — agrupados em cerca de 5 planos (decisão de 2026-12-18: fundação em um plano, dobras agrupadas nos demais).

## Phase 3 — SEO, GEO & Launch

**Objetivo:** tornar o site indexável por buscadores e LLMs e colocá-lo no ar na VPS, direto em produção.

**Critérios de pronto:** `/llms.txt`, `sitemap.xml`, `robots.txt` (liberando OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended), JSON-LD (`Person`, `ProfilePage`, `SoftwareSourceCode`), `hreflang` e Open Graph gerados da fonte tipada. Deploy funcionando via GitHub Actions + Docker Compose (Next.js `standalone`) com HTTPS em `guilhermino.tech`, no lugar dos protótipos que estão lá hoje.

**Escopo previsto:** `seo-geo-pack`, `deploy-pipeline`, `launch-uat`

## Phase 4 — IA, Automação & Analytics (v2.0)

**Objetivo:** chat RAG sobre a carreira, gerador de CV sob demanda ATS-ready e analytics privacy-first com funil de recrutamento.

**Critérios de pronto:** chat RAG respondendo exclusivamente da base real, com chips de perguntas sugeridas. Gerador de CV integrado via API com o Career Tailor (repo `CV`) hospedado na VPS, sem duplicar lógica: cruza a descrição da vaga com o perfil-mestre, detecta o idioma (PT/EN) e produz preview + PDF ATS-ready. Analytics coleta visitantes únicos (hash SHA-256 diário), tempo ativo de leitura, profundidade de scroll e conversão de CV, cookie-less e aderente a LGPD/GDPR.

**Escopo previsto:** `rag-chat-assistant`, `cv-generator-career-tailor`, `privacy-analytics`
