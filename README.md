# Portfólio Guilhermino (guilhermino.dev)

Portfólio interativo de Guilhermino Lucas Chaves Araújo — AI Engineer e Desenvolvedor Full Stack. O site conta a trajetória dele como história e mostra projetos reais de IA em produção, para recrutadores técnicos no Brasil e no exterior.

Resumo do plano aprovado (`docs/brief.md`):

- **Design:** fonte da verdade nos mockups HTML do repo (`prototypes/`). Nenhuma UI de produção antes da validação do protótipo; o agente lê os mockups aprovados direto do git.
- **Stack:** Next.js (App Router) + React/TypeScript + Tailwind + Motion, com dados tipados em PT/EN como fonte única (UI, `llms.txt`, `sitemap`, base RAG).
- **Deploy:** VPS própria no domínio `guilhermino.dev`, via GitHub Actions + Docker Compose + Caddy (HTTPS automático).
- **Fase 1 (MVP):** landing estática com storytelling, bento de projetos, mini terminal e download de CVs PT/EN.
- **Fase 2 (V2):** chat RAG, gerador de CV por vaga (ATS-ready) e analytics privacy-first.

As fases e as unidades ficam em `docs/phases.md`.
