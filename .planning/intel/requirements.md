# Requirements (intel sintetizado)

- Fontes: PRDs `docs/phases.md` e `docs/brief.md`. 13 requisitos. Um requisito por conjunto distinto de requisito e critérios de pronto.
- `acceptance:` reproduz os "Critérios de pronto" de `docs/phases.md` (verbatim). Quando o brief acrescenta critério verificável, o trecho do brief entra com atribuição.
- Onde o brief ainda usa rótulo de fase antigo, o intel já reflete o ADR-0001 (locked). Cada caso está marcado no texto e em `.planning/INGEST-CONFLICTS.md` (INFO).
- A Fase 1 está concluída (2026-12-07). O requisito fica registrado para o roadmap marcar a fase como concluída (ADR-0001 B4).

## REQ-phase-1-design-gate
- source: docs/phases.md, docs/brief.md
- description: Fase 1 — Design Gate (Mockups HTML), concluída em 2026-12-07. Objetivo: "validar os protótipos HTML antes de qualquer código de produção — o gate definido no brief. Os mockups em `prototypes/` são a fonte da verdade; o agente os lê do git." Escopo previsto: `figma-wireframes` (wireframes + protótipo hi-fi, 14/14), `design-tokens-handoff` (10/10). Gate `GREEN` com `node prototypes/wireframes/check.mjs` (60 asserções). Registro do histórico em `.planning/archive/glc/`. O brief define o gate: "nenhuma UI sai antes da validação completa do protótipo — o cronograma começa no design".
- acceptance: "wireframes e protótipo de alta fidelidade aprovados pelo dono, cobrindo Desktop 1440px, Mobile, estados de micro-interações e os modais da Fase 4. Tokens do design system (paleta dark fosca como padrão, com tema claro incluso por decisão do dono, tipografia, espaçamentos) definidos nos mockups e prontos para handoff."
- scope: Fase 1 — concluída em 2026-12-07 (ADR-0001 B4: Fase 1 marcada concluída no roadmap)

## REQ-design-gate-prototipos
- source: docs/brief.md
- description: "UI/UX Gate de protótipos — nenhuma linha de código de interface de produção sai antes da validação dos wireframes e do protótipo de alta fidelidade (Desktop 1440px, Mobile, micro-interações e modais da Fase 4). Os mockups HTML em `prototypes/` são a fonte da verdade." Regra do brief. O brief também diz: "Todo layout nasce como página estática (Tailwind) em `prototypes/`; o dono valida no navegador e o agente lê o protótipo aprovado direto do git, sem dependência externa." A Fase 1 cumpriu o gate para o v1.0 em 2026-12-07 (ver REQ-phase-1-design-gate).
- acceptance: Nenhum código de UI de produção antes da validação dos wireframes e do protótipo de alta fidelidade pelo dono (Desktop 1440px, Mobile, micro-interações, modais da Fase 4). O agente lê o protótipo aprovado direto do git.
- scope: regra de gate de design — toda UI de produção do projeto

## REQ-phase-2-dobras-e-elementos-globais
- source: docs/phases.md, docs/brief.md
- description: Fase 2 — MVP Core Front-end. Objetivo: "implementar as dobras 1–5 e 7 (Hero, Trajetória, Vitrine de Projetos, Lab & Open Source, Mini Terminal, Footer) e os elementos globais, fiel ao protótipo aprovado. A dobra 6 (Assistente IA + Gerador de CV) fica para a Fase 4: nenhum botão de chat no dock nesta fase." Estrutura (brief): "landing page única com 7 dobras — Hero, Trajetória, Vitrine de Projetos (Bento Grid), Lab & Open Source, Mini Terminal, Assistente IA + Gerador de CV (Fase 2) e Footer — mais elementos globais (header, floating dock, barra de progresso e cursor de agente)" (o rótulo "(Fase 2)" da dobra 6 no brief está superado pelo ADR-0001 C10 e C14: a dobra 6 é da Fase 4). Escopo previsto: `content-source`, `i18n-engine`, `global-shell`, `hero-section`, `trajectory-timeline`, `projects-bento`, `lab-opensource`, `mini-terminal`, `footer-section` — "agrupados em cerca de 5 planos (decisão de 2026-12-18: fundação em um plano, dobras agrupadas nos demais)". Decisões relacionadas: ADR-0001 B5, C7, C8, C9, C10, C11 (ver `decisions.md`).
- acceptance: Landing com as dobras 1–5 e 7 e os elementos globais (header, floating dock, barra de progresso, cursor de agente), fiel ao protótipo aprovado. Dobra 6 ausente: nenhum botão de chat no dock. Cerca de 5 planos agrupados (fundação em um plano, dobras agrupadas nos demais).
- scope: Fase 2 — dobras 1–5, 7 e elementos globais

