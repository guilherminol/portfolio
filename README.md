# Portfólio Guilhermino (guilhermino.tech)

Portfólio interativo de Guilhermino Lucas Chaves Araújo — AI Engineer e Desenvolvedor Full Stack. O site conta a trajetória dele como história e mostra projetos reais de IA em produção, para recrutadores técnicos no Brasil e no exterior.

Resumo do plano aprovado (`docs/brief.md`):

- **Design:** fonte da verdade nos mockups HTML do repo (`prototypes/`). Nenhuma UI de produção antes da validação do protótipo; o agente lê os mockups aprovados direto do git.
- **Stack:** Next.js (App Router) + React/TypeScript + Tailwind + Motion, com dados tipados em PT/EN como fonte única (UI, `llms.txt`, `sitemap`, base RAG).
- **Deploy:** VPS própria no domínio `guilhermino.tech`, via GitHub Actions + Docker Compose + Caddy (HTTPS automático).

Fases (detalhe em `docs/phases.md`):

- **Fase 1 — Design Gate (concluída em 2026-12-07):** 7 dobras + 4 modais aprovados como protótipo hi-fi em `prototypes/wireframes/`, com `tokens.css` (dark Lima + light) como contrato do design system.
- **Fases 2 e 3 — v1.0 MVP:** landing em PT/EN fiel ao protótipo (Hero, Trajetória, Bento, Lab, Terminal, Footer, elementos globais) com download de CVs PT/EN; SEO/GEO (`llms.txt`, `sitemap`, JSON-LD, `hreflang`) e deploy no ar.
- **Fase 4 — v2.0:** chat RAG com OpenRouter, gerador de CV por vaga integrado via API com o Career Tailor (repo `CV`) e analytics privacy-first sem cookies.

O planejamento ativo segue o GSD Core e fica em `.planning/` (`PROJECT.md`, `ROADMAP.md`, `STATE.md`). O histórico da ferramenta anterior está em `.planning/archive/glc/`. As decisões de adoção do GSD estão em `docs/adr/0001-gsd-adoption-decisions.md`.
