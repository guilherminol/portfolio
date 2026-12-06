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
  },

  header: {
    brand: { pt: "guilhermino.dev", en: "guilhermino.dev" },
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

  trajetoria: {},
  bento: {},
  lab: {},
  terminal: {},
  "ia-cv": {},
  footer: {},
  modais: {},
};
