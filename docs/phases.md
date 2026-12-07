# Phases: Portfólio Guilhermino (guilhermino.dev)

Derivado do brief aprovado (`docs/brief.md`). Uma seção por fase: objetivo, critérios de pronto e unidades previstas. O detalhe de tarefa de cada unidade nasce no grill próprio dela, não aqui.

## Phase 1 — Design Gate (Mockups HTML)

**Objetivo:** validar os protótipos HTML antes de qualquer código de produção — o gate definido no brief. Os mockups em `prototypes/` são a fonte da verdade; o agente os lê do git.

**Critérios de pronto:** wireframes e protótipo de alta fidelidade aprovados pelo dono, cobrindo Desktop 1440px, Mobile, estados de micro-interações e os modais da Fase 2. Tokens do design system (paleta dark fosca como padrão, com tema claro incluso por decisão do dono, tipografia, espaçamentos) definidos nos mockups e prontos para handoff.

**Unidades previstas:** `figma-wireframes` (wireframes + protótipo hi-fi), `design-tokens-handoff`

## Phase 2 — MVP Core Front-end

**Objetivo:** implementar as dobras 1–5 e 7 (Hero, Trajetória, Vitrine de Projetos, Lab & Open Source, Mini Terminal, Footer) e os elementos globais, fiel ao protótipo aprovado.

**Critérios de pronto:** landing completa em PT e EN com detecção automática de idioma e seletor manual persistente, dados vindos da fonte tipada única, no máximo uma animação protagonista por dobra, respeitando `prefers-reduced-motion`. PDFs de CV (PT/EN) disponíveis em `/public/cv/`.

**Unidades previstas:** `content-source`, `i18n-engine`, `global-shell`, `hero-section`, `trajectory-timeline`, `projects-bento`, `lab-opensource`, `mini-terminal`, `footer-section`

## Phase 3 — SEO, GEO & Launch

**Objetivo:** tornar o site indexável por buscadores e LLMs e colocá-lo no ar na VPS.

**Critérios de pronto:** `/llms.txt`, `sitemap.xml`, `robots.txt` (liberando OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended), JSON-LD (`Person`, `ProfilePage`, `SoftwareSourceCode`), `hreflang` e Open Graph gerados da fonte tipada. Deploy funcionando via GitHub Actions + Docker Compose com HTTPS no `guilhermino.dev`.

**Unidades previstas:** `seo-geo-pack`, `deploy-pipeline`, `launch-uat`

## Phase 4 — IA, Automação & Analytics (V2)

**Objetivo:** chat RAG sobre a carreira, gerador de CV sob demanda ATS-ready e analytics privacy-first com funil de recrutamento.

**Critérios de pronto:** chat RAG respondendo exclusivamente da base real, com chips de perguntas sugeridas. Gerador cruza a descrição da vaga com a base real, detecta o idioma (PT/EN) e produz preview + PDF ATS-ready. Analytics coleta visitantes únicos (hash SHA-256 diário), tempo ativo de leitura, profundidade de scroll e conversão de CV, cookie-less e aderente a LGPD/GDPR.

**Unidades previstas:** `rag-chat-assistant`, `cv-generator-ats`, `privacy-analytics`
