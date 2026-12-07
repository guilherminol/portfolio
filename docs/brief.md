# Brief: Portfólio Guilhermino (guilhermino.dev)

## Idea & audience

O projeto é o portfólio profissional de Guilhermino Lucas Chaves Araújo, AI Engineer e Desenvolvedor Full Stack. É uma landing page interativa que conta a trajetória dele como história: liderança de arquitetura de IA na Group Software, pioneirismo em GenAI na H&P, base de front-end na The Brooklyn Brothers e formação em Ciência de Dados e IA na PUC Minas. A vitrine destaca projetos reais em produção — SafeEntry AI, infraestrutura MCP, AgendaFacilitada.com — com diagramas vivos de arquitetura e mini ADRs que explicam decisões técnicas. O design é autoral: dark mode fosco como padrão, com tema claro incluso por decisão do dono (unidade design-tokens-handoff), tipografia monoespaçada, no máximo uma animação protagonista por dobra.

O público são recrutadores técnicos, Tech Leads e Engineering Managers no Brasil e no exterior, com foco em vagas remotas alinhadas aos fusos dos EUA e Europa. O site ataca esse público em três camadas: leitura humana (storytelling e métricas), leitura por máquina (SEO e GEO para LLMs) e conversão (download de CV na Fase 1; chat RAG e gerador de currículo por vaga na Fase 2).

## Tech stack

- **Mockups HTML no repo** — fonte da verdade do design. Todo layout nasce como página estática (Tailwind) em `prototypes/`; o dono valida no navegador e o agente lê o protótipo aprovado direto do git, sem dependência externa.
- **Next.js (App Router)** — base do site. A renderização estática mantém todo o texto no HTML inicial para SEO e GEO; as rotas de API da Fase 2 ficam no mesmo app.
- **React + TypeScript** — a linguagem do catálogo de componentes (21st.dev, Aceternity, Magic UI) e do código do dono.
- **Tailwind CSS** — estilização com os tokens do design system (dark mode fosco, acentos neon sutis).
- **Motion** — animações das micro-interações, com respeito a `prefers-reduced-motion`.
- **Dados tipados como fonte única** — experiências, projetos e lab em módulos TypeScript. A mesma fonte alimenta a UI, `/llms.txt`, o `sitemap.xml` e a futura base do RAG.
- **OpenRouter (Fase 2)** — um provedor de LLM com troca de modelo sem mudar código e controle de custo.
- **Docker + GitHub Actions** — build e deploy reprodutíveis na VPS.

## Hosting & deploy

O projeto roda na VPS própria do dono, no domínio `guilhermino.dev` (já registrado e apontado para a VPS). O deploy segue o caminho: push na `main` → GitHub Actions builda a imagem Docker → SSH na VPS → `docker compose up`. O Caddy na frente resolve o HTTPS automático via Let's Encrypt.

Na Fase 2, o chat RAG e o gerador de CV rodam nas rotas de API do próprio Next.js, chamando o OpenRouter. Nenhum serviço novo na VPS: o compose do site continua sendo a única peça.

## Content, structure & risks

**Conteúdo e organização:** landing page única com 7 dobras — Hero, Trajetória, Vitrine de Projetos (Bento Grid), Lab & Open Source, Mini Terminal, Assistente IA + Gerador de CV (Fase 2) e Footer — mais elementos globais (header, floating dock, barra de progresso e cursor de agente). Todo o texto vive em módulos TypeScript em PT e EN. `/llms.txt`, `sitemap.xml` e os JSON-LD (`Person`, `ProfilePage`, `SoftwareSourceCode`) são gerados dessa fonte no build. Os PDFs de CV (PT e EN) já existem e entram em `/public/cv/` com nomes fixos.

**Riscos aceitos:**

- **VPS própria:** a disponibilidade depende da infra do dono. Recrutador caindo num site fora do ar é o pior cenário. Mitigação: política de restart no compose e monitor de uptime.
- **GeoIP sem CDN:** na Fase 2, país/cidade não vem de headers de CDN; precisa de GeoIP local na VPS (ex: MaxMind GeoLite2).
- **Gate do Figma adia código:** nenhuma UI sai antes da validação completa do protótipo — o cronograma começa no design.
- **Risco de cara genérica:** o catálogo de componentes gratuito puxa para o "AI slop". A curadoria no Figma é a mitigação.
- **Dados reais:** todo o histórico e as métricas vêm do dono. O gerador de CV da Fase 2 nunca inventa experiências.

## Extra decisions

- **UI/UX Gate de protótipos** — nenhuma linha de código de interface de produção sai antes da validação dos wireframes e do protótipo de alta fidelidade (Desktop 1440px, Mobile, micro-interações e modais da Fase 2). Os mockups HTML em `prototypes/` são a fonte da verdade.