## REQ-phase-2-i18n-pt-en
- source: docs/phases.md, docs/brief.md
- description: "landing completa em PT e EN com detecção automática de idioma e seletor manual persistente" (critério da Fase 2 em `docs/phases.md`). O brief diz: "Todo o texto vive em módulos TypeScript em PT e EN." Decisão de implementação: ADR-0001 C4 (ver `decisions.md`).
- acceptance: Landing completa em PT e EN; detecção automática de idioma; seletor manual persistente.
- scope: Fase 2 — i18n (`i18n-engine`)

## REQ-phase-2-fonte-de-dados-tipada
- source: docs/phases.md, docs/brief.md
- description: "dados vindos da fonte tipada única (derivada do perfil-mestre `CV/content/profile.md`)" (critério da Fase 2 em `docs/phases.md`). O brief diz: "Dados tipados como fonte única — experiências, projetos e lab em módulos TypeScript, derivados do perfil-mestre do Career Tailor (`CV/content/profile.md`). A mesma fonte alimenta a UI, `/llms.txt`, o `sitemap.xml` e a futura base do RAG." Decisões relacionadas: ADR-0001 A4, C12 (ver `decisions.md`). Quais experiências, nomes e métricas entram é pergunta aberta do ADR (ver `context.md`).
- acceptance: Todos os dados exibidos vêm da fonte tipada única derivada de `CV/content/profile.md`. A mesma fonte alimenta a UI, `/llms.txt`, `sitemap.xml` e a base do RAG.
- scope: Fase 2 — `content-source`

## REQ-phase-2-animacao-protagonista-e-reduced-motion
- source: docs/phases.md, docs/brief.md
- description: "no máximo uma animação protagonista por dobra, respeitando `prefers-reduced-motion`" (critério da Fase 2 em `docs/phases.md`). O brief diz: "no máximo uma animação protagonista por dobra" e usa Motion "com respeito a `prefers-reduced-motion`". Decisão relacionada: ADR-0001 C8 (ver `decisions.md`).
- acceptance: No máximo 1 animação protagonista por dobra; `prefers-reduced-motion` respeitado.
- scope: Fase 2 — todas as dobras e elementos globais

## REQ-phase-2-cvs-pdf-pt-en
- source: docs/phases.md, docs/brief.md
- description: "PDFs de CV (PT/EN) disponíveis em `/public/cv/`" (critério da Fase 2 em `docs/phases.md`). O brief diz: "Os PDFs de CV (PT e EN) são gerados com o Career Tailor a partir do perfil-mestre, passam pela validação do dono e entram em `/public/cv/` com nomes fixos." e "download de CV nas Fases 2 e 3, v1.0". Decisão relacionada: ADR-0001 A3 (caminhos `/public/cv/cv-pt.pdf` e `/public/cv/cv-en.pdf`; ver `decisions.md`).
- acceptance: PDFs de CV em PT e EN disponíveis em `/public/cv/`, gerados com o Career Tailor a partir do perfil-mestre, validados pelo dono, com nomes fixos.
- scope: Fase 2 — `/public/cv/` (download de CV na landing)

## REQ-phase-3-seo-geo
- source: docs/phases.md, docs/brief.md
- description: Fase 3 — SEO, GEO & Launch. Objetivo: "tornar o site indexável por buscadores e LLMs". Escopo previsto: `seo-geo-pack`. O brief diz: "A renderização estática mantém todo o texto no HTML inicial para SEO e GEO" e "`/llms.txt`, `sitemap.xml` e os JSON-LD (`Person`, `ProfilePage`, `SoftwareSourceCode`) são gerados dessa fonte no build." Decisões relacionadas: ADR-0001 A8 (imagem de Open Graph), C3 (Lighthouse CI na Fase 3).
- acceptance: `/llms.txt`, `sitemap.xml`, `robots.txt` (liberando OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended), JSON-LD (`Person`, `ProfilePage`, `SoftwareSourceCode`), `hreflang` e Open Graph gerados da fonte tipada.
- scope: Fase 3 — `seo-geo-pack`

