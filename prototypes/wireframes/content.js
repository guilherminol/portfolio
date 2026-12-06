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
  },

  header: {
    tagline: {
      pt: "AI Engineer & Desenvolvedor Full Stack",
      en: "AI Engineer & Full Stack Developer",
    },
  },

  hero: {
    title: {
      pt: "Guilhermino Lucas Chaves Araújo",
      en: "Guilhermino Lucas Chaves Araújo",
    },
  },

  trajetoria: {},
  bento: {},
  lab: {},
  terminal: {},
  "ia-cv": {},
  footer: {},
  modais: {},
};
