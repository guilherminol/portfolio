# Escolhas de componentes — comparativo (dez/2026)

Fonte: capturas das demos reais, vistas em tela em dez/2026 (a página de comparativo não entrou no repositório). Este arquivo é a decisão que os wireframes seguem.

## Escolhidos

| Grupo | Escolha | Fonte | Uso no site |
|---|---|---|---|
| G1 · Dock | **G1A** Floating Dock | Aceternity | Dock flutuante global |
| G3 · Cursor/etiqueta | **G3A** Following Pointer | Aceternity | Etiqueta do agente segue o cursor |
| G3/G4 · Conteúdo da etiqueta | **G4A** Thinking State | Beautiful UI | Padrão visual do "building context…" |
| G5 · ⌘K + PT\|EN | **G5A** Command | shadcn | Menu de comandos + base do seletor |
| H1 · Fundo do hero | **H1D** Dot Field | Kokonut UI | Fundo animado do hero |
| H2 · Título | **H2A** Hyper Text | Magic UI | Decodificação na troca de idioma |
| H3 · Badge de cargo | **H3A** Badge | shadcn | Badge com neon via CSS nosso |
| H4 · CTA primário | **H4A** Shimmer Button | Magic UI | "Baixar CV" / "Explorar Projetos" |
| T1 · Guião da trajetória | **T1B** Timeline | Aceternity | Linha com marcos e badges de data |
| T2 · Métricas | **T2A** Number Ticker | Magic UI | 19 tools, 250+ testes |
| T3 · Mostrar mais | **T3B** Expandable Card | Aceternity | Expansão dos marcos |
| B1 · Grid do bento | **B1B** Bento Grid | Magic UI | Vitrine de projetos |
| B2 · Hover do card | **B2A** Magic Card | Magic UI | Brilho radial seguindo o mouse |
| B3 · Diagrama vivo | **B3A** Animated Beam | Magic UI | Client → MCP → pgvector → LLM |
| B4 · Mini ADRs | **B4A** Collapsible | shadcn | Mesmo componente do "Mostrar mais" |
| B5 · Card destaque | **B5C** 3D Card Effect | Aceternity | Tilt 3D no card principal |
| L1 · Lista do lab | **L1B** Minimal Card | Cult UI | Lista sóbria de experimentos |
| L2 · Construção pública | **L2B** GitHub Activity | Rare UI | Atividade animada |
| L3 · Vitrine do lab | **L3B** Browser Window | Cult UI | Home lab em janela mock |
| M1 · Terminal | **M1B** Terminal | Magic UI | Janela do terminal |
| M2 · Chips de comandos | **M2A** Tags | Kibo UI | skills, projects, whoami… |
| F1 · Copiar e-mail | **F1A** Copy Button | Cult UI | Feedback de "Copiado!" |
| F2 · Status do sistema | **F2B** Status | Kibo UI | "All systems operational" |

## Em aberto (com tratamento definido)

- **G2 · Scroll progress:** o efeito não dá para julgar em screenshot. Wireframe sai com o default **G2A** (Magic UI); a escolha final acontece na prática, durante a validação no navegador.
- **Dobra 6 (chat + gerador de CV):** kit decidido na Fase 2, como o dono pediu. Os 4 wireframes dos modais saem como **estrutura neutra com tema hi-fi dark/Lima + light aplicado** (unidade design-tokens-handoff), sem compromisso com nenhum kit.
- **X1 · Tema (tokens):** validação de presets antes do protótipo hi-fi (o dono não achou os presets no screenshot; serão testados no tweakcn na hora). Wireframes saíram do cinza: tema hi-fi dark/Lima + light aplicado e aprovado (unidade design-tokens-handoff fechada) — nada bloqueia.