## REQ-phase-3-deploy-launch
- source: docs/phases.md, docs/brief.md
- description: Fase 3 — "colocá-lo no ar na VPS, direto em produção". Escopo previsto: `deploy-pipeline`, `launch-uat`. O brief diz: "O deploy segue o caminho: merge na `main` → GitHub Actions builda a imagem Docker → SSH na VPS → `docker compose up`. O Caddy na frente resolve o HTTPS automático via Let's Encrypt. Não há ambiente separado de homologação: o site entra direto em produção." Risco aceito (brief): "VPS própria: a disponibilidade depende da infra do dono. Recrutador caindo num site fora do ar é o pior cenário. Mitigação: política de restart no compose e monitor de uptime." Decisões relacionadas: ADR-0001 A1, A6, C13.
- acceptance: Deploy funcionando via GitHub Actions + Docker Compose (Next.js `standalone`) com HTTPS em `guilhermino.tech`, no lugar dos protótipos que estão lá hoje. Sem ambiente separado de homologação. Política de restart no compose e monitor de uptime (mitigação aceita em `docs/brief.md`).
- scope: Fase 3 — `deploy-pipeline`, `launch-uat`

## REQ-phase-4-rag-chat
- source: docs/phases.md, docs/brief.md
- description: Fase 4 (v2.0) — "chat RAG sobre a carreira". Escopo previsto: `rag-chat-assistant`. O brief diz: "Na Fase 4 (v2.0), o chat RAG roda nas rotas de API do próprio Next.js, chamando o OpenRouter." e "OpenRouter (Fase 4) — um provedor de LLM com troca de modelo sem mudar código e controle de custo." A fonte tipada é "a futura base do RAG". Nota: o trecho do brief "as rotas de API da Fase 2 ficam no mesmo app" usa rótulo de fase antigo; o ADR-0001 C14 põe o chat RAG na Fase 4. Decisão relacionada: ADR-0001 C10 (dobra 6 é da Fase 4).
- acceptance: Chat RAG respondendo exclusivamente da base real, com chips de perguntas sugeridas.
- scope: Fase 4 (v2.0) — `rag-chat-assistant`, dobra 6

## REQ-phase-4-cv-generator
- source: docs/phases.md, docs/brief.md
- description: Fase 4 (v2.0) — "gerador de CV sob demanda ATS-ready". Escopo previsto: `cv-generator-career-tailor`. O brief diz: "O gerador de CV não duplica lógica: integra via API com o Career Tailor (repo `CV`), hospedado na mesma VPS." e "O gerador de CV da Fase 2 nunca inventa experiências" (rótulo de fase antigo; o ADR-0001 C14 põe o gerador de CV na Fase 4). Decisões relacionadas: ADR-0001 A5, C14.
- acceptance: Gerador de CV integrado via API com o Career Tailor (repo `CV`) hospedado na VPS, sem duplicar lógica: cruza a descrição da vaga com o perfil-mestre, detecta o idioma (PT/EN) e produz preview + PDF ATS-ready.
- scope: Fase 4 (v2.0) — `cv-generator-career-tailor`, dobra 6

## REQ-phase-4-privacy-analytics
- source: docs/phases.md, docs/brief.md
- description: Fase 4 (v2.0) — "analytics privacy-first com funil de recrutamento". Escopo previsto: `privacy-analytics`. Risco aceito (brief): "GeoIP sem CDN: na Fase 4, país/cidade não vem de headers de CDN; precisa de GeoIP local na VPS (ex: MaxMind GeoLite2)." Decisão relacionada: ADR-0001 C14.
- acceptance: Analytics coleta visitantes únicos (hash SHA-256 diário), tempo ativo de leitura, profundidade de scroll e conversão de CV, cookie-less e aderente a LGPD/GDPR.
- scope: Fase 4 (v2.0) — `privacy-analytics`

## REQ-renderizacao-estatica-texto-no-html-inicial
- source: docs/brief.md
- description: "Next.js (App Router) — base do site. A renderização estática mantém todo o texto no HTML inicial para SEO e GEO." O brief define a camada "leitura por máquina (SEO e GEO para LLMs)" como uma das três camadas de ataque ao público.
- acceptance: Renderização estática com todo o texto no HTML inicial.
- scope: site (Next.js App Router) — SEO/GEO
