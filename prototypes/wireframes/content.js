// Módulo de conteúdo provisório — bilíngue (PT/EN), PT é o idioma padrão.
//
// Script comum (sem ES modules): toda página de wireframe carrega por
// <script src="content.js"> e lê window.CONTENT; o idioma vem do parâmetro
// ?lang da URL (padrão PT). Cada string é um par { pt, en }. Nenhum texto
// de dobra vive no HTML — ajustar um texto aqui muda a página correspondente.
// Este módulo migra para o content-source na Fase 2.
window.CONTENT = {
  globals: {
    langToggle: { pt: "PT | EN", en: "PT | EN" },
    buildingContext: { pt: "building context…", en: "building context…" },
    cmdHint: { pt: "⌘K", en: "⌘K" },
    dock: {
      github: { pt: "GitHub", en: "GitHub" },
      linkedin: { pt: "LinkedIn", en: "LinkedIn" },
      email: { pt: "Copiar e-mail", en: "Copy e-mail" },
      cv: { pt: "Baixar CV", en: "Download CV" },
      chat: { pt: "Abrir chat", en: "Open chat" },
    },
    themeToggle: { pt: "Alternar tema (dark/light)", en: "Toggle theme (dark/light)" },
  },

  header: {
    brand: { pt: "guilhermino.tech", en: "guilhermino.tech" },
    tagline: {
      pt: "AI Engineer & Desenvolvedor Full Stack",
      en: "AI Engineer & Full Stack Developer",
    },
    clock: { pt: "BRT • UTC-3 • Overlap US/EU", en: "BRT • UTC-3 • Overlap US/EU" },
  },

  hero: {
    badge: {
      pt: "Disponível para novos projetos",
      en: "Available for new projects",
    },
    title: {
      pt: "Guilhermino Lucas Chaves Araújo",
      en: "Guilhermino Lucas Chaves Araújo",
    },
    subtitle: {
      pt: "Construo agentes de IA e sistemas full stack que resolvem problemas reais — do prompt ao deploy.",
      en: "I build AI agents and full-stack systems that solve real problems — from prompt to deployment.",
    },
    ctaPrimary: { pt: "Baixar CV", en: "Download CV" },
    ctaSecondary: { pt: "Explorar Projetos", en: "Explore Projects" },
  },

  trajetoria: {
    eyebrow: { pt: "02 · Trajetória", en: "02 · Trajectory" },
    title: { pt: "Da graduação à engenharia de IA", en: "From undergrad to AI engineering" },
    subtitle: {
      pt: "Cada marco abaixo virou ferramenta, sistema ou time mais maduro. Expanda um marco para ver stack e liderança.",
      en: "Each milestone below became a tool, a system or a more mature team. Expand a milestone to see stack and leadership.",
    },
    metricsTitle: { pt: "A prática em números", en: "The practice in numbers" },
    metrics: [
      {
        value: 19,
        suffix: "",
        label: { pt: "tools em servidores MCP", en: "tools across MCP servers" },
      },
      {
        value: 250,
        suffix: "+",
        label: { pt: "testes na suíte automatizada", en: "tests in the automated suite" },
      },
      {
        value: 4,
        suffix: "",
        label: { pt: "engenheiros liderados hoje", en: "engineers led today" },
      },
    ],
    showMore: { pt: "Mostrar mais", en: "Show more" },
    showLess: { pt: "Mostrar menos", en: "Show less" },
    stackLabel: { pt: "Stack", en: "Stack" },
    leadershipLabel: { pt: "Liderança", en: "Leadership" },
    marcos: [
      {
        period: { pt: "jun/2025 — atual", en: "jun/2025 — present" },
        role: {
          pt: "Engenheiro de IA & Full Stack · Group Software",
          en: "AI & Full Stack Engineer · Group Software",
        },
        summary: {
          pt: "Agentes de IA e servidores MCP em produção. SafeEntry AI no dia a dia do cliente e a infraestrutura MCP que hoje expõe 19 tools para os times.",
          en: "AI agents and MCP servers in production. SafeEntry AI in the client's daily routine and the MCP infrastructure that now exposes 19 tools to the teams.",
        },
        stack: {
          pt: "TypeScript, LangGraph, FastAPI, pgvector, Docker",
          en: "TypeScript, LangGraph, FastAPI, pgvector, Docker",
        },
        leadership: {
          pt: "Lidera 4 engenheiros em duas frentes: agentes de IA e integrações MCP.",
          en: "Leads 4 engineers across two fronts: AI agents and MCP integrations.",
        },
      },
      {
        period: { pt: "nov/2023 — jun/2025", en: "nov/2023 — jun/2025" },
        role: { pt: "Desenvolvedor Full Stack · H&P", en: "Full Stack Developer · H&P" },
        summary: {
          pt: "Plataformas web de ponta a ponta: API, banco, front e deploy. A suíte de testes saiu de zero para 250+ testes automatizados.",
          en: "End-to-end web platforms: API, database, front end and deployment. The test suite grew from zero to 250+ automated tests.",
        },
        stack: {
          pt: "Node.js, PostgreSQL, React, CI com testes de regressão",
          en: "Node.js, PostgreSQL, React, CI with regression tests",
        },
        leadership: {
          pt: "Mentoria de 2 desenvolvedores júniores em revisão de código e testes.",
          en: "Mentored 2 junior developers on code review and testing.",
        },
      },
      {
        period: { pt: "2022 — 2023", en: "2022 — 2023" },
        role: { pt: "Desenvolvedor · The Brooklyn Brothers", en: "Developer · The Brooklyn Brothers" },
        summary: {
          pt: "Sites e projetos de campanha para marcas. Entrega rápida com foco em front-end e integrações de terceiros.",
          en: "Campaign sites and projects for brands. Fast delivery with a front-end focus and third-party integrations.",
        },
        stack: {
          pt: "JavaScript, CSS, APIs de mídia e analytics",
          en: "JavaScript, CSS, media and analytics APIs",
        },
        leadership: {
          pt: "Ponto único de contato técnico entre criação e desenvolvimento.",
          en: "Single technical point of contact between creative and development.",
        },
      },
      {
        period: { pt: "em andamento", en: "in progress" },
        role: { pt: "Bacharelado · PUC Minas", en: "Bachelor's degree · PUC Minas" },
        summary: {
          pt: "Graduação em andamento com foco em engenharia de software. O TCC aplicou Graham e machine learning ao mercado de cripto.",
          en: "Bachelor's degree in progress with a software engineering focus. The final project applied Graham and machine learning to the crypto market.",
        },
        stack: {
          pt: "Python, pandas, scikit-learn no TCC",
          en: "Python, pandas, scikit-learn in the final project",
        },
        leadership: {
          pt: "Monitoria voluntária em estruturas de dados.",
          en: "Volunteer teaching assistant in data structures.",
        },
      },
    ],
  },

  bento: {
    eyebrow: { pt: "03 · Vitrine de Projetos", en: "03 · Project Showcase" },
    title: { pt: "Projetos que rodam em produção", en: "Projects that run in production" },
    subtitle: {
      pt: "Três produtos em escala de cinza — o destaque abre o diagrama vivo do fluxo de IA.",
      en: "Three products in grayscale — the highlight opens the live AI flow diagram.",
    },
    whyTitle: { pt: "Por que escolhi essa stack?", en: "Why I chose this stack?" },
    cards: [
      {
        tag: { pt: "Production AI", en: "Production AI" },
        name: { pt: "SafeEntry AI", en: "SafeEntry AI" },
        desc: {
          pt: "Controle de acesso com visão computacional e agente de decisões. Roda na portaria do cliente desde 2025.",
          en: "Access control with computer vision and a decision agent. Running at the client's gatehouse since 2025.",
        },
        badges: [
          { pt: "Python", en: "Python" },
          { pt: "FastAPI", en: "FastAPI" },
          { pt: "pgvector", en: "pgvector" },
          { pt: "Docker", en: "Docker" },
        ],
        adr: {
          pt: "pgvector no lugar de um banco vetorial separado: um Postgres a menos para operar, mesma qualidade de busca nos nossos testes.",
          en: "pgvector instead of a separate vector database: one less Postgres to operate, same retrieval quality in our tests.",
        },
      },
      {
        tag: { pt: "MCP Infrastructure", en: "MCP Infrastructure" },
        name: { pt: "Infraestrutura MCP", en: "MCP Infrastructure" },
        desc: {
          pt: "Servidores MCP com 19 tools que ligam os agentes ao ERP, ao financeiro e ao repositório interno.",
          en: "MCP servers with 19 tools connecting agents to the ERP, finance and the internal repository.",
        },
        badges: [
          { pt: "TypeScript", en: "TypeScript" },
          { pt: "LangGraph", en: "LangGraph" },
        ],
        adr: {
          pt: "Transporte duplo stdio/HTTP: stdio para o time usar local, HTTP para os agentes em servidor.",
          en: "Dual stdio/HTTP transport: stdio for local team use, HTTP for agents on a server.",
        },
      },
      {
        tag: { pt: "Micro-SaaS", en: "Micro-SaaS" },
        name: { pt: "AgendaFacilitada.com", en: "AgendaFacilitada.com" },
        desc: {
          pt: "Agendamento para pequenos negócios: links de agenda, lembretes e pagamento simples.",
          en: "Scheduling for small businesses: booking links, reminders and simple payments.",
        },
        badges: [
          { pt: "TypeScript", en: "TypeScript" },
          { pt: "Docker", en: "Docker" },
        ],
        adr: {
          pt: "Observabilidade desde o primeiro dia: logs estruturados e alerta no canal do time antes do cliente perceber.",
          en: "Observability from day one: structured logs and an alert in the team channel before the customer notices.",
        },
      },
    ],
    beamTitle: { pt: "Fluxo vivo do destaque", en: "Live flow of the highlight" },
    beam: {
      client: { pt: "Client", en: "Client" },
      server: { pt: "MCP Server", en: "MCP Server" },
      vector: { pt: "pgvector", en: "pgvector" },
      llm: { pt: "LLM", en: "LLM" },
    },
  },

  lab: {
    eyebrow: { pt: "04 · Lab & Open Source", en: "04 · Lab & Open Source" },
    title: { pt: "Experimentos com o interruptor ligado", en: "Experiments with the switch on" },
    subtitle: {
      pt: "O que eu construo fora do expediente — servidores, dashboards e um home lab que não dorme.",
      en: "What I build outside work hours — servers, dashboards and a home lab that never sleeps.",
    },
    experimentsTitle: { pt: "Experimentos", en: "Experiments" },
    experiments: [
      {
        name: { pt: "Personal Finance MCP Server", en: "Personal Finance MCP Server" },
        desc: {
          pt: "~30 tools que expõem orçamento e gastos a qualquer cliente MCP.",
          en: "~30 tools exposing budget and spending to any MCP client.",
        },
        stack: { pt: "TypeScript · SQLite", en: "TypeScript · SQLite" },
      },
      {
        name: { pt: "B3 & Crypto Alert Dashboard", en: "B3 & Crypto Alert Dashboard" },
        desc: {
          pt: "Alertas de valor intrínseco (Graham) com camada de machine learning — o TCC virou produto.",
          en: "Intrinsic value alerts (Graham) with a machine learning layer — the final project became a product.",
        },
        stack: { pt: "Python · scikit-learn", en: "Python · scikit-learn" },
      },
      {
        name: { pt: "Debian Home Lab", en: "Debian Home Lab" },
        desc: {
          pt: "Docker, CasaOS, Tailscale, AdGuard e Paperless-ngx no mini PC da sala.",
          en: "Docker, CasaOS, Tailscale, AdGuard and Paperless-ngx on the living-room mini PC.",
        },
        stack: { pt: "Debian · Docker", en: "Debian · Docker" },
      },
      {
        name: { pt: "SaúdeConecta", en: "SaúdeConecta" },
        desc: {
          pt: "Chatbot RAG para triagem de pacientes, desenhado em arquitetura C4.",
          en: "RAG chatbot for patient triage, designed in C4 architecture.",
        },
        stack: { pt: "Python · LangChain", en: "Python · LangChain" },
      },
    ],
    activityTitle: { pt: "Construção pública", en: "Public building" },
    activityCaption: {
      pt: "Contribuições nos últimos meses (wireframe: grade ilustrativa)",
      en: "Contributions over the last months (wireframe: illustrative grid)",
    },
    homelabTitle: { pt: "O home lab, ao vivo", en: "The home lab, live" },
    homelabUrl: { pt: "homelab.local", en: "homelab.local" },
    services: [
      {
        name: { pt: "CasaOS", en: "CasaOS" },
        status: { pt: "operational", en: "operational" },
      },
      {
        name: { pt: "Tailscale", en: "Tailscale" },
        status: { pt: "operational", en: "operational" },
      },
      {
        name: { pt: "AdGuard Home", en: "AdGuard Home" },
        status: { pt: "operational", en: "operational" },
      },
      {
        name: { pt: "Paperless-ngx", en: "Paperless-ngx" },
        status: { pt: "operational", en: "operational" },
      },
    ],
  },

  terminal: {
    eyebrow: { pt: "05 · Mini Terminal", en: "05 · Mini Terminal" },
    title: { pt: "Me pergunte direto no prompt", en: "Ask me right at the prompt" },
    subtitle: {
      pt: "Um terminal de mentira com respostas de verdade — clique em um comando acima da janela.",
      en: "A fake terminal with real answers — click a command above the window.",
    },
    windowTitle: { pt: "guest@guilhermino.tech — zsh", en: "guest@guilhermino.tech — zsh" },
    initialCommand: { pt: "cat stack.json", en: "cat stack.json" },
    stackJson: {
      pt: '{\n  "languages": ["TypeScript", "Python", "JavaScript", "SQL"],\n  "ai": ["LangGraph", "LangChain", "MCP", "RAG"],\n  "backend": ["FastAPI", "Node.js", "PostgreSQL", "pgvector"],\n  "frontend": ["React", "Next.js", "Tailwind CSS"],\n  "infra": ["Docker", "Debian", "Tailscale", "GitHub Actions"]\n}',
      en: '{\n  "languages": ["TypeScript", "Python", "JavaScript", "SQL"],\n  "ai": ["LangGraph", "LangChain", "MCP", "RAG"],\n  "backend": ["FastAPI", "Node.js", "PostgreSQL", "pgvector"],\n  "frontend": ["React", "Next.js", "Tailwind CSS"],\n  "infra": ["Docker", "Debian", "Tailscale", "GitHub Actions"]\n}',
    },
    commands: [
      {
        cmd: { pt: "skills", en: "skills" },
        output: {
          pt: "languages  TypeScript · Python · SQL\nai         LangGraph · MCP · RAG · prompt engineering\nbackend    FastAPI · Node.js · PostgreSQL · pgvector\nfrontend   React · Next.js · Tailwind CSS\ninfra      Docker · Debian · Tailscale",
          en: "languages  TypeScript · Python · SQL\nai         LangGraph · MCP · RAG · prompt engineering\nbackend    FastAPI · Node.js · PostgreSQL · pgvector\nfrontend   React · Next.js · Tailwind CSS\ninfra      Docker · Debian · Tailscale",
        },
      },
      {
        cmd: { pt: "projects", en: "projects" },
        output: {
          pt: "safeentry-ai      visão computacional na portaria do cliente (produção)\nmcp-infra         19 tools em servidores MCP (produção)\nagendafacilitada  micro-saas de agendamento para pequenos negócios\nhome-lab          debian + docker + casaos no mini pc",
          en: "safeentry-ai      computer vision at the client gatehouse (production)\nmcp-infra         19 tools across MCP servers (production)\nagendafacilitada  micro-saas scheduling for small businesses\nhome-lab          debian + docker + casaos on the mini pc",
        },
      },
      {
        cmd: { pt: "whoami --full", en: "whoami --full" },
        output: {
          pt: "name     Guilhermino Lucas Chaves Araújo\nrole     engenheiro de IA & full stack\ncity     Belo Horizonte (BRT · UTC-3)\ncats     dois — eles revisam todo pull request\nchurrasco sábado é sagrado: churrasco com a família\ntime     Galo — Clube Atlético Mineiro, sempre\ncorrida  5k antes de deploy na sexta",
          en: "name     Guilhermino Lucas Chaves Araújo\nrole     AI & full stack engineer\ncity     Belo Horizonte (BRT · UTC-3)\ncats     two — they review every pull request\nbbq      saturday barbecue with the family is sacred\nteam     Galo — Clube Atlético Mineiro, always\nrunning  5k before shipping on fridays",
        },
      },
      {
        cmd: { pt: "cv", en: "cv" },
        output: {
          pt: "cv-pt.pdf e cv-en.pdf — os dois ficam no rodapé, prontos para baixar.",
          en: "cv-pt.pdf and cv-en.pdf — both live in the footer, ready to download.",
        },
      },
      {
        cmd: { pt: "contact", en: "contact" },
        output: {
          pt: "e-mail   copia com um clique no botão do rodapé\ngithub    github.com/guilherminol\nlinkedin  linkedin.com/in/guilherminolucas",
          en: "e-mail   one-click copy on the footer button\ngithub    github.com/guilherminol\nlinkedin  linkedin.com/in/guilherminolucas",
        },
      },
    ],
  },

  "ia-cv": {
    eyebrow: { pt: "06 · Assistente IA + Gerador de CV", en: "06 · AI Assistant + CV Generator" },
    title: { pt: "Duas portas para a IA", en: "Two doors into the AI" },
    phaseNote: {
      pt: "Fase 4 (v2.0) — estrutura provisória: o kit visual desta dobra é decidido na Fase 4.",
      en: "Phase 4 (v2.0) — provisional structure: this dobra's visual kit is decided in Phase 4.",
    },
    chatTitle: { pt: "Pergunte sobre mim", en: "Ask about me" },
    chatAreaNote: { pt: "área de mensagens — placeholder", en: "message area — placeholder" },
    chips: [
      {
        pt: "Como funciona o SafeEntry AI?",
        en: "How does SafeEntry AI work?",
      },
      {
        pt: "Qual a stack dos servidores MCP?",
        en: "What is the MCP servers' stack?",
      },
      {
        pt: "Conte como você lidera o time.",
        en: "Tell me how you lead the team.",
      },
      {
        pt: "Resuma sua trajetória.",
        en: "Summarize your trajectory.",
      },
    ],
    inputPlaceholder: { pt: "Escreva sua pergunta…", en: "Type your question…" },
    sendLabel: { pt: "Enviar", en: "Send" },
    cvTitle: { pt: "Gerador de CV", en: "CV Generator" },
    jdLabel: { pt: "Job Description", en: "Job Description" },
    jdPlaceholder: { pt: "Cole aqui a descrição da vaga…", en: "Paste the job description here…" },
    generateButton: { pt: "Gerar CV direcionado", en: "Generate targeted CV" },
    previewTitle: { pt: "Pré-visualização", en: "Preview" },
    previewNote: {
      pt: "o CV direcionado aparece aqui — placeholder",
      en: "the targeted CV appears here — placeholder",
    },
    downloadButton: { pt: "Baixar PDF", en: "Download PDF" },
  },

  footer: {
    callTitle: {
      pt: "Construindo produtos com IA e precisa de quem faça acontecer?",
      en: "Building AI products and need someone to make it happen?",
    },
    callCta: { pt: "Vamos conversar.", en: "Let's talk." },
    email: { pt: "guilherminolucasc@gmail.com", en: "guilherminolucasc@gmail.com" },
    copyButton: { pt: "Copiar e-mail", en: "Copy e-mail" },
    copiedFeedback: { pt: "Copiado!", en: "Copied!" },
    statusLabel: { pt: "All systems operational", en: "All systems operational" },
    linksTitle: { pt: "Links", en: "Links" },
    github: { pt: "GitHub", en: "GitHub" },
    linkedin: { pt: "LinkedIn", en: "LinkedIn" },
    cvTitle: { pt: "CV", en: "CV" },
    cvPt: { pt: "CV em português (PDF)", en: "CV in Portuguese (PDF)" },
    cvEn: { pt: "CV em inglês (PDF)", en: "CV in English (PDF)" },
    llmsTitle: { pt: "Para agentes", en: "For agents" },
    llms: { pt: "llms.txt — este site em texto plano", en: "llms.txt — this site as plain text" },
    copyright: {
      pt: "© 2026 Guilhermino Lucas Chaves Araújo · guilhermino.tech",
      en: "© 2026 Guilhermino Lucas Chaves Araújo · guilhermino.tech",
    },
  },

  modais: {
    chat: {
      title: { pt: "Chat — pergunte sobre mim", en: "Chat — ask about me" },
      closeLabel: { pt: "Fechar", en: "Close" },
      bubbleUser: { pt: "pergunta do visitante — placeholder", en: "visitor question — placeholder" },
      bubbleAgent: { pt: "resposta do assistente — placeholder", en: "assistant answer — placeholder" },
      chipsTitle: { pt: "Sugestões", en: "Suggestions" },
      chips: [
        {
          pt: "Como é trabalhar com você?",
          en: "What is it like to work with you?",
        },
        {
          pt: "Mostre o projeto de IA em produção.",
          en: "Show the AI project in production.",
        },
        {
          pt: "Quanto tempo para um MVP?",
          en: "How long for an MVP?",
        },
      ],
      inputPlaceholder: { pt: "Escreva sua pergunta…", en: "Type your question…" },
      sendLabel: { pt: "Enviar", en: "Send" },
    },
    cv: {
      title: { pt: "Gerador de CV", en: "CV Generator" },
      closeLabel: { pt: "Fechar", en: "Close" },
      jdLabel: { pt: "Cole a Job Description", en: "Paste the Job Description" },
      jdPlaceholder: { pt: "Cole aqui a descrição da vaga…", en: "Paste the job description here…" },
      generateLabel: { pt: "Gerar", en: "Generate" },
      clearLabel: { pt: "Limpar", en: "Clear" },
      previewTitle: { pt: "Pré-visualização", en: "Preview" },
      previewNote: { pt: "área de pré-visualização — placeholder", en: "preview area — placeholder" },
      downloadLabel: { pt: "Baixar PDF", en: "Download PDF" },
    },
  },
};
