---
gsd_state_version: '1.0'
current_phase: 2
current_phase_name: MVP Core Front-end
status: discussing
stopped_at: GSD initialized via ingest-docs; Phase 1 complete (2026-12-07), Phase 2 Discuss pending
last_updated: '2026-12-18T21:10:00Z'
last_activity: 2026-12-18
last_activity_desc: Migrated planning from glc to GSD Core via ingest-docs (ADR-0001); Phase 1 marked complete, Phase 2 awaiting full Discuss
progress:
  total_phases: 4
  completed_phases: 1
  total_plans: 2
  completed_plans: 2
  percent: 25
---

# Project State

## Project Reference

See: .planning/PROJECT.md (updated 2026-12-18)

**Core value:** Apresentar a trajetória e os projetos reais de IA do Guilhermino em PT e EN, fiel aos protótipos aprovados, legível para humanos e máquinas (SEO/GEO), e converter visitas em download de CV ou contato real.
**Current focus:** Phase 2 — MVP Core Front-end (Discuss obrigatório antes de Plan/Execute)

## Current Position

Phase: 2 of 4 (MVP Core Front-end)
Plan: 0 of TBD in current phase (aguardando Discuss completo + aprovação do dono)
Status: Ready for Phase 2 Discuss
Last activity: 2026-12-18 — Migração `glc -> GSD` concluída na branch `chore/gsd-migration` (`check.mjs` 60/60 GREEN, 0 blockers em `INGEST-CONFLICTS.md`)

Progress: [███░░░░░░░] 25%

## Performance Metrics

**Velocity:**
- Total plans completed: 2 (Fase 1 via `glc`, arquivada em `.planning/archive/glc/`)
- Average duration: -
- Total execution time: -

**By Phase:**

| Phase | Plans | Total | Avg/Plan |
|-------|-------|-------|----------|
| 1. Design Gate (via `glc`) | 2/2 | - | - |
| 2. MVP Core Front-end | 0/TBD | - | - |

## Accumulated Context

### Decisions

Full log in `.planning/PROJECT.md` and `docs/adr/0001-gsd-adoption-decisions.md` (30 locked decisions). Recent highlights:

- [Migration]: Domínio único `guilhermino.tech` direto em produção; links reais (`guilherminol`, `/in/guilherminolucas`, Gmail); branch por fase + PR.
- [Phase 2]: `content-source` derivado de `CV/content/profile.md` (4 experiências); revisão do EN pelo dono obrigatória antes das telas; Dobra 6 fora da Fase 2.
- [Phase 3/4]: Deploy via GitHub Actions + Docker standalone + Caddy; OG com foto do dono; Fase 4 integra Gerador de CV via API com Career Tailor na VPS.

### Pending Todos

None yet.

### Blockers/Concerns

- [Phase 2 Discuss]: Responder os 5 tópicos abertos de ADR-0001 antes de planejar (4 de 5 experiências, nomes públicos/NDA por empresa, métricas reais, curadoria Bento x Lab dos 6 projetos de `profile.md`, licenças dos componentes das demos).
- [Phase 2 Assets]: Gerar e validar `/public/cv/cv-pt.pdf` e `/public/cv/cv-en.pdf` via Career Tailor.

## Deferred Items

| Category | Item | Status | Deferred At | Milestone |
|----------|------|--------|-------------|-----------|
| *(none)* | | | | |

## Session Continuity

Last session: 2026-12-18 21:10 UTC
Stopped at: Branch `chore/gsd-migration` pronta com `.planning/` GSD completo (`PROJECT.md`, `REQUIREMENTS.md`, `ROADMAP.md`, `STATE.md`, `config.json`, `intel/`, `INGEST-CONFLICTS.md`). Próximo passo: PR para `main` e Discuss completo da Fase 2.
Resume file: None
